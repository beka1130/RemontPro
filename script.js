const D=document,H=D.documentElement;let page=location.hash.slice(1)||"index";
const $=(s,e=D)=>e.querySelector(s),$$=(s,e=D)=>[...e.querySelectorAll(s)],J=a=>a.join('');
const L=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const money=n=>Math.round(n).toLocaleString('en').replace(/,/g,' ')+" so'm";
const num=n=>Math.round(n).toLocaleString('en').replace(/,/g,' ');
const rd=x=>Math.round(x/1e4)*1e4;
const ADMIN={u:'mrBeka',p:'1130'};
H.dataset.theme=L('theme','dark');H.dataset.w=L('w',1)?1:0;

const SV=[["🔌","Elektr montaj","Rozetka, sim, elektr shit",80000,"nuqta"],["🚰","Santexnika","Quvur, kran, unitaz",150000,"dona"],["🎨","Bo'yoq ishlari","Devor va shiftni bo'yash",25000,"m²"],["🧱","Kafel yotqizish","Pol va devor kafeli",70000,"m²"],["🪟","Oyna o'rnatish","Plastik oynalar",400000,"dona"],["🚪","Eshik o'rnatish","Ichki eshiklar",250000,"dona"],["🧹","Tozalash","Ta'mirdan keyingi tozalash",15000,"m²"],["❄️","Konditsioner","O'rnatish va servis",350000,"dona"],["🪵","Laminat yotqizish","Parket va laminat",35000,"m²"],["🧰","Gipsokarton","Shift va devor",60000,"m²"],["🖼️","Oboy yopishtirish","Devor qog'ozi",20000,"m²"],["🔥","Isitish tizimi","Radiator va qozon",300000,"dona"]];
const MS=[["Azizbek Karimov","Santexnik",4.9,212,150000],["Dilshod Rahimov","Elektrik",4.8,180,80000],["Sardor Aliyev","Kafelchi",4.9,150,70000],["Jasur Toshmatov","Bo'yoqchi",4.7,95,25000],["Bobur Yusupov","Konditsioner ustasi",4.8,130,350000],["Otabek Nazarov","Duradgor",4.6,87,250000],["Mirzo Ergashev","Elektrik",4.7,120,80000],["Sherzod Abdullayev","Santexnik",4.5,64,150000]];
const KB=[[/kran|quvur|suv|santex|unitaz|oqib/,"Bu santexnik ishi. Narx 150 000 so'mdan. Avval suv jo'mragini yoping, keyin ustani chaqiring.","#masters","Santexniklarni ko'rish"],[/svet|rozetka|elektr|sim|chiroq|tok/,"Elektr ishlarida xavfsizlik muhim: avval avtomatni o'chiring. Elektrik narxi 80 000 so'mdan.","#masters","Elektriklarni ko'rish"],[/kafel|plitka|pol/,"Kafel yotqizish 70 000 so'm/m². Zaxira uchun 10% ko'proq kafel oling.","#calculator","Narxni hisoblash"],[/bo'yoq|boyoq|devor|oboy/,"Bo'yash 25 000 so'm/m², oboy 20 000 so'm/m². Devorni avval tekislab, gruntlang.","#calculator","Narxni hisoblash"],[/narx|qancha|necha/,"Aniq narxni kalkulyatorda hisoblang: tur, maydon, daraja va shahar bo'yicha (usta haqqi va material bilan).","#calculator","Kalkulyatorga o'tish"],[/qish|sovuq|isit|konditsioner/,"Qishda isitish tizimi va oynalar zichligini tekshiring. Radiator xizmati 300 000 so'mdan.","#services","Xizmatlarni ko'rish"]];
/* [nomi, usta haqqi (so'm/m²), material (so'm/m²)] — Toshkent, "Oddiy" daraja */
const CS=[["Kosmetik ta'mir",350000,350000],["Kapital ta'mir",950000,950000],["Sanuzel ta'miri",1900000,2000000],["Oshxona ta'miri",1200000,1300000],["Elektrik ishlari",120000,120000],["Santexnika",160000,220000],["Pol yotqizish",120000,280000],["Devor bezagi",260000,160000],["Shift ta'miri",110000,140000],["Eshik o'rnatish",40000,160000],["Deraza o'rnatish",50000,300000],["Tom ta'miri",140000,210000]];
/* [daraja, usta koeffitsiyenti, material koeffitsiyenti] */
const LV=[["Oddiy",1,1],["O'rtacha",1.2,1.5],["Kapital ta'mir",1.45,2.2]];
const CT=[["Toshkent",1],["Samarqand",.85],["Buxoro",.8],["Andijon",.82],["Namangan",.82],["Farg'ona",.8],["Qarshi",.78],["Nukus",.78]];

/* foydalanuvchilar statistikasi (brauzer xotirasida) */
let U=L('users',null);
if(!U){U=Array.from({length:24},(_,i)=>({id:'d'+i,name:'Mijoz '+(i+1),reg:i<17,seen:Date.now()-(i<4?6e4*i:864e5*(i%7+1))}));S('users',U)}
let me=L('me',{id:'u'+Date.now(),name:'Mehmon',reg:false}),O=[],chat=[],filt='Hammasi';
const touch=()=>{const r={...me,seen:Date.now()},i=U.findIndex(u=>u.id==me.id);i<0?U.push(r):U[i]=r;S('users',U);S('me',me)};touch();
const logout=()=>{me={id:'u'+Date.now(),name:'Mehmon',reg:false};touch();toast('👋 Tizimdan chiqdingiz');render()};

const NAV=[["index","🏠","Bosh sahifa"],["services","🧰","Xizmatlar"],["calculator","🧮","Narx kalkulyatori"],["masters","👷","Ustalar"],["orders","📦","Buyurtmalarim"],["ai","🤖","AI maslahatchi"],["admin","🔐","Admin panel"]];
const toast=t=>{const e=D.createElement('div');e.className='toast';e.textContent=t;D.body.append(e);setTimeout(()=>e.remove(),2600)};

/* ro'yxatdan o'tish oynasi */
function modal(t,addr,cb){const o=D.createElement('div');o.className='ov';o.innerHTML=`<form class="card m"><h3>${t}</h3><input name=n placeholder="Ismingiz" required value="${me.reg?me.name:''}"><input name=t placeholder="+998 90 123 45 67" required value="${me.tel||''}"><button class=btn>Tasdiqlash</button><button type=button class="btn o" data-x>Bekor qilish</button></form>`;D.body.append(o);o.onclick=e=>{if(e.target==o||e.target.dataset.x!=null)o.remove()};o.onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));me={...me,name:f.n,tel:f.t,reg:true};touch();o.remove();cb(f)}}

