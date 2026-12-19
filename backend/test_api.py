import unittest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool
from . import app as module

class ApiTest(unittest.TestCase):
    def setUp(self):
        self.previous = module.engine
        module.engine = create_engine('sqlite://', connect_args={'check_same_thread': False}, poolclass=StaticPool)
        module.Base.metadata.create_all(module.engine)
        with Session(module.engine) as session:
            session.add_all([
                module.Content(slug='nalanda', kind='page', published=True,
                               payload={'title': {'en': 'Nalanda', 'hi': 'नालंदा'}}),
                module.Content(slug='draft', kind='page', published=False, payload={'title': 'Hidden'})
            ])
            session.commit()
        self.client = TestClient(module.app)

    def tearDown(self):
        module.engine.dispose()
        module.engine = self.previous

    def test_published_translation_search_and_draft_exclusion(self):
        response = self.client.get('/api/content?locale=hi&q=नालंदा')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['total'], 1)
        self.assertEqual(response.json()['items'][0]['title'], 'नालंदा')
        self.assertEqual(self.client.get('/api/content/draft').status_code, 404)
        self.assertEqual(self.client.get('/api/content/missing').status_code, 404)
        self.assertEqual(self.client.get('/api/content?limit=101').status_code, 422)

    def test_explicit_database_unavailable(self):
        engine = module.engine
        module.engine = None
        try:
            self.assertEqual(self.client.get('/api/content').status_code, 503)
            self.assertFalse(self.client.get('/api/health').json()['database_configured'])
        finally:
            module.engine = engine

if __name__ == '__main__':
    unittest.main()
