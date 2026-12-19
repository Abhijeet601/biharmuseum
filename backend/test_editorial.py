import os
import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.pool import StaticPool
from . import app as module

class EditorialTest(unittest.TestCase):
    def setUp(self):
        self.old = module.engine
        module.engine = create_engine('sqlite://', connect_args={'check_same_thread': False}, poolclass=StaticPool)
        module.Base.metadata.create_all(module.engine)
        module._login_attempts.clear()
        self.env = patch.dict(os.environ, {'MUSEUM_ADMIN_PASSWORD':'admin-test-password-longer-than-24','MUSEUM_EDITOR_PASSWORD':'editor-test-password-longer-than-24','MUSEUM_INSECURE_LOCAL_COOKIE':'1'})
        self.env.start()
        self.client = TestClient(module.app)
        self.headers = {'X-Museum-Write':'1'}
    def tearDown(self):
        module.engine.dispose()
        module.engine = self.old
        self.env.stop()
    def login(self, role):
        return self.client.post('/api/admin/login', headers=self.headers, json={'role':role,'password':role+'-test-password-longer-than-24'})
    def record(self, published=False):
        return {'slug':'new-history','kind':'page','payload':{'title':{'en':'History','hi':'इतिहास'}},'published':published,'revision':0}
    def test_authentication_cookie_and_csrf(self):
        self.assertEqual(self.client.get('/api/admin/content').status_code,401)
        self.assertEqual(self.client.post('/api/admin/login',json={'role':'admin','password':'bad'}).status_code,403)
        self.assertEqual(self.client.post('/api/admin/login',headers=self.headers,json={'role':'admin','password':'bad'}).status_code,401)
        result=self.login('admin')
        self.assertEqual(result.status_code,200)
        self.assertIn('HttpOnly',result.headers['set-cookie'])
        self.assertIn('SameSite=strict',result.headers['set-cookie'])
        self.assertEqual(self.client.put('/api/admin/content',json=self.record()).status_code,403)
        self.assertEqual(self.client.post('/api/admin/logout',headers=self.headers).status_code,200)
        self.assertEqual(self.client.get('/api/admin/session').status_code,401)
    def test_editor_drafts_admin_publish_revision_conflict(self):
        self.login('editor')
        self.assertEqual(self.client.put('/api/admin/content',headers=self.headers,json=self.record(True)).status_code,403)
        saved=self.client.put('/api/admin/content',headers=self.headers,json=self.record()).json()
        self.assertEqual(self.client.get('/api/content/new-history').status_code,404)
        self.assertEqual(self.client.put('/api/admin/content',headers=self.headers,json=self.record()).status_code,409)
        self.login('admin')
        record=self.record(True);record['revision']=saved['revision']
        self.assertEqual(self.client.put('/api/admin/content',headers=self.headers,json=record).status_code,200)
        self.assertEqual(self.client.get('/api/content/new-history?locale=hi').json()['title'],'इतिहास')
        self.assertEqual(len(self.client.get('/api/admin/revisions/new-history').json()['items']),2)
        self.login('editor')
        record['published']=False
        self.assertEqual(self.client.put('/api/admin/content',headers=self.headers,json=record).status_code,403)
    def test_bilingual_validation_and_rate_limit(self):
        self.login('admin');record=self.record();record['payload']['title'].pop('hi')
        self.assertEqual(self.client.put('/api/admin/content',headers=self.headers,json=record).status_code,422)
        for _ in range(5):self.client.post('/api/admin/login',headers=self.headers,json={'role':'admin','password':'wrong'})
        self.assertEqual(self.login('admin').status_code,429)

if __name__=='__main__':unittest.main()
