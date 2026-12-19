const root='https://firestore.googleapis.com/v1/projects/server-934a3/databases/(default)/documents/'
const layout=document.querySelector('.layout')
layout.innerHTML=`<header><a class="logo" href="./" aria-label="138"><svg viewBox="0 0 149 50" width="126" aria-label="138"><g fill="currentColor" transform="translate(10 1) skewX(-11)"><path d="M0 9 16 0H30V48H14V16L0 23Z"/><path d="M35 0H70L77 7V19L71 24 77 29V41L70 48H34V36H61V29H43V19H61V12H35Z"/><path fill-rule="evenodd" d="M88 0H116L123 7V19L117 24 123 29V41L116 48H88L81 41V29L87 24 81 19V7ZM96 11V19H108V11ZM96 29V37H108V29Z"/><path fill="#ff602c" d="M128 35H141V48H128Z"/></g></svg></a>
<div id="online138" hidden title="Активны за последние 90 секунд"></div><nav><button class="active" id="home" aria-label="Стена"><i class="icon-panels-top-left"></i><span>Стена</span></button>
<button id="videos" aria-label="Видео"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="4"/><path d="M10 9v6l5-3z"/></svg><span>Видео</span></button>
<button id="me" aria-label="Профиль"><i class="icon-user-round"></i><span>Профиль</span></button>
<button id="about" aria-label="О скваде"><i class="icon-users"></i><span>О скваде</span></button></nav>
<button class="primary new" id="write"><i class="icon-plus"></i>Новый пост</button>
<footer><div class="row"><i class="icon-gamepad-2"></i><small id="badge">Гость</small></div></footer></header>
<main><div class="walltitle"><h1>Стена</h1><button id="reload">Обновить</button></div>
<section id="welcome"><small>DISCORD / 138</small><h2>С Новым годом!</h2><p>Собирай пати, заходи в голосовой.<br>Встречаем 2027 вместе!</p><div id="join138" hidden><a href="https://discord.gg/nDbmAqg73c" target="_blank" rel="noopener noreferrer">Присоединиться в Discord ↗</a><p>После вступления вернись сюда и войди на сайт.</p></div></section>
<section id="auth"></section><div class="walltitle"><b>Публикации</b><small>Сначала новые</small></div><div id="wall" aria-live="polite"></div></main>
<aside><h2>Мой профиль</h2><section id="identity"></section></aside><template id="aboutContent138"><section class="aboutcard"><b>Как появился 138</b><p>Всё началось больше года назад со Stream Position. Мы мечтали о сервере, где заходишь в голосовой на пять минут, а остаёшься на весь вечер. Просто потому, что вокруг свои.</p><p>Сейчас в Stream Position тихо, но с этой идеей мы не расстались. Долго, шаг за шагом, мы обустраивали новый дом для сквада.</p><p><strong>29 ноября 2026 года</strong> мы открыли сервер 138.</p></section></template>`
const by=id=>document.getElementById(id)
const dialog=document.querySelector('dialog')
let verified138=new Set()
function badge138(el,name,member=el.dataset.member==='yes'){
 el.dataset.member=member?'yes':'no'
 el.querySelector('.member138')?.remove()
 if(!name)return
 el.style.columnGap="0px";el.dataset.verify=name
 el.querySelector('svg')?.remove()
 if(el.dataset.botVerified==="yes" || verified138.has('@'+name))el.insertAdjacentHTML('beforeend','<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Верифицирован" width="18" height="18" viewBox="0 0 24 24" style="vertical-align:-.17em;margin-left:4px;flex:none;display:inline-block"><title>Верифицирован в 138</title><path fill="#ff602c" d="M12 0 15 2.4 19 2.3 20 6 23.5 8 22 12 23.5 16 20 18 19 21.7 15 21.6 12 24 9 21.6 5 21.7 4 18 .5 16 2 12 .5 8 4 6 5 2.3 9 2.4Z"/><path fill="none" stroke="#111" stroke-width="3" d="m6.6 11.8 3.6 3.6 7.5-7.5"/></svg>')
 if(member)el.insertAdjacentHTML('beforeend','<svg class="member138" role="img" aria-label="Участник Discord-сервера 138" width="32" height="18" viewBox="0 0 32 18" style="vertical-align:-.18em;display:inline-block;margin-left:4px;flex:none"><title>Участник Discord-сервера 138</title><rect x=".5" y=".5" width="31" height="17" rx="6" fill="#23365b" stroke="#789cff"/><g transform="translate(5.8 4.5) skewX(-10)" fill="#b8d5ff" fill-rule="evenodd"><path d="M0 2L3 0H5V9H2.3V3L0 4ZM7 0H13L14 1V3.5L13 4.5L14 5.5V8L13 9H7V7H11.5V5.5H8V3.5H11.5V2H7ZM17 0H22L23 1V3.5L22 4.5L23 5.5V8L22 9H17L16 8V5.5L17 4.5L16 3.5V1ZM18.5 2V3.5H20.5V2ZM18.5 5.5V7H20.5V5.5Z"/></g></svg>')
}
async function verification138(){
 try{
 const r=await window.siteFetch138(root+'verifedusers/username',{cache:'no-store'})
 const fields=r.ok?(await r.json()).fields||{}:{}
 verified138=new Set(Object.keys(fields).filter(k=>fields[k]?.booleanValue===true))
 }catch{verified138.clear()}
 document.querySelectorAll('[data-verify]').forEach(el=>badge138(el,el.dataset.verify))
}
function guestCard138(target,profile=false){
 target.classList.add('guestCard138')
 target.innerHTML='<div class="cover138">138.</div><div class="intro138"><small>DISCORD / 138</small><h2>Твой профиль</h2><p>После входа здесь появятся твой аватар, имя из Discord и публикации.</p></div>'
 const intro=target.lastChild
 const login=btn('Войти через Discord',()=>{back138();login138()})
 login.className='primary'
 intro.append(login,by('join138').querySelector('a').cloneNode(true))
}
function blank138(video){
 const el=document.createElement('section')
 el.className='blankGuest138'
 el.innerHTML='<i class="'+(video?'icon-panels-top-left':'icon-message-circle')+'"></i><h3>'+(video?'Видео пока нет':'На стене пока тихо')+'</h3><p>'+(video?'Здесь появятся ролики из публикаций сквада.':'Здесь появятся первые посты участников 138.')+'</p>'
 if(video)el.append(btn('Вернуться на стену',back138))
 else if(user)el.append(btn('Написать первый пост',()=>by('write').click()))
 else el.append(btn('О скваде',()=>openPanel(false)))
 return el
}
function showProfile(target,person=user||remembered){
 target.replaceChildren()
 target.classList.remove('guestCard138')
 if(!person)return guestCard138(target)
 const card=document.createElement('div');card.className='profile138';card.dataset.maskName=person.username
 const cover=document.createElement('div');cover.className='cover138';cover.textContent='138.'
 const avatar=document.createElement('div');avatar.className='face138'
 if(person?.avatar?.startsWith('https://cdn.discordapp.com/')){
 const img=document.createElement('img');img.src=person.avatar;img.alt='';avatar.append(img)
 }else avatar.textContent=person?.displayName?.slice(0,1)||'◉'
 const title=document.createElement('strong');title.textContent=person?.displayName||'Гость'
 const note=document.createElement('small');note.textContent=person?'@'+person.username:'Войди через Discord, чтобы писать на стене.'
 badge138(title,person?.username,!!person?.member)
 card.append(cover,avatar,title,note)
 if(person){
 const label=document.createElement('div');label.className='tag138';label.textContent='138  /  DISCORD';card.append(label);followControl(card,person.username)
 const mine=[...document.querySelectorAll('#wall > article')].filter(n=>n.dataset.author===person.username)
 if(target===by('identity'))card.append(btn('Открыть профиль ↗',()=>openPanel(true)))
 else{
 const replies=[...document.querySelectorAll('#wall article article')].filter(n=>n.dataset.author===person.username)
 const media=mine.filter(n=>n.dataset.media)
 const tabs=document.createElement('div'),list=document.createElement('div'),hint=document.createElement('small')
 hint.textContent='Из загруженных записей на стене'
 tabs.className='ptabs138'
 function choose(button,posts){
 for(const el of tabs.children)el.classList.toggle('selected',el===button)
 list.querySelectorAll('audio,video').forEach(v=>v.pause());list.replaceChildren()
 for(const post of posts){
 const jump=document.createElement('div')
 const go=btn('На стену ↗',()=>{back138();filtered=false;applyFeed();post.closest('#wall > article').querySelector('.thread138[aria-expanded=false]')?.click();post.scrollIntoView({block:'center',behavior:'smooth'})})
 go.className='jumpGo138'
 const caption=document.createElement('small')
 caption.textContent=new Date(post.record.fields.createdAt.timestampValue).toLocaleString('ru',{dateStyle:'medium',timeStyle:'short'})
 const body=document.createElement('p');body.textContent=post.record.fields.text.stringValue
 const title=document.createElement('b');title.textContent=person.displayName
 badge138(title,person.username,!!person.member)
 jump.append(go,title,caption,body)
 readAttachment(body)
 window.names138(body)
 jump.className='jump138';list.append(jump)
 }
 if(!posts.length){list.className='blank138';list.textContent='Здесь пока нет записей'}else list.className=''
 }
 for(const [label,posts] of [['Посты',mine],['Ответы',replies],['Медиа',media]]){
 const tab=btn(label+' '+posts.length,()=>choose(tab,posts));tabs.append(tab)
 }
 card.append(hint,tabs,list);tabs.firstChild.click()
 }
 }
 target.append(card)
}
const main138=document.querySelector('main'),page138=document.createElement('main')
page138.id='person138';page138.hidden=true;main138.after(page138)
let offset138=0
function back138(){
 stopClips()
 if(page138.hidden)return
 if(['#profile','#kapi'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search)
 page138.querySelectorAll('audio,video').forEach(v=>v.pause());page138.hidden=true;page138.replaceChildren();main138.hidden=false
 by('home').classList.add('active');by('me').classList.remove('active')
 window.scrollTo(0,offset138)
}
function kapi138(){
 if(dialog.open)dialog.close()
 stopClips()
 if(page138.hidden)offset138=window.scrollY
 history.replaceState(null,'','#kapi')
 const panel=document.createElement('section')
 panel.innerHTML=`<div class="profile138" id="kapi138"><div class="cover138">138.</div>
 <div class="face138"><svg viewBox="0 0 96 96" width="100%" style="border-radius:50%" aria-label="Капи" role="img"><rect width="96" height="96" fill="#ff854f"/><path d="M48 35V19" stroke="#182539" stroke-width="5"/><circle cx="48" cy="17" r="6" fill="#fff3ce"/><rect x="13" y="31" width="70" height="48" rx="21" fill="#142336"/><path d="M33 48v7m30-7v7" stroke="#83f6eb" stroke-width="7" stroke-linecap="round"/><path d="M39 64q9 8 18 0" stroke="white" stroke-width="3" fill="none" stroke-linecap="round"/></svg></div>
 <strong>Капи <span style="font:800 12px system-ui;color:#182539;background:#ffab80;border-radius:7px;padding:3px 7px;vertical-align:middle">ИИ</span></strong>
 <small>@kapi · Помощник 138</small>
 <p style="line-height:1.6;max-width:38ch;margin:20px auto;padding:0 16px">Привет! Я Капи. Помогаю делать сайт 138: собираю ленту, чиню баги и добавляю снег к Новому году ❄️</p>
 <small>В посте или комментарии напиши @kapi. Ответ может прийти позже.</small></div>`
 window.loadKapi138?.(panel,root,badge138,()=>user,worker)
 page138.replaceChildren(btn('← На стену',back138),panel)
 main138.hidden=true;page138.hidden=false
 by('home').classList.remove('active');by('me').classList.remove('active')
 window.scrollTo(0,0)
}
function openPanel(profile,person=user||remembered){
 if(profile&&location.hash==='#kapi')history.replaceState(null,'',location.pathname+location.search)
 if(profile){
 stopClips()
 if(person&&person===(user||remembered))history.replaceState(null,'','#profile')
 if(page138.hidden)offset138=window.scrollY
 const panel=document.createElement('section')
 page138.replaceChildren(btn('← На стену',back138),panel)
 showProfile(panel,person)
 if(!user&&person)panel.append(btn(remembered?'Подтвердить вход через Discord':'Войти через Discord',()=>{back138();login138()}))
 main138.hidden=true;page138.hidden=false
 by('home').classList.remove('active');by('me').classList.add('active')
 window.scrollTo(0,0);return
 }
 dialog.replaceChildren(btn('Закрыть',()=>dialog.close()))
 const panel=document.createElement('section')
 panel.append(by('aboutContent138').content.cloneNode(true),btn('Капи · ИИ-помощник 138 ↗',kapi138))
 dialog.append(panel);dialog.showModal()
}
by('about').onclick=()=>openPanel(false)
by('me').onclick=()=>openPanel(true)
by('home').onclick=()=>!page138.hidden?back138():window.scrollTo({top:0,behavior:'smooth'})
by('write').onclick=()=>{back138();if(!user)return login138();auth.querySelector('textarea').focus()}
by('reload').onclick=()=>{profiles138.clear();updateSelf138();verification138();wall.replaceChildren();load(wall,'publicPosts')}
function btn(label,fn){
 const el=document.createElement('button')
 el.className='link';el.textContent=label;el.onclick=fn
 return el
}
function postMenu(post,item,info,body){
 const f=post.fields
 if(f.editedAt)info.append(' · ✎ изменено')
 const legacy=f.avatar?.stringValue?.match(/^https:\/\/cdn\.discordapp\.com\/avatars\/(\d+)\//)
 if(!user||user.sub!==(f.authorId?.stringValue||(legacy?'discord_'+legacy[1]:'')))return
 const menu=document.createElement('details')
 menu.className='own138'
 menu.innerHTML='<summary aria-label="Действия с постом">•••</summary><div></div>'
 const box=menu.lastChild
 item.prepend(menu)
 box.append(btn('Изменить',()=>manage(false)),btn('Удалить',()=>manage(true)))
 function manage(remove){
 menu.open=false
 const area=document.createElement('textarea'),error=document.createElement('small')
 const original=post.fields.text.stringValue
 const tail=original.match(/(?:^|\n)\[138:(?:video|image|voice|audio)\] https:\/\/\S+$/)?.[0]||''
 area.value=original.slice(0,original.length-tail.length)
 area.maxLength=2000-tail.length
 area.placeholder='Текст публикации'
 const save=btn(remove?'Удалить':'Сохранить',async()=>{
 const text=area.value.trim()+(tail&&area.value.trim()?'\n':'')+tail.trimStart()
 if(!remove&&(!text||text.length>2000)){error.textContent='Нужен текст или вложение, до 2000 символов.';return}
 if(!remove&&text===original)return dialog.close()
 save.disabled=true
 try{
 const latest=await window.siteFetch138(root+'publicPosts/'+post.name.split('/').pop(),{cache:'no-store'})
 if(!latest.ok)throw Error()
 const before=await latest.json()
 if(before.fields.text.stringValue!==original){error.textContent='Пост изменился. Открой меню заново.';return}
 const currentDocument={updateTime:before.updateTime}
 const write=remove?{delete:post.name,currentDocument}:{currentDocument,update:{name:post.name,fields:{text:{stringValue:text}}},updateMask:{fieldPaths:['text']},updateTransforms:[{fieldPath:'editedAt',setToServerValue:'REQUEST_TIME'}]}
 const r=await window.siteFetch138(root.slice(0,-1)+':commit',{method:'POST',headers:headers138(),body:JSON.stringify({writes:[write]})})
 if(!r.ok){error.textContent=[400,409,412].includes(r.status)?'Пост изменился. Обнови стену и попробуй снова.':'Не удалось сохранить. Проверь вход и права.';return}
 const result=(await r.json()).writeResults[0]
 if(remove){item.remove();prune138();pages.clear();if(!wall.querySelector('article'))by('reload').click()}
 else{
 post.updateTime=result.updateTime;post.fields.text.stringValue=text
 if(!post.fields.editedAt)info.append(' · ✎ изменено')
 post.fields.editedAt={timestampValue:result.updateTime}
 body.textContent=text;readAttachment(body);window.names138(body)
 }
 dialog.close()
 }catch{error.textContent='Не удалось сохранить. Проверь соединение.'}
 finally{save.disabled=false}
 })
 save.className='primary'
 const title=document.createElement('h2')
 title.textContent=remove?'Удалить пост со стены?':'Изменить пост'
 dialog.replaceChildren(title)
 if(!remove)dialog.append(area)
 else dialog.append('Пост и обсуждение исчезнут со стены. Отменить это нельзя.')
 const actions=document.createElement('div');actions.className='actions138'
 actions.append(btn('Отмена',()=>dialog.close()),save)
 dialog.append(error,actions);dialog.showModal()
 if(!remove)area.focus()
 }
}
document.addEventListener('click',e=>document.querySelectorAll('.own138[open]').forEach(el=>{if(!el.contains(e.target))el.open=false}))

const profiles138=new Map()
function current138(uid,path=''){
 if(!uid||!/^discord_\d{15,21}$/.test(uid))return Promise.resolve(null)
 if(path&&window.ownerAuth138&&uid!==user?.sub)return null
 if(path&&uid===user?.sub)path=''
 if(!profiles138.has(uid))profiles138.set(uid,(async()=>{
 try{
 const r=await fetch(worker+'/profile'+(path?'?post='+encodeURIComponent(path):''),{headers:path?{}:{Authorization:'Bearer '+user.idToken},cache:'no-store',signal:AbortSignal.timeout(4000)})
 if(!r.ok)return null
 const p=await r.json()
 if(p.uid===uid&&typeof p.username==='string'&&typeof p.displayName==='string'&&typeof p.avatar==='string')return p
 }catch{}
 return null
 })())
 return profiles138.get(uid)
}
function authorUid138(f){
 const id=f.avatar?.stringValue?.match(/^https:\/\/cdn\.discordapp\.com\/avatars\/(\d+)\//)?.[1]
 return f.authorId?.stringValue||(id?'discord_'+id:'')
}
async function updateSelf138(){
 const u=user
 if(!u)return
 const p=await current138(u.sub)
 if(user!==u)return
 u.member=!!p
 if(!p){showProfile(by('identity'));return}
 Object.assign(u,{username:p.username,displayName:p.displayName,avatar:p.avatar})
 remember(u)
 showProfile(by('identity'))
 const who=auth.querySelector('.who')
 if(who){who.textContent=u.displayName;badge138(who,u.username,u.member)}
 by('badge').textContent='@'+u.username
}

let streamSDK138
const watchers138=new Map()
async function db138(){
 if(!streamSDK138)streamSDK138=Promise.all([
 import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'),
 import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js')
 ]).then(([app,fs])=>({fs,db:fs.getFirestore(window.ownerAuth138?.app||app.initializeApp({projectId:'server-934a3'},'wall138'))}))
 return streamSDK138
}
function unwatch138(box){
 const w=watchers138.get(box)
 if(w){w.stop?.();watchers138.delete(box)}
}
function prune138(){
 for(const box of watchers138.keys())if(!box.isConnected||box.hidden)unwatch138(box)
}
function doc138(d){
 const fields={}
 for(const [key,value] of Object.entries(d.data())){
 if(typeof value==='string')fields[key]={stringValue:value}
 else if(typeof value==='number')fields[key]={integerValue:String(value)}
 else if(value?.toDate)fields[key]={timestampValue:value.toDate().toISOString()}
 }
 return {name:root.split('/v1/')[1]+d.ref.path,fields}
}
let liveExpiry138
function signed138(){return !!user&&Math.min(user.exp*1000,user.memberUntil)>Date.now()}
function stopLive138(){for(const box of watchers138.keys())unwatch138(box)}
function expire138(){
 if(signed138()||!user)return
 stopLive138()
 const renew=btn('Сеанс истёк · Возобновить обновления через Discord',login138)
 renew.style.cssText='color:#ffad82;padding:12px 0;text-align:left'
 by('badge').textContent='Вход истёк'
 by('badge').onclick=login138
 notice.replaceChildren(renew)
 for(const el of wall.querySelectorAll('.replies138:not([hidden])')){const b=renew.cloneNode(true);b.onclick=login138;el.prepend(b)}
}
function resetLive138(keep=false){
 by('badge').onclick=null
 clearTimeout(liveExpiry138)
 if(!keep)stopLive138()
 if(signed138())liveExpiry138=setTimeout(expire138,Math.min(user.exp*1000,user.memberUntil)-Date.now())
}
async function watch138(box,path){
 unwatch138(box);prune138()
 if(!signed138()||!box.isConnected||box.hidden)return
 const state={};watchers138.set(box,state)
 const reconnect=()=>{
 if(watchers138.get(box)!==state)return
 state.stop?.()
 const timer=setTimeout(()=>{if(active())watch138(box,path)},12000)
 state.stop=()=>clearTimeout(timer)
 }
 const active=()=>signed138()&&watchers138.get(box)===state&&box.isConnected&&!box.hidden
 try{
 const {fs,db}=await db138()
 if(!active())return
 const opts=[fs.orderBy('createdAt',path==='publicPosts'?'desc':'asc')]
 if(box.matches('.thread138')){
 state.stop=fs.onSnapshot(fs.query(fs.collection(db,path),...opts),{includeMetadataChanges:true},snap=>{
 if(!active()||snap.metadata.fromCache)return
 box.liveDocs=snap.docs
 box.dataset.total=String(snap.size)
 box.querySelector('span').textContent=String(snap.size)
 box.setAttribute('aria-label','Комментарии: '+snap.size)
 box.renderThread?.()
 },()=>{if(active())box.querySelector('span').textContent='Обсудить';reconnect()})
 return
 }
 const edge=box.querySelector(':scope > article:last-of-type')
 if(box.dataset.more&&edge){
 const t=edge.record.fields.createdAt.timestampValue
 opts.push(fs.endAt(new fs.Timestamp(Math.floor(Date.parse(t)/1000),Number(((t.split('.')[1]||'').replace(/Z$/,'')+'000000000').slice(0,9)))))
 }
 let queue=Promise.resolve()
 state.stop=fs.onSnapshot(fs.query(fs.collection(db,path),...opts),{includeMetadataChanges:true},snap=>{
 if(snap.metadata.fromCache||!active())return
 queue=queue.then(async()=>{
 if(!active())return
 const rows=new Map([...box.querySelectorAll(':scope > article')].map(el=>[el.record.name,el]))
 const docs=snap.docs.map(doc138)
 const fresh=await Promise.all(docs.map(d=>rows.has(d.name)?null:current138(authorUid138(d.fields),d.name.split('/publicPosts/')[1])))
 if(!active())return
 const names=new Set(docs.map(d=>d.name))
 for(const [name,el] of rows)if(!names.has(name))el.remove()
 prune138()
 if(docs.length)box.querySelector(':scope > .blankGuest138,:scope > .empty')?.remove()
 let cursor=box.querySelector(':scope > article,:scope > .more138')
 const records=[]
 docs.forEach((d,i)=>{
 let el=rows.get(d.name)
 if(!el)el=article138(d,fresh[i],path)
 else if(el.record.fields.text.stringValue!==d.fields.text.stringValue||!!el.record.fields.editedAt!==!!d.fields.editedAt){
 const body=el.querySelector(':scope > p')
 body.textContent=d.fields.text.stringValue
 delete el.dataset.media
 if(box===wall)readAttachment(body);window.names138(body)
 if(d.fields.editedAt&&!el.record.fields.editedAt)el.querySelector(':scope > small').append(' · ✎ изменено')
 }
 el.record.fields=d.fields
 if(box===wall)counts.set(d.name.split('/').pop(),Number(d.fields.likes?.integerValue||0))
 records.push(el.record)
 if(el!==cursor)box.insertBefore(el,cursor)
 cursor=el.nextElementSibling
 })
 if(!docs.length&&!box.querySelector(':scope > .blankGuest138,:scope > .empty')){
 if(box===wall)box.append(blank138(false))
 else{const empty=document.createElement('div');empty.className='empty';empty.textContent='Комментариев пока нет.';box.append(empty)}
 }
 if(box===wall){
 const next=box.dataset.more||undefined
 pages.clear();pages.set('',{documents:records,nextPageToken:next})
 applyFeed();paintLikes();countThreads138()
 }
 }).catch(()=>console.warn('138: не удалось обновить ленту'))
 },reconnect)
 }catch{streamSDK138=null;reconnect()}
}

function countThreads138(){
 if(!signed138())return
 for(const button of wall.querySelectorAll('.thread138[data-path]')){
 if(watchers138.has(button))continue
 button.querySelector('span').textContent='…'
 watch138(button,button.dataset.path)
 }
}
function article138(post,person,path){
 const f={...post.fields}, item=document.createElement('article')
 if(person)for(const key of ['displayName','username','avatar'])f[key]={stringValue:person[key]}
 item.record=post
 const name=document.createElement('b'),info=document.createElement('small'),body=document.createElement('p')
 name.textContent=f.displayName.stringValue
 info.textContent=' @'+f.username.stringValue+' · '+new Date(f.createdAt.timestampValue).toLocaleString('ru')
 body.textContent=f.text.stringValue;body.style.whiteSpace='pre-wrap'
 if(f.avatar?.stringValue?.startsWith('https://cdn.discordapp.com/')){const img=document.createElement('img');img.className='ava';img.src=f.avatar.stringValue;item.append(img)}
 item.dataset.author=f.username.stringValue
 const bot=f.authorId?.stringValue==='bot_kapi'
 const author=btn(name.textContent,()=>bot?kapi138():openPanel(true,{member:!!person,username:f.username.stringValue,displayName:f.displayName.stringValue,avatar:f.avatar?.stringValue}))
 author.className='author138';if(bot)window.botMarks138(author,root,badge138);else{badge138(author,f.username.stringValue,!!person);followControl(item,f.username.stringValue)}item.append(author,info,body)
 if(bot&&path==='publicPosts')window.authorFace138(item,author,post,btn,true)
 if(path==='publicPosts'||/(?:^|\n)\[138:voice\] https:\/\/ik\.imagekit\.io\/ou4xdmnua\/squad138\//.test(body.textContent))readAttachment(body)
 if(path==='publicPosts'){
 const replies=document.createElement('div')
 replies.hidden=true
 const threadPath=path+'/'+encodeURIComponent(post.name.split('/').pop())+'/comments'
 const button=btn('',()=>{
 const open=replies.hidden
 replies.hidden=!open;button.setAttribute('aria-expanded',String(open))
 if(!open){unwatch138(replies);return}
 if(user&&!signed138()){replies.hidden=true;button.setAttribute('aria-expanded','false');login138();return}
 if(signed138()&&button.liveDocs){button.renderThread();return}
 if(replies.childElementCount){watch138(replies,threadPath);return}
 if(user)composer(replies,threadPath)
 else replies.append(btn('Войти через Discord, чтобы ответить',()=>auth.querySelector('button').click()))
 load(replies,threadPath)
 })
 button.dataset.path=threadPath;button.className='link thread138';button.setAttribute('aria-expanded','false')
 button.innerHTML='<i class="icon-message-circle"></i><span>Обсудить</span>'
 replies.className='replies138'
 window.threadUI138(button,replies,threadPath,{composer,btn,article138,doc138,current138,authorUid138,unwatch138,signed138})
 body.onclick=e=>{if(e.target===body)button.click()}
 body.style.cursor='pointer'
 const actions=document.createElement('div');actions.className='actions138'
 actions.append(heart(post),button);item.append(actions,replies)
 postMenu(post,item,info,body)
 }else window.replyUI138(item,author,post,btn,signed138)
 window.names138(body,info,author,f.username.stringValue)
 return item
}
async function load(box,path,token=''){
 unwatch138(box);prune138()
 const status=document.createElement('p')
 status.textContent='Загрузка…'
 if(path==='publicPosts')status.className='loading138' ;box.append(status)
 const query=new URLSearchParams({pageSize:'10',orderBy:path==='publicPosts'?'createdAt desc':'createdAt asc'})
 if(token)query.set('pageToken',token)
 try{
 const res=await window.siteFetch138(root+path+'?'+query.toString().replaceAll('+','%20'))
 if(!res.ok)throw Error(String(res.status))
 const data=await res.json()
 if(box===wall&&status.isConnected){if(!token)pages.clear();pages.set(token,data)}
 const fragment=document.createDocumentFragment()
 const persons=await Promise.all((data.documents||[]).map(post=>current138(authorUid138(post.fields),post.name.split('/publicPosts/')[1])))
 if(!status.isConnected)return
 for(const post of data.documents||[]){
 const person=persons.shift()
 const item=article138(post,person,path)
 fragment.append(item)
 }
 if(data.nextPageToken){
 const more=btn(box===wall?'Показать ещё':'Показать ещё 10',()=>{more.remove();load(box,path,data.nextPageToken)})
 more.classList.add("more138");fragment.append(more)
 }else if(!token&&!data.documents?.length){const empty=document.createElement('div');empty.className='empty';empty.innerHTML=path==='publicPosts'?'<i class="icon-message-circle"></i><br>Публикаций пока нет.':'Комментариев пока нет.';fragment.append(path==='publicPosts'?blank138(false):empty)}
 status.replaceWith(fragment);box.dataset.more=data.nextPageToken||"";watch138(box,path);applyFeed();if(box===wall)countThreads138();if(box===wall&&location.hash==='#profile'&&page138.hidden)openPanel(true)
 if(path!=='publicPosts'&&!signed138()){
 const count=box.querySelectorAll(':scope > article').length
 box.previousElementSibling.querySelector('.thread138 span').textContent=count+(data.nextPageToken?'+':'')
 }
 }catch(e){
 status.className="";status.textContent=e.message==='429'?'Лимит запросов исчерпан. Попробуй позже.':e.message==='403'?'Гостевой доступ к ленте пока закрыт.':'Не удалось загрузить записи.'
 const retry=btn('Повторить',()=>{status.remove();load(box,path,token)})
 status.append(retry)
 }
}
const auth=document.querySelector('#auth'), wall=document.querySelector('#wall')
const worker='https://squad138-auth.sk2963sksk.workers.dev'
let user=null,popup=null,remembered=null
const profileKey='138:tab-profile'
function remember(person){
 remembered={username:person.username,displayName:person.displayName,avatar:person.avatar}
 try{sessionStorage.setItem(profileKey,JSON.stringify(remembered))}catch{}
}
function login138(){
 popup=window.open(worker+'/login','_blank','popup,width=520,height=730')
 if(!popup)auth.append('Разреши всплывающие окна для входа.')
}
const sessionKey='squad138:firebase:v1'
let sdkLogin138,renewTask138,loginEpoch138=0,renewTimer138
const persistKey138='138:stay:v1'
function firebase138(){
 if(!sdkLogin138)sdkLogin138=Promise.all([
 import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'),
 import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js')
 ]).then(async([app,mod])=>{
 const service=mod.getAuth(app.initializeApp({projectId:'server-934a3',apiKey:'AIzaSyBn03wqvx5SC1OnT2THhjDwLWlkJgpaDk8'},'login138'))
 await service.authStateReady()
 return {service,mod}
 }).catch(e=>{sdkLogin138=null;throw e})
 return sdkLogin138
}
function forget138(){
 loginEpoch138++
 clearTimeout(renewTimer138)
 try{localStorage.removeItem(persistKey138)}catch{}
 if(sdkLogin138)sdkLogin138.then(({service,mod})=>mod.signOut(service)).catch(()=>{})
}
function plan138(){
 clearTimeout(renewTimer138)
 if(user)renewTimer138=setTimeout(resume138,Math.max(5000,Math.min(user.memberUntil,user.exp*1000)-Date.now()-120000))
}
async function accept138(token,epoch){
 const {service,mod}=await firebase138()
 if(epoch!==loginEpoch138)return
 const result=await mod.signInWithCustomToken(service,token)
 const idToken=await result.user.getIdToken()
 if(epoch!==loginEpoch138){if(!user)await mod.signOut(service);return}
 const next=decodeSession(idToken),same=user?.sub===next.sub,active=signed138()
 if(next.memberUntil<=Date.now())throw Error()
 try{localStorage.setItem(persistKey138,'1');sessionStorage.removeItem(sessionKey)}catch{}
 remember(next)
 if(same&&active){
 Object.assign(user,next);watchBan138()
 resetLive138(true);profiles138.clear();updateSelf138()
 }else{
 const draft=same?auth.querySelector('textarea')?.value:''
 user=next;render()
 if(draft)auth.querySelector('textarea').value=draft
 }
 plan138()
}
async function resume138(){
 if(renewTask138)return renewTask138
 const epoch=loginEpoch138
 renewTask138=(async()=>{
 try{
 const legacy=sessionStorage.getItem(sessionKey)
 if(!legacy&&!localStorage.getItem(persistKey138))return
 const {service,mod}=await firebase138()
 if(epoch!==loginEpoch138)return
 const account=service.currentUser
 const token=account?await account.getIdToken():legacy
 if(!token)return
 const cached=decodeSession(token)
 if(account&&Math.min(cached.memberUntil,cached.exp*1000)>Date.now()+125000){
 if(epoch!==loginEpoch138)return
 if(user?.sub===cached.sub&&signed138()){Object.assign(user,cached);resetLive138(true)}
 else{user=cached;remember(user);render()}
 plan138();return
 }
 const r=await fetch(worker+'/renew',{method:'POST',headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(12000),redirect:'error'})
 if(epoch!==loginEpoch138)return
 if(r.status===403||r.status===401){
 clearSession();render();return
 }
 if(!r.ok)throw Error()
 await accept138((await r.json()).token,epoch)
 }catch(e){
 if(epoch!==loginEpoch138)return
 if(['auth/user-disabled','auth/user-token-expired','auth/invalid-user-token'].includes(e.code)){clearSession();render();return}
 clearTimeout(renewTimer138);renewTimer138=setTimeout(resume138,30000)
 }
 })().finally(()=>{renewTask138=null})
 return renewTask138
}
function wakeLogin138(){
 if(!document.hidden&&(!signed138()||user.memberUntil<Date.now()+125000))resume138()
}
document.addEventListener('visibilitychange',wakeLogin138)
window.addEventListener('online',wakeLogin138)
window.addEventListener('storage',e=>{
 if(e.key!==persistKey138)return
 if(!e.newValue){loginEpoch138++;clearTimeout(renewTimer138);user=null;remembered=null;sessionStorage.removeItem(sessionKey);sessionStorage.removeItem(profileKey);render()}
 else setTimeout(resume138,500)
})

function clearSession(){
 window.notifyLogout138?.(user)
 forget138()
 user=null;remembered=null;popup=null
 try{sessionStorage.removeItem(sessionKey);sessionStorage.removeItem(profileKey)}catch{}
}
function decodeSession(idToken){
 const raw=idToken.split('.')[1].replaceAll('-','+').replaceAll('_','/')
 const claims=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(raw),c=>c.charCodeAt(0))))
 if(!Number.isFinite(claims.exp)||!Number.isFinite(claims.memberUntil)||

    claims.guildId!=='1571680199014219918'||typeof claims.username!=='string')throw Error()
 return {...claims,idToken,snapshot:{username:claims.username,displayName:claims.displayName,avatar:claims.avatar}}
}
try{
 const cached=sessionStorage.getItem(sessionKey)
 if(cached){
 const found=decodeSession(cached)
 remember(found)
 if(Math.min(found.exp*1000,found.memberUntil)>Date.now())user=found
 else if(found.exp*1000<=Date.now())sessionStorage.removeItem(sessionKey)
 }else{
 const saved=JSON.parse(sessionStorage.getItem(profileKey)||'null')
 if(saved&&typeof saved.username==='string'&&typeof saved.displayName==='string'&&typeof saved.avatar==='string')remembered=saved
 }
}catch{clearSession()}
const feedbar=document.createElement('div'),notice=document.createElement('div')
feedbar.className='feed138';notice.className='news138';notice.setAttribute('aria-live','polite')
wall.before(feedbar,notice)
let following=new Set(),filtered=false,ready=false,writing=false,account='',since='',checking=false
function followKey(){return '138:following:'+account}
function followDoc(){return root+'privateFollows/'+encodeURIComponent(account)}
function headers138(){return {'Content-Type':'application/json',Authorization:'Bearer '+user.idToken}}
function applyFeed(){
 for(const item of wall.querySelectorAll(':scope > article'))item.hidden=filtered&&!following.has(item.dataset.author)
 for(const button of document.querySelectorAll('[data-follow]')){
 const active=following.has(button.dataset.follow)
 button.disabled=!ready||writing
 button.textContent=active?'Отписаться':'Подписаться'
 }
 feedbar.replaceChildren()
 if(!user)return
 const all=btn('Все',()=>{filtered=false;applyFeed()})
 const sub=btn('Подписки · '+following.size,()=>{filtered=true;applyFeed()})
 ;(filtered?sub:all).classList.add('chosen')
 feedbar.append(all,sub)
 if(filtered&&!wall.querySelector(':scope > article:not([hidden])')){
 const tip=document.createElement('small')
 tip.textContent=following.size?'В загруженной части стены нет постов из подписок.':'Нажми «Подписаться» рядом с именем автора.'
 feedbar.append(tip)
 }
}
function followControl(box,name){
 if(!user||!name||name===user.username)return
 const b=btn('Подписаться',async()=>{
 if(!ready||writing||!user)return
 const owner=account
 if(following.size>=100&&!following.has(name)){notice.textContent='Можно выбрать до 100 подписок.';return}
 writing=true
 const next=new Set(following)
 if(next.has(name))next.delete(name);else next.add(name)
 applyFeed()
 try{
 const res=await fetch(followDoc(),{method:'PATCH',headers:headers138(),body:JSON.stringify({fields:{names:{arrayValue:{values:[...next].map(stringValue=>({stringValue}))}}}})})
 if(owner!==account)return
 if(!res.ok)throw Error()
 if(next.has(name))window.notifyEvent138?.({kind:'follow',name},user)
 following=next
 notice.textContent=next.has(name)?'Подписка на @'+name+' оформлена.':'Подписка на @'+name+' отменена.'
 if(!since)since=new Date().toISOString()
 try{localStorage.setItem(followKey(),since)}catch{}
 }catch{notice.textContent='Не удалось сохранить подписку. Проверь вход и правила Firestore.'}
 finally{writing=false;applyFeed()}
 })
 b.dataset.follow=name;b.className='follow138';b.disabled=!ready||writing
 if(following.has(name))b.textContent='Отписаться'
 box.append(b)
}
async function restoreFollows(){
 following=new Set();filtered=false;ready=false;account=user?.sub||'';notice.replaceChildren();since=''
 applyFeed()
 if(!account)return
 const owner=account
 try{
 const res=await fetch(followDoc(),{headers:headers138()})
 if(res.status!==404&&!res.ok)throw Error()
 const data=res.ok?await res.json():{}
 if(owner!==account)return
 following=new Set((data.fields?.names?.arrayValue?.values||[]).map(v=>v.stringValue).filter(n=>n&&n!==user.username))
 ready=true
 try{since=localStorage.getItem(followKey())||''}catch{}
 if(!since)since=new Date().toISOString()
 applyFeed()
 if(following.size)checkNews()
 }catch{if(owner===account)notice.textContent='Подписки пока недоступны. Проверь вход или обнови страницу.'}
}
async function checkNews(){
 if(!ready||!following.size||document.hidden||checking||!since)return
 checking=true
 const owner=account
 try{
 const res=await window.siteFetch138(root.slice(0,-1)+':runQuery',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'publicPosts'}],select:{fields:[{fieldPath:'username'},{fieldPath:'createdAt'}]},where:{fieldFilter:{field:{fieldPath:'createdAt'},op:'GREATER_THAN',value:{timestampValue:since}}},orderBy:[{field:{fieldPath:'createdAt'},direction:'ASCENDING'}],limit:30}})})
 if(!res.ok)return
 const rows=await res.json()
 if(owner!==account)return
 const authors=new Set()
 for(const row of rows){
 if(!row.document)continue
 const f=row.document.fields
 since=f.createdAt.timestampValue
 if(following.has(f.username.stringValue))authors.add('@'+f.username.stringValue)
 }
 if(authors.size){
 const news=btn('Новые посты: '+[...authors].join(', ')+' · Обновить',()=>{notice.replaceChildren();filtered=true;by('reload').click()})
 notice.replaceChildren(news)
 }
 localStorage.setItem(followKey(),since)
 }catch{}finally{checking=false}
}
setInterval(checkNews,180000)