/* buyurtma formasi */
function orderForm(item,price,city,note){
 const names=[...new Set([item,...CS.map(s=>s[0]),...SV.map(s=>s[1])])];
 const o=D.createElement('div');o.className='ov';
 o.innerHTML=`<form class="card m of"><h3>Buyurtma berish</h3><div class=cg><label>Ism familiya<input name=n placeholder="Ismingiz" required value="${me.reg?me.name:''}"></label><label>Telefon raqam<input name=t placeholder="+998 90 123 45 67" required value="${me.tel||''}"></label><label>Xizmat turi<select name=s>${J(names.map(x=>`<option ${x==item?'selected':''}>${x}</option>`))}</select></label><label>Hudud<input name=h placeholder="Masalan, Toshkent" required value="${city||''}"></label></div><label>Manzil<input name=a placeholder="Ko'cha, uy raqami" required></label><label>Qo'shimcha ma'lumot<textarea name=q rows=4>${note||''}</textarea></label><button class=btn>Buyurtma yuborish →</button><button type=button class="btn o" data-x>Bekor qilish</button></form>`;
 D.body.append(o);
 o.onclick=e=>{if(e.target==o||e.target.dataset.x!=null)o.remove()};
 o.onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));me={...me,name:f.n,tel:f.t,reg:true};touch();O=L('orders',[]);O.push({id:Date.now()%1e6,item:f.s,price:+price||0,n:f.n,t:f.t,a:f.h+', '+f.a,q:f.q,st:'Yangi',d:new Date().toLocaleDateString()});S('orders',O);o.remove();toast('✅ Buyurtma qabul qilindi');render()}
}
const order=(item,price)=>orderForm(item,price,'','');

let raf;
function snow(){const c=$('#sn');if(!c)return;const x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=H.dataset.theme=='light'?'#8ab8e6':'#fff',f=Array.from({length:90},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*3+1,s:Math.random()+.5,d:Math.random()*6}));cancelAnimationFrame(raf);(function a(){x.clearRect(0,0,c.width,c.height);x.fillStyle=col;x.globalAlpha=.8;f.forEach(p=>{p.y+=p.s;p.x+=Math.sin(p.d+=.01)*.6;if(p.y>c.height)p.y=-5;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});raf=requestAnimationFrame(a)})()}

