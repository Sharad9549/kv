self.addEventListener("install",e=>{
e.waitUntil(caches.open("gym").then(c=>c.addAll([
"index.html","dashboard.html","members.html","style.css","app.js"
])));
});