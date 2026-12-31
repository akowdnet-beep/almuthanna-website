const $=id=>document.getElementById(id);let site=loadSite(),db=null,auth=null;
const fields=[['name','اسم المؤسسة'],['slogan','الشعار النصي'],['heroTitle','العنوان الرئيسي'],['heroText','النص الرئيسي'],['announcement','شريط الإعلان'],['whatsapp','واتساب'],['phone','الهاتف'],['email','البريد الإلكتروني']];
const lists=[['services','الخدمات'],['works','الأعمال'],['offers','العروض'],['posts','المنشورات']];
function esc(t){return String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function draw(){$('fields').innerHTML=fields.map(([k,l])=>`<label>${l}</label>${k.includes('Text')?`<textarea data-field="${k}">${esc(site[k])}</textarea>`:`<input data-field="${k}" value="${esc(site[k])}">`}`).join('');
$('lists').innerHTML=lists.map(([k,l])=>`<div class="panel"><h2>${l}</h2><div id="list-${k}">${(site[k]||[]).map((x,i)=>item(k,x,i)).join('')}</div><button class="btn ghost" data-add="${k}">+ إضافة</button></div>`).join('');
document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{collect();site[b.dataset.add].unshift({icon:'✦',title:'',desc:'',tag:'',link:'',image:''});draw()});
document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{collect();const[k,i]=b.dataset.del.split(':');site[k].splice(+i,1);draw()});}
function item(k,x,i){return `<div class="item"><div class="row"><div><label>العنوان</label><input data-k="${k}" data-i="${i}" data-f="title" value="${esc(x.title)}"></div><div><label>التصنيف</label><input data-k="${k}" data-i="${i}" data-f="tag" value="${esc(x.tag)}"></div></div><label>الوصف</label><textarea data-k="${k}" data-i="${i}" data-f="desc">${esc(x.desc)}</textarea><div class="row"><div><label>الرابط</label><input data-k="${k}" data-i="${i}" data-f="link" value="${esc(x.link)}"></div><div><label>رابط الصورة</label><input data-k="${k}" data-i="${i}" data-f="image" value="${esc(x.image)}"></div></div><label>رفع صورة</label><input type="file" accept="image/*" data-img="${k}:${i}"><div style="margin-top:12px"><button class="btn danger small" data-del="${k}:${i}">حذف</button></div></div>`}
function collect(){document.querySelectorAll('[data-field]').forEach(e=>site[e.dataset.field]=e.value);document.querySelectorAll('[data-k]').forEach(e=>site[e.dataset.k][+e.dataset.i][e.dataset.f]=e.value)}
document.addEventListener('change',e=>{const f=e.target.dataset.img;if(!f||!e.target.files[0])return;const r=new FileReader();r.onload=()=>{collect();const[k,i]=f.split(':');site[k][+i].image=r.result;draw()};r.readAsDataURL(e.target.files[0])});
async function initFirebase(){if(!window.FIREBASE_CONFIG||!window.FIREBASE_CONFIG.apiKey||window.FIREBASE_CONFIG.apiKey.includes('ضع'))return false;
const {initializeApp}=await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js');
const a=await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js');
const f=await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js');
const app=initializeApp(window.FIREBASE_CONFIG);auth=a.getAuth(app);db=f.getFirestore(app);
window._fb={a,f};return true}
function show(){$('loginPanel').hidden=true;$('editor').hidden=false;$('bar').hidden=false;draw()}
$('loginBtn').onclick=async()=>{try{if(await initFirebase()){await window._fb.a.signInWithPopup(auth,new window._fb.a.GoogleAuthProvider());
const snap=await window._fb.f.getDoc(window._fb.f.doc(db,'site','content'));if(snap.exists())site=snap.data();}
show()}catch(e){$('loginMsg').textContent='تعذر الدخول. تحقق من حساب Google وإعداد Firebase.'}};
$('publishBtn').onclick=async()=>{collect();saveSite(site);try{if(db)await window._fb.f.setDoc(window._fb.f.doc(db,'site','content'),site);alert(db?'تم الحفظ والنشر على الموقع.':'حُفظ محليًا. أكمل إعداد Firebase للنشر العام.')}catch(e){alert('تعذر النشر. تحقق من صلاحيات Firebase.')}};
$('exportBtn').onclick=()=>{collect();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(site,null,2)],{type:'application/json'}));a.download='almuthanna-site-backup.json';a.click()};
$('logoutBtn').onclick=async()=>{if(auth)await window._fb.a.signOut(auth);location.reload()};