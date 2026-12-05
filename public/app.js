const $=id=>document.getElementById(id);
let showStudentId=false; let user=null,config={},view='home',lang=localStorage.getItem('lang')||'ar',eventSource=null,ticketCategory='general';
const newChat=()=>({turns:[],pending:false,error:'',category:'general',refresh:null,allowCloudChat:false});
let assistantChat=newChat();
const tx=(ar,en)=>lang==='ar'?ar:en;
const labels={registration:['التسجيل','Registration'],course:['المواد','Courses'],account:['الدعم التقني','Account / IT'],schedule:['الجدول','Schedule'],student_affairs:['شؤون الطلبة','Student affairs'],medical:['المركز الصحي','Medical'],mental_health:['الإرشاد النفسي','Counseling'],general:['عام','General'],open:['مفتوح','Open'],in_progress:['قيد المعالجة','In progress'],closed:['مغلق','Closed'],low:['منخفضة','Low'],normal:['عادية','Normal'],high:['عالية','High'],requested:['مطلوب','Requested'],approved:['مقبول','Approved'],declined:['مرفوض','Declined']};
const label=k=>labels[k]?.[lang==='ar'?0:1]||k;
function el(tag,attrs={},...children){const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else if(k==='on')for(const [event,fn] of Object.entries(v))n.addEventListener(event,fn);else if(k==='text')n.textContent=v;else if(k==='checked')n.checked=v;else if(v!==false&&v!=null)n.setAttribute(k,v===true?'':String(v))}for(const child of children.flat(Infinity)){if(child!=null)n.append(child instanceof Node?child:document.createTextNode(String(child)))}return n}
const p=(s,cls='')=>el('p',{class:cls},s);
const btn=(text,fn,cls='')=>el('button',{type:'button',class:cls,on:{click:fn}},text);
const panel=(...children)=>el('section',{class:'panel'},...children);
const field=(text,name,type='text',other={})=>el('div',{},el('label',{for:name},text),el(type==='textarea'?'textarea':'input',{id:name,name,type:type==='textarea'?null:type,...other}));
function dropdown(title,name,values,selected){const s=el('select',{name,id:name},values.map(k=>el('option',{value:k},label(k))));if(selected)s.value=selected;return el('div',{},el('label',{for:name},title),s)}
const values=form=>Object.fromEntries(new FormData(form).entries());
function message(target,text,good=false){target.replaceChildren(el('div',{class:good?'success':'error',role:'status'},text))}
function form(fields,submit,action){const status=el('div');const button=el('button',{type:'submit'},submit);const f=el('form',{},...fields,el('div',{class:'actions'},button),status);f.addEventListener('submit',async e=>{e.preventDefault();button.disabled=true;status.replaceChildren();try{await action(values(f),status,f)}catch(err){message(status,err.message)}finally{button.disabled=false}});return f}
async function api(path,data){const r=await fetch('/api'+path,data===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const json=await r.json();if(!r.ok)throw new Error(json.error||r.statusText);return json}
function date(v){return new Date(v).toLocaleString(lang==='ar'?'ar-JO':'en-GB',{dateStyle:'medium',timeStyle:'short'})}
function updateChrome(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';$('language').textContent=lang==='ar'?'EN':'ع';$('subtitle').textContent=tx('منصة دعم الطلاب','Student support portal');$('logout').textContent=tx('خروج','Sign out');$('logout').classList.toggle('hidden',!user);document.body.classList.toggle('dark',localStorage.getItem('theme')==='dark')}
$('language').onclick=()=>{lang=lang==='ar'?'en':'ar';localStorage.setItem('lang',lang);render()};
$('theme').onclick=()=>{localStorage.setItem('theme',document.body.classList.contains('dark')?'light':'dark');updateChrome()};
$('logout').onclick=async()=>{await api('/logout',{});user=null;assistantChat=newChat();eventSource?.close();view='home';render()};
function authScreen(mode='login',email='',demoCode=''){
 updateChrome();const box=panel();let auth;
 if(mode==='login'){
  auth=form([field(tx('البريد الإلكتروني','Email'),'email','email',{required:true,autocomplete:'username',value:email}),field(tx('كلمة المرور','Password'),'password','password',{required:true,autocomplete:'current-password'})],tx('دخول','Sign in'),async data=>{user=(await api('/login',data)).user;view='home';connect();render()});
 }else if(mode==='register'){
  auth=form([field(tx('الاسم','Name'),'name','text',{required:true}),field(tx('الرقم الجامعي','University ID'),'universityId','text',{required:true,inputmode:'numeric'}),field(tx('البريد الجامعي','University email'),'email','email',{required:true}),field(tx('كلمة المرور (10 أحرف على الأقل)','Password (10+ characters)'),'password','password',{required:true,minlength:10})],tx('إنشاء الحساب','Create account'),async data=>{const r=await api('/register',data);authScreen('verify',data.email,r.demoCode||'')});
 }else if(mode==='verify'){
  auth=form([field(tx('البريد الإلكتروني','Email'),'email','email',{required:true,value:email}),field(tx('رمز التحقق','Verification code'),'code','text',{required:true,inputmode:'numeric',value:demoCode})],tx('تحقق','Verify'),async data=>{await api('/verify',data);authScreen('login',data.email)});
 }else if(mode==='forgot'){
  auth=form([field(tx('البريد الإلكتروني','Email'),'email','email',{required:true})],tx('إرسال رمز','Send code'),async data=>{const r=await api('/password/forgot',data);authScreen('reset',data.email,r.demoCode||'')});
 }else{
  auth=form([field(tx('البريد الإلكتروني','Email'),'email','email',{required:true,value:email}),field(tx('رمز الاستعادة','Reset code'),'code','text',{required:true,value:demoCode}),field(tx('كلمة المرور الجديدة','New password'),'password','password',{minlength:10,required:true})],tx('تغيير كلمة المرور','Reset password'),async data=>{await api('/password/reset',data);authScreen('login',data.email)});
 }
 box.append(el('h2',{},({login:tx('أهلًا بك','Welcome back'),register:tx('حساب طالب جديد','New student account'),verify:tx('تحقق من البريد','Verify email'),forgot:tx('استعادة الحساب','Recover account'),reset:tx('إعادة تعيين كلمة المرور','Reset password')})[mode]),auth,el('div',{class:'actions'},btn(tx('دخول','Sign in'),()=>authScreen('login'),'secondary'),btn(tx('حساب جديد','Register'),()=>authScreen('register'),'secondary'),btn(tx('نسيت كلمة المرور؟','Forgot password?'),()=>authScreen('forgot'),'secondary'),btn(tx('تحقق','Verify'),()=>authScreen('verify'),'secondary')));
 if(config.demo&&mode==='login'){
  box.append(p(tx('بيئة تجريبية فقط — بيانات وهمية','Demo environment only — synthetic accounts'),'muted'),el('div',{class:'actions'},...['student','admin','medical','counseling'].map(role=>btn(role,()=>{auth.elements.email.value=role+'@demo.test';auth.elements.password.value='DemoPass123!'},'secondary'))));
 }
 $('app').replaceChildren(el('div',{class:'login-layout'},el('section',{class:'hero'},el('div',{class:'eyebrow'},'STUDENT EXPERIENCE / 01'),el('h1',{},tx('دعم جامعي أذكى. أقرب إلك.','Smarter university support. Closer to you.')),p(tx('اسأل المساعد الذكي، أرسل طلبك، وتواصل مع القسم المختص من مكان واحد.','Ask the assistant, submit a request, and communicate with the right team in one place.')),el('div',{class:'row'},el('span',{class:'tag'},'AI / Knowledge'),el('span',{class:'tag'},'Secure support'))),box));
}
const navItems=()=>user.role==='student'?[['home',tx('الرئيسية','Home')],['assistant',tx('المساعد الذكي','Assistant')],['tickets',tx('طلباتي','My tickets')],['new',tx('طلب جديد','New ticket')],['appointments',tx('المواعيد','Appointments')],['notifications',tx('الإشعارات','Notifications')]]:[['home',tx('الرئيسية','Overview')],['tickets',tx('الطلبات','Tickets')],['appointments',tx('المواعيد','Appointments')],['notifications',tx('الإشعارات','Notifications')],...(user.role==='admin'?[['knowledge',tx('قاعدة المعرفة','Knowledge base')],['staff',tx('الموظفون','Staff')],['audit',tx('سجل النشاط','Audit log')]]:[])];
function connect(){eventSource?.close();eventSource=new EventSource('/api/events');eventSource.addEventListener('update',()=>{const n=$('live');if(n)n.textContent=tx('● تحديث جديد','● New update');if(['home','notifications'].includes(view)||(view==='tickets'&&![...document.querySelectorAll('#view textarea')].some(t=>t.value.trim())))render()})}
let renderNum=0;
async function render(){updateChrome();if(!user){authScreen();return}const num=++renderNum;const content=el('div',{id:'view'});$('app').replaceChildren(el('div',{class:'row'},el('div',{class:'flex'},el('h2',{},tx('مرحبًا، ','Welcome, ')+user.name),p(tx('مركز الدعم الجامعي','University support center'),'muted')),el('span',{id:'live',class:'tag'},tx('● متصل','● Connected'))),el('nav',{class:'nav','aria-label':'Main navigation'},navItems().map(([key,text])=>btn(text,()=>{view=key;render()},view===key?'active':''))),content);content.append(p(tx('جاري التحميل...','Loading...'),'loading'));try{const node=await screens[view]();if(num===renderNum)content.replaceChildren(node)}catch(e){if(num===renderNum)message(content,e.message)}}
const downloadFile=async file=>{if(file.size>3_000_000)throw new Error(tx('الملف أكبر من 3 MB','File exceeds 3 MB'));const bytes=new Uint8Array(await file.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));return{name:file.name,mime:file.type||'text/plain',data:btoa(binary)}};
const screens={
 async home(){
  if(user.role!=='student'){const a=await api('/analytics');const stats=el('div',{class:'stats'},...[[tx('الطلبات','Total tickets'),a.total],[tx('أولوية عالية','High priority'),a.highPriority],[tx('التقييم','Rating'),a.averageRating?.toFixed(1)||'—']].map(([l,v])=>el('div',{class:'stat'},el('strong',{},v),p(l,'muted'))));return el('div',{},el('section',{class:'hero'},el('div',{class:'eyebrow'},'OPERATIONS / ANALYTICS'),el('h1',{},tx('لوحة الإدارة','Support operations')),p(tx('تابع الطلبات والإحصائيات حسب صلاحيات قسمك.','Monitor and prioritize requests within your authorized department.'))),stats,el('div',{class:'dashboard-grid'},panel(el('h2',{},tx('حسب القسم','By category')),...Object.entries(a.byCategory).map(([k,v])=>el('div',{class:'list-item'},el('div',{class:'row'},el('span',{class:'flex'},label(k)),el('strong',{},v)),el('progress',{value:v,max:Math.max(1,a.total)})))),panel(el('h2',{},tx('تحليل مختصر','Summary')),p(a.summary||a.insight),el('span',{class:'tag'},a.mode||'local'),...Object.entries(a.byStatus).map(([k,v])=>p(label(k)+': '+v)))));}
  const tickets=await api('/tickets');return el('div',{},el('section',{class:'hero'},el('div',{class:'eyebrow'},'SMART STUDENT SUPPORT'),el('h1',{},tx('كيف بنقدر نساعدك اليوم؟','How can we help you today?')),p(tx('ابدأ بسؤال المساعد، أو تواصل مع فريق الدعم.','Start with the assistant or contact the support team.')),el('div',{class:'actions'},btn(tx('✦ اسأل المساعد','✦ Ask the assistant'),()=>{view='assistant';render()}),btn(tx('طلب دعم جديد','New support ticket'),()=>{view='new';render()},'secondary'))),el('div',{class:'stats'},...[[tx('كل الطلبات','All requests'),tickets.length],[tx('قيد المتابعة','Active'),tickets.filter(t=>t.status!=='closed').length],[tx('تم الحل','Resolved'),tickets.filter(t=>t.status==='closed').length]].map(([l,v])=>el('div',{class:'stat'},el('strong',{},v),p(l,'muted')))),panel(el('h2',{},tx('آخر الطلبات','Recent requests')),...(tickets.length?tickets.slice(0,3).map(t=>el('div',{class:'list-item'},el('strong',{},t.title),' · ',el('span',{class:'tag '+t.status},label(t.status)))):[p(tx('لا يوجد طلبات بعد.','No requests yet.'),'empty')])));
 },
 async assistant(){
  const chat=assistantChat;
  const messages=el('div',{class:'assistant-messages',role:'log','aria-label':tx('المحادثة','Conversation'),tabindex:0});
  const status=el('div',{class:'assistant-status',role:'status'});
  const input=el('textarea',{class:'assistant-input',name:'question',rows:2,maxlength:1000,required:true,dir:'auto',placeholder:tx('اكتب رسالتك…','Write a message…'),'aria-label':tx('رسالتك','Your message')});
  const send=el('button',{type:'submit'},tx('إرسال','Send'));
  const composer=el('form',{class:'assistant-composer'},input,send);
  const reset=btn(tx('محادثة جديدة','New chat'),()=>{assistantChat=newChat();render()},'secondary');
  const cloudConsent=config.cloudChatAvailable ? el('input',{type:'checkbox',checked:chat.allowCloudChat,on:{change:event=>{chat.allowCloudChat=event.target.checked}}}) : null;

  function bubble(turn){
   const isUser=turn.role==='user';
   const sources=turn.sources?.length ? el('details',{class:'assistant-sources'},
    el('summary',{},tx('المصادر','Sources')),
    ...turn.sources.map(source=>el('div',{class:'list-item'},el('strong',{},source.title),p(source.source,'muted'),p(source.excerpt)))) : null;
   return el('article',{class:'assistant-bubble '+(isUser?'from-user':'from-assistant')},
    el('strong',{},isUser?tx('أنت','You'):tx('المساعد','Assistant')),el('p',{dir:'auto'},turn.content),sources);
  }

  let rendered=0;
  const welcome=bubble({role:'assistant',content:tx('أهلًا! كيف بقدر أساعدك اليوم؟','Hi! How can I help you today?')});
  function refresh(){
   if (!chat.turns.length) messages.replaceChildren(welcome);
   else {
    welcome.remove();
    messages.append(...chat.turns.slice(rendered).map(bubble));
   }
   rendered=chat.turns.length;
   send.disabled=chat.pending;
   reset.disabled=chat.pending;
   if (cloudConsent) cloudConsent.disabled=chat.pending;
   status.replaceChildren();
   if (chat.pending) status.append(p(tx('المساعد بكتب…','Assistant is typing…'),'muted'));
   if (chat.error) status.append(p(chat.error,'error'),btn(tx('إعادة المحاولة','Retry'),respond,'secondary'));
   requestAnimationFrame(()=>{messages.scrollTop=messages.scrollHeight});
  }

  async function respond(){
   if (chat.pending) return;
   chat.pending=true;
   chat.error='';
   chat.refresh?.();
   try {
    const latest=chat.turns.at(-1);
    const history=chat.turns.slice(-7,-1).map(({role,content})=>({role,content}));
    const response=await api('/assistant',{question:latest.content,history,lang,allowCloudChat:chat.allowCloudChat});
    chat.category=response.category || 'general';
    chat.turns.push({role:'assistant',content:response.answer,sources:response.sources});
   } catch {
    chat.error=tx('تعذّر جلب الرد. جرّب مرة ثانية.','Could not get a reply. Please try again.');
   } finally {
    chat.pending=false;
    chat.refresh?.();
   }
  }

  composer.addEventListener('submit',event=>{
   event.preventDefault();
   const content=input.value.trim();
   if (!content || chat.pending) return;
   chat.turns.push({role:'user',content});
   input.value='';
   input.focus();
   respond();
  });
  input.addEventListener('keydown',event=>{
   if (event.key==='Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    composer.requestSubmit();
   }
  });
  chat.refresh=refresh;
  refresh();
  const openTicket=()=>{ticketCategory=chat.category;view='new';render()};
  return panel(el('div',{class:'assistant-heading'},el('h2',{},tx('المساعد الجامعي','University assistant')),reset),
   messages,status,composer,
   cloudConsent ? el('label',{class:'muted'},cloudConsent,' ',tx('استخدم OpenAI وأرسِل له رسالتي وآخر ٦ رسائل من هذه المحادثة','Use OpenAI and share this message and up to six recent messages from this chat')) : null,
   el('div',{class:'assistant-footer'},p(tx('لا تشارك كلمات المرور أو المعلومات الشخصية.','Keep passwords and personal information private.'),'muted'),
    btn(tx('افتح طلب دعم','Open a support ticket'),openTicket,'secondary')));
 },
 async new(){const category=ticketCategory;ticketCategory='general';const suggestion=el('div');const f=form([field(tx('عنوان المشكلة','Title'),'title','text',{required:true,maxlength:150}),field(tx('وصف المشكلة','Description'),'description','textarea',{required:true,maxlength:5000}),dropdown(tx('القسم','Category'),'category',config.categories,category),dropdown(tx('الأولوية','Priority'),'priority',['low','normal','high'],'normal'),field(tx('المرفقات (ملفان، 3MB لكل واحد)','Attachments (two, 3MB each)'),'files','file',{multiple:true,accept:'image/png,image/jpeg,application/pdf,text/plain'})],tx('إرسال الطلب','Submit ticket'),async(data,status,form)=>{const files=await Promise.all([...form.elements.files.files].map(downloadFile));await api('/tickets',{...data,files});view='tickets';render()});return panel(el('h2',{},tx('إنشاء طلب دعم','Create support ticket')),p(tx('اقتراح التصنيف لا يستبدل مراجعة الإنسان؛ يمكنك اختيار القسم والأولوية.','Suggestions require human review; you can choose the category and priority.'),'muted'),btn(tx('✦ اقتراح القسم والأولوية','✦ Suggest category & priority'),async()=>{try{const r=await api('/classify',{text:f.elements.title.value+' '+f.elements.description.value});f.elements.category.value=r.category;f.elements.priority.value=r.priority;message(suggestion,label(r.category)+' · '+label(r.priority),true)}catch(e){message(suggestion,e.message)}},'secondary'),suggestion,f)},
 async tickets(){const all=await api('/tickets');const list=el('div');const search=el('input',{placeholder:tx('ابحث بعنوان أو قسم','Search title or category'),'aria-label':'Search tickets'});const filter=el('select',{'aria-label':'Filter status'},['all','open','in_progress','closed'].map(k=>el('option',{value:k},k==='all'?tx('الكل','All'):label(k))));const update=()=>{const filtered=all.filter(t=>(filter.value==='all'||t.status===filter.value)&&(t.title+' '+label(t.category)).toLowerCase().includes(search.value.toLowerCase()));list.replaceChildren(...(filtered.length?filtered.map(ticketCard):[p(tx('لا يوجد طلبات','No tickets'),'empty')]))};search.addEventListener('input',update);filter.addEventListener('change',update);update();return panel(el('div',{class:'row'},el('h2',{class:'flex'},tx('طلبات الدعم','Support tickets')),btn(tx('تحديث','Refresh'),()=>render(),'secondary'),user.role!=='student'?btn(showStudentId?tx('إخفاء الرقم الجامعي','Hide university ID'):tx('إظهار الرقم الجامعي','Show university ID'),()=>{showStudentId=!showStudentId;render()},'secondary'):null),el('div',{class:'formrow'},search,filter),list)},
 async appointments(){const list=await api('/appointments');return panel(el('h2',{},tx('المواعيد','Appointments')),user.role==='student'?form([dropdown(tx('القسم','Department'),'department',config.categories,'general'),field(tx('الوقت المقترح','Requested date and time'),'when','datetime-local',{required:true}),field(tx('ملاحظة','Note'),'note','textarea',{maxlength:500})],tx('طلب موعد','Request appointment'),async d=>{await api('/appointments',{...d,when:new Date(d.when).toISOString()});render()}):null,...list.map(a=>el('div',{class:'ticket'},el('strong',{},label(a.department)),p(date(a.requested_at)+' · '+label(a.status)),p(a.note),user.role!=='student'&&a.status==='requested'?el('div',{class:'actions'},btn(tx('قبول','Approve'),async()=>{await api('/appointments/status',{id:a.id,status:'approved'});render()}),btn(tx('رفض','Decline'),async()=>{await api('/appointments/status',{id:a.id,status:'declined'});render()},'danger')):null)))},
 async notifications(){const list=await api('/notifications');return panel(el('h2',{},tx('الإشعارات','Notifications')),btn(tx('تحديد الكل كمقروء','Mark all as read'),async()=>{await api('/notifications/read',{});render()},'secondary'),...list.map(n=>el('div',{class:'notification '+(n.read_at?'read':'')},n.message,p(date(n.created_at),'muted'))),!list.length?p(tx('لا إشعارات','No notifications'),'empty'):null)},
 async knowledge(){const docs=await api('/documents');return panel(el('h2',{},tx('قاعدة المعرفة العامة','Public knowledge base')),p(tx('أضف فقط وثائق رسمية عامة ومسموح باستخدامها، دون بيانات شخصية.','Only add approved public official documents without personal information.'),'muted'),form([field(tx('عنوان المصدر','Source title'),'title','text',{required:true}),field(tx('الرابط أو المرجع','URL or reference'),'source','text',{required:true}),field(tx('نص موثوق (أو ارفع ملفًا)','Verified text (or upload file)'),'content','textarea'),field(tx('ملف PDF أو TXT','PDF or TXT file'),'file','file',{accept:'application/pdf,text/plain'}),el('label',{},el('input',{type:'checkbox',name:'approved',required:true}),tx(' أؤكد أن المصدر عام ومصرح باستخدامه',' I confirm this source is approved and public'))],tx('إضافة مصدر','Add source'),async(data,status,f)=>{const file=f.elements.file.files[0];await api('/documents',{...data,approved:true,file:file?await downloadFile(file):null});render()}),...docs.map(d=>el('div',{class:'list-item row'},el('div',{class:'flex'},el('strong',{},d.title),p(d.source,'muted')),btn(tx('حذف','Delete'),async()=>{if(confirm(tx('حذف المصدر؟','Delete source?'))){await api('/documents/delete',{id:d.id});render()}},'danger'))))},
 async staff(){return panel(el('h2',{},tx('إضافة موظف مختص','Create department staff')),p(tx('الموظف يرى فقط طلبات قسمه؛ الإدارة العامة لا ترى الطلبات الصحية والنفسية.','Staff can only access their own department; general admins cannot view medical or counseling requests.'),'muted'),form([field(tx('الاسم','Name'),'name','text',{required:true}),field(tx('البريد','Email'),'email','email',{required:true}),field(tx('كلمة مرور مؤقتة','Temporary password'),'password','password',{required:true,minlength:10}),dropdown(tx('القسم','Department'),'department',config.categories,'general')],tx('إنشاء موظف','Create staff'),async(data,status,f)=>{await api('/staff',data);f.reset();message(status,tx('تم إنشاء الموظف','Staff account created'),true)}))},
 async audit(){const rows=await api('/audit');return panel(el('h2',{},tx('سجل العمليات الإدارية','Administrative audit')),p(tx('يعرض عمليات إدارة المعرفة والموظفين دون محتوى الطلبات الحساسة.','Knowledge and staff actions; sensitive ticket contents are not exposed.'),'muted'),...rows.map(r=>el('div',{class:'list-item'},r.action,p(date(r.created_at),'muted'))))}
};
function ticketCard(t){
 const status=el('div');const controls=[];
 const reply=el('textarea',{placeholder:tx('اكتب ردًا','Write a reply'),'aria-label':'Reply'});
 if(t.status!=='closed'){controls.push(reply,el('div',{class:'actions'},btn(tx('إرسال الرد','Send reply'),async()=>{try{await api('/reply',{ticketId:t.id,message:reply.value});render()}catch(e){message(status,e.message)}}),user.role!=='student'?btn(tx('✦ اقتراح صياغة','✦ Suggest draft'),async()=>{try{reply.value=(await api('/draft',{ticketId:t.id,lang})).draft}catch(e){message(status,e.message)}},'secondary'):null))}
 if(user.role!=='student'){const sel=el('select',{'aria-label':'Ticket status'},['open','in_progress','closed'].map(s=>el('option',{value:s},label(s))));sel.value=t.status;controls.push(el('div',{class:'row'},el('div',{class:'flex'},sel),btn(tx('تحديث الحالة','Update status'),async()=>{try{await api('/status',{ticketId:t.id,status:sel.value});render()}catch(e){message(status,e.message)}},'secondary')))}
 else if(t.status==='closed'){const rate=el('select',{'aria-label':'Rating'},[1,2,3,4,5].map(n=>el('option',{value:n},'★'.repeat(n))));rate.value=t.rating||5;controls.push(el('div',{class:'row'},el('div',{class:'flex'},rate),btn(tx('تقييم','Rate'),async()=>{try{await api('/rate',{ticketId:t.id,rating:Number(rate.value)});render()}catch(e){message(status,e.message)}})))}
 return el('article',{class:'ticket'},el('div',{class:'ticket-top'},el('h3',{},t.title),el('span',{class:'tag '+t.status},label(t.status))),p(label(t.category)+' · '+date(t.created_at),'muted'),t.student?p(t.student.name+' · '+(showStudentId?(t.student.university_id||'—'):'••••••'),'muted'):null,el('span',{class:'tag '+t.priority},label(t.priority)),p(t.description),...t.attachments.map(f=>el('div',{},el('a',{href:'/api/download?id='+encodeURIComponent(f.id)},'↓ '+f.name))),...t.replies.map(r=>el('div',{class:'chatline'},el('strong',{},r.sender_name+' · '+date(r.created_at)),p(r.message))),...controls,status);
}
(async()=>{try{config=await api('/config');user=(await api('/me')).user;if(user)connect();render();if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})}catch(e){message($('app'),e.message)}})();




