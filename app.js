const select=selector=>document.querySelector(selector)
const modal=select('dialog')
const names=['ronin','mira','ghost','niko','luna','keks','vhs','Вы']
const roles=['Старожил','DJ','Модератор','Участник','Художник','Участник','Участник','Гость']
const activities=['Ghost of Tsushima','Слушает музыку','Counter-Strike 2','В голосовом','В сети','Minecraft','В сети']
const pages=['Стена','События','Участники','Медиа','Закладки','Профиль']
const icons=['panels-top-left','calendar-days','users','images','bookmark','user-round']
const events=[['Сегодня, 21:00','CS2 • Микс 5×5','5×5',8],['Завтра, 20:00','Музыкальный вечер','FM',5],['Послезавтра, 19:30','Вечер в голосовом','VOX',6]]
const posts=[
 {id:0,user:0,time:'12 мин назад',text:'Залип в Ghost of Tsushima. Тут каждый кадр — обои на рабочий стол. Кто ещё проходит?',src:'dusk.webp',likes:38,comments:[[4,'Вот это свет! Можно на заставку?'],[3,'Я на втором острове, в фотомоде уже часов десять'],[0,'Забирай, конечно!']]},
 {id:1,user:1,time:'34 мин назад',text:'Собрала немного ночного вайба для каток. Врубайте в наушниках 🎧',music:true,likes:24,comments:[[6,'На повторе'],[2,'Вечером ставим в войсе!']]},
 {id:2,user:2,time:'час назад',text:'На микс в 21:00 осталось два места. Заходим в войс за 10 минут, там поделимся на команды.',event:true,likes:17,comments:[[5,'Я с вами']]},
 {id:3,user:3,time:'2 часа назад',text:'Кто сегодня просто поболтать? Сижу в «Кухне», залетайте ☕',likes:9,comments:[[1,'Через пять минут буду!']]}]
