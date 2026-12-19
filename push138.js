self.addEventListener('push',event=>event.waitUntil((async()=>{
 const d=event.data?.json()||{}
 const actions={follow:'Новый подписчик',like:'Новый лайк',comment:'Комментарий к посту',reply:'Ответ на комментарий',mention:'Вас упомянули'}
 const tabs=await clients.matchAll({type:'window'})
 for(const t of tabs)t.postMessage('inbox138')
 await self.registration.showNotification('138 · '+(actions[d.kind]||'Уведомление'),{body:'@'+d.username,tag:d.id,icon:'138.svg',data:{id:d.id}})
})()))
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil((async()=>{
 const url=new URL('./',self.registration.scope)
 for(const t of await clients.matchAll({type:'window'})){
 if(new URL(t.url).pathname===url.pathname){await t.focus();t.postMessage('openInbox138');return}
 }
 url.hash='notifications'
 await clients.openWindow(url.href)
 })())
})
