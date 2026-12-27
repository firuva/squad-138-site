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
 clearTimeout(timer);img.hidden=false;status.textContent=''
 }
 img.onerror=fail
 timer=setTimeout(fail,12000)
 img.src=target.href
 }
 load(0)
}
