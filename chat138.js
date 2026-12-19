;(()=>{
const el=(tag,t='')=>Object.assign(document.createElement(tag),{textContent:t})
const css=el('style',`
#dmOpen{position:relative}#dmOpen[hidden],#dm138 [hidden]{display:none!important}
#dmOpen.unreadDM:after{content:'';position:absolute;top:4px;left:25px;background:#ff8152;width:10px;height:10px;border-radius:50%}
 .layout:has(#dm138[open])>:is(main,aside){display:none!important}
.layout:has(#dm138[open]) nav .active:not(#dmOpen){color:#c1cad7;background:none}
#dmOpen[aria-current]{color:#ff8656;background:#ff865613}
#dm138{position:relative;inset:auto;grid-column:2/-1;width:100%;max-width:none;max-height:none;height:calc(100dvh - 54px);margin:27px 0;padding:0;border:1px solid #34465d;background:#101c2c;color:#f4f6fb;border-radius:22px;overflow:hidden;box-sizing:border-box;font:500 15px/1.45 Manrope,system-ui}
#dm138[open]{display:grid;grid-template-columns:minmax(220px,31%) minmax(0,1fr)}
#dm138 .rail,#dm138 .thread{min-height:0;min-width:0;display:flex;flex-direction:column}
#dm138 .rail{background:#142237;border-right:1px solid #2a3b52;padding:20px 12px}
#dm138 h2{font:800 24px system-ui;margin:0 6px 18px}
#dm138 button{cursor:pointer;border:0;background:transparent;color:#bbcbe0;padding:9px;border-radius:12px;font:600 14px system-ui;display:flex;align-items:center;justify-content:center;gap:8px}
#dm138 button:hover,#dm138 .chosen{background:#263b55;color:#fff}
#dm138 .entries{overflow:auto;margin-top:14px}
#dm138 .entries button{width:100%;justify-content:flex-start;text-align:left;padding:12px 9px;gap:12px}
#dm138 .pic{display:grid;place-items:center;width:42px;height:42px;flex:none;border-radius:50%;background:linear-gradient(135deg,#456e98,#324562);color:white;font:700 18px system-ui;overflow:hidden}
#dm138 .pic img{height:100%;width:100%;object-fit:cover}
#dm138 .who{min-width:0;flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:#f2f6ff;font-weight:700}
#dm138 small{color:#99adc6;font:500 12px/1.6 system-ui;display:block}
#dm138 .bar,#dm138 form{display:flex;align-items:center;gap:8px}
#dm138 .bar{padding:14px 18px;border-bottom:1px solid #293b52;flex-wrap:wrap}
#dm138 .bar:first-child{flex-wrap:nowrap}
#dm138 .bar:first-child button{color:#ff956c;background:#ff885610}
#dm138 .bar:first-child button:first-child,#dm138 .bar:first-child button:last-child{display:none}
#dm138 svg{width:21px;height:21px;flex:none}
#dm138 form{position:static;margin:0;background:#1d3048;border:1px solid #324860;border-radius:16px;padding:5px;box-shadow:none}
#dm138 input{min-width:0;flex:1;border:0;background:transparent;color:white;padding:9px;font:400 15px system-ui;outline:none}
#dm138 form:focus-within{border-color:#ff8856}
#dm138 .thread form{margin:12px 18px 18px}
#dm138 .thread form button,#dm138 .yes,.profile138 .writeDM{background:#ff8751;color:#1b1613;border-radius:12px;padding:10px}
#dm138 .thread{background:radial-gradient(ellipse at top left,#192d45,transparent 70%),#0e1929}
#dm138 main{display:flex;flex-direction:column;position:static;gap:8px;overflow:auto;flex:1;margin:0;padding:20px;width:auto;min-height:0}
#dm138 main:before{content:'';margin-top:auto}
#dm138 main>*{flex:none}#dm138 main button{align-self:center}
#dm138 p{margin:0;padding:10px 14px;color:#afc0d6;font-size:14px}
#dm138 p:empty{display:none}
#dm138 .bubble{padding:10px 14px 7px;max-width:80%;background:#253951;border-radius:17px 17px 17px 5px;align-self:flex-start;overflow-wrap:anywhere;white-space:pre-wrap}
#dm138 .mine{align-self:flex-end;background:#34577b;border-radius:17px 17px 5px 17px}
#dm138 .bubble small{font-size:11px;color:#c2d2e4;text-align:right;margin-top:3px}
#dm138 .media{position:relative;background:#081324;overflow:hidden}
#dm138 video{display:block;width:100%;max-height:35dvh;object-fit:contain}
#dm138 video+video{position:absolute;right:8px;bottom:8px;width:26%;border-radius:10px}
#dm138 .stop{background:#b43444;color:white}
#dm138:not(.talk) .thread>*{display:none}
#dm138:not(.talk) .thread{align-items:center;justify-content:center}
#dm138:not(.talk) .thread:before{content:'Выбери диалог';font:700 21px system-ui}
#dm138:not(.talk) .thread:after{content:'Или найди участника по @нику';color:#a4b5ca;margin-top:8px}
@media(max-width:880px){#dm138[open]{grid-template-columns:1fr}#dm138.talk .rail,#dm138:not(.talk) .thread{display:none}#dm138 .bar:first-child button:first-child{display:flex}}
@media(max-width:690px){header nav:has(#dmOpen:not([hidden])) button{min-width:0;flex:1 1 0;padding-inline:0}#dm138{position:fixed;inset:0 0 auto;height:calc(100dvh - 60px - env(safe-area-inset-bottom));margin:0;z-index:5;border:none;border-radius:0}#dm138 .bar{padding:12px 10px;gap:6px}#dm138 main{padding:12px}#dm138 .thread form{margin:8px 10px 12px}#dm138 input{font-size:16px}}
`)
const btn=el('button'),box=el('dialog')
btn.id='dmOpen';btn.setAttribute('aria-label','Чаты');btn.hidden=true;btn.title='Чаты'
btn.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h18v13H9l-6 4zM7 9h10M7 13h6"/></svg><span>Чаты</span>'
document.querySelector('header nav #me').before(btn)
box.id='dm138'
box.innerHTML='<div class="bar"><button hidden>‹ Назад</button><strong>Личные чаты</strong><button hidden>Аудио</button><button hidden>Видео</button><button aria-label="Закрыть">✕</button></div><div hidden class="media"><video autoplay playsinline></video><video autoplay muted playsinline></video></div><div class="bar" hidden></div><p></p><main></main><form><input required autocomplete="off" maxlength="2000"><button>Найти</button></form>'
document.head.append(css);document.body.append(box)
const [bar,media,controls,msg,list,form]=box.children,[back,title,audio,video,close]=bar.children,[remote,local]=media.children,[input,send]=form.children
const icon=(b,label,path)=>{
 b.title=label;b.setAttribute('aria-label',label)
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
}
icon(audio,'Аудио','M6 3H3v4a15 15 0 0 0 14 14h4v-5l-5-2-2 2a13 13 0 0 1-6-6l2-2-2-5Z')
icon(video,'Видео','M3 6h12v12H3z M15 10l6-4v12l-6-4')
icon(back,'Назад','M15 5l-7 7 7 7')
icon(send,'Отправить','M3 3l18 9-18 9 4-9z M7 12h14')
const rail=el('div'),thread=el('div'),entries=el('div'),search=el('form'),q=el('input'),lookup=el('button'),notice=el('p')
rail.className='rail';thread.className='thread';entries.className='entries'
q.placeholder='Найти по @нику';q.required=true
icon(lookup,'Найти','M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0 M15 15l6 6')
search.append(q,lookup);rail.append(el('h2','Чаты'),search,notice,entries)
thread.append(...box.children);box.append(rail,thread);document.querySelector('.layout').append(box)
title.className='who'
function face(peer){
 const p=s.people.get(peer),pic=el('span',(p?.nick||s.names.get(peer)||'…')[0].toUpperCase());pic.className='pic'
 if(p?.avatar?.startsWith('https://cdn.discordapp.com/'))pic.replaceChildren(Object.assign(el('img'),{src:p.avatar,alt:''}))
 return pic
}
function heading(){
 if(!room)return
 const peer=room.peer,n=s.names.get(peer)||'…'
 title.textContent=s.people.get(peer)?.nick||n;title.append(el('small','@'+n));bar.querySelector('.pic')?.remove();title.before(face(peer))
}
search.onsubmit=e=>{e.preventDefault();if(!call){notice.textContent='';find(q.value).catch(error)}}
document.querySelector('header').addEventListener('click',e=>{if(box.open&&e.target.closest('button:not(#dmOpen)')&&!e.target.closest('#dmOpen'))box.close()},true)
let s,room,stop,call,count,failed
const button=(t,fn)=>Object.assign(el('button',t),{onclick:fn})
const show=()=>{if(!box.open){if(typeof back138==='function')back138();document.querySelectorAll('main video,main audio').forEach(v=>v.pause());box.show();btn.setAttribute('aria-current','page');window.scrollTo(0,0)}}
const error=()=>(room?msg:notice).textContent='Не удалось подключиться. Проверь доступ к чатам и сеть.'
function leave(){box.classList.remove("talk");stop?.();stop=null;room=null;list.replaceChildren();input.value='';msg.textContent=''}
function home(){
 leave();back.hidden=audio.hidden=video.hidden=true;title.textContent='Личные чаты';input.placeholder='@ник Discord';show();draw()
}
function unread(d){return d.by!==s.uid&&d.at?.toMillis()>Number(localStorage.getItem(s.uid+d.id)||0)}
function draw(){
 let rows=[...s.rooms].sort((a,b)=>(b.at?.toMillis()||0)-(a.at?.toMillis()||0))
 btn.classList.toggle('unreadDM',rows.some(unread))
 if(!box.open)return
 entries.replaceChildren(...rows.map(d=>{
 const b=button('',()=>openRoom(d)),name=s.names.get(d.peer)||'…',label=el('span',s.people.get(d.peer)?.nick||name)
 label.className='who';label.append(el('small','@'+name));b.append(face(d.peer),label)
 if(room?.id===d.id)b.className='chosen'
 if(unread(d))b.append(el('span','🟠'))
 return b
 }))
 if(!rows.length&&!notice.textContent)entries.append(el('p','Пока нет диалогов. Найди участника по нику Discord.'))
 if(failed)error()
}
function openRoom(d){
 if(call)return
 leave();room=d;count=25;back.hidden=audio.hidden=video.hidden=false
 title.textContent='@'+(s.names.get(d.peer)||'…');box.classList.add('talk');heading();draw();input.placeholder='Сообщение';show();listen()
}
function listen(){
 stop?.()
 const {f,uid}=s,d=room
 stop=f.onSnapshot(f.query(f.collection(d.ref,'messages'),f.orderBy('at','desc'),f.limit(count)),snap=>{
 if(room!==d)return
 let h=list.restore;list.restore=null
 list.replaceChildren()
 if(snap.size===count)list.append(button('Показать ещё',()=>{count+=25;list.restore=list.scrollHeight-list.scrollTop;listen()}))
 for(let item of snap.docs.reverse()){
 const m=item.data(),b=el('div',m.text);b.className='bubble'+(m.by===uid?' mine':'')
 b.append(el('small',m.at?.toDate().toLocaleString('ru',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})||'…'));list.append(b)
 }
 list.scrollTop=list.scrollHeight-(h||0)
 let last=snap.docs[0]?.data().at
 if(last&&!document.hidden){localStorage.setItem(uid+d.id,last.toMillis());draw()}
 },error)
}
let searchId=0
async function find(name){
 const x=s,seq=++searchId,key=name.trim().replace(/^@/,'').trim().toLowerCase()
 if(!/^[a-z0-9._]{2,32}$/.test(key)){notice.textContent='Введи точный @ник Discord, а не имя профиля.';return}
 if(key==='kapi'){notice.textContent='Капи отвечает в обсуждениях по @kapi. Личного чата с ним пока нет.';return}
 if(key===user.username?.toLowerCase()){notice.textContent='Это твой профиль';return}
 notice.textContent='Ищу @'+key+'…'
 const active=()=>s===x&&seq===searchId&&box.open&&!call
 try{
 await x.ready
 if(!active())return
 const {f,db,uid}=x
 const response=await fetch(worker+'/notifications',{method:'POST',headers:{Authorization:'Bearer '+user.idToken,'Content-Type':'application/json'},body:JSON.stringify({action:'chatLookup',name:key}),redirect:'error',signal:AbortSignal.timeout(15000)})
 if(!active())return
 let peer,person
 if(response.ok){
 const data=await response.json();peer=data.peer;person=data.person
 }else if(response.status===404){notice.textContent='@'+key+' не найден на сервере 138. Проверь точный ник Discord.';return}
 else{
 const result=await f.getDocs(f.query(f.collection(db,'chatPeople'),f.where('name','==',key),f.limit(2)))
 if(result.size!==1){notice.textContent=response.status===429?'Слишком много запросов. Попробуй через минуту.':'Поиск по серверу Discord пока недоступен. Проверь настройки Worker.';return}
 peer=result.docs[0].id;person=result.docs[0].data()
 }
 if(!active())return
 if(!/^discord_\d{15,21}$/.test(peer)||person?.name?.toLowerCase()!==key)throw Error()
 if(peer===uid){notice.textContent='Это твой профиль';return}
 const members=[uid,peer].sort(),id=members.join('_'),ref=f.doc(db,'dialogs',id)
 x.people.set(peer,person);x.names.set(peer,person.name)
 await f.setDoc(ref,{members},{merge:true})
 if(active()){notice.textContent=q.value='';openRoom({peer,id,ref})}
 }catch{if(active())notice.textContent='Поиск временно недоступен. Попробуй ещё раз.'}
}
form.onsubmit=async e=>{
 e.preventDefault();let t=input.value.trim(),d=room
 if(!t||send.disabled)return
 send.disabled=true;msg.textContent=''
 try{
 if(!d)return await find(t)
 const {f,db,uid}=s,w=f.writeBatch(db),m=f.doc(f.collection(d.ref,'messages'))
 w.set(m,{text:t,by:uid,at:f.serverTimestamp()});w.update(d.ref,{last:m.id,by:uid,at:f.serverTimestamp()})
 input.value='';await w.commit()
 }catch{if(room===d){error();if(!input.value)input.value=t}}finally{send.disabled=false}
}
btn.onclick=()=>{if(call)return;if(failed)s.retry=0;home()};back.onclick=home;close.onclick=()=>box.close()
box.onclose=()=>{searchId++;btn.removeAttribute("aria-current");q.value=notice.textContent="";finish();leave()}
function profile(){
 const card=document.querySelector('#person138 .profile138[data-mask-name]:not(.ghost138)')
 if(!s||!card||card.querySelector('.writeDM')||[user?.username,'kapi'].includes(card.dataset.maskName))return
 const b=button('Написать',()=>{if(s){home();find(card.dataset.maskName).catch(error)}});b.className='writeDM';card.append(b)
}
new MutationObserver(profile).observe(document.body,{childList:true,subtree:true})
function finish(note='',clear=true){
 const c=call;if(!c)return
 call=null;clearTimeout(c.timer);clearTimeout(c.lost)
 c.stream?.getTracks().forEach(t=>t.stop());c.pc?.close()
 remote.srcObject=local.srcObject=null;media.hidden=controls.hidden=true;controls.replaceChildren()
 back.hidden=audio.hidden=video.hidden=!room;msg.textContent=note
 const {f,db}=c.x
 if(clear)f.runTransaction(db,async tx=>{let r=await tx.get(c.d.ref);if(r.data()?.call?.id===c.id)tx.update(c.d.ref,{call:null})}).catch(()=>{})
}
function prepare(d,a){
 openRoom(d)
 const c=call={d,x:s,id:a.id,video:a.video,incoming:!!a.offer}
 back.hidden=audio.hidden=video.hidden=true;controls.hidden=false
 const hang=button('Завершить',()=>finish('Звонок завершён'));hang.className='stop';controls.replaceChildren(hang)
 c.timer=setTimeout(()=>{if(call===c)finish('Время ожидания истекло')},60000)
 if(c.incoming){
 msg.textContent=a.video?'Входящий видеозвонок':'Входящий аудиозвонок'
 const accept=button('Принять',()=>{accept.remove();connect(c,a)});accept.className='yes';controls.prepend(accept)
 }else connect(c,a)
}
async function connect(c,a){
 try{
 msg.textContent='Подключение…'
 const stream=await navigator.mediaDevices.getUserMedia({audio:true,video:c.video})
 if(call!==c){stream.getTracks().forEach(t=>t.stop());return}
 c.stream=stream;local.muted=true;local.srcObject=stream;media.hidden=!c.video
 const pc=c.pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]})
 pc.ontrack=e=>{if(call===c){remote.srcObject=e.streams[0];remote.play().catch(()=>{if(call===c)controls.prepend(button('Включить звук',()=>remote.play()))})}}
 pc.onconnectionstatechange=()=>{
 if(call!==c)return
 if(pc.connectionState==='connected'){clearTimeout(c.timer);clearTimeout(c.lost);msg.textContent='На связи'}
 if(pc.connectionState==='failed')finish('Не удалось соединиться')
 if(pc.connectionState==='disconnected')c.lost=setTimeout(()=>{if(call===c&&pc.connectionState==='disconnected')finish('Связь прервана')},10000)
 }
 for(const track of stream.getTracks()){
 pc.addTrack(track,stream)
 const name=track.kind==='audio'?'Микрофон':'Камера'
 const b=button(name+': вкл',()=>{track.enabled=!track.enabled;b.textContent=name+(track.enabled?': вкл':': выкл')});controls.prepend(b)
 }
 if(c.incoming)await pc.setRemoteDescription({type:'offer',sdp:a.offer})
 await pc.setLocalDescription(c.incoming?await pc.createAnswer():await pc.createOffer())
 if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{
 const end=()=>{clearTimeout(t);pc.onicegatheringstatechange=null;resolve()},t=setTimeout(end,5500)
 pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')end()}
 })
 if(call!==c)return
 const {f,db,uid}=c.x,sdp=pc.localDescription.sdp
 if(c.incoming)await f.runTransaction(db,async tx=>{
 const r=(await tx.get(c.d.ref)).data().call
 if(r?.id!==c.id||r.answer)throw Error()
 tx.update(c.d.ref,{'call.answer':sdp})
 })
 else{
 msg.textContent='Вызов…'
 await f.updateDoc(c.d.ref,{call:{id:c.id,from:uid,video:c.video,offer:sdp,answer:'',at:f.serverTimestamp()}})
 }
 }catch(e){if(call===c)finish(e.name==='NotAllowedError'?'Нужен доступ к микрофону и камере':'Звонок не удался. Проверь устройства и сеть.')}
}
audio.onclick=()=>prepare(room,{id:crypto.randomUUID(),video:false})
video.onclick=()=>prepare(room,{id:crypto.randomUUID(),video:true})
function signals(){
 const c=call
 if(c){
 let a=s.rooms.find(d=>d.id===c.d.id)?.call
 if(a?.id!==c.id){if(c.seen||c.incoming)finish('Звонок завершён',false);return}
 c.seen=true
 if(!c.incoming&&a.answer&&!c.answered){
 c.answered=true;c.pc.setRemoteDescription({type:'answer',sdp:a.answer}).catch(()=>{if(call===c)finish('Ошибка соединения')})
 }else if(c.incoming&&a.answer&&!c.pc)finish('Принято на другом устройстве',false)
 return
 }
 const d=s.rooms.find(({call:a})=>a&&a.from!==s.uid&&!a.answer&&a.at&&Math.abs(Date.now()-a.at.toMillis())<60000)
 if(d)prepare(d,d.call)
}
function reset(){
 s?.done?.()
 finish();s?.off?.();s=null;leave();box.close();btn.hidden=true;btn.classList.remove('unreadDM')
 document.querySelectorAll('.writeDM').forEach(b=>b.remove())
}
async function sync(){
 const uid=signed138()&&!banScreen138?user.sub:null
 if(!uid){if(s)reset();return}
 if(s?.uid===uid&&(!failed||(s.token===user.idToken&&Date.now()<s.retry)))return
 reset();failed=false
 const x=s={uid,token:user.idToken,rooms:[],people:new Map(),names:new Map()},p=user.snapshot
 x.ready=new Promise(resolve=>x.done=resolve);btn.hidden=false;profile()
 const fail=()=>{x.done();if(s===x){failed=true;x.retry=Date.now()+60000;finish('',false);leave();if(box.open)home()}}
 try{
 const {service}=await firebase138(),f=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js')
 if(x!==s)return
 if(service.currentUser?.uid!==uid)throw Error()
 const db=f.getFirestore(service.app);Object.assign(x,{f,db})
 await f.setDoc(f.doc(db,'chatPeople',uid),{name:p.username,nick:p.displayName,avatar:p.avatar})
 if(x!==s)return
 x.done();x.off=f.onSnapshot(f.query(f.collection(db,'dialogs'),f.where('members','array-contains',uid)),snap=>{
 if(x!==s)return
 x.rooms=snap.docs.map(r=>({...r.data(),id:r.id,ref:r.ref,peer:r.data().members.find(m=>m!==uid)}))
 for(let {peer} of x.rooms)if(!x.names.has(peer)){
 x.names.set(peer,'…');f.getDoc(f.doc(db,'chatPeople',peer)).then(r=>{
 if(s!==x)return
 x.names.set(peer,r.data()?.name||'Участник');x.people.set(peer,r.data());if(room?.peer===peer)heading();draw()
 }).catch(error)
 }
 draw();signals()
 },fail)
 }catch{fail()}
}
addEventListener('pagehide',reset);setInterval(sync,1500);sync()
})()
