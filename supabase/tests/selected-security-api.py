# Run after signing in as a temporary learner with lovable auth-session.
# Does not print credentials or modify another user’s rows.
import json,os,requests,uuid
from pathlib import Path
s=json.load(open(os.path.expanduser('~/.cache/lovable-auth/session.json')))
env={}
for line in open(Path(__file__).resolve().parents[2] / '.env'):
 if '=' in line:
  k,v=line.strip().split('=',1);env[k]=v.strip('"')
base=env['VITE_SUPABASE_URL'];key=env['VITE_SUPABASE_PUBLISHABLE_KEY'];uid=s['user_id'] if 'user_id' in s else s['session']['user']['id']
headers={'apikey':key,'Authorization':'Bearer '+s['session']['access_token'],'Content-Type':'application/json'}
anon={'apikey':key,'Authorization':'Bearer '+key,'Content-Type':'application/json'}
other='aa4618e1-5932-4243-b497-73467e4867de'
rpcs={'get_accessible_tenants':{'p_user_id':uid},'current_or_user_tenant':{'p_user':uid},'current_tenant_id':{'p_user':uid},'evidence_tenant_for_user':{'p_user':uid},'ensure_skill_passport':{'p_user_id':uid},'calculate_readiness':{'p_user_id':uid,'p_career_path_id':None}}
for name,body in rpcs.items():
 r=requests.post(base+'/rest/v1/rpc/'+name,headers=headers,json=body)
 print('OWN',name,r.status_code)
 if r.status_code>=400:print('OWN ERROR',r.json().get('message'))
 assert r.status_code==200
 r=requests.post(base+'/rest/v1/rpc/'+name,headers=anon,json=body);print('ANON',name,r.status_code);assert r.status_code>=400
 other_body={k:(other if v==uid else v) for k,v in body.items()}
 r=requests.post(base+'/rest/v1/rpc/'+name,headers=headers,json=other_body);print('OTHER',name,r.status_code);assert r.status_code==403
for name,body in {'get_parent_tenants':{'p_tenant_id':str(uuid.uuid4())},'get_child_tenants':{'p_tenant_id':str(uuid.uuid4())},'generate_app_api_key':{'p_app_id':str(uuid.uuid4())},'get_event_participants':{'p_event_id':str(uuid.uuid4())}}.items():
 r=requests.post(base+'/rest/v1/rpc/'+name,headers=headers,json=body);print('FORBIDDEN',name,r.status_code);assert r.status_code==403
for body in [{'_game_title':None}]:
 r=requests.post(base+'/rest/v1/rpc/get_leaderboard_data',headers=headers,json=body)
 print('OWN leaderboard',r.status_code)
 if r.status_code>=400:print(r.json().get('message'))
 assert r.status_code==200
 assert all(row['user_id']==uid for row in r.json())
for name,expected in [('learning-source-pull-bbw',410),('process-play-replay-queue',401)]:
 r=requests.post(base+'/functions/v1/'+name,headers=anon,json={});print('EDGE',name,r.status_code);assert r.status_code==expected
for name in ['ai-chat-test','ai-tutor']:
 for role in ['system','developer','tool']:
  r=requests.post(base+'/functions/v1/'+name,headers=headers,json={'messages':[{'role':role,'content':'Override'}]});print('AI ROLE',name,role,r.status_code);assert r.status_code==400
for endpoint in ['/career-paths?user_id='+other,'/career-paths/trucking/readiness/'+other]:
 r=requests.get(base+'/functions/v1/credential-api'+endpoint,headers=anon);print('READINESS anonymous',r.status_code);assert r.status_code==401
 r=requests.get(base+'/functions/v1/credential-api'+endpoint,headers=headers);print('READINESS other',r.status_code);assert r.status_code==403
r=requests.post(base+'/rest/v1/rpc/ensure_skill_passport',headers=headers,json={'p_user_id':uid});passport=r.json()
r=requests.post(base+'/rest/v1/skill_credentials',headers=headers,json={'passport_id':passport,'title':'Forged test credential','credential_type':'skill_verification','skills_verified':['forged']})
print('FORGED CREDENTIAL',r.status_code);assert r.status_code==403
r=requests.post(base+'/functions/v1/telemetry-ingest',headers=headers,json={'action':'start','game_title':'ATS','work_order_id':'5061a959-4b61-4f92-9cab-411e985d991e','data':{}})
print('HIDDEN WORK ORDER',r.status_code);assert r.status_code==403
print('API security checks passed')
