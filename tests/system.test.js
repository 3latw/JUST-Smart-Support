import test from 'node:test';
import assert from 'node:assert/strict';
import {createApp} from '../server/app.js';
import {classify,retrieve,smartClassify,smartDraft,answer} from '../server/ai.js';
import {checkPassword,hashPassword} from '../server/security.js';
test('passwords salted, verified, and wrong password rejected',()=>{const hash=hashPassword('test-password');assert.notEqual(hash,hashPassword('test-password'));assert.equal(checkPassword('test-password',hash),true);assert.equal(checkPassword('wrong',hash),false)});
test('Arabic and English classifier and safe empty knowledge',()=>{assert.equal(classify('مشكلة تسجيل مادة').category,'registration');assert.equal(classify('urgent login problem').priority,'high');assert.equal(classify('mental counseling').category,'mental_health');assert.deepEqual(retrieve('unrelated',[]),[])});
test('Complete workflow: verified account, roles, access, tickets, files, assessment and knowledge',async t=>{
 const app=await createApp({demo:true,file:':memory:',databaseUrl:process.env.TEST_DATABASE_URL});
 await new Promise((resolve,reject)=>{app.server.once('error',reject);app.server.listen(0,'127.0.0.1',resolve)});
 t.after(()=>app.close());const base='http://127.0.0.1:'+app.server.address().port;
 function client(){let cookie='';return async(path,data)=>{const r=await fetch(base+path,{headers:{...(cookie?{Cookie:cookie}:{}),...(data!==undefined?{'Content-Type':'application/json'}:{})},...(data!==undefined?{method:'POST',body:JSON.stringify(data)}:{})});if(r.headers.get('set-cookie'))cookie=r.headers.get('set-cookie').split(';')[0];const result=r.headers.get('content-type')?.includes('application/json')?await r.json():await r.text();return{status:r.status,data:result}}}
 const student=client(),admin=client(),medical=client(),other=client(),anonymous=client();
 let r=await anonymous('/api/tickets');assert.equal(r.status,401);
 r=await anonymous('/');assert.equal(r.status,200);assert.match(r.data,/JUST Smart Support/);
 await t.test('registration ignores role elevation and requires verification',async()=>{
  const reg=await student('/api/register',{name:'Student A',email:'a@example.test',universityId:'202600002',password:'StrongPass123!',role:'admin'});
  assert.equal(reg.status,200);assert.match(reg.data.demoCode,/^\d{6}$/);
  assert.equal((await student('/api/login',{email:'a@example.test',password:'StrongPass123!'})).status,403);
  assert.equal((await student('/api/verify',{email:'a@example.test',code:'invalid'})).status,400);
  assert.equal((await student('/api/verify',{email:'a@example.test',code:reg.data.demoCode})).status,200);
  const login=await student('/api/login',{email:'a@example.test',password:'StrongPass123!'});assert.equal(login.data.user.role,'student');assert.equal(login.data.user.password,undefined);
 });
 await t.test('staff and other student login',async()=>{for(const [c,email] of [[admin,'admin@demo.test'],[medical,'medical@demo.test'],[other,'student@demo.test']])assert.equal((await c('/api/login',{email,password:'DemoPass123!'})).status,200)});
 let ticket,secret,attachment;
 await t.test('create/classify tickets and validate attachments',async()=>{
  const cls=await student('/api/classify',{text:'urgent account login'});assert.equal(cls.data.category,'account');assert.equal(cls.data.priority,'high');
  r=await student('/api/tickets',{title:'Login problem',description:'<img src=x onerror=alert(1)>',category:'account',priority:'high',files:[{name:'example.txt',mime:'text/plain',data:Buffer.from('hello').toString('base64')}]});assert.equal(r.status,200);ticket=r.data.id;
  r=await student('/api/tickets',{title:'Confidential request',description:'private',category:'medical'});assert.equal(r.status,200);secret=r.data.id;
  r=await student('/api/tickets');assert.equal(r.data.length,2);attachment=r.data.find(x=>x.id===ticket).attachments[0].id;
  assert.equal((await other('/api/download?id='+attachment)).status,404);
  assert.equal((await student('/api/download?id='+attachment)).data,'hello');
  assert.equal((await student('/api/tickets',{title:'x',description:'y',category:'fake'})).status,400);
 });
 await t.test('department isolation and ownership',async()=>{
  assert.deepEqual((await admin('/api/tickets')).data.map(x=>x.id),[ticket]);
  assert.deepEqual((await medical('/api/tickets')).data.map(x=>x.id),[secret]);
  assert.equal((await admin('/api/reply',{ticketId:secret,message:'forbidden'})).status,404);
  assert.equal((await medical('/api/status',{ticketId:ticket,status:'closed'})).status,404);
  assert.equal((await other('/api/reply',{ticketId:ticket,message:'forbidden'})).status,404);
  assert.equal((await student('/api/status',{ticketId:ticket,status:'closed'})).status,403);
 });
 await t.test('draft, replies, notifications, closure and ratings',async()=>{
  assert.equal((await admin('/api/draft',{ticketId:ticket})).status,200);
  assert.equal((await admin('/api/reply',{ticketId:ticket,message:'Please contact IT.'})).status,200);
  assert.equal((await student('/api/reply',{ticketId:ticket,message:'Thank you'})).status,200);
  assert.ok((await student('/api/notifications')).data.length);
  assert.equal((await admin('/api/status',{ticketId:ticket,status:'bad'})).status,400);
  assert.equal((await admin('/api/status',{ticketId:ticket,status:'closed'})).status,200);
  assert.equal((await student('/api/rate',{ticketId:ticket,rating:5})).status,200);
  assert.equal((await student('/api/reply',{ticketId:ticket,message:'closed'})).status,409);
  assert.equal((await admin('/api/analytics')).data.averageRating,5);
 });
 await t.test('source-grounded assistant and admin-only knowledge',async()=>{
  assert.equal((await student('/api/documents',{title:'Fake',source:'Fake',content:'Fake',approved:true})).status,403);
  assert.equal((await admin('/api/documents',{title:'Demo guide',source:'Synthetic guide',content:'Registration is available in the demo student portal.',approved:true})).status,200);
  let a=await student('/api/assistant',{question:'Where is registration?'});assert.equal(a.data.mode,'retrieval');assert.equal(a.data.sources[0].title,'Demo guide');
  a=await student('/api/assistant',{question:'unmatchedxyz'});assert.equal(a.data.sources.length,0);
 });
 await t.test('appointments and reset',async()=>{
  const a=await student('/api/appointments',{department:'medical',when:new Date(Date.now()+86400000).toISOString(),note:'test'});assert.equal(a.status,200);
  assert.equal((await admin('/api/appointments/status',{id:a.data.id,status:'approved'})).status,404);
  assert.equal((await medical('/api/appointments/status',{id:a.data.id,status:'approved'})).status,200);
  const code=await student('/api/password/forgot',{email:'a@example.test'});assert.equal((await student('/api/password/reset',{email:'a@example.test',code:code.data.demoCode,password:'NewStrongPass123!'})).status,200);
  assert.equal((await student('/api/tickets')).status,401);
  assert.equal((await student('/api/login',{email:'a@example.test',password:'NewStrongPass123!'})).status,200);
 });
});

test('local AI suggestions validate model output and fall back safely',async()=>{
 const valid={ollamaModel:'fake-test',fetcher:async()=>({ok:true,json:async()=>({response:'{"category":"course","priority":"low"}'})})};
 assert.equal((await smartClassify('help with grade',valid)).mode,'local-ai');
 const invalid={ollamaModel:'fake-test',fetcher:async()=>({ok:true,json:async()=>({response:'{"category":"admin","priority":"invalid"}'})})};
 assert.equal((await smartClassify('login trouble',invalid)).category,'account');
 let called=false;const risky={ollamaModel:'fake-test',fetcher:async()=>{called=true;throw Error('should not be called')}};
 assert.equal((await smartClassify('medical clinic',risky)).category,'medical');
 assert.equal((await smartDraft({category:'mental_health'},'en',risky)).mode,'local');assert.equal(called,false);
 const model={ollamaModel:'fake-test',fetcher:async()=>({ok:true,json:async()=>({response:'Read the registration guide.'})})};
 const resp=await answer('registration',[{title:'Registration guide',source:'Demo reference',content:'Registration information'}],model);
 assert.equal(resp.mode,'local-ai');assert.equal(resp.sources.length,1);
});
