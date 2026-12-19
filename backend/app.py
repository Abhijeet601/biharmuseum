"""Optional read-only content API. Frontend remains bundled and independent."""
import os
from enum import Enum
from contextlib import contextmanager
from fastapi import FastAPI, HTTPException, Query
from sqlalchemy import JSON, Boolean, String, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session

class Base(DeclarativeBase):
    pass

class Content(Base):
    __tablename__ = 'museum_content'
    slug: Mapped[str] = mapped_column(String(120), primary_key=True)
    kind: Mapped[str] = mapped_column(String(30), index=True)
    payload: Mapped[dict] = mapped_column(JSON)
    published: Mapped[bool] = mapped_column(Boolean, default=False)

class Locale(str, Enum):
    en = 'en'
    hi = 'hi'

database_url = os.getenv('DATABASE_URL')
engine = create_engine(database_url, pool_pre_ping=True) if database_url else None
app = FastAPI(title='Bihar Museum content API', version='0.1.0')

@contextmanager
def database():
    if engine is None:
        raise HTTPException(503, 'Content database is not configured')
    with Session(engine) as session:
        yield session

def localize(value, locale):
    if isinstance(value, dict):
        if 'en' in value and 'hi' in value:
            return value[locale]
        return {key: localize(item, locale) for key, item in value.items()}
    if isinstance(value, list):
        return [localize(item, locale) for item in value]
    return value

@app.get('/api/health')
def health():
    return {'status': 'ok', 'database_configured': engine is not None}

@app.get('/api/content')
def list_content(locale: Locale = Locale.en, kind: str | None = None,
                 q: str = Query('', max_length=100),
                 limit: int = Query(20, ge=1, le=100),
                 offset: int = Query(0, ge=0)):
    statement = select(Content).where(Content.published.is_(True)).order_by(Content.slug)
    if kind:
        statement = statement.where(Content.kind == kind)
    # Search the translated payload after selecting published records. For a large
    # catalogue, replace this with a PostgreSQL full-text index and server pagination.
    with database() as session:
        records = [{'slug': row.slug, 'kind': row.kind,
                    **localize(row.payload, locale.value)}
                   for row in session.scalars(statement)]
    if q:
        records = [record for record in records if q.casefold() in str(record).casefold()]
    return {'total': len(records), 'items': records[offset:offset + limit]}

@app.get('/api/content/{slug:path}')
def content_detail(slug: str, locale: Locale = Locale.en):
    with database() as session:
        row = session.get(Content, slug)
        if row is None or not row.published:
            raise HTTPException(404, 'Published content not found')
        return {'slug': row.slug, 'kind': row.kind, **localize(row.payload, locale.value)}
# Authenticated editorial foundation. Configure secrets and DATABASE_URL explicitly.
import hashlib
import secrets
import time
from collections import defaultdict
from fastapi import Depends, Request, Response
from pydantic import BaseModel, Field
from sqlalchemy import Integer, Float

class EditorialSession(Base):
    __tablename__ = 'editorial_sessions'
    digest: Mapped[str] = mapped_column(String(64), primary_key=True)
    role: Mapped[str] = mapped_column(String(16))
    expires: Mapped[float] = mapped_column(Float)

class ContentRevision(Base):
    __tablename__ = 'content_revisions'
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    slug: Mapped[str] = mapped_column(String(120), index=True)
    payload: Mapped[dict] = mapped_column(JSON)
    role: Mapped[str] = mapped_column(String(16))
    created: Mapped[float] = mapped_column(Float)

class Credentials(BaseModel):
    role: str = Field(pattern='^(admin|editor)$')
    password: str = Field(min_length=1, max_length=512)

class EditorialContent(BaseModel):
    slug: str = Field(min_length=1, max_length=120, pattern=r'^[a-z0-9]+(?:[-/][a-z0-9]+)*$')
    kind: str = Field(pattern='^(page|artefact|gallery|collection|exhibition|event|publication|photography|visitor)$')
    payload: dict
    published: bool = False
    revision: int = Field(default=0, ge=0)

_login_attempts = defaultdict(list)

def write_request(request: Request):
    if request.headers.get('X-Museum-Write') != '1':
        raise HTTPException(403, 'Same-origin editorial header required')

def current_editor(request: Request):
    token = request.cookies.get('museum_editor', '')
    if not token:
        raise HTTPException(401, 'Sign in required')
    digest = hashlib.sha256(token.encode()).hexdigest()
    with database() as session:
        record = session.get(EditorialSession, digest)
        if record is None or record.expires < time.time():
            raise HTTPException(401, 'Session expired or invalid')
        return record.role

