const root='https://firestore.googleapis.com/v1/projects/server-934a3/databases/(default)/documents/'
const layout=document.querySelector('.layout')
layout.innerHTML=`<header><a class="logo" href="./" aria-label="138"><svg viewBox="0 0 149 50" width="126" aria-label="138"><g fill="currentColor" transform="translate(10 1) skewX(-11)"><path d="M0 9 16 0H30V48H14V16L0 23Z"/><path d="M35 0H70L77 7V19L71 24 77 29V41L70 48H34V36H61V29H43V19H61V12H35Z"/><path fill-rule="evenodd" d="M88 0H116L123 7V19L117 24 123 29V41L116 48H88L81 41V29L87 24 81 19V7ZM96 11V19H108V11ZM96 29V37H108V29Z"/><path fill="#ff602c" d="M128 35H141V48H128Z"/></g></svg></a>
<nav><button class="active" id="home" aria-label="Стена"><i class="icon-panels-top-left"></i><span>Стена</span></button>
<button id="me" aria-label="Профиль"><i class="icon-user-round"></i><span>Профиль</span></button>
<button id="about" aria-label="О скваде"><i class="icon-users"></i><span>О скваде</span></button></nav>
<button class="primary new" id="write"><i class="icon-plus"></i>Новый пост</button>
<footer><div class="row"><i class="icon-gamepad-2"></i><small id="badge">Гость</small></div></footer></header>
<main><div class="walltitle"><h1>Стена</h1><button id="reload">Обновить</button></div>
<section id="welcome"><small>DISCORD / 138</small><h2>Свои на связи</h2><p>Заходи в голосовой, собирай пати<br>и делись моментами со сквадом.</p></section>
<section id="auth"></section><div class="walltitle"><b>Публикации</b><small>Сначала новые</small></div><div id="wall" aria-live="polite"></div></main>
<aside><h2>Мой профиль</h2><section id="identity"></section><h2>О скваде</h2><section class="aboutcard"><b>138 / Discord</b><p>Здесь собираемся поиграть, послушать музыку и просто поболтать.</p><small>Стену видят все. Писать могут участники сервера 138.</small></section><a href="?demo">Демо сайта ↗</a></aside>`
const by=id=>document.getElementById(id)
const dialog=document.querySelector('dialog')
function showProfile(target){
 target.replaceChildren()
 const row=document.createElement('div');row.className='row'
 if(user?.avatar?.startsWith('https://cdn.discordapp.com/avatars/')){
 const img=document.createElement('img');img.className='ava';img.src=user.avatar;row.append(img)
 }else row.innerHTML='<i class="icon-user-round"></i>'
 const title=document.createElement('b');title.textContent=user?user.displayName:'Гость';row.append(title)
 const note=document.createElement('small');note.textContent=user?'@'+user.username:'Войди через Discord, чтобы писать на стене.'
 target.append(row,note)
}
function openPanel(profile){
 dialog.replaceChildren(btn('Закрыть',()=>dialog.close()))
 const panel=document.createElement('section')
 if(profile)showProfile(panel);else panel.append(document.querySelector('.aboutcard').cloneNode(true))
 dialog.append(panel);dialog.showModal()
}
by('about').onclick=()=>openPanel(false)
by('me').onclick=()=>openPanel(true)
by('home').onclick=()=>window.scrollTo({top:0,behavior:'smooth'})
by('write').onclick=()=>{const el=auth.querySelector('textarea')||auth.querySelector('button');el.focus();if(!user)el.click()}
by('reload').onclick=()=>{wall.replaceChildren();load(wall,'publicPosts')}
function btn(label,fn){
 const el=document.createElement('button')
 el.className='link';el.textContent=label;el.onclick=fn
 return el
}
async function load(box,path,token=''){
 const status=document.createElement('p')
 status.textContent='Загрузка…';box.append(status)
 const query=new URLSearchParams({pageSize:'20',orderBy:'createdAt desc'})
 if(token)query.set('pageToken',token)
 try{
 const res=await fetch(root+path+'?'+query.toString().replaceAll('+','%20'))
 if(!res.ok)throw Error(String(res.status))
 const data=await res.json()
 const fragment=document.createDocumentFragment()
 for(const post of data.documents||[]){
 const f=post.fields, item=document.createElement('article')
 const name=document.createElement('b'),info=document.createElement('small'),body=document.createElement('p')
 name.textContent=f.displayName.stringValue
 info.textContent=' @'+f.username.stringValue+' · '+new Date(f.createdAt.timestampValue).toLocaleString('ru')
 body.textContent=f.text.stringValue;body.style.whiteSpace='pre-wrap'
 if(f.avatar?.stringValue?.startsWith('https://cdn.discordapp.com/avatars/')){const img=document.createElement('img');img.className='ava';img.src=f.avatar.stringValue;item.append(img)}
 item.append(name,info,body)
 if(path==='publicPosts'){
 const replies=document.createElement('div')
 const button=btn('Комментарии',()=>{button.remove();if(user)composer(replies,path+'/'+encodeURIComponent(post.name.split('/').pop())+'/comments');load(replies,path+'/'+encodeURIComponent(post.name.split('/').pop())+'/comments')})
 item.append(button,replies)
 }
 fragment.append(item)
 }
 if(data.nextPageToken){
 const more=btn('Показать ещё',()=>{more.remove();load(box,path,data.nextPageToken)})
 fragment.append(more)
 }else if(!token&&!data.documents?.length){const empty=document.createElement('div');empty.className='empty';empty.innerHTML=path==='publicPosts'?'<i class="icon-message-circle"></i><br>Публикаций пока нет.':'Комментариев пока нет.';fragment.append(empty)}
 status.replaceWith(fragment)
 }catch(e){
 status.textContent=e.message==='403'?'Гостевой доступ к ленте пока закрыт.':'Не удалось загрузить записи.'
 const retry=btn('Повторить',()=>{status.remove();load(box,path,token)})
 status.append(retry)
 }
}
const auth=document.querySelector('#auth'), wall=document.querySelector('#wall')
const worker='https://squad138-auth.sk2963sksk.workers.dev'
let user=null,popup=null
const sessionKey='squad138:firebase:v1'
function clearSession(){
 user=null
 try{sessionStorage.removeItem(sessionKey)}catch{}
}
function decodeSession(idToken){
 const raw=idToken.split('.')[1].replaceAll('-','+').replaceAll('_','/')
 const claims=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(raw),c=>c.charCodeAt(0))))
 if(!Number.isFinite(claims.exp)||!Number.isFinite(claims.memberUntil)||
    Math.min(claims.exp*1000,claims.memberUntil)<=Date.now()||
    claims.guildId!=='1571680199014219918'||typeof claims.username!=='string')throw Error()
 return {...claims,idToken}
}
try{
 const cached=sessionStorage.getItem(sessionKey)
 if(cached)user=decodeSession(cached)
}catch{clearSession()}
function render(){
 auth.replaceChildren()
 showProfile(by('identity'))
 if(user){const who=document.createElement('span');who.className='who';who.textContent=user.displayName;auth.append(who)}
 document.querySelector('#badge').textContent=user?'@'+user.username:'Гость'
 if(user){
 auth.append(btn('Выйти',()=>{clearSession();render()}))
 composer(auth,'publicPosts')
 }else auth.append(btn('Войти через Discord',()=>{
 popup=window.open(worker+'/login','_blank','popup,width=520,height=730')
 if(!popup)auth.append('Разреши всплывающие окна для входа.')
 }))
 if(!user)auth.querySelector('button').className='primary'
 wall.replaceChildren();load(wall,'publicPosts')
}
window.addEventListener('message',async e=>{
 if(!popup||e.source!==popup||e.origin!==worker||typeof e.data?.squad138!=='string')return
 popup=null
 try{
 const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=AIzaSyBn03wqvx5SC1OnT2THhjDwLWlkJgpaDk8',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:e.data.squad138,returnSecureToken:true})})
 if(!r.ok)throw Error()
 const {idToken}=await r.json()
 user=decodeSession(idToken)
 try{sessionStorage.setItem(sessionKey,idToken)}catch{}
 render()
 }catch{auth.append('Не удалось войти в Firebase. Повтори вход.')}
})
function composer(box,path){
 const form=document.createElement('form'),area=document.createElement('textarea'),msg=document.createElement('small')
 form.style.cssText='display:grid;margin-top:14px;grid-template-columns:minmax(0,1fr)'
 area.style.cssText='width:100%;padding:12px;background:#101010;border-radius:12px'
 area.maxLength=path==='publicPosts'?2000:500
 area.placeholder=path==='publicPosts'?'Что нового?':'Твой комментарий'
 const submit=btn('Опубликовать',null)
 submit.className="primary";form.append(area,submit,msg);box.append(form)
 form.onsubmit=async ev=>{
 ev.preventDefault()
 if(!area.value.trim()||submit.disabled)return
 if(!user||Date.now()>=user.memberUntil){msg.textContent='Войди заново для проверки членства. Скопируй текст перед выходом.';return}
 submit.disabled=true
 try{
 const fields={text:{stringValue:area.value.trim()}}
 for(const k of ['username','displayName','avatar'])fields[k]={stringValue:user[k]}
 const name=root.split('/v1/')[1]+path+'/'+crypto.randomUUID()
 const res=await fetch(root.slice(0,-1)+':commit',{method:'POST',headers:{Authorization:'Bearer '+user.idToken,'Content-Type':'application/json'},body:JSON.stringify({writes:[{update:{name,fields},currentDocument:{exists:false},updateTransforms:[{fieldPath:'createdAt',setToServerValue:'REQUEST_TIME'}]}]})})
 if(!res.ok)throw Error(String(res.status))
 area.value=''
 if(box===auth){wall.replaceChildren();load(wall,path)}
 else{box.replaceChildren();composer(box,path);load(box,path)}
 }catch(e){msg.textContent=e.message==='403'?'Firestore отклонил запись (403). Текст сохранён в форме. Проверь правила и ограничения публикации.':'Не удалось опубликовать. Проверь соединение.'}
 finally{submit.disabled=false}
 }
}
render()
