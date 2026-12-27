let vip138=new Set(),admins138=new Set(),mods138=new Set(),partners138=new Set(),verified138=new Set()
function partnerKey138(value){
 return String(value).trim().toLowerCase().replace(/^@+/,'').trim()
}
function badgeList138(fields,pattern){
 const result=new Set()
 for(const [key,value] of Object.entries(fields)){
 const match=key.trim().match(pattern)
 if(match&&(value===true||String(value).trim().toLowerCase()==='true')){
 const name=partnerKey138(match[1])
 if(/^[a-z0-9_.]{1,32}$/.test(name))result.add(name)
 }
 }
 return result
}
function badge138(el,name,member=el.dataset.member==='yes'){
 el.dataset.member=member?'yes':'no'
 el.querySelector('.vip138')?.remove()
 el.querySelector('.staff138')?.remove()
 el.querySelector('.partner138')?.remove()
 el.querySelector('.member138')?.remove()
 if(!name)return
 el.style.columnGap="0px";el.dataset.verify=name
 el.querySelector('svg')?.remove()
 if(el.dataset.botVerified==="yes" || (!el.hasAttribute('data-bot-verified')&&verified138.has('@'+name.toLowerCase())))el.insertAdjacentHTML('beforeend','<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Верифицирован" width="18" height="18" viewBox="0 0 24 24" style="vertical-align:-.17em;margin-left:4px;flex:none;display:inline-block"><title>Верифицирован в 138</title><path fill="#ff602c" d="M12 0 15 2.4 19 2.3 20 6 23.5 8 22 12 23.5 16 20 18 19 21.7 15 21.6 12 24 9 21.6 5 21.7 4 18 .5 16 2 12 .5 8 4 6 5 2.3 9 2.4Z"/><path fill="none" stroke="#111" stroke-width="3" d="m6.6 11.8 3.6 3.6 7.5-7.5"/></svg>')
 const handle=partnerKey138(name)
 const admin=admins138.has(handle)
 if(!el.hasAttribute('data-bot-verified')&&(admin||mods138.has(handle))){
 const label=admin?'Администратор':'Модератор'
 const icon=admin?'<path d="M3 6l5 4 4-7 4 7 5-4-2 11H5zM6 21h12"/>':'<path d="M12 2 3 6v6c0 5 5 8 9 10 4-2 9-5 9-10V6zM8 12l3 3 5-6"/>'
 el.insertAdjacentHTML('beforeend','<span class="staff138 '+(admin?'admin138':'mod138')+'"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+icon+'</svg>'+label+'</span>')
 }
 if(!el.hasAttribute('data-bot-verified')&&partners138.has(partnerKey138(name)))el.insertAdjacentHTML('beforeend','<span class="partner138" title="Партнёр сквада 138"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24"><path fill="currentColor" d="M6 2h12l6 8-12 13L0 10z"/><path fill="none" stroke="#0b3841" stroke-width="1.8" stroke-linejoin="round" d="M2 10h20M12 21 8 10l4-7 4 7z"/></svg>Партнёр</span>')
 if(!el.hasAttribute('data-bot-verified')&&vip138.has(handle))el.insertAdjacentHTML('beforeend','<span class="vip138" title="VIP 138"><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1 15.4 8 23 9 17.5 14.5 19 22 12 18.5 5 22 6.5 14.5 1 9 8.6 8Z"/></svg>VIP</span>')
 if(member)el.insertAdjacentHTML('beforeend','<svg class="member138" role="img" aria-label="Участник Discord-сервера 138" width="32" height="18" viewBox="0 0 32 18" style="vertical-align:-.18em;display:inline-block;margin-left:4px;flex:none"><title>Участник Discord-сервера 138</title><rect x=".5" y=".5" width="31" height="17" rx="6" fill="#23365b" stroke="#789cff"/><g transform="translate(5.8 4.5) skewX(-10)" fill="#b8d5ff" fill-rule="evenodd"><path d="M0 2L3 0H5V9H2.3V3L0 4ZM7 0H13L14 1V3.5L13 4.5L14 5.5V8L13 9H7V7H11.5V5.5H8V3.5H11.5V2H7ZM17 0H22L23 1V3.5L22 4.5L23 5.5V8L22 9H17L16 8V5.5L17 4.5L16 3.5V1ZM18.5 2V3.5H20.5V2ZM18.5 5.5V7H20.5V5.5Z"/></g></svg>')
}
function verification138(){
 window.liveMarks138(db138,badge138,fields=>{
 vip138=badgeList138(fields,/^(?:vip|вип)\s*:\s*(.+)$/iu)
 partners138=badgeList138(fields,/^(?:partner|партн[её]р)\s*:\s*(.+)$/iu)
 admins138=badgeList138(fields,/^(?:admin|administrator|админ|администратор)\s*:\s*(.+)$/iu)
 mods138=badgeList138(fields,/^(?:mod|moderator|модер|модератор)\s*:\s*(.+)$/iu)
 pinOwner138='discord_'+String(fields.pinOwner||'')
 const selected=typeof fields.pinnedPost==='string'?fields.pinnedPost:''
 if(selected!==pin138)watchPin138(selected);else paintPin138()
 verified138=new Set(Object.keys(fields).filter(k=>fields[k]===true).map(k=>k.toLowerCase()))
 document.querySelectorAll('[data-verify]').forEach(el=>badge138(el,el.dataset.verify))
 if(featured138&&!featured138.isConnected)featured138.querySelectorAll('[data-verify]').forEach(el=>badge138(el,el.dataset.verify))
 })
}
let pin138='',pinOwner138='',pinStop138,featured138,writingPin138=false
const id138=el=>el.record.name.split('/').pop()
const pinIcon138='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 3 7 7-2 1-5 4-1 5-9-9 5-1 4-5zM9 15l-6 6"/></svg>'
async function setPin138(id){
 if(writingPin138||!signed138()||user.sub!==pinOwner138)return
 const next=pin138===id?'':id
 if(next&&pin138&&!confirm('Заменить текущую закреплённую публикацию?'))return
 writingPin138=true
 paintPin138()
 try{
 const r=await window.siteFetch138(root+'verifedusers/username?updateMask.fieldPaths=pinnedPost&currentDocument.exists=true',{method:'PATCH',headers:headers138(),body:JSON.stringify({fields:{pinnedPost:{stringValue:next}}})})
 if(!r.ok)throw Error()
 }catch{alert('Не удалось изменить закреп. Проверь права доступа и обнови страницу.')}
 finally{writingPin138=false;paintPin138()}
}
function paintPin138(){
 const rows=[...wall.querySelectorAll(':scope > article')]
 const existing=rows.find(el=>id138(el)===pin138)
 let slot=wall.querySelector(':scope > .featuredSlot138')
 if(!existing&&featured138&&pin138&&!filtered){
 if(!slot){slot=document.createElement('section');slot.className='featuredSlot138'}
 if(slot.firstChild!==featured138)slot.replaceChildren(featured138)
 if(slot!==wall.firstElementChild)wall.prepend(slot)
 rows.push(featured138)
 }else slot?.remove()
 for(const el of rows){
 const id=id138(el),on=id===pin138
 el.classList.toggle('featured138',on&&!filtered)
 let label=el.querySelector(':scope > .pinLabel138')
 if(on&&!filtered&&!label){
 label=document.createElement('div');label.className='pinLabel138'
 label.innerHTML=pinIcon138+'Закреплено';el.prepend(label)
 }else if(!on||filtered)label?.remove()
 let b=el.querySelector(':scope > .actions138 > .pinAction138')
 if(!signed138()||user.sub!==pinOwner138){b?.remove();continue}
 if(!b){b=btn('',()=>setPin138(id));b.className='pinAction138';el.querySelector(':scope > .actions138')?.append(b)}
 b.setAttribute('aria-pressed',String(on));b.disabled=writingPin138
 b.title=on?'Открепить':'Закрепить';b.setAttribute('aria-label',b.title)
 b.innerHTML=pinIcon138+'<span>'+b.title+'</span>'
 }
}
async function watchPin138(id){
 pinStop138?.();pinStop138=null;featured138=null
 pin138=/^[A-Za-z0-9_-]{1,128}$/.test(id||'')?id:''
 paintPin138()
 if(!pin138)return
 try{
 const {fs,db}=await db138()
 if(id!==pin138)return
 let seq=0
 pinStop138=fs.onSnapshot(fs.doc(db,'publicPosts',id),async snap=>{
 const ticket=++seq
 if(id!==pin138)return
 if(!snap.exists()){featured138=null;paintPin138();return}
 const post=doc138(snap)
 if(featured138&&featured138.record.fields.text.stringValue===post.fields.text.stringValue){
 featured138.record=post;paintLikes();return
 }
 const person=await current138(authorUid138(post.fields),id)
 if(id!==pin138||ticket!==seq)return
 featured138=article138(post,person,'publicPosts')
 paintPin138();paintLikes();countThreads138()
 },()=>{if(id===pin138){featured138=null;paintPin138()}})
 }catch{}
}

function relay138(url){
 return /^https:\/\/ik\.imagekit\.io\/ou4xdmnua\/squad138\/[a-zA-Z0-9_-]{1,160}\.[a-zA-Z0-9]{2,5}$/.test(url)?worker+'/media138/'+url.split('/').pop():''
}
function photo138(box,url){
 const source=new URL(url)
 const img=new Image()
 img.className='attachment'
 img.alt='Фото из публикации'
 img.referrerPolicy='no-referrer'
 const tools=document.createElement('span')
 tools.className='photoTools138'
 const original=document.createElement('a')
 original.href=url;original.target='_blank';original.rel='noopener noreferrer';original.textContent='Оригинал ↗'
 const retry=btn('Повторить',()=>load(0,true))
 retry.type='button'
 const status=document.createElement('span')
 status.role='status'
 tools.onclick=e=>e.stopPropagation()
 tools.append(status,retry,original)
 box.append(img,tools)
 let timer,seq=0
 const isGif=/\.gif$/i.test(source.pathname)
 const variants=isGif?['','orig-true']:['w-1080,c-at_max,f-webp,q-85','','w-900,c-at_max,f-jpg,q-85']
 const backup=relay138(url)
 if(backup)variants.splice(1,0,'cache','backup')
 function load(index,manual=false){
 const ticket=++seq
 clearTimeout(timer)
 const variant=variants[index]
 const target=new URL(source)
 if(variant)target.searchParams.set('tr',variant)
 if(manual)target.searchParams.set('retry',String(Date.now()))
 retry.hidden=true
 status.textContent='Загрузка…'
 img.hidden=true
 const fail=()=>{
 if(ticket!==seq)return
 clearTimeout(timer)
 if(index+1<variants.length)return load(index+1,manual)
 seq++;img.hidden=true;status.textContent='Фото не загрузилось';retry.hidden=false
 }
 img.onload=()=>{
 if(ticket!==seq)return
 if(!img.naturalWidth)return fail()
 clearTimeout(timer);img.hidden=false;status.textContent='';savePreview138(img,url)
 }
 img.onerror=fail
 if(variant==='cache'){cached138(img,url,fail);return}
 timer=setTimeout(fail,4500)
 img.src=variant==='backup'?backup:target.href
 }
 load(0)
}

function ticker138(value){
 const text=typeof value==='string'?value.replace(/\s+/g,' ').trim():''
 const old=document.getElementById('ticker138')
 if(!text){old?.remove();return}
 if(old?.querySelector('.tickerMessage138')?.textContent===text)return
 const box=document.createElement('section')
 box.id='ticker138';box.setAttribute('aria-label','Объявление 138')
 box.innerHTML='<div><strong><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"><path d="M3 9h5l11-5v16L8 15H3zM8 9v6m-3 0 2 6h4l-2-6"/></svg>138</strong><div class="tickerTrack138"><span class="tickerMessage138" dir="auto"></span></div><button type="button" aria-label="Остановить строку">Ⅱ</button></div>'
 const line=box.querySelector('span'),button=box.querySelector('button')
 line.textContent=text
 function pause(on){
 box.classList.toggle('still138',on)
 button.textContent=on?'▶':'Ⅱ'
 button.title=on?'Запустить строку':'Остановить строку'
 button.setAttribute('aria-label',button.title)
 }
 button.onclick=()=>pause(!box.classList.contains('still138'))
 pause(old?.classList.contains('still138')||matchMedia('(prefers-reduced-motion: reduce)').matches)
 if(old)old.replaceWith(box);else document.querySelector('.layout').before(box)
 const distance=line.scrollWidth+line.parentElement.clientWidth
 line.style.animationDuration=Math.max(13,distance/65)+'s'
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
 const tail=album138(original).tail
 area.value=original.slice(0,original.length-tail.length)
 area.maxLength=2000
 const media=document.createElement('div')
 media.className='editMedia138'
 const prepare=remove?null:attachments(media,error,false,{tail})
 const active=()=>dialog.open&&save.isConnected
 let committing=false
 const guard=e=>{if(committing)e.preventDefault()}
 dialog.addEventListener('cancel',guard)
 dialog.addEventListener('close',()=>{dialog.removeEventListener('cancel',guard);prepare?.dispose()},{once:true})
 error.role='status'
 area.placeholder='Текст публикации'
 const save=btn(remove?'Удалить':'Сохранить',async()=>{
 if(save.disabled)return
 save.disabled=true;area.disabled=true;media.inert=true;error.textContent=''
 try{
 if(!signed138())throw Error('Войди заново, чтобы изменить пост.')
 const text=remove?'':(await prepare(area.value.trim())).text
 if(!active())return
 if(!remove&&!text)throw Error('Добавь текст или вложение.')
 if(!remove&&text===original)return dialog.close()
 error.textContent='Сохраняю…'
 const latest=await window.siteFetch138(root+'publicPosts/'+post.name.split('/').pop(),{cache:'no-store'})
 if(!latest.ok)throw Error()
 const before=await latest.json()
 if(before.fields.text.stringValue!==original){error.textContent='Пост изменился. Открой меню заново.';return}
 if(!active())return
 committing=true;cancel.disabled=true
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
 delete item.dataset.media;body.textContent=text;readAttachment(body);window.names138(body)
 }
 dialog.close()
 }catch(e){error.textContent=/^[А-ЯЁ]|^ImageKit/.test(e.message)?e.message:'Не удалось сохранить. Проверь соединение.'}
 finally{committing=false;cancel.disabled=false;save.disabled=false;area.disabled=false;media.inert=false}
 })
 save.className='primary'
 const title=document.createElement('h2')
 title.textContent=remove?'Удалить пост со стены?':'Изменить пост'
 dialog.replaceChildren(title)
 if(!remove)dialog.append(area,media)
 else dialog.append('Пост и обсуждение исчезнут со стены. Отменить это нельзя.')
 const actions=document.createElement('div');actions.className='actions138'
 const cancel=btn('Отмена',()=>dialog.close())
 actions.append(cancel,save)
 dialog.append(error,actions);dialog.showModal()
 if(!remove)area.focus()
 }
}
function album138(text){
 const items=[]
 let rest=text
 while(items.length<6){
 const m=rest.match(/(?:^|\n)\[138:(video|image|audio|voice)\] (https:\/\/\S+)$/)
 if(!m||!safeLink(m[2]))break
 items.unshift({kind:m[1],url:m[2]});rest=rest.slice(0,m.index)
 }
 return {items,rest,tail:text.slice(rest.length)}
}
function grid138(body,items){
 const grid=document.createElement('span')
 grid.className='album138 n'+items.length
 const list=items.slice().sort((a,b)=>a.kind==='video'?1:b.kind==='video'?-1:0)
 const v=list.findIndex(x=>x.kind==='video')
 if(v>1)list.splice(1,0,...list.splice(v,1))
 function open(i){
 const d=document.createElement('dialog'),stage=document.createElement('div')
 d.className='viewer138'
 function control(label,fn){const b=btn(label,fn);b.type='button';return b}
 const count=document.createElement('b')
 function step(delta){
 i=(i+delta+list.length)%list.length
 stage.querySelector('video')?.pause();stage.replaceChildren()
 const {kind,url}=list[i]
 count.textContent=(i+1)+' / '+list.length
 if(kind==='image'&&relay138(url))photo138(stage,url);else attachView(stage,kind,url)
 }
 d.append(stage,control('←',()=>step(-1)),count,control('→',()=>step(1)),control('Закрыть',()=>d.close()))
 d.onkeydown=e=>{if(e.target.tagName!=='VIDEO'&&['ArrowRight','ArrowLeft'].includes(e.key))step(e.key==='ArrowRight'?1:-1)}
 d.onclose=()=>{stage.querySelector('video')?.pause();d.remove()}
 document.body.append(d);step(0);d.showModal()
 }
 list.forEach(({kind,url},i)=>{
 const tile=btn('',e=>{e.stopPropagation();open(i)})
 tile.type='button';tile.setAttribute('aria-label',mediaTypes[kind]+' '+(i+1))
 grid.append(tile)
 if(!relay138(url)){tile.textContent=mediaTypes[kind]+' ↗';return}
 const video=kind==='video',el=document.createElement(video?'video':'img')
 tile.append(el)
 if(video){
 el.muted=true;el.playsInline=true;el.preload='metadata';el.poster=url+'/ik-thumbnail.jpg?tr=w-480'
 const badge=document.createElement('small');badge.textContent='Видео';tile.append(badge)
 el.onloadedmetadata=()=>{if(Number.isFinite(el.duration))badge.textContent=Math.floor(el.duration/60)+':'+String(Math.floor(el.duration%60)).padStart(2,'0')}
 tile.className='movie138'
 }else{el.loading='lazy';el.alt=''}
 const sources=[video?url:url+'?tr=w-800,c-at_max,f-webp,q-82',relay138(url),...video?[]:[url]]
 let timer,checked=false
 const advance=()=>{
 clearTimeout(timer)
 if(!video&&!checked&&el.hasAttribute('src')){checked=true;cached138(el,url,advance);return}
 if(!sources.length){if(!video)el.replaceWith('Открыть');return}
 el.src=sources.shift()
 timer=setTimeout(()=>{if(el.isConnected&&!(video?el.readyState:el.naturalWidth))advance()},6000)
 }
 el.addEventListener(video?'loadedmetadata':'load',()=>{clearTimeout(timer);if(!video)savePreview138(el,url)})
 el.onerror=advance;advance()
 })
 body.append(grid);body.parentElement.dataset.media='Галерея'
}
const pausedVideo138='Публикация видео временно недоступна. Можно добавить до 5 фото или записать голосовое.'
async function rememberMedia138(url,blob){
 if(!relay138(url)||!blob.size||blob.size>6000000||!/^image\/(jpeg|png|webp|gif)$|^audio\//.test(blob.type))return
 try{
 const cache=await caches.open('squad138-media-v1')
 await cache.put(url,new Response(blob,{headers:{'Content-Type':blob.type}}))
 const keys=await cache.keys()
 for(const k of keys.slice(0,Math.max(0,keys.length-20)))await cache.delete(k)
 }catch{}
}
async function cached138(el,url,otherwise){
 try{
 const file=await (await caches.open('squad138-media-v1')).match(url)
 if(file){
 const blob=await file.blob()
 if(el.tagName==='IMG'?!blob.type.startsWith('image/'):!blob.type.startsWith('audio/'))return otherwise()
 const local=URL.createObjectURL(blob)
 el.src=local
 const release=setInterval(()=>{if(!el.isConnected||el.src!==local){clearInterval(release);URL.revokeObjectURL(local)}},5000)
 return
 }
 }catch{}
 otherwise()
}
function retryPlayer138(el,url,onfail){
 const backup=relay138(url)
 let stage=0,timer
 const arm=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(el.isConnected&&!el.readyState)next()},8500)}
 const next=()=>{
 clearTimeout(timer)
 if(!backup||stage>=2)return onfail()
 const play=!el.paused
 if(stage++===0&&el.tagName==='AUDIO'){
 cached138(el,url,next);return
 }
 stage=2;el.src=backup;arm()
 if(play)el.play().catch(()=>{})
 }
 el.onerror=next
 el.addEventListener('loadstart',arm)
 el.addEventListener('loadedmetadata',()=>clearTimeout(timer))
 el.addEventListener('emptied',()=>clearTimeout(timer))
}

async function savePreview138(img,url){
 if(!relay138(url)||!img.src.startsWith('https://')||img.src===url||!img.src.startsWith(url+'?'))return
 try{
 const cache=await caches.open('squad138-media-v1')
 if(await cache.match(url))return
 const res=await fetch(img.src,{cache:'force-cache',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(5000)})
 if(res.ok)await rememberMedia138(url,await res.blob())
 }catch{}
}