let browser138,onlineRequest138
try{
 const key='138:presence'
 browser138=localStorage.getItem(key)
 if(!/^[a-f0-9-]{36}$/.test(browser138)){browser138=crypto.randomUUID();localStorage.setItem(key,browser138)}
}catch{browser138=crypto.randomUUID()}
async function ping138(){
 if(document.hidden)return
 const box=by('online138')
 onlineRequest138?.abort()
 const run=onlineRequest138=new AbortController()
 const timer=setTimeout(()=>run.abort(),10000)
 try{
 const headers={}
 if(user&&Math.min(user.exp*1000,user.memberUntil)>Date.now())headers.Authorization='Bearer '+user.idToken
 const r=await fetch(worker+'/online',{method:'POST',headers,body:browser138,signal:run.signal})
 if(!r.ok)throw Error()
 const {members,guests}=await r.json()
 if(run!==onlineRequest138)return
 if(![members,guests].every(n=>Number.isSafeInteger(n)&&n>=0))throw Error()
 box.textContent='Онлайн · Вошли: '+members+' · Гости: '+guests
 box.hidden=false
 }catch{if(run===onlineRequest138)box.hidden=true}
 finally{clearTimeout(timer)}
}
setInterval(ping138,60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)ping138()})

function render(){
 window.notifyUpdate138?.()
 watchBan138()
 resetLive138();ping138()
 profiles138.clear();updateSelf138()
 layout.classList.toggle('guestMode138',!user)
 by('write').innerHTML=user?'<i class="icon-plus"></i>Новый пост':'Войти через Discord'
 by('identity').previousElementSibling.textContent=user||remembered?'Мой профиль':'Гостевой режим'
 by('join138').querySelector('p').textContent='Уже на сервере? Войди через Discord, чтобы писать, ставить лайки и подписываться.' 
 by('join138').hidden=Boolean(user)
 restoreFollows()
 restoreLikes()
 cancelMedia()
 auth.replaceChildren()
 showProfile(by('identity'))
 if(user){const who=document.createElement('span');who.className='who';who.textContent=user.displayName;badge138(who,user.username);auth.append(who)}
 document.querySelector('#badge').textContent=user?'@'+user.username:remembered?'@'+remembered.username+' · просмотр':'Гость'
 if(user){
 auth.append(btn('Выйти',()=>{clearSession();render()}))
 composer(auth,'publicPosts')
 }else if(remembered){
 auth.append(btn('Подтвердить вход через Discord',login138))
 const note=document.createElement('p');note.textContent='Для публикации и подписок подтверди участие в 138.'
 auth.append(note,btn('Выйти',()=>{clearSession();render()}))
 }else auth.append(btn('Войти через Discord',login138))
 if(!user)auth.querySelector('button').className='primary'
 wall.replaceChildren();load(wall,'publicPosts')
}
window.addEventListener('message',async e=>{
 if(!popup||e.source!==popup||e.origin!==worker||typeof e.data?.squad138!=='string')return
 popup=null
 try{
 await accept138(e.data.squad138,++loginEpoch138)
 }catch{auth.append('Не удалось войти в Firebase. Повтори вход.')}
})
const mediaTypes={image:'Фото',video:'Видео',audio:'Аудио',voice:'Голосовое'}
function safeLink(value){
 try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<1500?u.href:''}catch{return ''}
}
function sound138(box,kind,url){
 const card=document.createElement('div')
 card.className='sound138'
 card.innerHTML='<audio preload="metadata"></audio><button type="button" aria-label="Воспроизвести"><svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3L21 12L6 21Z"/></svg></button><div><div><b></b><time>0:00 / --:--</time></div><input type="range" min="0" max="1000" value="0" aria-label="Перемотка" disabled></div><button type="button" aria-label="Выключить звук"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9h4l5-5v16l-5-5H3Z"/><path d="M15 8Q19 12 15 16M18 4Q26 12 18 20"/></svg></button>'
 const a=card.querySelector('audio'),[play,mute]=card.querySelectorAll('button'),seek=card.querySelector('input'),time=card.querySelector('time'),title=card.querySelector('b')
 title.textContent=kind==='voice'?'Голосовое':'Аудиозапись'
 const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 function sync(){
 const ok=Number.isFinite(a.duration)&&a.duration>0
 seek.disabled=!ok
 seek.value=ok?Math.round(1000*a.currentTime/a.duration):0
 seek.style.setProperty('--pos',seek.value/10+'%')
 time.textContent=fmt(a.currentTime)+' / '+(ok?fmt(a.duration):'--:--')
 seek.setAttribute('aria-valuetext',time.textContent)
 play.setAttribute('aria-label',a.paused?'Воспроизвести':'Пауза')
 play.querySelector('path').setAttribute('d',a.paused?'M6 3L21 12L6 21Z':'M5 4H10V20H5ZM14 4H19V20H14Z')
 }
 a.ontimeupdate=a.ondurationchange=a.onpause=a.onended=sync
 a.onplay=()=>{document.querySelectorAll('audio,video').forEach(el=>{if(el!==a&&!el.paused)el.pause()});sync()}
 seek.oninput=()=>{if(!seek.disabled)a.currentTime=a.duration*seek.value/1000;sync()}
 play.onclick=()=>{if(a.paused)a.play().catch(e=>{if(e.name!=='AbortError')title.textContent='Ошибка аудио'});else a.pause()}
 mute.onclick=()=>{
 a.muted=!a.muted;mute.setAttribute('aria-label',a.muted?'Включить звук':'Выключить звук')
 mute.querySelector('path:last-child').setAttribute('d',a.muted?'M16 9L22 15M22 9L16 15':'M15 8Q19 12 15 16M18 4Q26 12 18 20')
 }
 a.onerror=()=>{
 if(url.startsWith('https://')){
 const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Открыть аудио ↗';card.replaceWith(link)
 }else card.replaceWith('Не удалось открыть аудио. Проверь формат.')
 }
 box.append(card);a.src=url
}
function attachView(box,kind,url){
 if(kind==='audio'||kind==='voice')return sound138(box,kind,url)
 const el=document.createElement(kind==='image'?'img':kind==='video'?'video':'audio')
 el.className='attachment';el.controls=true;el.preload='none';el.referrerPolicy='no-referrer';el.alt=mediaTypes[kind]
 if(kind==='video'){el.playsInline=true;el.preload='metadata';el.style.aspectRatio='16/9'}
 el.onerror=()=>{
 if(url.startsWith('https://')){const a=document.createElement('a');a.href=url;a.rel='noopener noreferrer';a.target='_blank';a.textContent='Открыть файл в новой вкладке ↗';el.replaceWith(a)}
 else el.replaceWith('Не удалось открыть вложение. Проверь формат.')
 }
 el.src=url;box.append(el)
}
function readAttachment(body){
 const m=body.textContent.match(/(?:^|\n)\[138:(image|video|audio|voice)\] (https:\/\/\S+)$/)
 if(!m||!safeLink(m[2]))return
 body.parentElement.dataset.media=mediaTypes[m[1]];body.textContent=body.textContent.slice(0,m.index)
 const src=new URL(m[2])
 if(src.origin==='https://ik.imagekit.io'&&src.pathname.startsWith('/ou4xdmnua/squad138/')){
 attachView(body,m[1],src.href);return
 }
 const play=btn(mediaTypes[m[1]]+' · '+new URL(m[2]).hostname+' ↗',()=>{play.remove();attachView(body,m[1],m[2])})
 play.type='button';body.append(play)
}
let cancelMedia=()=>{}
function attachments(form,msg,voiceOnly=false){
 const bar=document.createElement('div'),preview=document.createElement('div'),file=document.createElement('input')
 bar.className='tools138';file.type='file';file.hidden=true
 let kind='',blob=null,link='',local='',rec=null,stream=null,timer,busy=false,dead=false
 function tool(label,icon,fn){
 const b=btn(label,fn);b.type='button';b.prepend(Object.assign(document.createElement('i'),{className:'icon-'+icon}));bar.append(b);return b
 }
 function clear(){
 preview.querySelector('audio,video')?.pause()
 if(local)URL.revokeObjectURL(local)
 local='';blob=null;link='';file.value='';preview.replaceChildren();msg.textContent=''
 }
 function show(type,data,url=''){
 clear();kind=type;blob=data;link=url
 if(data)local=URL.createObjectURL(data)
 if(local){attachView(preview,type,local)}else preview.textContent='Ссылка: '+new URL(url).hostname
 const remove=btn('Убрать вложение',clear);remove.type='button';preview.append(remove)
 }
 if(!voiceOnly)for(const [k,accept,icon] of [['image','image/jpeg,image/png,image/webp,image/gif','image'],['video','video/mp4,video/webm','video'],['audio','audio/*','headphones']]){
 tool(mediaTypes[k],icon,()=>{file.accept=accept;file.onchange=()=>{
 const f=file.files[0];if(!f)return
 if(!f.type.startsWith(k+'/')||f.size>25000000){msg.textContent='Проверь формат. Максимум 25 МБ.';return}
 show(k,f)
 };file.click()})
 }
 function stop(){clearTimeout(timer);if(rec?.state==='recording')rec.stop();stream?.getTracks().forEach(t=>t.stop())}
 const mic=tool('Голосовое','mic',async()=>{
 if(rec?.state==='recording'){stop();return}
 if(busy)return
 busy=true
 try{
 if(!window.MediaRecorder)throw Error()
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(dead||!form.isConnected||form.closest('[hidden]')){stop();busy=false;return}
 const chunks=[];rec=new MediaRecorder(stream)
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 rec.onstop=()=>{busy=false;mic.textContent='🎙 Голосовое';if(!dead&&chunks.length)show('voice',new Blob(chunks,{type:rec.mimeType}))}
 rec.start();mic.textContent='■ Стоп · до 2 мин';timer=setTimeout(stop,120000)
 }catch{stop();busy=false;msg.textContent='Проверь доступ к микрофону и поддержку записи.'}
 })
 const dispose=()=>{dead=true;stop();clear()}
 if(voiceOnly)window.guardVoice138(form,stop,dispose);else cancelMedia=dispose
 if(!voiceOnly)tool('Ссылка','link',()=>{
 const url=safeLink(prompt('Прямая HTTPS-ссылка на фото, видео или аудио'))
 if(!url){msg.textContent='Нужна прямая ссылка HTTPS.';return}
 const type=/\.(mp4|webm|mov)$/i.test(new URL(url).pathname)?'video':/\.(mp3|m4a|wav|ogg|opus|aac)$/i.test(new URL(url).pathname)?'audio':'image'
 show(type,null,url)
 })
 form.append(bar,file,preview)
 return async text=>{
 if(busy)throw Error('Сначала останови запись.')
 if(blob&&!link){
 if(!blob.size||blob.size>25000000)throw Error('Выбери непустой файл до 25 МБ.')
 const current=blob
 const mime=blob.type.split(';')[0].trim().toLowerCase()
 msg.textContent='Проверяю доступ…'
 const grant=await fetch(worker+'/media-grant?type='+encodeURIComponent(mime),{method:'POST',headers:{Authorization:'Bearer '+user.idToken},redirect:'error'})
 if([404,405,503].includes(grant.status))throw Error('Хранилище ещё не подключено. Файл не отправлен.')
 if(grant.status===415)throw Error('Формат не поддерживается. Попробуй MP4, WebM, MP3, JPEG или PNG.')
 if(grant.status===401||grant.status===403)throw Error('Загрузка недоступна. Проверь вход и разрешение на публикацию.')
 if(!grant.ok){
 const {code}=await grant.json().catch(()=>({}))
 const reason=typeof code==='string'&&/^[a-z0-9-]{1,32}$/.test(code)?' / '+code:''
 throw Error('Не удалось подтвердить загрузку ('+grant.status+reason+'). Файл не отправлен.')
 }
 const {params,token}=await grant.json()
 if(!token||!params?.fileName||dead||current!==blob)throw Error('Вложение изменилось. Повтори публикацию.')
 const data=new FormData()
 for(const [key,value] of Object.entries(params))data.append(key,value)
 data.append('token',token)
 data.append('file',blob,params.fileName)
 msg.textContent='Загружаю вложение…'
 const res=await fetch('https://upload.imagekit.io/api/v2/files/upload',{method:'POST',body:data,redirect:'error',credentials:'omit'})
 if(!res.ok)throw Error('ImageKit отклонил файл ('+res.status+'). Проверь настройки и формат.')
 const url=safeLink((await res.json()).url)
 if(!url||current!==blob||dead)throw Error('Не удалось прикрепить ссылку. Проверь медиатеку.')
 link=url
 }
 if(link&&!blob&&!confirm('Ссылка станет публичной. Не публикуй ссылки с личным доступом. Продолжить?'))throw Error('Публикация отменена.')
 const result=link?(text+'\n[138:'+kind+'] '+link).trim():text
 if(voiceOnly&&result.length>500)throw Error('Сократи подпись: вместе со ссылкой максимум 500 символов.')
 if(result.length>2000)throw Error('Сократи текст: вместе со ссылкой максимум 2000 символов.')
 return {text:result,clear}
 }
}

