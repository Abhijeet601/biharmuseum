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