/* sahifalar */
const svCard=(s,i)=>`<div class=card><i>${s[0]}</i><h3>${s[1]}</h3><p>${s[2]}</p><b>${money(s[3])} / ${s[4]}</b><button class=btn data-o="${s[1]}|${s[3]}">Buyurtma berish</button></div>`;
const pages={
index:w=>`<div class=hero><div><span class=tag>${w?'🎄 YANGI YIL AKSIYASI: −15%':'✦ REMONTPRO XIZMATI'}</span><h1>${w?'Uyingizni yangi yilga tayyorlang.':'Uyingizni yangilang.'}<br><em>Biz bilan oson.</em></h1><p>Ta'mirlash uchun kerakli xizmatni tanlang, taxminiy narxni hisoblang va ustaga buyurtma qoldiring.</p><a class="btn w" href="#services">Xizmatlarni ko'rish →</a><a class="btn o" style="color:#fff;border-color:#fff8" href="#calculator">Narxni hisoblash</a><div class=st><div><b>12+</b><small>Xizmat turi</small></div><div><b>24/7</b><small>Ariza qabul qilish</small></div><div><b>1 joyda</b><small>Barcha yechimlar</small></div></div></div><div class=orb>${w?'⛄':'🏠'}</div></div><h3 class=sec>Mashhur xizmatlar</h3><div class=grid>${J(SV.slice(0,4).map(svCard))}</div>`,
services:()=>`<div class=grid>${J(SV.map(svCard))}</div>`,
calculator:()=>`<div class="card calc"><h3>Ta'mirlash narxini hisoblang</h3><p class=sub>Bu taxminiy hisob-kitob. Yakuniy narx usta ko'rigidan keyin belgilanadi.</p><div class=cg><label>Ta'mirlash turi<select id=cs>${J(CS.map((s,i)=>`<option value=${i}>${s[0]}</option>`))}</select></label><label>Xona maydoni (m²)<input id=cq type=number min=1 value=30></label><label>Ta'mirlash darajasi<select id=cl>${J(LV.map((s,i)=>`<option value=${i}>${s[0]}</option>`))}</select></label><label>Shahar<select id=cc>${J(CT.map((s,i)=>`<option value=${i}>${s[0]}</option>`))}</select></label></div><button class=btn id=cn style="margin-top:16px">Narxni hisoblash</button><div class=res><small>Taxminiy xarajat:</small><strong id=cr></strong><em id=cf></em><div class=bk><span>👷 Usta haqqi <b id=bl></b></span><span>🧱 Materiallar <b id=bm></b></span><span>🚚 Yetkazish va chiqindi <b id=bt></b></span></div><em class=nt>Narxlar 2026-yil noyabr, O'zbekiston bozori bo'yicha (1 $ ≈ 12 000 so'm). Haqiqiy narx material turi va ish hajmiga qarab ±10% o'zgarishi mumkin.</em></div><button class="btn o" id=cb>Shu xizmatga buyurtma berish</button></div>`,
masters:()=>{const ps=['Hammasi',...new Set(MS.map(m=>m[1]))];return`<div class=chips>${J(ps.map(p=>`<button class="chip ${p==filt?'on':''}" data-f="${p}">${p}</button>`))}</div><div class=grid>${J(MS.filter(m=>filt=='Hammasi'||m[1]==filt).map(m=>`<div class=card><div class=av>👷</div><h3>${m[0]}</h3><p>${m[1]} · ${m[3]} ta ish</p><div class=star>${'★'.repeat(Math.round(m[2]))} <small>${m[2]}</small></div><b>${money(m[4])} dan</b><button class=btn data-o="Usta: ${m[0]} (${m[1]})|${m[4]}">📞 Chaqirish</button></div>`))}</div>`},
orders:()=>O.length?`<div class="card scroll"><table><tr><th>№<th>Xizmat<th>Narx<th>Sana<th>Holat<th></tr>${J(O.map(o=>`<tr><td>${o.id}<td>${o.item}<td>${money(o.price)}<td>${o.d}<td>${o.st}<td><button class=pill data-del=${o.id}>Bekor</button></tr>`))}</table></div>`:`<div class=card><h3>Buyurtmalar hali yo'q</h3><p>Xizmat tanlang yoki ustani chaqiring.</p><a class=btn href="#services">Xizmatlarga o'tish</a></div>`,
ai:()=>`<div class="card"><div id=ch></div><form id=af style="display:flex;gap:8px"><input id=ai placeholder="Masalan: kran oqyapti, nima qilay?" autocomplete=off><button class=btn>Yuborish</button></form></div>`,
admin:()=>{if(!sessionStorage.adm)return`<form class="card lg" id=lf><h3>🔐 Admin kirish</h3><input name=u placeholder=Login required><input name=p type=password placeholder=Parol required><button class=btn>Kirish</button><p id=le style="color:#ff6b6b"></p></form>`;
const now=Date.now(),reg=U.filter(u=>u.reg).length,act=U.filter(u=>now-u.seen<3e5).length,sum=O.reduce((a,o)=>a+o.price,0),days=Array.from({length:7},(_,i)=>U.filter(u=>Math.floor((now-u.seen)/864e5)==6-i).length),mx=Math.max(1,...days);
const st=[["👥 Jami tashrifchi",U.length],["✅ Ro'yxatdan o'tgan",reg],["🟢 Hozir faol",act],["📦 Buyurtmalar",O.length]];
return`<div class=grid>${J(st.map(s=>`<div class=card><p>${s[0]}</p><h2 class=cnt data-v=${s[1]}>0</h2></div>`))}<div class=card><p>💰 Buyurtmalar summasi</p><h3>${money(sum)}</h3></div></div><h3 class=sec>Oxirgi 7 kunlik faollik</h3><div class=card><div class=bars>${J(days.map(d=>`<div style="height:${d/mx*100}%"><span>${d}</span></div>`))}</div></div><h3 class=sec>Buyurtmalar</h3><div class="card scroll"><table><tr><th>№<th>Mijoz<th>Xizmat<th>Narx<th>Holat<th></tr>${O.length?J(O.map(o=>`<tr><td>${o.id}<td>${o.n}<br><small>${o.t}</small><br><small>${o.a||''}</small><td>${o.item}<br><small>${o.q||''}</small><td>${money(o.price)}<td><select data-st=${o.id}>${J(['Yangi','Jarayonda','Bajarildi'].map(s=>`<option ${s==o.st?'selected':''}>${s}</option>`))}</select><td><button class=pill data-del=${o.id}>🗑</button></tr>`)):'<tr><td colspan=6>Buyurtma yo\'q</tr>'}</table></div><button class="btn o" data-lo style="margin-top:16px">Chiqish</button>`}
};
const TT={index:'Bosh sahifa',services:'Xizmatlar',calculator:'Narx kalkulyatori',masters:'Ustalar',orders:'Buyurtmalarim',ai:'AI maslahatchi',admin:'Admin panel'};