let page=0,sub=false,sort=false,profile=7,opened=-1,attachment='',video=false
const state=JSON.parse(localStorage.squad||'{"following":[1,2],"likes":[],"saved":[],"going":[],"comments":{}}')
const escapeText=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const icon=name=>`<i aria-hidden="true" class="icon-${name}"></i>`
const button=(action,body,cls='',label='')=>`<button data-act="${action}" class="${cls}" ${label?`aria-label="${label}" title="${label}"`:''}>${body}</button>`
const avatar=user=>`<img class="ava" src="${user}.svg" alt="">`
const person=user=>button('person:'+user,avatar(user)+`<b>${names[user]}</b>`,'person')
const logo=`<svg viewBox="0 0 149 50" width="126" aria-label="138"><g fill="currentColor" transform="translate(10 1) skewX(-11)"><path d="M0 9 16 0H30V48H14V16L0 23Z"/><path d="M35 0H70L77 7V19L71 24 77 29V41L70 48H34V36H61V29H43V19H61V12H35Z"/><path fill-rule="evenodd" d="M88 0H116L123 7V19L117 24 123 29V41L116 48H88L81 41V29L87 24 81 19V7ZM96 11V19H108V11ZM96 29V37H108V29Z"/><path fill="#ff602c" d="M128 35H141V48H128Z"/></g></svg>`
function header(){return button('page:0',logo,'logo','Стена')+`<nav>${pages.map((name,index)=>button('page:'+index,icon(icons[index])+`<span>${name}</span>`,page===index?'active':'',name)).join('')}</nav>`+button('compose',icon('plus')+'<span>Новый пост</span>','primary new','Новый пост')+`<footer>${button('login',icon('gamepad-2')+(state.login?'Выйти':'Войти с Discord')+'<small>демо</small>','discord')}</footer>`}
function eventCard(index){const [date,title,type,count]=events[index],going=state.going.includes(index);return `<section class="event"><div class="poster"><svg viewBox="0 0 300 100" aria-hidden="true"><g transform="skewX(-19)" fill="#191817">${Array.from({length:17},(_,num)=>`<rect x="${num*7+5}" width="${num*.32+1}" height="100"/>`).join('')}<text x="132" y="86" font-family="Arial,sans-serif" font-size="102" font-weight="1000" letter-spacing="-9">${type}</text></g></svg></div><div class="eventbody"><small>${date} мск</small><h3>${title}</h3><div class="row group">${[2,1,3].map(avatar).join('')}<span>+${count-3+Number(going)}</span>${button('going:'+index,going?icon('check')+' Иду':'Я пойду',going?'going':'rsvp')}</div></div></section>`}
function member(user){return button('person:'+user,avatar(user)+`<div><b>${names[user]}</b><small>${activities[user]}</small></div>`+icon(['gamepad-2','headphones','gamepad-2','mic','circle','gamepad-2','circle'][user]),'member')}
function side(){return `<h2>Ближайшее событие ${button('page:1',icon('arrow-up-right'),'','Все события')}</h2>${eventCard(0)}<h2><em></em>Онлайн <small>7</small>${button('page:2',icon('arrow-up-right'),'','Все участники')}</h2>${names.slice(0,5).map((name,index)=>member(index)).join('')}`}
function media(post){const html=player(post.src,post.kind||'image');return post.kind==='audio'||post.kind==='video'?html:button('view:'+post.id,html,'art')}
function track(){return `<div class="track">${button('play',icon('play'),'play','Воспроизвести')}<div><b>mira — after midnight</b><div class="wave">${Array.from({length:90},(_,index)=>`<u style="height:${3+Math.abs(Math.sin(index*78)*Math.cos(index/8))*21}px"></u>`).join('')}</div></div><small>0:24</small></div>`}
function postHTML(post){const {id,user}=post,liked=state.likes.includes(id),saved=state.saved.includes(id),comments=post.comments.concat(state.comments[id]||[])
return `<article><div class="row">${person(user)}<small>·　${post.time}</small>${button('more:'+id,icon('ellipsis'),'end','Действия')}</div><p>${escapeText(post.text)}</p>${post.src?media(post):post.music?track():post.event?button('page:1',icon('calendar-days')+' События','link'):''}<div class="actions">${button('likes:'+id,icon('heart')+(post.likes+Number(liked)),liked?'on':'','Нравится')}${button('comment:'+id,icon('message-circle')+comments.length,'','Комментарии')}${button('saved:'+id,icon('bookmark'),'end '+(saved?'on':''),'Закладка')}</div>${opened===id?`<div class="comments">${comments.map(([author,message])=>`<div>${person(author)} ${escapeText(message)}</div>`).join('')}<form><input maxlength="500" placeholder="Ваш комментарий" required>${button('send:'+id,icon('send'),'','Отправить')}</form></div>`:''}</article>`}
function follow(user){return button('following:'+user,state.following.includes(user)?'Отписаться':'Подписаться','primary')}
function feed(){let list=posts.slice(),top=`<h1>${pages[page]}</h1>`
if(!page){top=`<small style="display:block;padding:10px 14px">Демо 138 · Посты видны только тебе до обновления страницы</small><div class="tabs">${['Лента','Подписки'].map((title,index)=>button('tab:'+index,title,sub===!!index?'selected':'')).join('')}${button('sort',icon('sliders-horizontal'),'end '+(sort?'on':''),'Сортировка')}</div>${button('compose',avatar(7)+'Что нового?'+icon('image'),'compose')}`;if(sub)list=list.filter(post=>state.following.includes(post.user));if(sort)list.sort((first,second)=>second.likes-first.likes)}
if(page===1)return top+events.map((event,index)=>eventCard(index)).join('')
if(page===2)return top+names.slice(0,7).map((name,index)=>`<div class="row directory">${member(index)}${follow(index)}</div>`).join('')
if(page===3)return top+list.filter(post=>post.src).map(media).join('')
if(page===4)list=list.filter(post=>state.saved.includes(post.id))
if(page===5){top+=`<section class="profile">${avatar(profile)}<h2>${names[profile]}</h2><p>Роль в Discord: ${roles[profile]}</p>${profile===7?button('login',state.login?'Выйти из демо':'Войти с Discord · демо','primary')+button('compose','Новый пост','link'):follow(profile)}</section>`;list=list.filter(post=>post.user===profile)}
return top+(list.map(postHTML).join('')||`<p>Пока нет записей</p>${!page?button('page:2','Найти участников','link'):''}`)}
function render(){stopMusic();localStorage.squad=JSON.stringify(state);names[7]=state.login?'player138':'Вы';roles[7]=state.login?'Участник':'Гость';select('header').innerHTML=header();select('main').innerHTML=feed();select('aside').innerHTML=side()}
function popup(content,wide=false){modal.className=wide?'wide':'';modal.innerHTML=button('close',icon('x'),'close','Закрыть')+content;modal.showModal()}
let kind='image',picked
function direct(value){
 const u=new URL(value)
 if(u.protocol!=='https:'||u.username||u.password)throw Error('Нужна прямая HTTPS-ссылка')
 return u.href.replaceAll('"','%22').replaceAll('<','%3C').replaceAll('>','%3E')
}
function player(src,type){
 const el=document.createElement(type==='image'?'img':type==='audio'?'audio':'video')
 el.src=src;el.setAttribute('referrerpolicy','no-referrer')
 if(type!=='image'){el.controls=true;el.preload='metadata'}
 else el.alt='Вложение'
 return el.outerHTML
}
function preview(){
 select('#preview').innerHTML=attachment?player(attachment,kind)+button('remove','Убрать','link'):''
 select('#upload').hidden=!picked
 select('#notice').textContent=picked?'Файл пока только в этом браузере. Загрузка сделает его общедоступным.':''
}
function resetMedia(){
 if(attachment.startsWith('blob:'))URL.revokeObjectURL(attachment)
 attachment='';picked=null
}
function composer(){
 resetMedia()
 popup(`<h2>Новый пост</h2><textarea placeholder="Что нового?" maxlength="2000" autofocus></textarea><div id="preview"></div>
 <div class="media-tools"><label>Выбрать файл<input id="local" type="file" accept="image/*,video/*,audio/*"></label>
 <select id="kind" aria-label="Тип ссылки"><option value="image">Фото</option><option value="video">Видео</option><option value="audio">Аудио</option></select>
 <input id="url" type="url" placeholder="Прямая HTTPS-ссылка"><button id="attach">Прикрепить ссылку</button>
 <details id="upload" hidden><summary>Загрузить на Cloudinary</summary>
 <input id="cloud" placeholder="Cloud name"><input id="preset" placeholder="Unsigned upload preset"><button id="push">Загрузить публично</button></details>
 <small role="status" id="notice"></small>${button('publish','Опубликовать','primary')}</div>`)
 const get=s=>modal.querySelector(s),notice=get('#notice')
 get('#local').onchange=e=>{
  const f=e.target.files[0];if(!f)return
  if(!/^(audio|video|image)\//.test(f.type))return notice.textContent='Выбери фото, аудио или видео'
  resetMedia();picked=f;kind=f.type.split('/')[0];attachment=URL.createObjectURL(f);preview()
 }
 get('#attach').onclick=()=>{
  try{const u=direct(get('#url').value);resetMedia();attachment=u;kind=get('#kind').value;preview()}
  catch{notice.textContent='Проверь прямую HTTPS-ссылку'}
 }
 get('#push').onclick=async()=>{
  const cloud=get('#cloud').value.trim(),preset=get('#preset').value.trim(),file=picked
  if(!file||!/^[a-zA-Z0-9_-]+$/.test(cloud)||!preset)return notice.textContent='Укажи Cloud name и preset'
  const data=new FormData();data.append('file',file);data.append('upload_preset',preset)
  const controls=[...modal.querySelectorAll('button,input,select')];controls.forEach(x=>x.disabled=true)
  notice.textContent='Загрузка…'
  try{
   const res=await fetch('https://api.cloudinary.com/v1_1/'+cloud+'/'+(kind==='image'?'image':'video')+'/upload',{method:'POST',body:data})
   if(!res.ok)throw Error()
   const url=direct((await res.json()).secure_url)
   if(picked!==file||!notice.isConnected)return
   resetMedia();attachment=url;get('#url').value=url;get('#kind').value=kind;preview()
   notice.textContent='Готово. Прямая ссылка в поле выше. Удаление поста не удаляет файл с хостинга.'
  }catch{notice.textContent='Не удалось загрузить. Проверь сеть, формат, размер и настройки preset.'}
  finally{controls.forEach(x=>x.disabled=false)}
 }
}
let audio,timer
function stopMusic(){clearTimeout(timer);if(audio){audio.close();audio=null}const play=select('.play');if(play){play.innerHTML=icon('play');play.closest('.track').classList.remove('playing')}}
function music(){if(audio)return stopMusic();audio=new AudioContext();select('.play').innerHTML=icon('pause');select('.track').classList.add('playing');for(let beat=0;beat<96;beat++){const tone=audio.createOscillator(),gain=audio.createGain(),start=audio.currentTime+beat*.25;tone.frequency.value=[220,329.63,440,493.88,554.37,440,329.63,246.94][beat%8]*(beat%4?1:.5)*[1,.84,.75,.89][Math.floor(beat/16)%4];gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(.12,start+.03);gain.gain.exponentialRampToValueAtTime(.001,start+.65);tone.connect(gain).connect(audio.destination);tone.start(start);tone.stop(start+.7)}timer=setTimeout(stopMusic,24000)}
document.addEventListener('submit',event=>{event.preventDefault();event.target.querySelector('button').click()})
document.addEventListener('click',event=>{
const target=event.target.closest('[data-act]');if(!target)return;event.preventDefault();const [action,key]=target.dataset.act.split(':'),id=Number(key),post=posts.find(item=>item.id===id)
if(action==='play')return music()
if(action==='compose')return composer()
if(action==='remove'){resetMedia();select('#local').value='';return preview()}
if(action==='publish'){const text=select('textarea').value.trim();if(!text&&!attachment)return select('textarea').focus();posts.unshift({user:7,time:'только что',id:Date.now(),text,src:attachment,kind,likes:0,comments:[]});attachment="";picked=null;page=0;sub=sort=false;window.scrollTo(0,0)}
if(action==='view')return popup(player(post.src,'image'),true)
if(action==='login')return popup(`<h2>Discord · демо</h2><p>Локальная демонстрация без подключения к Discord. Пароль не нужен.</p>${button('confirm',state.login?'Выйти':'Войти как player138','primary')}`)
if(action==='confirm')state.login=!state.login
if(action==='sort')return popup(`<h2>Сначала</h2>${button('order:0','Новые',sort?'':'on')}${button('order:1','Популярные',sort?'on':'')}`)
if(action==='order')sort=!!id
if(action==='more')return popup(`<h2>${names[post.user]}</h2>${button('person:'+post.user,'Профиль')}${post.user===7?button('delete:'+id,'Удалить пост'):follow(post.user)}`)
if(action==='delete')posts.splice(posts.indexOf(post),1)
if(action==='close')return modal.close()
if(action==='page'||action==='person'){page=action==='person'?5:id;profile=action==='person'?id:7;if(!page)sub=false;window.scrollTo(0,0)}
if(action==='tab')sub=!!id
if(action==='comment')opened=opened===id?-1:id
if(action==='send'){const message=select('form input').value.trim();if(!message)return;(state.comments[id]??=[]).push([7,message])}
if(['likes','going','saved','following'].includes(action)){const values=state[action];if(values.includes(id))values.splice(values.indexOf(id),1);else values.push(id)}
if(modal.open)modal.close();render();if(action==='comment'&&opened===id)select('form input').focus()
})
render()
