;(()=>{
const el=(tag,t='')=>Object.assign(document.createElement(tag),{textContent:t})
const css=el('style',`
#dmOpen{position:relative}#dmOpen[hidden],#dm138 [hidden]{display:none!important}
#dmOpen.unreadDM:after{content:'';position:absolute;top:4px;left:25px;background:#ff8152;width:10px;height:10px;border-radius:50%}
#dm138{margin:auto;width:min(95vw,550px);height:min(86dvh,680px);border:1px solid #344c67;background:#111f32;color:white;border-radius:22px;padding:16px;box-sizing:border-box;font:500 15px/1.45 Manrope,system-ui}
#dm138[open]{display:flex;flex-direction:column;gap:12px}#dm138::backdrop{background:#050d1bc9}
#dm138 :is(form,.bar){display:flex;align-items:center;gap:7px}
#dm138 strong{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:17px}
#dm138 button,.profile138 .writeDM{cursor:pointer;padding:10px;border:0;border-radius:13px;background:#243953;color:white;font:600 14px system-ui}
#dm138 button:hover{background:#365477}#dm138 form button,#dm138 .yes,.profile138 .writeDM{background:#ff8856;color:#201510}
#dm138 input{min-width:0;flex:1;border-radius:12px;padding:12px;border:1px solid #425775;background:#0b1727;color:white;font-size:16px}
#dm138 main{display:flex;flex-direction:column;position:static;gap:9px;overflow:auto;flex:1;margin:0;padding:4px;width:auto;min-height:0}
#dm138 main>*{flex:none}#dm138 main button{text-align:left;padding:15px}
#dm138 p{margin:0;color:#bdcce1;font-size:14px}
#dm138 .bubble{padding:10px 14px;max-width:82%;background:#253952;border-radius:16px 16px 16px 3px;align-self:flex-start;overflow-wrap:anywhere;white-space:pre-wrap}
#dm138 .mine{align-self:flex-end;background:#843c25;border-radius:16px 16px 3px 16px}
#dm138 small{font-size:11px;opacity:.75;display:block;text-align:right}
#dm138 .media{position:relative;background:#081324;border-radius:15px;overflow:hidden}
#dm138 video{display:block;width:100%;max-height:35dvh;object-fit:contain}
#dm138 video+video{position:absolute;right:8px;bottom:8px;width:26%;border-radius:10px}
#dm138 .stop{background:#b43444}#dm138 .bar{flex-wrap:wrap}
@media(max-width:760px){header nav:has(#dmOpen:not([hidden])) button{min-width:0;flex:1 1 0;padding-inline:0}#dm138{padding:11px}#dm138>.bar:first-child strong{order:-1;flex:0 0 100%}#dm138>.bar:first-child button:last-child{margin-left:auto}}
`)
const btn=el('button'),box=el('dialog')
btn.id='dmOpen';btn.hidden=true;btn.title='Чаты'
btn.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h18v13H9l-6 4zM7 9h10M7 13h6"/></svg><span>Чаты</span>'
document.querySelector('header nav #me').before(btn)
box.id='dm138'
box.innerHTML='<div class="bar"><button hidden>‹ Назад</button><strong>Личные чаты</strong><button hidden>Аудио</button><button hidden>Видео</button><button aria-label="Закрыть">✕</button></div><div hidden class="media"><video autoplay playsinline></video><video autoplay muted playsinline></video></div><div class="bar" hidden></div><p></p><main></main><form><input required autocomplete="off" maxlength="2000"><button>Найти</button></form>'
document.head.append(css);document.body.append(box)
const [bar,media,controls,msg,list,form]=box.children,[back,title,audio,video,close]=bar.children,[remote,local]=media.children,[input,send]=form.children
let s,room,stop,call,count,failed
const button=(t,fn)=>Object.assign(el('button',t),{onclick:fn})
const show=()=>{if(!box.open)box.showModal()}
const error=()=>msg.textContent='Не удалось подключиться. Проверь доступ к чатам и сеть.'
function leave(){stop?.();stop=null;room=null;list.replaceChildren();input.value='';msg.textContent=''}
function home(){
 leave();back.hidden=audio.hidden=video.hidden=true;title.textContent='Личные чаты';input.placeholder='@ник Discord';send.textContent='Найти';show();draw()
}
function unread(d){return d.by!==s.uid&&d.at?.toMillis()>Number(localStorage.getItem(s.uid+d.id)||0)}
function draw(){
 let rows=[...s.rooms].sort((a,b)=>(b.at?.toMillis()||0)-(a.at?.toMillis()||0))
 btn.classList.toggle('unreadDM',rows.some(unread))
 if(room||!box.open)return
 list.replaceChildren(...rows.map(d=>button((unread(d)?'🟠 ':'')+'@'+(s.names.get(d.peer)||'…'),()=>openRoom(d))))
 if(!rows.length)list.append(el('p','Здесь появятся диалоги. Введи ник участника, чтобы начать.'))
 if(failed)error()
}
function openRoom(d){
 if(call&&call.d.id!==d.id)return
 leave();room=d;count=25;back.hidden=audio.hidden=video.hidden=false
 title.textContent='@'+(s.names.get(d.peer)||'…');send.textContent='Отправить';input.placeholder='Сообщение';show();listen()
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
async function find(name){
 const x=s,{f,db,uid}=x
 const result=await f.getDocs(f.query(f.collection(db,'chatPeople'),f.where('name','==',name.trim().replace(/^@/,'').toLowerCase()),f.limit(2)))
 if(s!==x||!box.open||room)return
 if(result.size!==1){msg.textContent='Не удалось найти участника. Ему нужно войти на обновлённый сайт.';return}
 const peer=result.docs[0].id
 if(peer===uid){msg.textContent='Это твой профиль';return}
 const members=[uid,peer].sort(),id=members.join('_'),ref=f.doc(db,'dialogs',id)
 x.names.set(peer,result.docs[0].data().name)
 await f.setDoc(ref,{members},{merge:true})
 if(s===x&&box.open&&!room)openRoom({peer,id,ref})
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
btn.onclick=()=>{if(failed)s.retry=0;home()};back.onclick=home;close.onclick=()=>box.close()
box.onclose=()=>{finish();leave()}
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
 finish();s?.off?.();s=null;leave();box.close();btn.hidden=true;btn.classList.remove('unreadDM')
 document.querySelectorAll('.writeDM').forEach(b=>b.remove())
}
async function sync(){
 const uid=signed138()&&!banScreen138?user.sub:null
 if(!uid){if(s)reset();return}
 if(s?.uid===uid&&(!failed||(s.token===user.idToken&&Date.now()<s.retry)))return
 reset();failed=false
 const x=s={uid,token:user.idToken,rooms:[],names:new Map()},p=user.snapshot
 btn.hidden=false;profile()
 const fail=()=>{if(s===x){failed=true;x.retry=Date.now()+60000;finish('',false);leave();if(box.open)home()}}
 try{
 const {service}=await firebase138(),f=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js')
 if(x!==s)return
 if(service.currentUser?.uid!==uid)throw Error()
 const db=f.getFirestore(service.app);Object.assign(x,{f,db})
 await f.setDoc(f.doc(db,'chatPeople',uid),{name:p.username,nick:p.displayName,avatar:p.avatar})
 if(x!==s)return
 x.off=f.onSnapshot(f.query(f.collection(db,'dialogs'),f.where('members','array-contains',uid)),snap=>{
 if(x!==s)return
 x.rooms=snap.docs.map(r=>({...r.data(),id:r.id,ref:r.ref,peer:r.data().members.find(m=>m!==uid)}))
 for(let {peer} of x.rooms)if(!x.names.has(peer)){
 x.names.set(peer,'…');f.getDoc(f.doc(db,'chatPeople',peer)).then(r=>{
 if(s!==x)return
 x.names.set(peer,r.data()?.name||'Участник');if(room?.peer===peer)title.textContent='@'+x.names.get(peer);draw()
 }).catch(error)
 }
 draw();signals()
 },fail)
 }catch{fail()}
}
addEventListener('pagehide',reset);setInterval(sync,1500);sync()
})()