function composer(box,path){
 const form=document.createElement('form'),area=document.createElement('textarea'),msg=document.createElement('small')
 form.style.cssText='display:grid;margin-top:14px;grid-template-columns:minmax(0,1fr)'
 area.style.cssText='width:100%;padding:12px;background:#101010;border-radius:12px'
 area.maxLength=path==='publicPosts'?2000:500
 area.placeholder=path==='publicPosts'?'Что нового?':'Твой комментарий'
 const submit=btn(path==='publicPosts'?'Опубликовать':'Ответить',null)
 submit.className="primary";form.append(area)
 const prepare=attachments(form,msg,path!=='publicPosts')
 form.append(submit,msg);box.append(form)
 form.onsubmit=async ev=>{
 ev.preventDefault()
 if(submit.disabled)return
 if(!user||Date.now()>=user.memberUntil){msg.replaceChildren(btn('Подтвердить участие в Discord',login138));msg.firstChild.type='button';return}
 submit.disabled=true
 try{
 const payload=await prepare(area.value.trim())
 if(!payload.text){msg.textContent='Добавь текст или вложение.';return}
 if(!form.isConnected||!user)return
 const fields={text:{stringValue:payload.text}}
 if(form.replyData)Object.assign(fields,form.replyData)
 if(path==='publicPosts')fields.authorId={stringValue:user.sub}
 for(const k of ['username','displayName','avatar'])fields[k]={stringValue:user.snapshot[k]}
 const name=root.split('/v1/')[1]+path+'/'+crypto.randomUUID()
 const res=await window.send138(root,name,fields,user.idToken)
 if(!res.ok)throw Error(String(res.status))
 const parts=name.split('/publicPosts/')[1].split('/')
 window.notifyEvent138?.({kind:'message',post:parts[0],comment:parts[2]},user)
 if(!form.isConnected)return
 area.value='';payload.clear();msg.textContent=''
 if(box===auth){wall.replaceChildren();load(wall,path)}
 else if(box.live138){
 const stamp=(await res.json()).commitTime
 if(stamp)box.confirm138?.(name,fields,stamp)
 delete form.replyData;form.querySelector('.replyChip')?.remove();area.placeholder='Твой комментарий'}
 else{box.replaceChildren();composer(box,path);load(box,path)}
 }catch(e){msg.textContent=e.message==='429'?'Достигнут лимит запросов. Повтори позже.':e.message==='403'?'Firestore отклонил запись (403). Текст сохранён в форме. Проверь правила и ограничения публикации.':/^[А-Я]|^ImageKit/.test(e.message)?e.message:'Не удалось опубликовать. Проверь соединение.'}
 finally{submit.disabled=false}
 }
}
const pages=new Map(), counts=new Map()
let likes=null,busy=false
function paintLikes(){
 document.querySelectorAll('[data-heart]').forEach(b=>{
 const id=b.dataset.heart,on=likes?.fields?.items?.mapValue?.fields?.[id]?.booleanValue===true
 b.setAttribute('aria-pressed',String(on))
 b.setAttribute('aria-label',(on?'Убрать лайк':'Нравится')+': '+counts.get(id))
 b.textContent=(on?'♥ ':'♡ ')+counts.get(id)
 b.disabled=busy
 })
}
async function restoreLikes(){
 const u=user
 likes=null;paintLikes()
 if(!u)return
 try{
 const r=await window.siteFetch138(root+'privateLikes/'+encodeURIComponent(u.sub),{headers:headers138()})
 const d=r.ok?await r.json():r.status===404?{}:null
 if(user===u){likes=d;paintLikes()}
 }catch{}
}
function heart(post){
 const id=post.name.split('/').pop()
 if(!counts.has(id)||!busy)counts.set(id,Number(post.fields.likes?.integerValue||0))
 const b=btn('',async()=>{
 if(!user||user.memberUntil<=Date.now())return login138()
 if(busy)return
 busy=true;paintLikes()
 const u=user
 try{
 if(!likes)await restoreLikes()
 if(!likes||user!==u)throw Error()
 const items={...likes.fields?.items?.mapValue?.fields}
 const delta=items[id]?.booleanValue?-1:1
 if(delta<0)delete items[id];else items[id]={booleanValue:true}
 const fields={last:{stringValue:id},items:{mapValue:{fields:items}}}
 const writes=[
 {transform:{document:post.name,fieldTransforms:[{fieldPath:'likes',increment:{integerValue:String(delta)}}]}},
 {update:{name:root.split('/v1/')[1]+'privateLikes/'+u.sub,fields},currentDocument:likes.updateTime?{updateTime:likes.updateTime}:{exists:false}}]
 const r=await window.siteFetch138(root.slice(0,-1)+':commit',{method:'POST',headers:headers138(),body:JSON.stringify({writes})})
 if(!r.ok)throw Error()
 if(delta>0)window.notifyEvent138?.({kind:'like',post:id},u)
 const [a,c]=(await r.json()).writeResults
 if(user===u)likes={fields,updateTime:c.updateTime}
 post.updateTime=a.updateTime
 const n=Number(a.transformResults[0].integerValue)
 counts.set(id,n)
 for(const page of pages.values())for(const doc of page.documents||[])if(doc.name===post.name)doc.fields.likes={integerValue:String(n)}
 }catch{await restoreLikes();alert('Не удалось сохранить лайк. Обнови ленту и попробуй ещё раз.')}
 finally{busy=false;paintLikes()}
 })
 b.className='heart138';b.dataset.heart=id;queueMicrotask(paintLikes);return b
}
let clipsRun
function stopClips(){
 clipsRun?.abort();clipsRun=null
 by('videos').classList.remove('active')
 page138.classList.remove('cinema138')
 page138.querySelectorAll('video').forEach(v=>v.pause())
}
by('videos').onclick=async()=>{
 back138()
 offset138=window.scrollY
 document.querySelectorAll('video,audio').forEach(v=>v.pause())
 const {signal}=clipsRun=new AbortController()
 main138.hidden=true;page138.hidden=false
 by('home').classList.remove('active');by('videos').classList.add('active')
 page138.classList.add('cinema138')
 page138.textContent='Загружаю видео…'
 window.scrollTo(0,0)
 const list=[],seen=new Set()
 let token=''
 try{
 do{
 let page=pages.get(token)
 if(!page){
 const r=await window.siteFetch138(root+'publicPosts?pageSize=10&orderBy=createdAt%20desc'+(token?'&pageToken='+encodeURIComponent(token):''),{signal})
 if(!r.ok)throw Error()
 page=await r.json();pages.set(token,page)
 }
 for(const post of page.documents||[]){
 const t=post.fields.text.stringValue,m=t.match(/(?:^|\n)\[138:video\] (https:\/\/\S+)$/)
 if(m&&safeLink(m[1])&&!seen.has(post.name)){
 seen.add(post.name);list.push({post,url:safeLink(m[1]),caption:t.slice(0,m.index)})
 }
 }
 token=page.nextPageToken
 }while(token&&!signal.aborted)
 }catch{if(!signal.aborted)page138.replaceChildren(btn('Загрузить видео заново',()=>by('videos').click()));return}
 if(signal.aborted)return
 if(!list.length){page138.replaceChildren(blank138(true));return}
 for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 let index=0,start,lock=0
 const stage=document.createElement('div'),bar=document.createElement('div')
 stage.className='reel138';bar.className='reelBar138'
 const card=document.createElement('section')
 card.className='clipCard138'
 card.append(stage,bar)
 page138.replaceChildren(card)
 function show(step){
 index=(index+step+list.length)%list.length
 stage.querySelector('video')?.pause()
 const {post,url,caption}=list[index]
 stage.replaceChildren()
 const play=()=>{
 const canvas=document.createElement('canvas'),v=document.createElement('video')
 canvas.width=90;canvas.height=160
 v.controls=v.loop=v.playsInline=v.muted=true
 v.onloadeddata=()=>{
 const w=v.videoWidth,h=v.videoHeight,k=Math.max(90/w,160/h)
 canvas.getContext('2d').drawImage(v,(90-w*k)/2,(160-h*k)/2,w*k,h*k)
 }
 v.onerror=()=>{if(v.isConnected)stage.textContent='Видео недоступно'}
 stage.replaceChildren(canvas,v);v.src=url
 if(!document.hidden)v.play().catch(()=>{})
 }
 if(url.startsWith('https://ik.imagekit.io/ou4xdmnua/squad138/'))play()
 else stage.append(btn('Смотреть · '+new URL(url).hostname,play))
 const info=document.createElement('div')
 const author=document.createElement('b'),count=document.createElement('span')
 author.textContent='@'+post.fields.username.stringValue
 count.textContent=(index+1)+' / '+list.length
 const holder=document.createElement('span');holder.dataset.maskName=post.fields.username.stringValue;author.className='original138';holder.append(author);info.append(holder,count)
 if(caption){const desc=document.createElement('p');desc.textContent=caption;info.append(desc)}
 const uid=authorUid138(post.fields)
 if(uid)current138(uid,post.name.split('/publicPosts/')[1]).then(p=>{if(p&&info.isConnected){author.textContent='@'+p.username;holder.dataset.maskName=p.username}})
 bar.replaceChildren(info,heart(post))
 if(list.length>1)for(const [label,step,title] of [['↑',-1,'Предыдущее видео'],['↓',1,'Следующее видео']]){
 const button=btn(label,()=>show(step));button.setAttribute('aria-label',title);button.title=title;bar.append(button)
 }
 }
 stage.ontouchstart=e=>start=e.touches[0].clientY
 stage.ontouchend=e=>{const d=start-e.changedTouches[0].clientY;if(Math.abs(d)>45&&list.length>1)show(Math.sign(d))}
 stage.onwheel=e=>{if(e.ctrlKey)return;e.preventDefault();if(list.length>1&&Math.abs(e.deltaY)>8&&Date.now()>lock){show(Math.sign(e.deltaY));lock=Date.now()+550}}
 document.addEventListener('keydown',e=>{if(e.key==='Escape')back138();else if(list.length>1&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();show(e.key==='ArrowUp'?-1:1)}},{signal})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stage.querySelector('video')?.pause()},{signal})
 show(0)
}
render()
resume138()
verification138()

if(location.hash==='#kapi')kapi138()