function render(){
 O=L('orders',[]);const w=H.dataset.w==1,dk=H.dataset.theme=='dark';
 D.body.innerHTML=`${w?'<div id=gl>'+'<i></i>'.repeat(34)+'</div><canvas id=sn></canvas>':''}<aside><div class=logo><b>R</b>RemontPro</div>${J(NAV.map(n=>`<a href="#${n[0]}" class="${n[0]==page?'on':''}">${n[1]} ${n[2]}</a>`))}<div class=help><h3>${me.reg?'👋 '+me.name:'Yordam kerakmi?'}</h3><p>${me.reg?'Siz ro\'yxatdan o\'tgansiz.':'Biz bilan bog\'laning.'}</p>${me.reg?'<button class="btn o" data-out>🚪 Chiqish</button>':'<button class=btn data-reg>Ro\'yxatdan o\'tish</button>'}</div></aside><main><header><div><small>${w?'❄️ QISHKI TAKLIFLAR':'UYINGIZ UCHUN ENG YAXSHI YECHIM'}</small><h2>${TT[page]}</h2></div><div class=tb><button class=pill data-sw>${w?'❄️ Qishki bezak: YOQILGAN':'🌿 Qishki bezak: O\'CHIQ'}</button><button class=pill data-th>${dk?'☀️ Kunduzgi rejim':'🌙 Tungi rejim'}</button></div></header>${pages[page](w)}</main>`;
 if(w)snow();
 $$('.cnt').forEach(e=>{const v=+e.dataset.v;let k=0;const t=setInterval(()=>{k=Math.min(v,k+Math.ceil(v/25));e.textContent=k;if(k>=v)clearInterval(t)},30)});
 if(page=='calculator')calc();
 if(page=='ai'){if(!chat.length)chat.push(['b','Salom! Men RemontPro AI maslahatchisiman. Muammoingizni yozing.']);chat.forEach(m=>add(...m))}
}
function calc(){const u=()=>{const s=CS[$('#cs').value],l=LV[$('#cl').value],c=CT[$('#cc').value],m=Math.max(1,+$('#cq').value||1),lab=rd(s[1]*l[1]*c[1]*m),mat=rd(s[2]*l[2]*(.5+.5*c[1])*m),tr=rd(mat*.06),t=lab+mat+tr,r=$('#cr');r.textContent=num(t)+" so'm";r.style.animation='none';r.offsetWidth;r.style.animation='';const d=r.dataset;d.t=t;d.s=s[0];d.c=c[0];d.q=`Kalkulyatorda hisoblangan maydon: ${m} m². Daraja: ${l[0]}. Taxminiy summa: ${num(t)} so'm.`;$('#bl').textContent=num(lab)+" so'm";$('#bm').textContent=num(mat)+" so'm";$('#bt').textContent=num(tr)+" so'm";$('#cf').textContent=`${m} m² × ${num(t/m)} so'm · oraliq: ${num(t*.9)} – ${num(t*1.12)} so'm`};$$('#cs,#cq,#cl,#cc').forEach(e=>e.oninput=u);$('#cn').onclick=u;$('#cb').onclick=()=>{u();const d=$('#cr').dataset;orderForm(d.s,d.t,d.c,d.q)};u()}
function add(who,html){const c=$('#ch');if(!c)return;const d=D.createElement('div');d.className='m1 '+who;d.innerHTML=html;c.append(d);c.scrollTop=c.scrollHeight}
function reply(q){q=q.toLowerCase();const k=KB.find(r=>r[0].test(q));return k?`${k[1]}<br><a href=${k[2]}>${k[3]} →</a>`:`Savolingizni aniqroq yozing: qaysi ish (santexnika, elektr, kafel...) kerak? Yoki <a href="#services">xizmatlar</a> bo'limini ko'ring.`}

