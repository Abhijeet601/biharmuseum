"""Run explicitly after exporting content: python -m backend.seed."""
import json
from pathlib import Path
from sqlalchemy.orm import Session
from .app import Base, Content, engine

def main():
    if engine is None:
        raise SystemExit('Set DATABASE_URL to a PostgreSQL SQLAlchemy URL first.')
    Base.metadata.create_all(engine)
    records = json.loads(Path(__file__).with_name('seed.json').read_text(encoding='utf-8'))
    with Session(engine) as session:
        for record in records:
            if session.get(Content, record['slug']) is None:
                session.add(Content(**record))
        session.commit()
    print(f'Imported {len(records)} editorial records. Review before publication.')

if __name__ == '__main__':
    main()
