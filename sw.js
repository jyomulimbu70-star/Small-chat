// lets Android show notifications, and opens PairChat when one is tapped
self.addEventListener('notificationclick',e=>{e.notification.close();
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(c=>c.url.startsWith(self.registration.scope));return w?w.focus():clients.openWindow('./')}))});
// alert sent by the Cloudflare Worker, works while PairChat is closed
self.addEventListener('push',e=>{e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
if(l.some(c=>c.visibilityState==='visible'))return;
return self.registration.showNotification('PairChat',{body:'New message on PairChat',tag:'pairchat',renotify:true,icon:'icon-192.png'})}))});