/* hodisalar */
D.addEventListener('click',e=>{const t=e.target.closest('[data-o],[data-th],[data-sw],[data-reg],[data-out],[data-f],[data-lo],[data-del],a[href^="#"]');if(!t)return;
 if(t.matches('a')){e.preventDefault();const h=t.getAttribute('href');if(h=='#'+page)return;$('main').classList.add('out');return setTimeout(()=>{location.hash=h},220)}
 const d=t.dataset;
 if(d.o!=null){const[a,b]=d.o.split('|');order(a,b)}
 else if(d.th!=null){H.dataset.theme=H.dataset.theme=='dark'?'light':'dark';S('theme',H.dataset.theme);render()}
 else if(d.sw!=null){H.dataset.w=H.dataset.w==1?0:1;S('w',+H.dataset.w);cancelAnimationFrame(raf);render()}
 else if(d.reg!=null)modal("Ro'yxatdan o'tish",0,()=>{toast('👋 Xush kelibsiz!');render()});
 else if(d.out!=null)logout();
 else if(d.f!=null){filt=d.f;render()}
 else if(d.lo!=null){sessionStorage.removeItem('adm');render()}
 else if(d.del!=null){O=O.filter(o=>o.id!=d.del);S('orders',O);render()}
});
D.addEventListener('change',e=>{const i=e.target.dataset.st;if(i){O.find(o=>o.id==i).st=e.target.value;S('orders',O);toast('Holat yangilandi')}});
D.addEventListener('submit',e=>{const f=e.target;
 if(f.id=='lf'){e.preventDefault();const v=Object.fromEntries(new FormData(f));if(v.u==ADMIN.u&&v.p==ADMIN.p){sessionStorage.adm=1;render()}else $('#le').textContent="Login yoki parol noto'g'ri"}
 if(f.id=='af'){e.preventDefault();const q=$('#ai').value.trim();if(!q)return;$('#ai').value='';chat.push(['u',q]);add('u',q);setTimeout(()=>{const r=reply(q);chat.push(['b',r]);add('b',r)},600)}
});
addEventListener('resize',()=>H.dataset.w==1&&snow());
addEventListener('hashchange',()=>{page=location.hash.slice(1);if(!pages[page])page='index';cancelAnimationFrame(raf);render();scrollTo(0,0)});if(!pages[page])page='index';render();