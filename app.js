const $=id=>document.getElementById(id),esc=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function render(s){document.title=s.name;if(s.logo){document.querySelectorAll('.brand img,.logo-card img').forEach(function(i){i.src=s.logo});var ic=document.querySelector('link[rel=icon]');if(ic)ic.href=s.logo;}$('brandName').innerHTML=esc(s.name)+'<small>'+esc(s.slogan)+'</small>';$('slogan').textContent=s.name;$('heroTitle').innerHTML=esc(s.heroTitle).replace('إبداع رقمي','<span>إبداع رقمي</span>');$('heroText').textContent=s.heroText;$('announcement').textContent=s.announcement;$('footName').textContent=s.name;
$('servicesGrid').innerHTML=(s.services||[]).map(x=>`<article class="card"><div class="icon">${esc(x.icon||'✦')}</div><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p><span class="tag">${esc(x.tag)}</span></article>`).join('');
const card=x=>`<article class="card">${x.image?`<img class="cover" src="${esc(x.image)}" alt="${esc(x.title)}">`:''}<h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p><span class="tag">${esc(x.tag)}</span>${x.link?`<div style="margin-top:16px"><a class="btn small" target="_blank" rel="noopener" href="${esc(x.link)}">افتح الرابط</a></div>`:''}</article>`;
$('worksGrid').innerHTML=(s.works||[]).map(card).join('');$('postsGrid').innerHTML=(s.posts||[]).map(card).join('');
$('offersGrid').innerHTML=(s.offers||[]).map(x=>`<article class="card"><div class="icon">✦</div><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p><span class="tag">${esc(x.tag)}</span><div style="margin-top:16px"><a class="btn small" href="#contact">اطلب العرض</a></div></article>`).join('');
let c='';if(s.whatsapp)c+=`<a class="btn" target="_blank" href="https://wa.me/${esc(String(s.whatsapp).replace(/\D/g,''))}">واتساب</a>`;if(s.phone)c+=`<a class="btn ghost" href="tel:${esc(s.phone)}">اتصال</a>`;if(s.email)c+=`<a class="btn ghost" href="mailto:${esc(s.email)}">بريد إلكتروني</a>`;$('contactActions').innerHTML=c||'<span class="note">أضف أرقام التواصل من تطبيق الإدارة.</span>';}
render(loadSite());
if(window.FIREBASE_CONFIG&&window.FIREBASE_CONFIG.apiKey&&!window.FIREBASE_CONFIG.apiKey.includes('ضع')){
 const {initializeApp}=await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js');
 const {getFirestore,doc,onSnapshot}=await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js');
 const db=getFirestore(initializeApp(window.FIREBASE_CONFIG));
 onSnapshot(doc(db,'site','content'),snap=>{if(snap.exists()){const s=snap.data();saveSite(s);render(s);}},()=>{});
}