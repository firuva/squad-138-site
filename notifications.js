(()=>{
const nav=document.querySelector('header nav')
const bell=document.createElement('button')
bell.id='bell138';bell.hidden=true;bell.title='Уведомления'
bell.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 9a6 6 0 0 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8M10 21q2 2 4 0"/></svg><span>Уведомления</span><em hidden></em>'
nav.querySelector('#me').before(bell)
const style=document.createElement('style')
style.textContent=`
#bell138{position:relative}#bell138[hidden],#bell138 em[hidden]{display:none!important}
#bell138 em{background:#ff8756;color:#172030;font:800 11px system-ui;min-width:18px;line-height:18px;border-radius:12px;text-align:center;position:absolute;top:2px;left:25px;padding:0 3px}
#alerts138{width:min(94vw,470px);max-height:82dvh;padding:18px;border:1px solid #405069;border-radius:20px;color:white;background:#122034;overflow:auto}
#alerts138::backdrop{background:#070f1dae}
#alerts138 header{display:flex;position:static;height:auto;padding:0;flex-direction:row;align-items:center;justify-content:space-between;margin:0 0 14px}
#alerts138 h2{font-size:20px;margin:0}
#alerts138 button{color:#ffae87;padding:8px;border-radius:10px;font-size:14px}
#alerts138 .push138{width:100%;background:#273b54;justify-content:center;color:#fff;padding:12px;margin-bottom:8px}
#alerts138 p{font-size:14px;color:#c0cfe2;line-height:1.5;white-space:normal}
#alerts138 .alert138,body>.toast138{display:flex;align-items:center;gap:12px;width:100%;text-align:left;font:500 14px/1.45 Manrope,system-ui;color:white;overflow-wrap:anywhere;padding:12px;border-radius:14px;white-space:normal}
#alerts138 .alert138.unread138{background:#203651;box-shadow:inset 3px 0 #ff8654;margin-bottom:4px}
.alert138 img,.toast138 img{width:40px;height:40px;border-radius:50%;object-fit:cover;flex:none}
.alert138 small,.toast138 small{display:block;color:#b8c9df;margin-top:3px}
body>.toast138{position:fixed;top:max(16px,env(safe-area-inset-top));right:16px;background:#1c3049;border:1px solid #577493;box-shadow:0 12px 42px #0007;width:min(360px,calc(100vw - 32px));z-index:10000}
@media(max-width:760px){header nav:has(#bell138:not([hidden])) button{width:16.666%}#bell138 em{left:52%}}
`
document.head.append(style)
const panel=document.createElement('dialog')
panel.id='alerts138'
panel.innerHTML='<header><h2>Уведомления</h2><button aria-label="Закрыть">✕</button></header><button class="push138">Включить push на этом устройстве</button><p role="status"></p><button class="mark138">Прочитать все</button><div></div>'
document.body.append(panel)
const push=panel.querySelector('.push138'),mark=panel.querySelector('.mark138'),msg=panel.querySelector('p'),list=panel.lastChild
panel.querySelector('header button').onclick=()=>panel.close()
const verbs={follow:'Новая подписка',like:'Лайк на вашем посте',comment:'Комментарий к вашему посту',reply:'Ответ на ваш комментарий',mention:'Упоминание вас'}
let session=null,rows=[],last=0,toast,loading=false,registered=false
const supported='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window
const key='138:pushOwner'
const enabled=()=>localStorage.getItem(key)===session
async function api(data,u=user){
 if(!u)throw Error()
 const r=await fetch(worker+'/notifications',{method:'POST',headers:{Authorization:'Bearer '+u.idToken,'Content-Type':'application/json'},body:JSON.stringify(data),redirect:'error',signal:AbortSignal.timeout(15000)})
 if(!r.ok)throw Error()
 return r.json()
}
function label(){
 push.textContent=enabled()?'Отключить push на этом устройстве':'Включить push на этом устройстве'
 push.hidden=!supported
 if(!supported)msg.textContent='Браузер не поддерживает push. На iPhone добавь сайт на экран «Домой» и открой его оттуда.'
}
async function disable(u){
 localStorage.removeItem(key)
 const reg=await navigator.serviceWorker.getRegistration('./')
 if(!reg||reg.scope!==new URL('./',location.href).href)return
 const sub=await reg.pushManager.getSubscription()
 if(sub){await sub.unsubscribe();await api({action:'off',endpoint:sub.endpoint},u).catch(()=>{})}
}
push.onclick=async()=>{
 const id=session
 push.disabled=true;msg.textContent=''
 try{
 if(enabled()){await disable(user);msg.textContent='Push отключены.';return}
 const perm=await Notification.requestPermission()
 if(perm!=='granted'){msg.textContent='Разреши уведомления в настройках браузера для этого сайта.';return}
 const {key:publicKey}=await api({action:'key'})
 const reg=await navigator.serviceWorker.register('./push138.js',{scope:'./'})
 await navigator.serviceWorker.ready
 if(session!==id)return
 const bytes=Uint8Array.from(atob(publicKey.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
 const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes})
 try{await api({action:'on',sub:sub.toJSON()})}catch(e){await sub.unsubscribe();throw e}
 if(session!==id){await sub.unsubscribe();return}
 localStorage.setItem(key,id);msg.textContent='Push включены на этом устройстве.'
 }catch{msg.textContent='Не удалось изменить push. Проверь разрешение браузера и повтори.'}
 finally{label();push.disabled=false}
}
function item(row,isToast=false){
 const b=document.createElement('button'),img=new Image(),text=document.createElement('div'),name=document.createElement('b'),time=document.createElement('small')
 b.className=isToast?'toast138':'alert138'+(row.seen?'':' unread138')
 img.alt='';img.src=row.person.avatar?.startsWith('https://cdn.discordapp.com/')?row.person.avatar:'138.svg'
 img.onerror=()=>{img.onerror=null;img.src='138.svg'}
 name.textContent=row.person.displayName
 time.textContent='@'+row.person.username+' · '+new Date(row.ts).toLocaleString('ru',{dateStyle:'short',timeStyle:'short'})
 text.append(name,document.createElement('br'),verbs[row.kind],time);b.append(img,text)
 b.onclick=async()=>{
 if(!session)return
 if(isToast)b.remove()
 panel.close()
 api({action:'seen',id:row.id,until:row.ts}).then(refresh).catch(()=>{})
 if(row.post){
 back138();filtered=false;applyFeed()
 const post=[...wall.querySelectorAll(':scope > article')].find(a=>a.record?.name.endsWith('/'+row.post))
 if(post){if(['comment','reply','mention'].includes(row.kind))post.querySelector('.thread138[aria-expanded=false]')?.click();post.scrollIntoView({block:'center'});return}
 }
 openPanel(true,row.person)
 }
 return b
}
function paint(){
 const n=rows.filter(r=>!r.seen).length
 bell.lastChild.textContent=n;bell.lastChild.hidden=!n;bell.setAttribute('aria-label','Уведомления: '+n)
 mark.hidden=!n;list.replaceChildren(...rows.map(r=>item(r)))
 if(!rows.length){const empty=document.createElement('p');empty.textContent='Пока нет уведомлений';list.append(empty)}
}
async function refresh(){
 if(!session||loading||document.hidden||!signed138()||banScreen138)return
 const id=session
 loading=true
 try{
 const data=await api({action:'list',register:!registered})
 if(id!==session)return
 registered=true
 rows=data.rows
 const fresh=rows.find(r=>!r.seen&&r.ts>last)
 if(last&&fresh&&!panel.open){
 toast?.remove();toast=item(fresh,true);document.body.append(toast)
 const t=toast;setTimeout(()=>t.remove(),6500)
 }
 last=Math.max(last,rows[0]?.ts||data.now)
 if(msg.dataset.failed){msg.textContent='';delete msg.dataset.failed}
 paint()
 }catch{if(id===session){msg.dataset.failed='1';msg.textContent='Уведомления пока недоступны. Повторим автоматически.'}}
 finally{loading=false}
}
function open(){
 if(!session||banScreen138)return
 if(!panel.open)panel.showModal()
 label();refresh()
}
mark.onclick=async()=>{try{await api({action:'seen',until:rows[0]?.ts||0});await refresh()}catch{msg.textContent='Не удалось отметить прочитанными.'}}
bell.onclick=open
window.notifyEvent138=(data,u)=>api({action:'event',...data},u).catch(()=>{})
window.notifyLogout138=u=>{if(supported&&enabled())disable(u).catch(()=>{})}
function update(){
 const id=user?.sub||null
 if(id===session)return
 session=id;last=0;registered=false;rows=[];toast?.remove();panel.close();bell.hidden=!id;paint()
 if(!id)return
 if(supported&&localStorage.getItem(key)&&!enabled())disable(null).catch(()=>{})
 refresh()
 if(location.hash==='#notifications'){history.replaceState(null,'',location.pathname+location.search);open()}
}
window.notifyUpdate138=update
update()
setInterval(refresh,30000)
document.addEventListener('visibilitychange',refresh)
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data==='openInbox138')open();if(e.data==='inbox138')refresh()})
})()