@app.post('/api/admin/login', dependencies=[Depends(write_request)])
def editorial_login(credentials: Credentials, request: Request, response: Response):
    client = request.client.host if request.client else 'unknown'
    now = time.time()
    _login_attempts[client] = [t for t in _login_attempts[client] if now - t < 60]
    if len(_login_attempts[client]) >= 5:
        raise HTTPException(429, 'Too many attempts. Try again in a minute.')
    _login_attempts[client].append(now)
    expected = os.getenv('MUSEUM_' + credentials.role.upper() + '_PASSWORD', '')
    if len(expected) < 24:
        raise HTTPException(503, 'Editorial credentials are not configured')
    if not secrets.compare_digest(credentials.password.encode(), expected.encode()):
        raise HTTPException(401, 'Invalid credentials')
    token = secrets.token_urlsafe(48)
    with database() as session:
        session.add(EditorialSession(digest=hashlib.sha256(token.encode()).hexdigest(), role=credentials.role, expires=now + 28800))
        session.commit()
    response.headers['Cache-Control'] = 'no-store'
    response.set_cookie('museum_editor', token, httponly=True, secure=os.getenv('MUSEUM_INSECURE_LOCAL_COOKIE') != '1', samesite='strict', max_age=28800, path='/api/admin')
    return {'role': credentials.role}

@app.get('/api/admin/session')
def editorial_session(response: Response, role: str = Depends(current_editor)):
    response.headers['Cache-Control'] = 'no-store'
    return {'role': role}

@app.post('/api/admin/logout', dependencies=[Depends(write_request)])
def editorial_logout(request: Request, response: Response, role: str = Depends(current_editor)):
    digest = hashlib.sha256(request.cookies['museum_editor'].encode()).hexdigest()
    with database() as session:
        record = session.get(EditorialSession, digest)
        if record:
            session.delete(record)
            session.commit()
    response.delete_cookie('museum_editor', path='/api/admin')
    return {'signed_out': True}

@app.get('/api/admin/content')
def editorial_list(response: Response, role: str = Depends(current_editor)):
    response.headers['Cache-Control'] = 'no-store'
    with database() as session:
        result = []
        for row in session.scalars(select(Content).order_by(Content.slug)):
            revision = session.scalar(select(ContentRevision.id).where(ContentRevision.slug == row.slug).order_by(ContentRevision.id.desc()).limit(1)) or 0
            result.append({'slug': row.slug, 'kind': row.kind, 'payload': row.payload, 'published': row.published, 'revision': revision})
        return {'items': result}

@app.put('/api/admin/content', dependencies=[Depends(write_request)])
def editorial_save(value: EditorialContent, role: str = Depends(current_editor)):
    title = value.payload.get('title')
    if not isinstance(title, dict) or not all(isinstance(title.get(l), str) and title[l].strip() for l in ('en', 'hi')):
        raise HTTPException(422, 'English and Hindi titles are required')
    if len(str(value.payload)) > 250000:
        raise HTTPException(413, 'Content is too large; store media as asset URLs')
    with database() as session:
        row = session.scalar(select(Content).where(Content.slug == value.slug).with_for_update())
        if role != 'admin' and (value.published or (row is not None and row.published)):
            raise HTTPException(403, 'Only administrators can change published content')
        revision = session.scalar(select(ContentRevision.id).where(ContentRevision.slug == value.slug).order_by(ContentRevision.id.desc()).limit(1)) or 0
        if revision != value.revision:
            raise HTTPException(409, 'This record changed. Reload before saving.')
        if row is None:
            row = Content(slug=value.slug, kind=value.kind, payload=value.payload, published=value.published)
            session.add(row)
        else:
            row.kind, row.payload, row.published = value.kind, value.payload, value.published
        change = ContentRevision(slug=value.slug, payload={'kind': value.kind, 'content': value.payload, 'published': value.published}, role=role, created=time.time())
        session.add(change)
        session.commit()
        return {'saved': value.slug, 'revision': change.id, 'published': value.published}

@app.get('/api/admin/revisions/{slug:path}')
def editorial_revisions(slug: str, role: str = Depends(current_editor)):
    with database() as session:
        return {'items': [{'id': r.id, 'role': r.role, 'created': r.created, 'payload': r.payload} for r in session.scalars(select(ContentRevision).where(ContentRevision.slug == slug).order_by(ContentRevision.id.desc()).limit(50))]}
@app.get('/api/catalogue')
def public_catalogue(response: Response):
    response.headers['Cache-Control'] = 'no-cache'
    with database() as session:
        return {'items': [{'slug': row.slug, 'kind': row.kind, 'payload': row.payload} for row in session.scalars(select(Content).where(Content.published.is_(True)).order_by(Content.slug))]}
