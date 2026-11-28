"""Signed-in privacy checks; credentials stay in memory and are never printed."""
import json
from pathlib import Path
import requests

root = Path(__file__).resolve().parents[2]
session = json.loads((Path.home() / '.cache/lovable-auth/session.json').read_text())['session']
env = {}
for line in (root / '.env').read_text().splitlines():
    if '=' in line:
        key, value = line.split('=', 1)
        env[key] = value.strip('"')
base = env['VITE_SUPABASE_URL']
key = env['VITE_SUPABASE_PUBLISHABLE_KEY']
headers = {'apikey': key, 'Authorization': 'Bearer ' + session['access_token']}
anon = {'apikey': key, 'Authorization': 'Bearer ' + key}
body = {'challengeId': 'security-fixture-challenge', 'scormStudentId': session['user']['email']}
url = base + '/functions/v1/scorm-launch-status/check'
for auth in [{}, anon, {**anon, 'Authorization': 'Bearer invalid-token'}]:
    response = requests.post(url, headers=auth, json=body)
    assert response.status_code == 401, response.status_code
    assert 'score' not in response.json()
print('Anonymous and invalid completion requests refused')
response = requests.post(url, headers=headers, json={**body, 'scormStudentId': 'another-player@example.com'})
assert response.status_code == 403, response.status_code
print('Signed-in cross-player completion refused')
response = requests.post(url, headers=headers, json=body)
assert response.status_code == 200, response.status_code
assert response.json() == {'eligible': False, 'completed': False}
assert response.headers['Cache-Control'] == 'no-store'
print('Signed-in own completion check succeeded uncached')
response = requests.post(base + '/rest/v1/rpc/approve_webhook_destination', headers=headers,
                         json={'p_subscription_id': '00000000-0000-0000-0000-000000000000'})
assert response.status_code == 403, response.status_code
print('Learner destination approval refused')