{
/* ===== constants ===== */
const A={prim:["المرحلة الابتدائية","6 – 12 سنة","#f7931e","#17344a","var(--t2)"],lowp:["الابتدائي الأولية","6 – 9 سنوات","#f7931e","#17344a","var(--t2)"],upp:["الابتدائي العليا","9 – 12 سنة","#e2701a","#fff","var(--t2)"],mid:["المرحلة المتوسطة","12 – 15 سنة","#1b75bb","#fff","var(--t1)"],high:["المرحلة الثانوية","15 – 18 سنة","#2f8a50","#fff","var(--t3)"],girls:["الفتيات","جميع الأعمار","#8a5f86","#fff","light-dark(#f4edf4,#2c2130)"]};
const LEG={kids:"prim",youth:"high",family:"prim"};
const T={alam:["عالم نافس","#0a6db8","camp","logo-alam.webp"],shita:["شتاء بناء","#0b4fb3","lead","logo-shita.webp"],rafih:["رفّه","#2a8fbf","sport","logo-rafih.webp"],khayyim:["خيّم","#21495a","camp","logo-khayyim.webp"],takiya:["تكية","#8a4a68","event","logo-takiya.webp"],kharif:["خريف بناء","#8b2f2f","lead","logo-kharif.webp"],other:["برامج أخرى","#117a8b","camp",""]};
const TCOL=["#c0592b","#3a7d44","#6b4fa0","#b8860b","#1f6f8b","#a23e48"];let XT=[];
const applyTypes=list=>{XT=(Array.isArray(list)?list:[]).filter(x=>x&&/^nt[a-z0-9]{6,16}$/.test(x.k)&&String(x.n||"").trim());const o=T.other,kh=T.kharif;delete T.other;delete T.kharif;for(const k of Object.keys(T))if(/^nt[a-z0-9]{6,16}$/.test(k))delete T[k];
 XT.forEach((x,i)=>{const lg=String(x.logo||"");T[x.k]=[esc(String(x.n).trim().slice(0,40)),TCOL[i%TCOL.length],"camp",/^data:image\/(png|webp|jpeg);base64,/.test(lg)||/^https:\/\//.test(lg)?lg:""]});T.kharif=kh;T.other=o};   // خريف بناء دايم آخر شعار
const ST={new:["محجوز","#f7931e"],accepted:["مؤكد","#2f8a50"],rejected:["ملغي","#d4483a"],postponed:["مؤجل","#8a6d3b"]};const OFF=s=>s==="rejected"||s==="postponed";
/* shown only when the shared database can't be reached (local preview, signed out) */
const SAMPLE=[
 {id:"p1",n:"مخيم المستكشفين الشتوي",a:"prim",t:"camp",age:"7 – 11",d:"10 – 14 يناير 2027",ds:20270110,len:"5 أيام · 8ص – 2م",loc:"الرياض – حي الملقا",p:850,o:950,seat:30,left:8,x:"مغامرات في الطبيعة، بناء خيام، ألعاب جماعية، وأنشطة لتعزيز الاعتماد على النفس.",inc:["وجبتان يوميًا","حقيبة وقميص البرنامج","شهادة مشاركة"]},
 {id:"p2",n:"أكاديمية المبرمج الصغير – روبوتات",a:"prim",t:"tech",age:"9 – 12",d:"تبدأ 11 يناير 2027",ds:20270111,len:"8 جلسات · ساعتان",loc:"الرياض – حي النرجس",p:690,seat:20,left:12,x:"يتعلم الطفل أساسيات البرمجة ويبني روبوتًا يتحرك ويتفاعل مع الحساسات.",inc:["عدة روبوت للاستخدام","مشروع ختامي","شهادة إتمام"]},
 {id:"p3",n:"برنامج قادة المستقبل",a:"high",t:"lead",age:"14 – 18",d:"تبدأ 17 يناير 2027",ds:20270117,len:"6 أسابيع · مساءً",loc:"الرياض – حي الصحافة",p:1200,o:1400,seat:25,left:9,x:"مهارات القيادة والإلقاء والعمل الجماعي، مع مشروع تطوعي حقيقي في الحي.",inc:["جلسات إرشاد فردية","مشروع تطوعي"]},
 {id:"p4",n:"نادي الفنون والتصميم",a:"girls",t:"art",age:"10 – 15",d:"تبدأ 12 يناير 2027",ds:20270112,len:"6 جلسات · ساعتان",loc:"الرياض – حي الملقا",p:520,o:600,seat:18,left:7,x:"رسم وتلوين وتصميم رقمي، تختتم بمعرض صغير لأعمال المشاركات.",inc:["أدوات الرسم","معرض ختامي"]},
 {id:"p5",n:"اليوم العائلي الترفيهي",a:"prim",t:"trip",age:"لكل الأعمار",d:"السبت 16 يناير 2027",ds:20270116,len:"يوم واحد · 3م – 9م",loc:"الرياض – منتزه الثمامة",p:150,seat:200,left:86,unit:"للفرد",x:"مسابقات عائلية، ألعاب للأطفال، ركن رسم، وعشاء خفيف في الهواء الطلق.",inc:["العشاء","الألعاب والمسابقات"]}
];
const DEF_MSG={
 book:"السلام عليكم ولي أمر الطالب {الطالب}\nتم تأكيد الحجز رقم {الرقم} في {البرنامج}\nالمبلغ المطلوب: {المبلغ}\n\n{البنك} · {المستفيد}\nرقم الحساب: {الحساب}\nالآيبان: {الآيبان}\n\nبعد التحويل أرفق صورة الإيصال من هنا:\n{الرابط}\n\nيرجى تحويل الرسوم {المهلة}، وإذا لم يتم التحويل سيتم إلغاء الحجز تلقائيًا.\n\nنافس للترفيه...نبني قيم ونصنع أثر",
 bookPaid:"السلام عليكم ولي أمر الطالب {الطالب}\nتم تأكيد الحجز رقم {الرقم} في {البرنامج}\nاستلمنا إيصال التحويل وبنراجعه ونأكد لكم.\nنسأل الله أن ينفع به ويبلغ ابنكم ما تتمنون.\n\nنافس للترفيه...نبني قيم ونصنع أثر",
 warn:"تنبيه: لم يتم تحويل رسوم الحجز رقم {الرقم} للطالب {الطالب} في {البرنامج} (المبلغ {المبلغ}).\nإذا لم يتم التحويل وإرفاق الإيصال {المهلة} سيتم إلغاء الحجز تلقائيًا.\n\nأرفق الإيصال من هنا:\n{الرابط}\n\nنافس للترفيه",
 cancel:"تم إلغاء الحجز رقم {الرقم} للطالب {الطالب} في {البرنامج} لعدم تحويل الرسوم.\nإذا تبون تسجلون من جديد تقدرون من الموقع، أو تواصلوا معنا.\n\nنافس للترفيه",
 remind:"تذكير: برنامج {البرنامج} يبدأ بكرة {الموعد} {الوقت}\nالموقع: {الموقع}\nننتظر {الطالب} على خير 🌟\n\nنافس للترفيه...نبني قيم ونصنع أثر",
 rate:"شكرًا لمشاركة {الطالب} في {البرنامج} 🌟\nيهمنا رأيكم، قيّموا البرنامج من هنا:\n{الرابط}\n\nنافس للترفيه"};
const MSGK=[["book","رسالة الحجز (ما أرفق الإيصال)","تنرسل مع صورة باركود الحساب مباشرة بعد الحجز"],["bookPaid","رسالة الحجز (أرفق الإيصال أو دفع من رصيده)","تنرسل مباشرة بعد الحجز"],["warn","تنبيه عدم التحويل","بعد 24 ساعة من الحجز إذا ما أرفق الإيصال، ومعها الباركود"],["cancel","إلغاء الحجز لعدم السداد","بعد 48 ساعة من الحجز، أو عند بداية البرنامج إذا كان أقرب"],["remind","تذكير قبل البرنامج بيوم","للحجوزات المؤكدة، العصر في اليوم اللي قبل البرنامج"],["rate","طلب التقييم","بعد نهاية البرنامج بيوم، لمن ما قيّم"]];
const DEF_SET={bank:{name:"مصرف الراجحي",holder:"مؤسسة نافس الترفيه",acc:"296000010006085265989",iban:"SA6780000296608015265989",qr:"qr-bank.webp"},ben:325,rate:4.9,wa:"966540440268",accept:"أهلًا {الاسم}، تم قبول حجزك رقم {الرقم} في {البرنامج} ({الموعد}). عدد المشاركين: {العدد}. نشوفكم على خير — نافس للترفيه",announce:"السلام عليكم {الاسم}، يسعدنا نعلن عن برنامج {البرنامج}، الفئة: {الفئة} ({العمر})، الموعد: {الموعد}، الرسوم: {السعر}. المقاعد محدودة، للحجز تواصل معنا. نافس للترفيه"};

/* ===== helpers ===== */
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>Number.isFinite(+v)?+v:0;
const sar=v=>(Math.round(num(v)*100)/100).toLocaleString("en-US")+" ر.س";
const L=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const S=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* الانتقال من الرابط القديم nafes-sa.web.app إلى nafesfun.com: نرجّع السلة والمفضلة، ونحفظ بصمة الطالب عشان نربط ولي الأمر بحجوزاته */
const OLD_HOST=/^nafes-sa\.(web\.app|firebaseapp\.com)$/.test(location.hostname);
try{const m=/^#mv=([A-Za-z0-9_-]{4,12000})$/.exec(location.hash);if(m&&!OLD_HOST){const d=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,"+").replace(/_/g,"/")))));
 Object.keys(d.ls||{}).forEach(k=>{if(/^nf_[a-z_]{1,20}$/.test(k)&&localStorage.getItem(k)==null&&typeof d.ls[k]==="string")localStorage.setItem(k,d.ls[k])});
 if(Array.isArray(d.h))sessionStorage.setItem("nf_mvh",JSON.stringify(d.h.filter(x=>/^[0-9a-f]{64}$/.test(x)).slice(0,5)));
 history.replaceState(null,"",location.pathname+(/^#(pay|rate)-.{1,60}$|^#admin$|^#mybk$/.test(d.go||"")?d.go:""))}}catch(e){}
const intl=ph=>{let d=String(ph||"").replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/\D/g,"");if(d.startsWith("00"))d=d.slice(2);if(d.startsWith("966"))d=d.slice(3).replace(/^0+/,"");else if(d.startsWith("05")&&d.length===10)d=d.slice(1);if(/^5\d{8}$/.test(d))d="966"+d;return d};
const waLink=(ph,txt)=>"https://wa.me/"+intl(ph)+(txt?"?text="+encodeURIComponent(txt):"");
const fill=(t,o)=>String(t||"").replace(/\{([^}]+)\}/g,(m,k)=>o[k]??m);
const clock=ts=>{const d=new Date(num(ts)),h=d.getHours();return (h%12||12)+":"+String(d.getMinutes()).padStart(2,"0")+(h<12?" ص":" م")};
/* طريقة الدفع: تلقائية من الحجز، والإدارة تقدر تغيّرها */
const PAYBY={bank:"تحويل بنكي",wa:"تحويل (إيصال واتساب)",cash:"كاش",credit:"من الرصيد"};
const payOf=b=>PAYBY[b.payBy]?b.payBy:b.paid==="credit"?"credit":b.receipt===true?"bank":"";
const payTxt=b=>PAYBY[payOf(b)]||(b.status==="accepted"?"غير محددة":"ما دفع");
const day=ts=>{const d=new Date(ts);return d.getDate()+"/"+(d.getMonth()+1)};
const toast=t=>{const el=$("#toast");el.textContent=t;el.classList.add("on");clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove("on"),2000)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast("تم النسخ ✓")}catch(e){toast("تعذّر النسخ")}};

/* ===== state ===== */
let RAW=SAMPLE.slice(),P=[],SET={...DEF_SET};
let cart=L("nf_cart",{}),fav=L("nf_fav",[]),aud="all",typ="all",coupon=null,CODES=[],RT={},MYR={},myrLoaded=false,mineLoaded=false,rateSkip=[];
let unMine=null;const subMine=()=>{if(unMine){try{unMine()}catch(e){}unMine=null}if(uid&&db)unMine=db.doc("bookings/"+uid).onSnapshot(s=>{mine=s.exists&&Array.isArray(s.data().items)?s.data().items:[];mineLoaded=true;S("nf_mine",mine);checkHash();checkRate();softCart();backfillHashes()},()=>{})};
const switchUid=o=>{uid=o;MYR=RRAW[o]||{};subMine();subCred();toast("أهلًا بك من جديد، ربطنا حجزك بحسابك السابق ✓")};
let db=null,uid=null,isAdmin=false,live=false,BK={},mine=L("nf_mine",[]),tab="overview",bq="",bs="all",bp="all";
const nk=n=>nAr(n).replace(/ /g,"");
const pStart=r=>{const s=String(r&&r.ds||"");if(!/^\d{8}$/.test(s))return 0;const m=/^(\d{1,2}):(\d{2})$/.exec(String(r.t1||""));return Date.UTC(+s.slice(0,4),+s.slice(4,6)-1,+s.slice(6,8),(m?+m[1]:8)-3,m?+m[2]:0)};
const dueOf=(at,pids)=>{const st=pids.map(k=>pStart(rawById(k))).filter(x=>x>at);const s=st.length?Math.min(...st):0;return{due:s?Math.min(at+48*36e5,s):at+48*36e5,soon:!!s&&s<at+24*36e5}};
let CRED=null,unCred=null;const subCred=()=>{if(unCred){try{unCred()}catch(e){}unCred=null}CRED=null;if(uid&&db&&!isAdmin)unCred=db.doc("credit/"+uid).onSnapshot(s=>{CRED=s.exists?s.data():null;softCart()},()=>{})};
const credBal=(g,items,key,x)=>Math.max(0,Math.round(((g||[]).filter(x=>x&&x.n===key).reduce((t,x)=>t+num(x.amt),0)-(items||[]).filter(b=>b&&!OFF(b.status)).reduce((t,b)=>t+num(b.cr&&b.cr[key]),0)-(Array.isArray(x)?x:[]).filter(v=>v&&v.k===key).reduce((t,v)=>t+num(v.a),0))*100)/100);
/* رصيد كل الطلاب في الحجز يتجمع وينخصم من المبلغ كامل. POOL: أرصدتهم، ولو كانوا بأكثر من حساب بنفس الجوال.
   الخصم من الحساب الأساسي ينكتب في الحجز نفسه (cr)، ومن الحسابات الثانية ينكتب (crx) ومعه قيد x في حسابها */
let POOL=null,useCr=false;const r2=n=>Math.round(num(n)*100)/100;
const isCrCode=v=>/^(رصيدي|رصيد)$/.test(nk(String(v||"")));
const stuKeys=()=>[...new Set(STU.map(s=>nk(s.name)).filter(Boolean))];
const poolSig=()=>stuKeys().sort().join("|")+"#"+intl(BK_INFO.ph||"");
const poolOk=()=>!!POOL&&POOL.sig===poolSig();
const poolSum=()=>poolOk()?r2(POOL.parts.reduce((t,p)=>t+p.a,0)):0;
const credFor=amount=>{const cr={},crx=[];let used=0;if(poolOk())for(const p of POOL.parts){const b=r2(Math.min(p.a,amount-used));if(!(b>0))continue;used=r2(used+b);if(p.o===uid)cr[p.k]=b;else crx.push({o:p.o,h:p.h,k:p.k,a:b})}return{used,cr,crx}};
/* يربط الحجز بحساب ولي الأمر، ويجمع رصيد الطلاب من كل حساب بنفس الجوال */
const gatherCred=async()=>{POOL=null;if(!live||isAdmin||!uid)return;const N=window.NAFES_FB,ph=BK_INFO.ph,sig=poolSig(),own={};
 const add=(o,h)=>{if(o&&!own[o])own[o]=h};
 if(N&&N.ownerOf&&N.linkByHash)try{for(const s of STU){if(!String(s.name||"").trim())continue;const h=await stuHash(s.name,ph);add(await N.ownerOf(h),h)}const h=await phHash(ph);add(await N.ownerOf(h),h)}catch(e){}
 let prim=own[uid]!==undefined||!Object.keys(own).length?uid:Object.keys(own)[0];const keys=stuKeys(),parts=[];
 // نحتاج بصمة نرجع فيها للحساب الأساسي بعد ما نقرأ الثاني
 let back=own[prim]||"";if(!back&&N&&N.ownerOf)for(const b of mine){for(const x of stuOf(b)){if(back||!x.name||!b.phone)break;const h=await stuHash(x.name,b.phone);if(await N.ownerOf(h)===prim)back=h}}
 const read=async(o,h)=>{const c=await db.doc("credit/"+o).get(),g=c.exists&&c.data().g;if(!Array.isArray(g)||!g.length)return;const b=await db.doc("bookings/"+o).get(),d=b.exists?b.data():{};for(const k of keys){const v=credBal(g,Array.isArray(d.items)?d.items:[],k,d.x);if(v>0)parts.push({o,h,k,a:v})}};
 if(back||prim!==uid)for(const o of Object.keys(own)){if(o===prim)continue;try{await N.linkByHash(own[o]);await read(o,own[o])}catch(e){}}
 if(N&&back){await N.linkByHash(back)}if(prim!==uid)switchUid(prim);
 try{await read(prim,back)}catch(e){}
 parts.sort((x,y)=>(y.o===prim)-(x.o===prim));POOL={sig,back,parts}};
/* قيد الخصم في الحسابات الثانية قبل حفظ الحجز. لو ما اكتمل الحجز، لوحة الإدارة تشيل القيد وترجع الرصيد */
const spendX=async item=>{if(!item.crx||!item.crx.length)return;const N=window.NAFES_FB,back=POOL&&POOL.back;try{for(const o of [...new Set(item.crx.map(c=>c.o))]){const l=item.crx.filter(c=>c.o===o);await N.linkByHash(l[0].h);const ref=db.doc("bookings/"+o),s=await ref.get(),x=s.exists&&Array.isArray(s.data().x)?s.data().x:[];await ref.set({x:[...x.filter(v=>v&&v.ref!==item.ref),...l.map(c=>({ref:item.ref,k:c.k,a:c.a}))]},{merge:true})}}finally{if(back)await N.linkByHash(back)}item.crx=item.crx.map(({o,k,a})=>({o,k,a}))};
/* الإدارة: القيود لازم تطابق الحجوزات. حجز ملغي = يرجع الرصيد، حجز رجع = ينخصم من جديد */
let BX={},recBusy=false;const reconX=async()=>{if(recBusy)return;recBusy=true;try{const want={};for(const d in BK)for(const b of BK[d])if(b&&Array.isArray(b.crx)&&!OFF(b.status))for(const c of b.crx)if(c&&c.o&&num(c.a)>0)(want[c.o]=want[c.o]||[]).push({ref:b.ref,k:String(c.k),a:r2(c.a)});
  const sg=l=>l.map(v=>[v.ref,v.k,r2(v.a)].join("~")).sort().join("|");for(const o of new Set([...Object.keys(want),...Object.keys(BX)])){const w=want[o]||[];if(sg(w)!==sg(BX[o]||[]))await db.doc("bookings/"+o).set({x:w},{merge:true})}}catch(e){console.warn("reconX",e)}finally{recBusy=false}};
let recT=0;const reconSoon=()=>{clearTimeout(recT);recT=setTimeout(reconX,8000)};
const crNames=()=>poolOk()&&POOL.parts.length>1?" ("+POOL.parts.map(p=>{const s=STU.find(x=>nk(x.name)===p.k);return (s?s.name.trim().split(/\s+/)[0]:"")+" "+p.a}).join(" + ")+")":"";
const crMsg=amount=>{if(!poolOk())return useCr?["ok","تمام ✓ اكتب اسم الطالب الثلاثي ورقم ولي الأمر، وبنخصم رصيدكم من المبلغ."]:null;const t=poolSum();if(!t)return useCr?["no","ما لقينا رصيد لهذا الاسم والرقم. تأكد منها أو تواصل معنا على واتساب."]:null;const u=credFor(amount).used;return["ok",`رصيدكم ${sar(t)}${esc(crNames())}، خصمنا منه ${sar(u)}${r2(t-u)>0?" ويبقى لكم "+sar(r2(t-u)):""} ✓`]};
const crMsgHtml=amount=>{const m=crMsg(amount);return m?`<div class="msg ${m[0]}" id="crmsg">${m[1]}</div>`:""};
const dueTxt=ms=>{const d=new Date(ms);return new Intl.DateTimeFormat("ar-SA-u-nu-latn",{weekday:"long",hour:"numeric",minute:"2-digit",timeZone:"Asia/Riyadh"}).format(d)};
const todayN=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
/* مسارات لها أعمار خاصة بها مهما كانت فئة البرنامج */
const TAGE={alam:[4,12]},TAGT={shita:"ثالث – سادس ابتدائي"},tAge=t=>TAGE[t]?TAGE[t].join(" – "):TAGT[t]||"";
/* مسار تكية بس: بدون عدد مقاعد، والتسجيل زائرة أو بائعة. المقاعد 100000 عشان عداد المسجلات يبقى مضبوط */
const TKNO="يُمنع دخول الأطفال",TKA="بائعة مساعدة",tkNo='<div class="tkno" role="note">🚫 '+TKNO+'</div>';
const TKN=1e5,ROLE={v:"زائرة",s:"بائعة"},ROLES={v:"الزائرات",s:"البائعات"},TKP="takiya-shatwiya-1448";
const clean=p=>({id:esc(p.id),n:esc(p.n),a:A[p.a]?p.a:(LEG[p.a]||"prim"),t:T[p.t]?p.t:"other",age:tAge(p.t)||esc(p.age),d:esc(p.d),ds:num(p.ds),len:esc(p.len),loc:esc(p.loc),map:/^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.|maps\.)?google\.com\/maps)[^\s"'<>]*$/.test(String(p.map||""))?esc(p.map):"",p:num(p.p),o:num(p.o),seat:Math.max(1,num(p.seat)),left:Math.max(0,num(p.left)),ebP:Math.min(100,Math.max(0,num(p.ebP))),ebN:Math.max(0,Math.round(num(p.ebN))),ebA:num(p.ebA)>0&&num(p.ebA)<num(p.p)?num(p.ebA):0,tg:esc(p.tg),unit:esc(p.unit),img:/^(posters\/[\w.-]+|https:\/\/[^\s"'<>]+|data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+\/=]+)$/.test(String(p.img||""))?String(p.img):"",ended:!!p.ended||((num(p.de)||num(p.ds))>0&&(num(p.de)||num(p.ds))<todayN()),de:num(p.de),base:!!p.base,x:esc(p.x),inc:(Array.isArray(p.inc)?p.inc:[]).map(esc),hidden:!!p.hidden,nl:p.t==="takiya"&&num(p.seat)>=TKN,pv:num(p.pv),ps:num(p.ps),pa:num(p.pa)||30});
const byId=id=>P.find(x=>x.id===String(id));
const rawById=id=>RAW.find(x=>String(x.id)===String(id));
const setPrograms=list=>{RAW=list;P=list.map(clean);drawTypes();setStats();checkRate();try{rateBar()}catch(e){console.warn("rb",e)}for(const k in cart)if(!byId(k))delete cart[k];render();softCart();if(isAdmin){tkPatch();drawAdmin()}};

/* ===== illustrations ===== */
const icon={
 camp:`<path d="M100 44 52 116h96z" fill="#f7a23a"/><path d="M100 44 52 116h48z" fill="#000" opacity=".12"/><path d="M100 72 84 116h32z" fill="#17344a" opacity=".6"/><circle cx="160" cy="36" r="12" fill="#f7a23a"/><path d="M28 116l14-30 14 30z" fill="#fff" opacity=".55"/><path d="M150 116l12-24 12 24z" fill="#fff" opacity=".55"/>`,
 science:`<path d="M88 34h24v26l26 46a8 8 0 0 1-7 12H69a8 8 0 0 1-7-12l26-46z" fill="#fff"/><path d="M72 92h56l12 22a5 5 0 0 1-5 6H65a5 5 0 0 1-5-6z" fill="#f7a23a"/><circle cx="92" cy="104" r="5" fill="#fff"/><circle cx="108" cy="96" r="3" fill="#fff"/><rect x="84" y="28" width="32" height="8" rx="3" fill="#fff" opacity=".8"/>`,
 tech:`<rect x="62" y="44" width="76" height="58" rx="14" fill="#fff"/><rect x="72" y="56" width="56" height="30" rx="8" fill="#17344a"/><circle cx="88" cy="71" r="6" fill="#5cbf6e"/><circle cx="112" cy="71" r="6" fill="#5cbf6e"/><path d="M100 44V30" stroke="#fff" stroke-width="4"/><circle cx="100" cy="27" r="6" fill="#f7a23a"/><rect x="74" y="104" width="52" height="18" rx="6" fill="#fff" opacity=".8"/><rect x="50" y="60" width="10" height="26" rx="5" fill="#fff" opacity=".8"/><rect x="140" y="60" width="10" height="26" rx="5" fill="#fff" opacity=".8"/>`,
 sport:`<circle cx="100" cy="72" r="42" fill="#fff"/><path d="m100 52 18 13-7 21H89l-7-21z" fill="#17344a"/><path d="M100 52V30M118 65l22-8M111 86l12 18M89 86l-12 18M82 65l-22-8" stroke="#17344a" stroke-width="3"/>`,
 art:`<path d="M100 30c-38 0-58 26-52 52 4 18 22 14 30 22 8 8 0 22 18 22 34 0 58-24 58-52s-22-44-54-44z" fill="#fff"/><circle cx="76" cy="64" r="9" fill="#f7a23a"/><circle cx="102" cy="50" r="9" fill="#1b75bb"/><circle cx="128" cy="62" r="9" fill="#5cbf6e"/><circle cx="134" cy="90" r="9" fill="#f08a1c"/><circle cx="104" cy="100" r="10" fill="#2aa1c4" opacity=".3"/>`,
 trip:`<rect x="44" y="50" width="112" height="56" rx="12" fill="#f7a23a"/><rect x="52" y="58" width="22" height="20" rx="4" fill="#fff"/><rect x="80" y="58" width="22" height="20" rx="4" fill="#fff"/><rect x="108" y="58" width="22" height="20" rx="4" fill="#fff"/><rect x="136" y="58" width="14" height="34" rx="4" fill="#fff"/><circle cx="70" cy="108" r="10" fill="#17344a"/><circle cx="132" cy="108" r="10" fill="#17344a"/><circle cx="70" cy="108" r="4" fill="#fff"/><circle cx="132" cy="108" r="4" fill="#fff"/>`,
 event:`<rect x="50" y="78" width="100" height="30" rx="10" fill="#fff"/><rect x="58" y="52" width="84" height="34" rx="12" fill="#fff" opacity=".85"/><rect x="42" y="70" width="18" height="40" rx="8" fill="#fff"/><rect x="140" y="70" width="18" height="40" rx="8" fill="#fff"/><path d="M100 30c-6-8-18-2-12 8l12 10 12-10c6-10-6-16-12-8z" fill="#f7a23a"/><rect x="56" y="108" width="8" height="10" fill="#fff"/><rect x="136" y="108" width="8" height="10" fill="#fff"/>`,
 lead:`<path d="M72 34h56v20a28 28 0 0 1-56 0z" fill="#fff"/><path d="M72 40H58c0 16 8 24 18 26M128 40h14c0 16-8 24-18 26" stroke="#fff" stroke-width="5" fill="none"/><rect x="94" y="80" width="12" height="18" fill="#fff"/><rect x="78" y="98" width="44" height="14" rx="4" fill="#f7a23a"/>`
};
const pic=p=>p.img?`<img src="${esc(p.img)}" alt="" loading="lazy">`:art(p.t);
const art=t=>`<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="150" fill="${T[t][1]}"/><circle cx="30" cy="20" r="40" fill="#fff" opacity=".08"/><circle cx="185" cy="140" r="50" fill="#000" opacity=".07"/>${icon[T[t][2]]}</svg>`;
const kid=(x,c,h,s)=>`<g transform="translate(${x} ${262-h*s}) scale(${s})"><circle cx="0" cy="12" r="12" fill="#f3c9a8"/><path d="M-12 10a12 12 0 0 1 24 0c-4-6-20-6-24 0z" fill="#3a2a22"/><path d="M-14 28h28l4 44h-36z" fill="${c}"/><rect x="-10" y="72" width="8" height="${h-72}" fill="#17344a"/><rect x="2" y="72" width="8" height="${h-72}" fill="#17344a"/><path d="M14 30l16-14" stroke="${c}" stroke-width="8" stroke-linecap="round"/></g>`;
const ground=g=>`<circle cx="320" cy="60" r="34" fill="#f7a23a"/><circle cx="320" cy="60" r="52" fill="#f7a23a" opacity=".2"/><path d="M0 262c80-26 160-26 240-10s120 10 160 0v48H0z" fill="${g}"/>`;

/* ===== slider ===== */
const sl=$("#slider"),slides=[...sl.children];
$("#dots").innerHTML=slides.map((_,i)=>`<button aria-label="الشريحة ${i+1}" data-i="${i}"><i></i></button>`).join("");
const dotB=[...$("#dots").children];
const cur=()=>Math.round(Math.abs(sl.scrollLeft)/Math.max(1,sl.clientWidth));
const goS=i=>sl.scrollTo({left:-i*sl.clientWidth,behavior:"smooth"});
const mark=()=>dotB.forEach((b,i)=>b.classList.toggle("on",i===cur()));
sl.addEventListener("scroll",mark,{passive:true});mark();
$("#dots").onclick=e=>{const b=e.target.closest("button");if(b)goS(+b.dataset.i)};
const auto=setInterval(()=>{if(!document.body.classList.contains("adm"))goS((cur()+1)%slides.length)},5500);
sl.addEventListener("pointerdown",()=>clearInterval(auto));

/* ===== audience + type filters ===== */
const audIcon={prim:"sport",lowp:"science",upp:"trip",mid:"tech",high:"lead",girls:"art"};
$("#aud").innerHTML=["prim","girls","mid","high"].map(k=>`<button class="au" data-a="${k}" style="background:${A[k][4]};--c:${A[k][2]}"><div>${k==="girls"?`<small class="wk">واحة</small>`:""}<b>${A[k][0]}</b><span>${A[k][1]}</span>${k==="mid"||k==="high"?`<em class="soon">قريبًا</em>`:""}</div>${k==="girls"?`<img class="wl" src="waha.webp" alt="واحة">`:`<svg viewBox="40 20 120 110">${icon[audIcon[k]]}</svg>`}</button>`).join("");
const drawTypes=()=>{$("#types").innerHTML=Object.keys(T).filter(k=>T[k][3]||P.some(p=>p.t===k&&!p.hidden)).map(k=>`<button class="ty${typ===k?" on":""}" data-t="${k}"><span>${T[k][3]?`<img src="${T[k][3]}" alt="شعار ${T[k][0]}"${/^nt/.test(k)?' class="cx"':""}>`:art(k)}</span><em>${T[k][0]}</em></button>`).join("")};
const setF=(a,t)=>{if(a!==undefined)aud=a;if(t!==undefined)typ=t;document.querySelectorAll(".au").forEach(b=>b.classList.toggle("on",b.dataset.a===aud));document.querySelectorAll(".ty").forEach(b=>b.classList.toggle("on",b.dataset.t===typ));render()};
document.addEventListener("click",e=>{
 if(e.target.closest("#admin"))return;
 const a=e.target.closest("[data-a]"),t=e.target.closest("[data-t]");
 if(a&&!a.closest(".pc")){const v=a.dataset.a;setF(a.classList.contains("au")&&aud===v?"all":v);if(a.classList.contains("au"))document.getElementById("programs").scrollIntoView({behavior:"smooth"})}
 if(t&&!t.closest(".pc"))setF(undefined,typ===t.dataset.t?"all":t.dataset.t);
});

/* ===== program grid ===== */
/* خصم أول الطلاب: بسعر محدد للتسجيل المبكر (ebA) أو بنسبة (ebP)، لأول ebN طالب */
const ebOn=p=>(p.ebA>0||p.ebP>0)&&p.ebN>0&&!p.ended,ebLeft=p=>ebOn(p)?Math.max(0,p.ebN-(p.seat-p.left)):0,ebPrice=p=>p.ebA>0?p.ebA:Math.round(p.p*(1-p.ebP/100)*100)/100;
const ebName=p=>p.ebA>0?"خصم التسجيل المبكر":`خصم ${p.ebP}%`;
const FEW=8,FEWT="لم يتبقى إلا القليل";/* 8 مقاعد أو أقل: نكتب الجملة بدون عدد */
const ebNote=p=>{if(!ebOn(p))return"";const l=ebLeft(p),t=p.ebA>0?`التسجيل المبكر: ${p.ebA}`:`التسجيل المبكر: خصم ${p.ebP}%`;return l?`<div class="ebn"><b style="display:block">${t}</b>${l<=FEW?"<span style=\"display:block\">لم يتبقى منه إلا القليل 🚨</span>":""}</div>`:`<div class="ebn gone"><s>${t}</s> <b>انتهى العدد</b></div>`};
const tkPr=p=>`<div class="tkpr">${["v","s"].map(k=>`<span>${ROLE[k]} <b>${sar(k==="s"?p.ps:p.pv)}</b></span>`).join("")}</div>`;
const card=p=>{const end=p.ended,eb=ebLeft(p),low=!end&&p.left<=FEW,w=A[p.a],full=end||p.left<=0;return `<article class="pc">
 <button class="pi" data-v="${p.id}" aria-label="تفاصيل ${p.n}">${p.img?`<span class="pbg" style="background-image:url('${esc(p.img)}')"></span><img class="pimg" src="${esc(p.img)}" alt="" loading="lazy">`:art(p.t)}${end?`<span class="tag e">انتهى</span>`:full?`<span class="tag">مكتمل</span>`:ebOn(p)?`<span class="tag${eb?"":" gone"}">${ebName(p)}</span>`:p.tg&&!/خصم|%|٪/.test(p.tg)?`<span class="tag n">${p.tg}</span>`:""}</button>
 <button class="fav ${fav.includes(p.id)?"on":""}" data-f="${p.id}" aria-label="أضف للمفضلة"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
 <div class="pb"><span class="who" style="background:${w[2]};color:${w[3]}">${TAGE[p.t]?"":w[0]+" · "}${p.age.replace(/ – /,"–")}${/\d/.test(p.age)&&!/سن/.test(p.age)?" سنة":""}</span><h3>${p.n}</h3>
 <div class="meta"><span>${p.d}</span><span>${p.len}</span><span>${locHtml(p)}</span></div>${RT[p.id]?`<div class="rt"><span>★</span> ${(RT[p.id].s/RT[p.id].n).toFixed(1)} <small>(${RT[p.id].n} تقييم)</small></div>`:""}
 ${end?`<div class="seat">برنامج سابق أقمناه</div>`:full||low?`<div class="seat ${low?"low":""}">${full?"اكتملت المقاعد":FEWT}</div>`:""}
 ${!end&&p.nl?`<div style="margin:6px 0 10px">${tkNo}</div>`:end||!p.p?"":`<div class="pr"><b>${sar(eb?ebPrice(p):p.p)}</b>${eb?`<s>${sar(p.p)}</s>`:""}${p.unit?`<small>${p.unit}</small>`:""}</div>${full?"":ebNote(p)}`}
 <button class="btn bl add" data-add="${p.id}" ${full?"disabled":""}>${end?"انتهى البرنامج":full?"مكتمل":p.nl?"سجّلي الآن":"احجز الآن"}</button></div></article>`};
const nAr=t=>String(t||"").replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[«»"'()،,.\-–]/g," ").replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).toLowerCase().replace(/\s+/g," ").trim();
const qMatch=(p,q)=>{const hay=nAr([p.n,T[p.t]&&T[p.t][0],A[p.a]&&A[p.a][0],p.a==="girls"?"بنات بنت فتاه نساء واحه":"اولاد ولد طلاب",p.age,p.loc,p.d,p.len,p.desc,p.tg].join(" ")),hayNs=hay.replace(/ /g,"");return nAr(q).split(" ").filter(Boolean).every(w=>hay.includes(w)||hayNs.includes(w))};
const render=()=>{
 const q=$("#q").value.trim();
 const list=P.filter(p=>!p.hidden&&(aud==="all"||p.a===aud||(aud==="prim"&&(p.a==="lowp"||p.a==="upp"))||(aud==="fav"&&fav.includes(p.id)))&&(typ==="all"||p.t===typ)&&(!q||qMatch(p,q)));
 const so=$("#sort").value;
 // الأقرب موعدًا: الحالية والقادمة أولًا من الأقرب للأبعد، ثم المنتهية من الأحدث للأقدم
 const dk=p=>num(p.ds)||99999999,ek=p=>num(p.de)||num(p.ds)||0;
 list.sort((a,b)=>(!!a.ended-!!b.ended)||(so==="low"?a.p-b.p:so==="high"?b.p-a.p:so==="seats"?a.left-b.left:a.ended?ek(b)-ek(a):dk(a)-dk(b))||String(a.n).localeCompare(String(b.n),"ar",{numeric:true}));
 $("#gt").textContent=(aud==="all"?"كل البرامج":aud==="fav"?"المفضلة":"برامج "+A[aud][0])+(typ!=="all"?" · "+T[typ][0]:"");
 const ch=[];if(aud!=="all")ch.push(`<button class="chip" data-a="all">✕ ${aud==="fav"?"المفضلة":A[aud][0]}</button>`);if(typ!=="all")ch.push(`<button class="chip" data-t="${typ}">✕ ${T[typ][0]}</button>`);
 $("#act").innerHTML=`<span class="note" style="margin:0">${list.length} برنامج</span>`+ch.join("");
 $("#grid").innerHTML=list.length?list.map(card).join(""):`<div class="empty">${P.length?"لا توجد برامج مطابقة حاليًا.":"لا توجد برامج منشورة بعد."}<br><br><button class="btn ln" data-a="all">عرض كل البرامج</button></div>`;
};
// اقتراحات البحث تحت الخانة مباشرة، بدون ما ينزل الصفحة
const qSug=()=>{const box=$("#qs"),q=$("#q").value.trim();if(!box)return;if(!q){box.hidden=true;box.innerHTML="";return}
 const res=P.filter(p=>!p.hidden&&qMatch(p,q)).sort((a,b)=>(!!a.ended-!!b.ended)||(a.ended?(num(b.de)||num(b.ds))-(num(a.de)||num(a.ds)):(num(a.ds)||99999999)-(num(b.ds)||99999999)));
 box.innerHTML=res.length?res.slice(0,6).map(p=>`<button type="button" role="option" data-qv="${esc(p.id)}"><span class="qi" style="${p.img?`background-image:url('${esc(p.img)}')`:""}"></span><span class="qt"><b>${esc(p.n)}</b><small>${esc([TAGE[p.t]?p.age+" سنة":A[p.a]&&A[p.a][0],p.ended?"انتهى":p.d].filter(Boolean).join(" · "))}</small></span></button>`).join("")+(res.length>1?`<button type="button" class="qall" data-qall="1">عرض كل النتائج (${res.length})</button>`:""):`<div class="qno">ما لقينا برنامج بهذا الاسم</div>`;
 box.hidden=false;if(innerWidth<720){const r=$(".search").getBoundingClientRect();box.style.cssText=`position:fixed;top:${Math.round(r.bottom+6)}px;left:10px;right:10px`}else box.style.cssText=""};
$("#q").addEventListener("input",()=>{render();qSug()});
$("#q").addEventListener("focus",qSug);
$("#q").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("#qs").hidden=true;$("#q").blur();document.getElementById("programs").scrollIntoView({block:"start"})}if(e.key==="Escape")$("#qs").hidden=true});
$("#qs").addEventListener("mousedown",e=>e.preventDefault());
$("#qs").addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;$("#qs").hidden=true;$("#q").blur();if(t.dataset.qall){document.getElementById("programs").scrollIntoView({block:"start"});return}openP(t.dataset.qv)});
document.addEventListener("click",e=>{if(!e.target.closest(".search"))$("#qs").hidden=true});addEventListener("scroll",()=>{const b=$("#qs");if(b&&!b.hidden&&innerWidth<720&&document.activeElement!==$("#q"))b.hidden=true},{passive:true});
$("#sort").onchange=render;

/* ===== booking cart ===== */
/* ===== تسجيل تكية (زائرة / بائعة) ===== */
let TKB=null;const tkEnd=()=>{if(!TKB)return;TKB=null;STU=[];BK_INFO={};POOL=null;useCr=false};
const tkTot=()=>{const p=byId(TKB.pid),n=STU.length,S=TKB.role==="s",pr=S?p.ps:p.pv,sub=r2(S?p.ps+p.pa*(n-1):pr*n),c=TKB.role==="s"?null:findCode(TKB.code),d=c&&(!c.pid||c.pid===String(TKB.pid))?Math.min(sub,c.type==="amt"?c.val:sub*Math.min(100,c.val)/100):0;
 return{ids:[TKB.pid],sub,sib:0,cdisc:r2(d),ebd:0,code:d?c.code:"",disc:r2(d),count:n,price:pr}};
const tkOpen=id=>{const p=byId(id);if(!p||p.ended||!p.nl)return;tkEnd();TKB={pid:String(id),role:"",code:""};STU=[{pid:String(id),name:"",age:""}];BK_INFO={};POOL=null;useCr=false;$("#drawer").classList.add("on");$("#ov").classList.add("on");tkForm();$("#items").scrollTop=0};
const tkRead=()=>{readForm();const s=$("#f_shop");if(s)BK_INFO.shop=s.value};
const tkForm=()=>{DMODE="form";const p=byId(TKB.pid),R=TKB.role,S=R==="s";$("#dt").textContent="التسجيل في تكية";
 $("#items").innerHTML=`<form class="fm" id="bf" novalidate onsubmit="return false"><p class="note" style="text-align:start;margin:0">${p.n}</p>${tkNo}
 <div class="tkr" role="radiogroup" aria-label="نوع التسجيل">${["v","s"].map(k=>`<button type="button" role="radio" aria-checked="${R===k}" class="${R===k?"on":""}" data-tkr="${k}"><b>${ROLE[k]}</b><span>${sar(k==="s"?p.ps:p.pv)}</span><small>${k==="s"?"والمساعدة "+sar(p.pa):"لكل زائرة"}</small></button>`).join("")}</div>
 ${!R?`<p class="note" style="margin:6px 0">اختاري نوع التسجيل عشان تكملين</p>`:`${S?`<div class="due-box" style="margin:0">تسجيل البائعات يحتاج موافقة الإدارة. الدفع بعد الموافقة، ويوصلك رابطه على الواتساب.</div>`:""}
 ${STU.map((s,i)=>`<fieldset class="stu"><legend>${S?(i?TKA+(STU.length>2?" "+i:""):ROLE.s):ROLE[R]+" "+(STU.length>1?i+1:"")}${i?` <button type="button" class="rm" data-tkrm="${i}">حذف</button>`:""}</legend>
  <label>الاسم الثلاثي<input data-sn="${i}" value="${esc(s.name)}" autocomplete="off" placeholder="مثال: نورة أحمد العتيبي"></label>
  <label>العمر<select data-sa="${i}"><option value="">اختاري العمر</option>${tkAges(p).map(a=>`<option ${a===s.age?"selected":""}>${a}</option>`).join("")}</select></label></fieldset>`).join("")}
 <button type="button" class="addstu" id="tkAdd">+ إضافة ${S?`${TKA} (${sar(p.pa)})`:"زائرة أخرى"}</button>
 <label for="f_ph">رقم الجوال (واتساب)<input id="f_ph" inputmode="tel" placeholder="05xxxxxxxx" dir="ltr" style="text-align:right" value="${esc(BK_INFO.ph||"")}"></label>
 ${S?`<label for="f_shop">اسم المتجر أو نوع المنتجات (اختياري)<input id="f_shop" value="${esc(BK_INFO.shop||"")}" maxlength="120"></label>`:""}
 <label for="f_dist">الحي السكني (اختياري)<input id="f_dist" value="${esc(BK_INFO.dist||"")}"></label>
 <label for="f_gnote">ملاحظات (اختياري)<textarea id="f_gnote" rows="1" class="grow">${esc(BK_INFO.gnote||"")}</textarea></label>`}
 <div class="msg no" id="fmsg"></div></form>`;
 if(!R){$("#foot").innerHTML="";return}
 const t=tkTot(),cu=S?{used:0}:credFor(t.sub-t.disc);
 $("#foot").innerHTML=(S?"":`<div class="cp"><input id="tkC" placeholder="كود الخصم (اختياري)" value="${esc(TKB.code||(useCr?"رصيدي":""))}" aria-label="كود الخصم" dir="auto"><button class="btn ln" id="tkApply" type="button">تطبيق</button></div><div class="msg ${t.disc?"ok":"no"}" id="cmsg">${t.disc?"تم تطبيق الكود "+esc(t.code)+" ✓":""}</div>`)+
 `${S?`<div class="row"><span>بائعة</span><span>${sar(p.ps)}</span></div>${t.count>1?`<div class="row"><span>${TKA} × ${t.count-1}</span><span>${sar(r2(p.pa*(t.count-1)))}</span></div>`:""}`:`<div class="row"><span>${sar(t.price)} × ${t.count}</span><span>${sar(t.sub)}</span></div>`}${t.disc?`<div class="row" style="color:var(--mint)"><span>الخصم</span><span>− ${sar(t.disc)}</span></div>`:""}${cu.used?`<div class="row" style="color:var(--mint)"><span>من رصيدكم</span><span>− ${sar(cu.used)}</span></div>`:""}<div class="row t"><span>${S?"الرسوم بعد الموافقة":cu.used?"المطلوب تحويله":"الإجمالي"}</span><span>${sar(r2(t.sub-t.disc-cu.used))}</span></div>${S?"":crMsgHtml(t.sub-t.disc)}<div class="msg no" id="pmsg2"></div>
 <button class="btn" id="tkNext">${S?"إرسال طلب التسجيل":"تأكيد المعلومات"}</button>`;
 document.querySelectorAll("#bf .grow").forEach(grow)};
const tkAges=p=>{const m=String(p.age||"").match(/\d+/g)||[],lo=+m[0]||10,hi=+m[1]>lo?+m[1]:50,o=[];for(let i=lo;i<hi&&o.length<20;i+=5)o.push(i+" – "+Math.min(hi,i+5)+" سنة");return o};
const tkErr=()=>{for(const s of STU){if(String(s.name).trim().split(/\s+/).filter(Boolean).length<3)return"اكتبي الاسم الثلاثي";if(!s.age)return"اختاري العمر"}return/^\d{10,15}$/.test(intl(BK_INFO.ph))?"":"رقم الجوال غير صحيح، تأكدي منه"};
const tkPing=(u,ref)=>{try{const h=window.NAFES_FB&&NAFES_FB.hook;if(!live||!h)return;fetch(h,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"tkreq",uid:u,r:ref})}).catch(()=>{})}catch(e){}};
const tkClick=t=>{if(!TKB)return false;const B=TKB;
 if(t.dataset.tkr){tkRead();B.role=t.dataset.tkr;tkForm();return true}
 if(t.dataset.tkrm){tkRead();STU.splice(+t.dataset.tkrm,1);tkForm();return true}
 if(t.id==="tkAdd"){tkRead();STU.push({pid:B.pid,name:"",age:""});tkForm();return true}
 if(t.id==="tkApply"){tkRead();const v=$("#tkC").value;if(isCrCode(v)){B.code="";useCr=true;const er=tkErr();if(er){tkForm();return true}t.disabled=true;t.textContent="جارٍ التأكد…";gatherCred().catch(()=>{}).finally(()=>{if(TKB===B&&DMODE==="form"){tkRead();tkForm()}});return true}
  useCr=false;const c=findCode(v),ok=c&&(!c.pid||c.pid===B.pid);B.code=ok?c.code:"";tkForm();if(!ok)$("#cmsg").textContent=v.trim()?"الكود غير صحيح":"اكتبي كود الخصم";return true}
 if(t.id==="tkNext"){tkRead();const er=tkErr();if(er){$("#fmsg").textContent=er;$("#pmsg2").textContent=er;return true}t.disabled=true;gatherCred().catch(()=>{}).finally(()=>{if(TKB!==B)return;B.role==="s"?confirmBooking(t):drawPay()});return true}
 return false};
const save=()=>{for(const k in cart)if(cart[k]<=0||!byId(k))delete cart[k];S("nf_cart",cart);S("nf_fav",fav);softCart()};
const add=(id,n=1)=>{const p=byId(id);if(!p||p.ended||p.left<=0)return;if(p.nl){tkOpen(id);return}cart[id]=Math.min(p.left,(cart[id]||0)+n);save();toast("أُضيف البرنامج إلى سلة الحجوزات ✓")};
const cleanCode=c=>({code:String(c&&c.code||"").trim().toUpperCase().slice(0,30),type:c&&c.type==="amt"?"amt":"pct",val:Math.max(0,num(c&&c.val)),on:!(c&&c.on===false),pid:c&&c.pid?String(c.pid).slice(0,40):""});
const findCode=v=>{const k=String(v||"").trim().toUpperCase();return k?CODES.find(c=>c.on&&c.code===k):null};
const totals=()=>{const ids=Object.keys(cart);let sub=0,sib=0,count=0,ebd=0;for(const k of ids){const p=byId(k),n=cart[k],ln=p.p*n;sub+=ln;count+=n;if(n>=2)sib+=ln*.1;const e=ebLeft(p);if(e)ebd+=Math.min(n,e)*(p.p-ebPrice(p))}
 const c=findCode(coupon),base=c&&c.pid?ids.filter(k=>String(k)===c.pid).reduce((t,k)=>t+byId(k).p*cart[k],0):sub,cfull=c?(c.type==="amt"?Math.min(base,c.val):base*Math.min(100,c.val)/100):0,useCode=cfull>sib;
 const useEb=ebd>0&&ebd>=Math.max(sib,cfull),nz=[ebd,sib,cfull].filter(x=>x>0).length;
 return{ids,sub,sib:!useEb&&!useCode?sib:0,cdisc:!useEb&&useCode?cfull:0,ebd:useEb?ebd:0,code:!useEb&&useCode?c.code:"",tried:c?c.code:"",both:nz>1,disc:Math.max(ebd,sib,cfull),vat:0,count}};
const stuOf=b=>Array.isArray(b.students)&&b.students.length?b.students:String(b.kids||"").split(/\n|،/).map(x=>x.trim()).filter(Boolean).map(x=>{const m=x.split(/\s[–-]\s/);return{name:m[0],age:(m[1]||"").replace(/\s*\(.*$/,"")}});
const pill=s=>{const x=ST[s]||ST.new;return `<span class="pill" style="--c:${x[1]}">${x[0]}</span>`};
const HPILL=`<span class="pill" style="--c:#8a4a68">بانتظار موافقة الإدارة</span>`;
const waitPay=b=>(b.status||"new")==="new"&&num(b.due)>0&&b.receipt!==true&&b.paid!=="credit";
/* حجوزاتي: كل حجز ينتظر التحويل فيه زر يفتح إرفاق الإيصال داخل الحجز نفسه */
let PAYR="";
const bankOf=()=>{const B=(SET.bank&&(SET.bank.iban||SET.bank.acc))?SET.bank:DEF_SET.bank;return{B,qr:B.qr===undefined?DEF_SET.bank.qr:B.qr}};
const canPay=b=>!b.hold&&(b.status||"new")==="new"&&b.receipt!==true&&b.paid!=="credit"&&!b.unpaid&&num(b.pay!=null?b.pay:b.total)>0;
const payForm=b=>{const{B,qr}=bankOf();return `<div class="payin" id="payIn"><div class="pay-card"><div class="pay-top"><div><p>المبلغ المطلوب</p><b class="amt">${sar(b.pay!=null?b.pay:b.total)}</b><small>${esc([B.name,B.holder].filter(Boolean).join(" · "))}</small></div>${qr?`<img class="qr" src="${esc(qr)}" alt="باركود الحساب البنكي">`:""}</div>
 <div class="bank">${bankRow("رقم الحساب",B.acc)}${bankRow("الآيبان",B.iban)}</div>
 <label class="up" for="rcp2"><span id="rcT">اضغط هنا واختر صورة الإيصال أو ملف PDF</span><input id="rcp2" type="file" accept="image/*,application/pdf"><img id="rpv2" alt="" hidden></label></div>
 ${num(b.due)?`<div class="due-box">آخر موعد للتحويل: ${esc(dueTxt(num(b.due)))}، وبعده يُلغى الحجز تلقائيًا.</div>`:""}<div class="msg no" id="rcM"></div><button class="btn" id="rcB" type="button" disabled>إرسال الإيصال</button></div>`};
const mineRow=b=>{const open=PAYR===b.ref&&canPay(b);return `<div class="mine${PAYR===b.ref?" hot":""}" data-ref="${esc(b.ref)}"><div><b dir="ltr">${esc(b.ref)}</b> · ${esc((b.lines||[]).map(l=>l.n).join("، "))}<small>${day(b.at)} · ${sar(b.total)}</small>${b.receipt===true&&(b.status||"new")==="new"?`<small style="color:var(--mint)">وصلنا الإيصال ✓ بنراجعه ونأكد لكم</small>`:""}${waitPay(b)?`<small class="due">حوّل الرسوم وأرفق الإيصال قبل ${esc(dueTxt(num(b.due)))}، وإلا يُلغى الحجز تلقائيًا</small>`:""}${canPay(b)&&!open?`<button class="mini ok" type="button" data-pay="${esc(b.ref)}">إرفاق الإيصال</button>`:""}${b.hold&&!OFF(b.status)?`<small class="due">نرجو التواصل مع الإدارة لتأكيد الحجز والدفع</small>`:""}${b.unpaid?`<small class="due">أُلغي الحجز لعدم تحويل الرسوم</small>`:""}</div>${b.unpaid?`<span class="pill" style="--c:#d4483a">ملغي · لم يسدد</span>`:b.hold&&!OFF(b.status)?HPILL:pill(b.status)}</div>${open?payForm(b):""}`};
const mineHtml=()=>mine.length?`<h4 class="sub">حجوزاتي السابقة</h4>`+mine.slice().reverse().sort((a,b)=>(b.ref===PAYR)-(a.ref===PAYR)).map(mineRow).join(""):"";
const drawMine=()=>{tkEnd();DMODE="mine";$("#dt").textContent="حجوزاتي";$("#items").innerHTML=mineHtml()||`<div class="empty">ما عندك حجوزات للحين</div>`;$("#foot").innerHTML=""};
const showMine=ref=>{PAYR=ref||"";closeAll();drawMine();$("#drawer").classList.add("on");$("#ov").classList.add("on");$("#items").scrollTop=0};
const sendReceipt=async()=>{const f=$("#rcp2").files[0],btn=$("#rcB"),ref=PAYR;if(!f)return;btn.disabled=true;btn.textContent="جارٍ الرفع…";$("#rcM").textContent="";
 try{const img=await shrinkImg(f);await db.doc("receipts/"+uid+"_"+ref).set({uid,ref,img,at:Date.now()});
  const cur=await db.doc("bookings/"+uid).get(),items=(cur.exists&&Array.isArray(cur.data().items)?cur.data().items:mine).map(x=>x.ref===ref?{...x,receipt:true,rcAt:Date.now()}:x);await db.doc("bookings/"+uid).set({items},{merge:true});mine=items;paidPing(uid,ref);
  drawMine();toast("وصلنا الإيصال ✓")}
 catch(e){const b=$("#rcB");if(b){b.disabled=false;b.textContent="إرسال الإيصال"}if($("#rcM"))$("#rcM").textContent=e&&e.msg?e.msg:"تعذّر رفع الإيصال، تأكد من الإنترنت وحاول مرة ثانية."}};
document.addEventListener("click",e=>{const t=e.target.closest("[data-pay]");if(t){e.preventDefault();showMine(t.dataset.pay);return}if(e.target.id==="rcB")sendReceipt()});
document.addEventListener("change",e=>{if(e.target.id!=="rcp2")return;const f=e.target.files[0],im=$("#rpv2"),pdf=f&&isPdf(f);$("#rcB").disabled=!f;$("#rcM").textContent="";$("#rcT").textContent=f?(pdf?"الملف: "+f.name:"تمام، اضغط «إرسال الإيصال»"):"اضغط هنا واختر صورة الإيصال أو ملف PDF";im.hidden=!f||pdf;if(f&&!pdf)im.src=URL.createObjectURL(f)});
let DMODE="cart";const softCart=()=>{if(!$("#drawer").classList.contains("on")||DMODE==="cart")drawCart()};
const drawCart=()=>{DMODE="cart";tkEnd();
 const{ids,sub,sib,cdisc,code,tried,both,disc,vat,count}=totals();
 $("#cartN").textContent=count;$("#cartN2").textContent=count;$("#favN").textContent=fav.length;$("#dt").textContent="سلة الحجوزات";
 if(!ids.length){$("#items").innerHTML=`<div class="empty">لم تضف أي برنامج بعد<br><br><button class="btn bl" id="goShop">تصفّح البرامج</button></div>`+mineHtml();$("#foot").innerHTML="";return}
 $("#items").innerHTML=ids.map(k=>{const p=byId(k);return `<div class="ci"><div class="th">${pic(p)}</div><div><h4>${p.n}</h4><small>${p.d}</small><small>عدد المشاركين</small><div class="qty"><button data-q="${k}" data-d="1" aria-label="زيادة">+</button><span>${cart[k]}</span><button data-q="${k}" data-d="-1" aria-label="إنقاص">−</button></div></div><div style="text-align:left"><b>${sar(p.p*cart[k])}</b><br><button class="rm" data-r="${k}">حذف</button></div></div>`}).join("")+mineHtml();
 $("#foot").innerHTML=`<div class="cp"><input id="cpn" placeholder="كود الخصم" value="${esc(coupon||(useCr?"رصيدي":""))}" aria-label="كود الخصم" dir="auto"><button class="btn ln" id="applyC">تطبيق</button></div><div class="msg ${disc?"ok":""}" id="cmsg">${both?`لا يُجمع خصمان في حجز واحد، طبّقنا لك الخصم الأكبر: ${code?"كود "+esc(code):"خصم الإخوة 10%"} ✓`:code?"تم تطبيق الكود "+esc(code)+" ✓":sib?"تم تطبيق خصم الإخوة 10% تلقائيًا ✓":""}</div>
 ${disc?"":`<div class="msg">سجّل أكثر من مشارك في نفس البرنامج ويُطبَّق خصم 10% تلقائيًا</div>`}<p class="note" style="margin:0;text-align:start">يُطبَّق خصم واحد فقط في الحجز، وهو الأكبر لك.</p>
 <div class="row"><span>المجموع (${count} مشارك)</span><span>${sar(sub)}</span></div>${sib?`<div class="row" style="color:var(--mint)"><span>خصم الإخوة</span><span>− ${sar(sib)}</span></div>`:""}${cdisc?`<div class="row" style="color:var(--mint)"><span>كود ${esc(code)}</span><span>− ${sar(cdisc)}</span></div>`:""}<div class="row t"><span>الإجمالي</span><span>${sar(sub-disc+vat)}</span></div>${useCr?crMsgHtml(sub-disc):""}
 <button class="btn" id="next">متابعة الحجز</button>`;
};
const openCart=()=>{PAYR="";drawCart();$("#drawer").classList.add("on");$("#ov").classList.add("on")};
const closeAll=()=>["#drawer","#ov","#modal"].forEach(s=>$(s).classList.remove("on"));
const openMine=()=>{tkEnd();PAYR="";DMODE="mine";$("#dt").textContent="حجوزاتي السابقة";$("#items").innerHTML=mineHtml().replace(/^<h4 class="sub">[^<]*<\/h4>/,"")||`<div class="empty">ما فيه حجوزات سابقة على هذا الجهاز<br><br><button class="btn bl" id="goShop">تصفّح البرامج</button></div>`;$("#foot").innerHTML="";$("#drawer").classList.add("on");$("#ov").classList.add("on")};
document.addEventListener("click",e=>{const m=e.target.closest("[data-mine]");if(m){e.preventDefault();openMine()}});
$("#cartBtn").onclick=openCart;$("#closeCart").onclick=closeAll;$("#ov").onclick=closeAll;
$("#favBtn").onclick=()=>{setF("fav","all");document.getElementById("programs").scrollIntoView()};
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});
/* إرسال نسخة من الحجز إلى Google Sheet + واتساب (اختياري: يعمل فقط إذا وُضع hook في firebase-config.js) */
/* نبلغ برنامج الرسائل إن الإيصال وصل أو الحجز تأكد، ويرسل رسالة التأكيد مرة وحدة */
const paidPing=(u,ref)=>{try{const h=window.NAFES_FB&&window.NAFES_FB.hook;if(!live||!h||!/^NF-\d{5}$/.test(String(ref)))return;fetch(h,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"paid",uid:u,ref})}).catch(()=>{})}catch(e){}};
const sendHook=(it,own)=>{try{const u=window.NAFES_FB&&window.NAFES_FB.hook;if(!u||String(it.ref).indexOf("NF-")!==0)return;
 fetch(u,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({uid:own||uid||"",ref:it.ref,at:it.at,name:it.name,phone:intl(it.phone),kids:it.kids,count:it.count,total:it.total,tr:it.tr||"",notes:it.notes||"",consent:it.consent===true,programs:(it.lines||[]).map(l=>l.n+" ×"+l.count).join("، ")})}).catch(()=>{})}catch(e){}};
const applyCr=async(inForm,btn)=>{if(!inForm){drawCart();return}
 const ok=STU.length&&STU.every(s=>String(s.name).trim().split(/\s+/).filter(Boolean).length>=3)&&/^\d{10,15}$/.test(intl(BK_INFO.ph));
 if(ok){btn.disabled=true;btn.textContent="جارٍ التأكد…";await gatherCred().catch(()=>{});if(DMODE!=="form")return;readForm()}
 drawForm();const m=$("#crmsg");if(m)m.scrollIntoView({block:"nearest"})};
/* ===== booking form: students → payment → receipt ===== */
let STU=[],BK_INFO={},PAY=null;
const yrs=n=>n+(n>=3&&n<=10?" سنوات":" سنة");
const ages=pid=>{const p=byId(pid);if(!p)return[];const m=String(p.age||"").match(/(\d+)\D+(\d+)/);let lo,hi;
 if(m){lo=+m[1];hi=+m[2]}else{const r={prim:[6,12],lowp:[6,9],upp:[9,12],mid:[12,15],high:[15,18],girls:[4,18]}[p.a]||[4,18];lo=r[0];hi=r[1]}
 const out=[];for(let i=lo;i<=hi&&out.length<20;i++)out.push(yrs(i));if(p.a==="girls"&&!m)out.push("أكبر من 18 سنة");return out};
const cartPids=()=>Object.keys(cart).filter(k=>byId(k));
const initStu=()=>{const old=STU.filter(s=>cart[s.pid]);const next=[];for(const k of cartPids()){const have=old.filter(s=>s.pid===k);for(let i=0;i<cart[k];i++)next.push(have[i]||{pid:k,name:"",age:""})}STU=next.length?next:STU};
const syncCart=()=>{const c={};STU.forEach(s=>c[s.pid]=(c[s.pid]||0)+1);cart=c;S("nf_cart",cart);const n=STU.length;$("#cartN").textContent=n;$("#cartN2").textContent=n};
const readForm=()=>{document.querySelectorAll("[data-sn]").forEach(i=>{const s=STU[+i.dataset.sn];if(s)s.name=i.value});document.querySelectorAll("[data-sa]").forEach(i=>{const s=STU[+i.dataset.sa];if(s)s.age=i.value});document.querySelectorAll("[data-sp]").forEach(i=>{const s=STU[+i.dataset.sp];if(s)s.pid=i.value});
 ["ph","dist","sch","vals","hlth","gnote"].forEach(k=>{const el=$("#f_"+k);if(el)BK_INFO[k]=el.value})};
const sumHtml=()=>{const{sub,sib,cdisc,code,both,disc,count,ebd}=totals();const ebNm=cartPids().some(k=>ebLeft(byId(k))&&byId(k).ebA>0)?"خصم التسجيل المبكر":"خصم أول الطلاب";return `<div class="cp"><input id="cpn" placeholder="كود الخصم (اختياري)" value="${esc(coupon||(useCr?"رصيدي":""))}" aria-label="كود الخصم" dir="auto"><button class="btn ln" id="applyC" type="button">تطبيق</button></div>
 <div class="msg ${disc?"ok":""}" id="cmsg">${both?`لا يُجمع خصمان، طبّقنا لك الأكبر: ${ebd?ebNm:code?"كود "+esc(code):"خصم الإخوة 10%"} ✓`:ebd?"تم تطبيق "+ebNm+" ✓":code?"تم تطبيق الكود "+esc(code)+" ✓":sib?"تم تطبيق خصم الإخوة 10% ✓":""}</div>
 <div class="row"><span>المجموع (${count} ${count===1?"طالب":"طلاب"})</span><span>${sar(sub)}</span></div>${disc?`<div class="row" style="color:var(--mint)"><span>الخصم</span><span>− ${sar(disc)}</span></div>`:""}${(cu=>cu.used?`<div class="row" style="color:var(--mint)"><span>من رصيدكم</span><span>− ${sar(cu.used)}</span></div><div class="row t"><span>المطلوب تحويله</span><span>${sar(r2(sub-disc-cu.used))}</span></div>`:`<div class="row t"><span>الإجمالي</span><span>${sar(sub-disc)}</span></div>`)(credFor(sub-disc))}${crMsgHtml(sub-disc)}`};
const prevStu=()=>{const out=[],seen=new Set();[...mine].sort((a,b)=>num(b.at)-num(a.at)).forEach(b=>{if(OFF(b.status)||b.role)return;stuOf(b).forEach(x=>{const n=String(x.name||"").trim();if(!n||n==="—"||seen.has(n))return;seen.add(n);out.push({name:n,age:x.age||"",school:x.school||b.school||"",phone:b.phone||"",dist:b.district||""})})});return out.slice(0,6)};
const fillPrev=()=>{const sel=[...document.querySelectorAll("[data-prev]")].filter(i=>i.checked).map(i=>prevStu()[+i.dataset.prev]).filter(Boolean);readForm();BK_INFO.asked=1;if(!sel.length){drawForm();return}
 const box=$("#prevq");box.innerHTML=`<div class="prevload"><span class="spin"></span><b>جاري إضافة البيانات</b><small>يرجى التأكد من صحتها قبل إتمام الطلب</small></div>`;
 setTimeout(()=>{const pid=(STU[0]&&STU[0].pid)||cartPids()[0];sel.forEach((x,i)=>{const s=STU[i]||(STU[i]={pid,name:"",age:""});const ag=ages(s.pid);s.name=x.name;s.age=ag.includes(x.age)?x.age:""});
  const last=sel[0];if(last.phone&&!String(BK_INFO.ph||"").trim())BK_INFO.ph=String(last.phone).replace(/^966/,"0");if(last.dist&&!String(BK_INFO.dist||"").trim())BK_INFO.dist=last.dist;if(last.school&&!String(BK_INFO.sch||"").trim())BK_INFO.sch=last.school;
  syncCart();drawForm();const m=$("#fmsg");if(m){m.className="msg ok";m.textContent="تمت تعبئة البيانات السابقة، راجعها قبل تأكيد المعلومات"+(STU.some(s=>!s.age)?" (اختر المرحلة العمرية من جديد)":"")}},2500)};
const sha=async t=>{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")};
// للمشاركين اللي انضافوا من كشوفات قديمة (بدون حجز من الموقع): الربط برقم الجوال
const phHash=ph=>sha("ph|"+intl(ph)+"|nafes-v1");
const stuHash=async(name,phone)=>{const t=nAr(name).replace(/ /g,"")+"|"+intl(phone)+"|nafes-v1";const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")};
if(OLD_HOST){(async()=>{let h=[];try{const seen=new Set();for(const b of L("nf_mine",[])){for(const st of (b&&b.students)||[]){if(h.length>=5)break;const n=String(st&&st.name||"").trim();if(!n||!b.phone)continue;const k=nk(n)+intl(b.phone);if(seen.has(k))continue;seen.add(k);h.push(await stuHash(n,b.phone))}}}catch(e){}
 const ls={};let size=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!/^nf_/.test(k)||k==="nf_mine"||k==="nf_vd")continue;const v=localStorage.getItem(k);if(v&&size+v.length<6000){ls[k]=v;size+=v.length}}}catch(e){}
 const enc=btoa(unescape(encodeURIComponent(JSON.stringify({h,ls,go:location.hash})))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
 location.replace("https://nafesfun.com/"+(location.search||"")+"#mv="+enc)})()}
let hashSaved=new Set();const backfillHashes=()=>{if(!live||!uid||!window.NAFES_FB||!NAFES_FB.saveHash)return;mine.forEach(b=>{if(OFF(b.status))return;stuOf(b).forEach(x=>{const k=x.name+"|"+b.phone;if(!x.name||x.name==="—"||hashSaved.has(k))return;hashSaved.add(k);stuHash(x.name,b.phone).then(h=>NAFES_FB.saveHash(h,uid))})})};
const drawForm=()=>{if(TKB){tkForm();return}DMODE="form";
 initStu();if(!STU.length){drawCart();return}syncCart();
 const multi=cartPids().length>1||STU.some(s=>s.pid!==STU[0].pid);
 $("#dt").textContent="بيانات الحجز";
 const prev=prevStu(),showPrev=prev.length&&!BK_INFO.asked&&STU.every(s=>!String(s.name||"").trim());
 $("#items").innerHTML=(showPrev?`<div class="prevq" id="prevq"><b>تريد تعبئة البيانات السابقة ${prev.length>1?"للطلاب":"للطالب"}؟</b><div class="pchips">${prev.map((x,i)=>`<label class="pchip"><input type="checkbox" data-prev="${i}" ${i<Math.max(1,STU.length)?"checked":""}> ${esc(x.name)}</label>`).join("")}</div><div class="pbtns"><button type="button" class="btn" id="prevYes">نعم</button><button type="button" class="btn ln" id="prevNo">لا، بيانات جديدة</button></div></div>`:"")+`<form class="fm" id="bf" novalidate onsubmit="return false">
 ${multi?"":`<p class="note" style="text-align:start;margin:0">${byId(STU[0].pid).n}</p>`}
 ${STU.map((s,i)=>{const p=byId(s.pid);return `<fieldset class="stu"><legend>الطالب ${i+1}${i?` <button type="button" class="rm" data-rmstu="${i}">حذف</button>`:""}</legend>
  ${multi?`<label>البرنامج<select data-sp="${i}">${cartPids().map(k=>`<option value="${k}" ${k===s.pid?"selected":""}>${byId(k).n}</option>`).join("")}</select></label>`:""}
  <label>اسم الطالب الثلاثي<input data-sn="${i}" value="${esc(s.name)}" autocomplete="off" placeholder="مثال: محمد أحمد العتيبي"></label>
  <label>المرحلة العمرية<select data-sa="${i}"><option value="">اختر العمر</option>${ages(s.pid).map(a=>`<option ${a===s.age?"selected":""}>${a}</option>`).join("")}</select></label></fieldset>`}).join("")}
 <button type="button" class="addstu" id="addStu">+ إضافة طالب آخر</button>
 <label for="f_ph">رقم ولي الأمر (واتساب)<input id="f_ph" inputmode="tel" placeholder="05xxxxxxxx" dir="ltr" style="text-align:right" value="${esc(BK_INFO.ph||"")}"></label>
 <label for="f_dist">الحي السكني<input id="f_dist" value="${esc(BK_INFO.dist||"")}"></label>
 <label for="f_sch">المدرسة<input id="f_sch" value="${esc(BK_INFO.sch||"")}" autocomplete="off" placeholder="اسم مدرسة الطالب"></label>
 <label for="f_vals">قيم تود غرسها في الابن (اختياري)<textarea id="f_vals" rows="1" class="grow">${esc(BK_INFO.vals||"")}</textarea></label>
 <label for="f_hlth">ملاحظات صحية أو غذائية (اختياري)<textarea id="f_hlth" rows="1" class="grow">${esc(BK_INFO.hlth||"")}</textarea></label>
 <label for="f_gnote">ملاحظات<textarea id="f_gnote" rows="1" class="grow">${esc(BK_INFO.gnote||"")}</textarea></label>
 <p class="note" style="text-align:start;margin:0">تسجيل الابن في البرنامج يعني الموافقة على الظهور في التغطية.</p>
 <div class="msg no" id="fmsg"></div></form>`;
 $("#foot").innerHTML=sumHtml()+`<button class="btn" id="confirmInfo">تأكيد المعلومات</button>`;
 document.querySelectorAll("#bf .grow").forEach(grow);
};
const validInfo=()=>{readForm();
 for(const s of STU){if(String(s.name).trim().split(/\s+/).filter(Boolean).length<3)return"اكتب اسم الطالب الثلاثي لكل طالب";if(!s.age)return"اختر المرحلة العمرية لكل طالب"}
 if(!/^\d{10,15}$/.test(intl(BK_INFO.ph)))return"رقم ولي الأمر غير صحيح، تأكد منه";
 if(!String(BK_INFO.dist||"").trim())return"اكتب الحي السكني";
 if(!String(BK_INFO.sch||"").trim())return"اكتب اسم المدرسة";
 for(const k of cartPids()){const p=byId(k);if(cart[k]>p.left)return"المقاعد المتبقية في "+p.n+" "+p.left+" فقط"}
 return""};
const bankRow=(l,v)=>v?`<div class="bk"><div><span>${l}</span><b dir="ltr">${esc(v)}</b></div><button type="button" class="mini cpy" data-cp="${esc(v)}">نسخ</button></div>`:"";
const drawPay=()=>{DMODE="pay";
 const{sub,disc}=TKB?tkTot():totals(),cu=credFor(sub-disc),pay=Math.max(0,Math.round((sub-disc-cu.used)*100)/100),dd=dueOf(Date.now(),TKB?[TKB.pid]:cartPids()),B=(SET.bank&&(SET.bank.iban||SET.bank.acc))?SET.bank:DEF_SET.bank,has=B.iban||B.acc,qr=B.qr===undefined?DEF_SET.bank.qr:B.qr;
 $("#dt").textContent="تحويل الرسوم";
 $("#items").innerHTML=`<div class="pay-card"><div class="pay-top"><div><p>${pay?"لتأكيد الحجز يرجى تحويل الرسوم":"المبلغ مدفوع من رصيدكم ✓"}</p><b class="amt">${sar(pay)}</b>${cu.used?`<small>الإجمالي ${sar(sub-disc)} · مخصوم من رصيدكم ${sar(cu.used)}</small>`:""}${has?`<small>${esc([B.name,B.holder].filter(Boolean).join(" · "))}</small>`:""}</div>${has&&qr&&pay?`<img class="qr" src="${esc(qr)}" alt="باركود الحساب البنكي">`:""}</div>
 ${crMsgHtml(sub-disc)}${has&&pay?`<div class="bank">${bankRow("رقم الحساب",B.acc)}${bankRow("الآيبان",B.iban)}</div>`:!pay?"":`<p class="note" style="text-align:start;margin:8px 0 0">بيانات الحساب البنكي تُضاف قريبًا. للاستفسار تواصل معنا على واتساب.</p>`}
 ${pay?`<label class="up" for="rcpt"><span>إذا حوّلت، أرفق صورة الإيصال هنا (أو لاحقًا من رابط الواتساب)</span><input id="rcpt" type="file" accept="image/*,application/pdf"><img id="rprev" alt="" hidden></label><div class="due-box">يرجى تحويل الرسوم ${dd.soon?"قبل بداية البرنامج":"خلال 24 ساعة"} وإرفاق الإيصال، وإذا لم يتم التحويل سيتم إلغاء الحجز تلقائيًا.</div>`:""}</div>
 <div class="msg no" id="pmsg2"></div>`;
 $("#foot").innerHTML=`<button class="btn" id="finalBook">تأكيد الحجز</button><button class="btn ln" id="backInfo">رجوع لتعديل المعلومات</button>`;
 if($("#rcpt"))$("#rcpt").onchange=()=>{const f=$("#rcpt").files[0];if(f&&!isPdf(f)){const u=URL.createObjectURL(f);$("#rprev").src=u;$("#rprev").hidden=false}else $("#rprev").hidden=true};
};
const isPdf=f=>f.type==="application/pdf"||/\.pdf$/i.test(f.name||"");
let pdfLib=null;const PDFJS="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
const loadPdf=()=>pdfLib||(pdfLib=new Promise((res,rej)=>{const x=document.createElement("script");x.src=PDFJS+"pdf.min.js";x.onload=()=>{try{pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+"pdf.worker.min.js";res(pdfjsLib)}catch(e){rej(e)}};x.onerror=()=>{pdfLib=null;rej(0)};document.head.append(x)}));
const pdfImg=async f=>{try{const L=await loadPdf(),d=await L.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false}).promise,pg=await d.getPage(1),v1=pg.getViewport({scale:1}),v=pg.getViewport({scale:Math.min(3,1400/Math.max(v1.width,v1.height))}),c=document.createElement("canvas");c.width=Math.round(v.width);c.height=Math.round(v.height);const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:g,viewport:v}).promise;let q=.8,o=c.toDataURL("image/jpeg",q);while(o.length>700000&&q>.35){q-=.1;o=c.toDataURL("image/jpeg",q)}return o}catch(e){throw{msg:"تعذّر فتح ملف الـPDF، صوّر الإيصال من الشاشة وأرفق الصورة"}}};
const shrinkImg=file=>isPdf(file)?pdfImg(file):new Promise((res,rej)=>{if(!/^image\//.test(file.type))return rej({msg:"أرفق صورة الإيصال أو ملف PDF"});const img=new Image(),u=URL.createObjectURL(file);
 img.onload=()=>{const k=Math.min(1,1400/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);let q=.72,d=c.toDataURL("image/jpeg",q);while(d.length>700000&&q>.35){q-=.1;d=c.toDataURL("image/jpeg",q)}res(d)};
 img.onerror=()=>{URL.revokeObjectURL(u);rej({msg:"تعذّرت قراءة الصورة"})};img.src=u});
const confirmBooking=async btn=>{
 const TB=TKB,SL=!!TB&&TB.role==="s",lbl=btn.textContent;
 if(!SL&&POOL&&POOL.parts.length){const tt=TB?tkTot():totals(),w=credFor(tt.sub-tt.disc).used;btn.disabled=true;btn.textContent="جارٍ الحفظ…";await gatherCred().catch(()=>{});if(credFor(tt.sub-tt.disc).used!==w){drawPay();$("#pmsg2").textContent="تغيّر رصيدكم، راجع المبلغ ثم أكّد الحجز.";return}}
 const f=$("#rcpt")&&$("#rcpt").files[0];
 const{ids,sub,sib,cdisc,code,disc,count,ebd=0}=TB?tkTot():totals(),ref="NF-"+Math.floor(10000+Math.random()*90000),cu=SL?{used:0,cr:{},crx:[]}:credFor(sub-disc),pay=Math.max(0,Math.round((sub-disc-cu.used)*100)/100),now0=Date.now(),dd=dueOf(now0,ids);
 const kids=STU.map((s,i)=>s.name.trim()+" – "+s.age+(SL&&i?" ("+TKA+")":"")+(!TB&&cartPids().length>1?" ("+byId(s.pid).n+")":"")).join("\n");
 const extra=[["الحي",BK_INFO.dist],["قيم",BK_INFO.vals],["صحية",BK_INFO.hlth],["ملاحظات",BK_INFO.gnote],["النوع",TB?ROLE[TB.role]:""],["المتجر",SL?BK_INFO.shop:""]].filter(x=>String(x[1]||"").trim()).map(x=>x[0]+": "+String(x[1]).trim()).join(" | ");
 const item={ref,at:now0,name:(TB?STU[0].name.trim():"ولي أمر "+STU[0].name.trim().split(/\s+/)[0]).slice(0,80),phone:String(BK_INFO.ph).trim(),kids:kids.slice(0,800),students:STU.map((s,i)=>({...(SL&&i?{kind:"a"}:{}),pid:s.pid,name:s.name.trim().slice(0,80),age:s.age,school:String(BK_INFO.sch||"").trim().slice(0,80)})),school:String(BK_INFO.sch||"").trim().slice(0,80),district:String(BK_INFO.dist||"").trim().slice(0,80),values:String(BK_INFO.vals||"").trim().slice(0,300),health:String(BK_INFO.hlth||"").trim().slice(0,300),gnote:String(BK_INFO.gnote||"").trim().slice(0,300),notes:extra.slice(0,900),tr:"",consent:false,receipt:!!f,credit:cu.used,cr:cu.cr,...(cu.crx.length?{crx:cu.crx}:{}),pay,paid:pay<=0?"credit":"",due:!SL&&!f&&pay>0?dd.due:0,...(TB?{role:TB.role}:{}),...(SL?{hold:true,shop:String(BK_INFO.shop||"").trim().slice(0,120)}:{}),soon:dd.soon,count,coupon:code,sibDisc:Math.round(sib*100)/100,codeDisc:Math.round(cdisc*100)/100,ebDisc:Math.round((ebd||0)*100)/100,total:Math.round((sub-disc)*100)/100,status:"new",lines:ids.map(k=>{const r=rawById(k);return{pid:String(r.id),n:String(r.n),a:r.a,count:TB?count:cart[k],price:TB?tkTot().price:num(r.p)}})};
 btn.disabled=true;btn.textContent=f?"جارٍ رفع الصورة…":"جارٍ الحفظ…";
 try{const img=f?await shrinkImg(f):"";
  if(live&&uid){if(img)await db.doc("receipts/"+uid+"_"+ref).set({uid,ref,img,at:item.at});btn.textContent="جارٍ الحفظ…";
   const ref2=db.doc("bookings/"+uid),cur=await ref2.get(),old=cur.exists&&Array.isArray(cur.data().items)?cur.data().items:[];await spendX(item);await ref2.set({items:[...old,item]},{merge:true})}
  else{mine=[...mine,item];S("nf_mine",mine)}
 }catch(e){btn.disabled=false;btn.textContent=lbl;$("#pmsg2").textContent=e&&e.msg?e.msg:"تعذّر حفظ الحجز، حاول مرة أخرى.";return}
 if(SL)tkPing(uid,ref);else sendHook(item);
 (item.students||[]).forEach(s=>stuHash(s.name,item.phone).then(h=>window.NAFES_FB&&NAFES_FB.saveHash&&NAFES_FB.saveHash(h,uid)));
 if(live&&window.firebase&&firebase.firestore)for(const l of item.lines||[]){firebase.firestore().doc("programs/"+l.pid).update({left:firebase.firestore.FieldValue.increment(-num(l.count))}).catch(()=>{});const r=rawById(l.pid);if(r)r.left=Math.max(0,num(r.left)-num(l.count))}
 try{setPrograms(RAW)}catch(e){}
 DMODE="done";$("#dt").textContent="تم تأكيد الحجز";
 const ok=document.createElement("div");ok.className="empty";
 if(SL){$("#dt").textContent="تم استلام طلبك";ok.innerHTML=`<h3 style="color:var(--mint);font-size:26px">تم استلام طلبك ✓</h3><p>رقم الطلب</p><b class="amt" dir="ltr">${ref}</b><div class="due-box"><b>نرجو التواصل مع الإدارة لتأكيد الحجز والدفع.</b><br>بعد موافقة الإدارة يوصلك رابط الدفع على الواتساب لتأكيد الحجز.</div>${tkNo}<a class="btn wa-b" style="margin-top:14px" target="_blank" rel="noopener" href="${esc(waLink(SET.wa,"السلام عليكم، سجّلت كبائعة في "+item.lines[0].n+"، رقم الطلب "+ref+(item.shop?"، المتجر: "+item.shop:"")+". أبغى أأكد الحجز."))}">تواصلي مع الإدارة على واتساب</a>`}
 else ok.innerHTML=`<h3 style="color:var(--mint);font-size:26px">تم تأكيد الحجز ✓</h3><p>رقم الطلب</p><b class="amt" dir="ltr">${ref}</b>${item.due?`<div class="due-box"><b>تم إرسال حساب المؤسسة والمبلغ (${sar(pay)}) على الواتساب.</b><br>يرجى تحويل الرسوم ${dd.soon?"قبل بداية البرنامج":"خلال 24 ساعة"} وإرفاق الإيصال، وإذا لم يتم التحويل سيتم إلغاء الحجز تلقائيًا.</div><button class="btn bl" type="button" data-pay="${esc(ref)}">إرفاق الإيصال الآن</button>`:`<p>${item.paid==="credit"?"المبلغ مدفوع من رصيدكم، ":"استلمنا إيصال التحويل، "}وأرسلنا لك رسالة الحجز على واتساب${TB?"":" على رقم ولي الأمر"}.</p>`}<a class="btn wa-b" target="_blank" rel="noopener" href="${esc(waLink(SET.wa,"السلام عليكم، سجّلت حجز رقم "+ref+" وحوّلت الرسوم."))}">تواصل معنا على واتساب</a>`;
 $("#items").replaceChildren(ok);$("#foot").innerHTML="";if(TB){tkEnd();return}cart={};coupon=null;POOL=null;useCr=false;STU=[];BK_INFO={};S("nf_cart",cart);$("#cartN").textContent=0;$("#cartN2").textContent=0;
};
const startBooking=(id,n=1)=>{const p=byId(id);if(!p||p.ended||p.left<=0)return;if(p.nl){tkOpen(id);return}if(!cart[id])cart[id]=Math.min(p.left,n);else if(n>cart[id])cart[id]=Math.min(p.left,n);S("nf_cart",cart);
 $("#drawer").classList.add("on");$("#ov").classList.add("on");drawForm()};

const grow=el=>{el.style.height="auto";el.style.height=el.scrollHeight+2+"px"};
$("#drawer").addEventListener("input",e=>{if(TKB&&DMODE==="form")["#fmsg","#pmsg2"].forEach(k=>{if($(k))$(k).textContent=""});if(e.target.classList&&e.target.classList.contains("grow"))grow(e.target)});
$("#drawer").addEventListener("change",e=>{if(e.target.dataset.sp!==undefined){readForm();syncCart();drawForm()}});
$("#drawer").addEventListener("click",e=>{
 const t=e.target.closest("[data-tkr]")||e.target;if(tkClick(t))return;
 if(t.dataset.q){const p=byId(t.dataset.q);cart[t.dataset.q]=Math.min(p.left,cart[t.dataset.q]+ +t.dataset.d);save()}
 if(t.dataset.r){delete cart[t.dataset.r];save()}
 if(t.id==="goShop"){closeAll();document.getElementById("programs").scrollIntoView()}
 if(t.id==="applyC"){const inForm=!!$("#bf");if(inForm)readForm();const v=$("#cpn").value;if(isCrCode(v)){useCr=true;applyCr(inForm,t);return}const c=findCode(v);coupon=c?c.code:null;useCr=false;inForm?drawForm():drawCart();if(!c){$("#cmsg").textContent=v.trim()?"الكود غير صحيح":"اكتب كود الخصم";$("#cmsg").className="msg no"}}
 if(t.id==="next")drawForm();
 if(t.id==="prevYes"){fillPrev();return}
 if(t.id==="prevNo"){readForm();BK_INFO.asked=1;drawForm();return}
 if(t.id==="addStu"){readForm();STU.push({pid:STU.length?STU[STU.length-1].pid:cartPids()[0],name:"",age:""});syncCart();drawForm()}
 if(t.dataset.rmstu){readForm();STU.splice(+t.dataset.rmstu,1);syncCart();drawForm()}
 if(t.id==="confirmInfo"){const er=validInfo();if(er){$("#fmsg").textContent=er;return}syncCart();t.disabled=true;gatherCred().catch(()=>{}).finally(()=>drawPay())}
 if(t.id==="backInfo")drawForm();
 if(t.dataset.cp)copy(t.dataset.cp);
 if(t.id==="finalBook")confirmBooking(t);
});

const locHtml=p=>p.map?`<a href="${p.map}" target="_blank" rel="noopener" style="text-decoration:underline">${p.loc||"الموقع على الخريطة"}</a>`:p.loc;
/* ===== grid clicks + product modal ===== */
$("#grid").addEventListener("click",e=>{
 const a=e.target.closest("[data-add]"),f=e.target.closest("[data-f]"),v=e.target.closest("[data-v]");
 if(a)startBooking(a.dataset.add);
 if(f){const id=f.dataset.f;fav=fav.includes(id)?fav.filter(x=>x!==id):[...fav,id];f.classList.toggle("on");save();toast(fav.includes(id)?"أُضيف للمفضلة":"أُزيل من المفضلة");if(aud==="fav")render()}
 if(v)openP(v.dataset.v);
});
const openP=id=>{
 const p=byId(id),w=A[p.a];let n=1;
 $("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="im${p.img?" po":""}">${pic(p)}</div><div class="in"><span class="who" style="background:${w[2]};color:${w[3]}">${TAGE[p.t]?p.age+" سنة":w[0]+" · "+p.age}</span><h3>${p.n}</h3><p style="margin:0">${p.x}</p>
 <div class="meta" style="font-size:15px"><span><b>الموعد:</b> ${p.d}</span><span><b>المدة:</b> ${p.len}</span><span><b>المكان:</b> ${locHtml(p)}${p.map?" (اضغط لفتح الخريطة)":""}</span></div>
 ${p.inc.length?`<b>يشمل البرنامج:</b><ul>${p.inc.map(i=>`<li>${i}</li>`).join("")}</ul>`:""}
 ${!p.ended&&p.nl?tkPr(p):p.ended||!p.p?"":`<div class="pr"><b style="font-size:24px">${sar(ebLeft(p)?ebPrice(p):p.p)}</b>${ebLeft(p)?`<s>${sar(p.p)}</s>`:""}<small>${p.unit||"للمشارك"}</small></div>${ebNote(p)}`}
 ${p.ended?`<p class="msg">هذا برنامج سابق أقمناه، تابعنا لمعرفة موعد النسخة القادمة.</p>`:p.nl?`${tkNo}<button class="btn" id="mtk">سجّلي الآن</button>`:p.left>0?`<div>عدد المشاركين: <div class="qty"><button id="mp" aria-label="زيادة">+</button><span id="mn">1</span><button id="mm" aria-label="إنقاص">−</button></div></div>
 <button class="btn bl" id="madd">أضف لسلة الحجوزات</button><button class="btn" id="mbuy">احجز مباشرة</button>`:`<p class="msg no">اكتملت المقاعد في هذا البرنامج.</p>`}</div>`;
 $("#modal").classList.add("on");$("#ov").classList.add("on");
 $("#mx").onclick=closeAll;
 if(!p.ended&&p.nl)$("#mtk").onclick=()=>{closeAll();tkOpen(p.id)};else if(!p.ended&&p.left>0){
 $("#mp").onclick=()=>{n=Math.min(p.left,n+1);$("#mn").textContent=n};
 $("#mm").onclick=()=>{n=Math.max(1,n-1);$("#mn").textContent=n};
 $("#madd").onclick=()=>{add(p.id,n);closeAll()};
 $("#mbuy").onclick=()=>{closeAll();startBooking(p.id,n)};}
};
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeAll();const t=e.target.closest("button");if(!t)return;
 if(tkModal(t)||tkMsgAct(t))return;
 if(t.dataset.pma){PMA=t.dataset.pma;const id=t.dataset.pid,n=pmPh(id).length;if(PM)PM.sure=false;$("#pmSeg").outerHTML=pmSeg(id);const m=$("#pmN");m.className="note";m.textContent=`تنرسل من واتساب المؤسسة إلى ${n} ${pmW(id)} في هذا البرنامج فقط.`;drawPm();return}
 if(t.dataset.csv){progCsv(t.dataset.csv);return}
 if(t.dataset.pm){pmAct(t.dataset.pm,t);return}
 if(t.id==="rpTog"){if(!live)return;const id=t.dataset.pid,on=SET.rp===id;t.disabled=true;db.doc("settings/main").set({rp:on?"":id},{merge:true}).then(()=>{SET.rp=on?"":id;toast(on?"انشال شريط التقييم":"ظهر شريط التقييم في الصفحة الرئيسية ✓");progSum(id)}).catch(()=>{t.disabled=false;toast("تعذّر الحفظ")});return}
 if(t.dataset.att){togAtt(t);return}
 if(t.id==="crAdd"){const a=Math.round(num($("#crA").value)*100)/100;if(!(a>0)){toast("اكتب مبلغ الرصيد");return}if(!live)return;t.disabled=true;
  db.doc("credit/"+t.dataset.cru).set({g:firebase.firestore.FieldValue.arrayUnion({n:t.dataset.crk,name:t.dataset.crname,amt:a,at:Date.now(),note:($("#crN").value||"").trim().slice(0,120)})},{merge:true}).then(()=>{toast("تمت إضافة الرصيد ✓");setTimeout(()=>stuCard(t.dataset.stu),400)}).catch(()=>{t.disabled=false;toast("تعذّر الحفظ")});return}
 if(t.dataset.crdel){if(!t.dataset.arm){t.dataset.arm=1;t.textContent="تأكيد الحذف؟";return}const u=t.dataset.crdel,g=((CREDS[u]||{}).g||[]).filter(x=>!(x&&x.n===t.dataset.crn&&String(num(x.at))===t.dataset.crat));
  db.doc("credit/"+u).set({g},{merge:true}).then(()=>{toast("تم الحذف");const k=$("#crAdd");setTimeout(()=>k&&stuCard(k.dataset.stu),400)}).catch(()=>toast("تعذّر الحذف"));return}});
$("#modal").addEventListener("change",e=>{if(e.target.id==="attDay"){ATTDAY=e.target.value;const id=e.target.dataset.pid;$("#attBox").outerHTML=attList(id,progRows(id));return}if(e.target.id==="pmI"){pmEdited();const f=e.target.files[0],pv=$("#pmP");if(pv)pv.innerHTML=f?`<img src="${URL.createObjectURL(f)}" alt="">`:""}});

/* ===== phone bottom bar + whatsapp fab ===== */
const bnOn=id=>document.querySelectorAll(".bn button").forEach(b=>b.classList.toggle("on",b.id===id));
$("#bnHome").onclick=()=>{bnOn("bnHome");closeAll();window.scrollTo({top:0,behavior:"smooth"})};
$("#bnProg").onclick=()=>{bnOn("bnProg");closeAll();setF("all","all");document.getElementById("programs").scrollIntoView({behavior:"smooth"})};
$("#bnFav").onclick=()=>{bnOn("bnFav");closeAll();setF("fav","all");document.getElementById("programs").scrollIntoView({behavior:"smooth"})};
$("#bnCart").onclick=()=>{bnOn("bnCart");openCart()};
const benAuto=()=>P.filter(p=>p.ended&&!p.base).reduce((s,p)=>s+Math.max(0,num(p.seat)-num(p.left)),0);
const benTotal=()=>Math.round(num(SET.ben))+benAuto();
const rateAll=()=>{let s=0,n=0;for(const k in RT){s+=RT[k].s;n+=RT[k].n}const bn=Math.max(0,Math.round(num(SET.ben)));return n+bn?(num(SET.rate)*bn+s)/(bn+n):num(SET.rate)};
const setStats=()=>{if(!$("#stBen"))return;const b=benTotal(),r=Math.min(5,rateAll());$("#stBen").textContent="+"+b.toLocaleString("en-US");$("#stRate").textContent=r.toFixed(1);$("#stStars").style.setProperty("--p",(r/5*100)+"%")};
const setWa=()=>{setStats();try{rateBar()}catch(e){}if($("#waLink"))$("#waLink").href=waLink(SET.wa,"السلام عليكم، أبغى أستفسر عن برامج نافس للترفيه");$("#waFab").href=waLink(SET.wa,"السلام عليكم، أبغى أستفسر عن برامج نافس للترفيه");$("#waNum").textContent="+"+intl(SET.wa)};

/* ===== quote request -> ready WhatsApp message ===== */
const opts=a=>a.map(x=>`<option>${x}</option>`).join("");
const openQuote=()=>{
 $("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in" style="grid-column:1/-1"><h3>طلب عرض سعر</h3><p class="qsub">عبّ التفاصيل، ونجهّز لك رسالة واتساب ترسلها لنا مباشرة.</p>
 <form class="fm g2" id="qf" novalidate>
  <label for="qName">الاسم<input id="qName" autocomplete="name" required></label>
  <label for="qType">نوع الجهة<select id="qType">${opts(["مدرسة","جمعية","شركة","اجتماع أسري","جهة حكومية","أخرى"])}</select></label>
  <label class="full" for="qOrg">اسم الجهة (اختياري)<input id="qOrg"></label>
  <label for="qProg">نوع البرنامج<select id="qProg">${opts(["برنامج ترفيهي","برنامج تربوي وقيمي","برنامج رياضي ومسابقات","مخيم","رحلة","حفل أو فعالية","برنامج متكامل (ترفيهي وتربوي)","أخرى"])}</select></label>
  <label for="qAge">الفئة<select id="qAge">${opts(["المرحلة الابتدائية","المرحلة المتوسطة","المرحلة الثانوية","فتيات","أطفال دون سن المدرسة","عائلات (أعمار مختلطة)","كبار"])}</select></label>
  <label for="qCount">عدد المشاركين / الطلاب<input id="qCount" type="number" min="1" inputmode="numeric" placeholder="مثال: 60" required></label>
  <label for="qDur">مدة البرنامج<select id="qDur">${opts(["ساعتين","3 – 4 ساعات","يوم كامل","يومين أو أكثر","برنامج أسبوعي متكرر"])}</select></label>
  <fieldset class="full seg"><legend>هل يوجد مكان لإقامة البرنامج؟</legend>
   <label><input type="radio" name="qPlace" value="yes" checked> يوجد مكان</label>
   <label><input type="radio" name="qPlace" value="no"> لا يوجد، نحتاجكم توفّرونه</label>
  </fieldset>
  <label class="full" for="qLoc"><span id="qLocL">موقع المكان (المدينة والحي)</span><input id="qLoc" placeholder="مثال: الرياض – حي السعادة"></label>
  <label class="full" id="qKindW" for="qKind">نوع المكان<select id="qKind">${opts(["صالة داخلية","ساحة أو ملعب خارجي","داخلي وخارجي","استراحة","قاعة مدرسة"])}</select></label>
  <label for="qDate">التاريخ المقترح (اختياري)<input id="qDate" placeholder="مثال: 20 رجب أو 2027/1/15"></label>
  <label for="qTime">الوقت المفضل<select id="qTime">${opts(["صباحي","مسائي","مرن"])}</select></label>
  <fieldset class="full seg chk"><legend>خدمات إضافية (اختياري)</legend>
   ${["وجبات وضيافة","مواصلات","هدايا وجوائز","تصوير","تيشيرتات بشعار الجهة"].map(x=>`<label><input type="checkbox" name="qAdd" value="${x}"> ${x}</label>`).join("")}
  </fieldset>
  <label class="full" for="qNote">تفاصيل أو ملاحظات (اختياري)<textarea id="qNote" rows="3" placeholder="مثال: نبغى البرنامج يركز على العمل الجماعي"></textarea></label>
 </form>
 <div class="qprev"><b>الرسالة اللي بتنرسل:</b><pre id="qMsg"></pre></div>
 <div class="msg no" id="qErr"></div>
 <a class="btn wa-b qsend" id="qSend" target="_blank" rel="noopener" href="#">إرسال الطلب على واتساب</a>
 </div>`;
 const v=id=>$("#"+id).value.trim();
 const build=()=>{
  const place=document.querySelector('input[name="qPlace"]:checked').value==="yes";
  $("#qLocL").textContent=place?"موقع المكان (المدينة والحي)":"المدينة أو الحي المفضل";
  $("#qKindW").style.display=place?"":"none";
  const adds=[...document.querySelectorAll('input[name="qAdd"]:checked')].map(x=>x.value);
  const L=["السلام عليكم، أبغى عرض سعر لبرنامج خاص من نافس للترفيه:","",
   "• الاسم: "+(v("qName")||"—"),
   "• نوع الجهة: "+v("qType")+(v("qOrg")?" – "+v("qOrg"):""),
   "• نوع البرنامج: "+v("qProg"),
   "• الفئة: "+v("qAge"),
   "• عدد المشاركين: "+(v("qCount")||"—"),
   "• المدة: "+v("qDur"),
   "• مكان الإقامة: "+(place?"يوجد مكان ("+v("qKind")+")":"لا يوجد، نحتاج توفير مكان"),
   "• "+(place?"الموقع: ":"المدينة/الحي المفضل: ")+(v("qLoc")||"—"),
   "• الوقت المفضل: "+v("qTime")];
  if(v("qDate"))L.push("• التاريخ المقترح: "+v("qDate"));
  if(adds.length)L.push("• خدمات إضافية: "+adds.join("، "));
  if(v("qNote"))L.push("• ملاحظات: "+v("qNote"));
  const txt=L.join("\n");
  $("#qMsg").textContent=txt;$("#qSend").href=waLink(SET.wa,txt);
 };
 $("#qf").addEventListener("input",build);$("#qf").addEventListener("change",build);build();
 $("#qSend").onclick=e=>{
  const miss=[];if(!v("qName"))miss.push("الاسم");if(!(+v("qCount")>0))miss.push("عدد المشاركين");if(!v("qLoc"))miss.push("الموقع أو الحي");
  if(miss.length){e.preventDefault();$("#qErr").textContent="أكمل: "+miss.join("، ");return}
  $("#qErr").textContent="";toast("تم فتح واتساب، اضغط إرسال هناك ✓");
 };
 $("#modal").classList.add("on");$("#ov").classList.add("on");$("#mx").onclick=closeAll;
};
$("#quoteBtn").onclick=openQuote;

/* ===== زيارات الموقع ===== */
let STATS={},CREDS={};
const rKey=ms=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Riyadh"}).format(new Date(ms)).replace(/-/g,"");
const trackVisit=()=>{try{if(isAdmin||!live||!window.firebase||sessionStorage.getItem("nf_v"))return;sessionStorage.setItem("nf_v","1");const k=rKey(Date.now()),nu=L("nf_vd","")!==k;S("nf_vd",k);const inc=firebase.firestore.FieldValue.increment;db.doc("stats/"+k).set({v:inc(1),u:inc(nu?1:0)},{merge:true}).catch(e=>console.warn("visit",e))}catch(e){}};
const visitsHtml=()=>{const days=[...Array(14)].map((_,i)=>rKey(Date.now()-(13-i)*864e5)),v=k=>num(STATS[k]&&STATS[k].v),u=k=>num(STATS[k]&&STATS[k].u),t=rKey(Date.now());
 const d30=[...Array(30)].map((_,i)=>rKey(Date.now()-i*864e5)),u30=d30.reduce((a,k)=>a+u(k),0),b30=allB().filter(b=>!b.sample&&num(b.at)>Date.now()-30*864e5).length,mx=Math.max(1,...days.map(v));
 return `<div class="panel"><h3>زيارات الموقع</h3><div class="kpis">${[["زيارات اليوم",v(t)],["زوار اليوم",u(t)],["زوار آخر 30 يوم",u30],["نسبة الحجز من الزوار",u30?Math.round(b30/u30*1000)/10+"%":"—"]].map(([l,x])=>`<div class="kpi"><span>${l}</span><b>${x}</b></div>`).join("")}</div>
 <div class="cols">${days.map(k=>`<div class="col"><em>${v(k)||""}</em><i style="height:${v(k)/mx*100}%"></i><small>${+k.slice(6)}</small></div>`).join("")}</div><p class="note" style="text-align:start;margin:6px 0 0">الزيارة = فتح الموقع مرة. الزائر = جهاز مختلف في نفس اليوم. زيارات الإدارة ما تنحسب.</p></div>`};

/* ===== ADMIN ===== */
const allB=()=>Object.entries(BK).flatMap(([doc,items])=>(Array.isArray(items)?items:[]).map((it,i)=>({...it,doc,i}))).sort((a,b)=>num(b.at)-num(a.at));
const adminLines=()=>`<div class="note" style="text-align:start">${live?"البيانات محفوظة ومتزامنة لحظيًا.":"وضع العرض: لا توجد قاعدة بيانات متصلة، والتعديلات لا تُحفظ."}${window.fbAuth&&window.fbAuth.email()?` · ${esc(window.fbAuth.email())} <button class="mini" id="fbOut" type="button">تسجيل الخروج</button>`:""}</div>`;
const kpis=list=>{const ben=Math.round(num(SET.ben))+P.filter(p=>!p.base).reduce((t,p)=>t+Math.max(0,num(p.seat)-num(p.left)),0);
 let net=0;try{const sv=ff;ff={from:"",to:"",pid:"all"};net=finCalc().net;ff=sv}catch(e){}
 return [["عدد المستفيدين",ben.toLocaleString("en-US")],["عدد البرامج",P.length],["بانتظار التأكيد",list.filter(b=>(b.status||"new")==="new").length],["صافي الإيرادات",sar(net)]]};
const drawOverview=()=>{
 const list=allB(),act=list.filter(b=>!OFF(b.status));
 const per={};act.forEach(b=>(b.lines||[]).forEach(l=>{per[l.pid]=(per[l.pid]||0)+num(l.count)}));
 const perA={};act.forEach(b=>(b.lines||[]).forEach(l=>{let a=A[l.a]?l.a:A[LEG[l.a]]?LEG[l.a]:((P.find(x=>x.id===String(l.pid))||{}).a||"prim");if(a==="lowp"||a==="upp")a="prim";perA[a]=(perA[a]||0)+num(l.count)}));
 const maxA=Math.max(1,...Object.values(perA));
 const days=[...Array(14)].map((_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-13+i);return d});
 const cnt=days.map(d=>act.filter(b=>{const x=new Date(num(b.at));x.setHours(0,0,0,0);return +x===+d}).length),maxD=Math.max(1,...cnt);
 return `<div class="kpis">${kpis(list).map(([l,v])=>`<div class="kpi"><span>${l}</span><b>${v}</b></div>`).join("")}</div>
 <div class="two">
  <div class="panel"><h3>الحجوزات آخر 14 يوم</h3><div class="cols">${cnt.map((c,i)=>`<div class="col"><em>${c||""}</em><i style="height:${c/maxD*100}%"></i><small>${days[i].getDate()}</small></div>`).join("")}</div></div>
  <div class="panel"><h3>المشاركون حسب الفئة</h3>${Object.keys(A).map(k=>`<div class="hb"><span>${A[k][0]}</span><div class="meter"><i style="width:${(perA[k]||0)/maxA*100}%;background:${A[k][2]}"></i></div><b>${perA[k]||0}</b></div>`).join("")}</div>
 </div>
 ${visitsHtml()}
 <div class="panel"><h3>امتلاء البرامج</h3>${P.length?P.map(p=>{const used=p.seat-p.left;return `<div class="hb wide"><span>${p.n}${p.hidden?" (مخفي)":""}</span><div class="meter"><i style="width:${Math.min(100,used/p.seat*100)}%;background:${used/p.seat>.8?"var(--coral)":"var(--blue)"}"></i></div><b>${p.nl?used:used+"/"+p.seat}</b></div>`}).join(""):`<p class="note">لا توجد برامج.</p>`}
 <p class="note" style="text-align:start">الحجز ينحفظ «محجوز» وتوصل لولي الأمر رسالة فيها الحساب والمبلغ ورابط إرفاق الإيصال، والمقاعد تُخصم وقت الحجز. إذا ما أرفق الإيصال خلال 24 ساعة يوصله تنبيه، وبعد 48 ساعة (أو عند بداية البرنامج) يُلغى الحجز تلقائيًا وترجع مقاعده ويبقى في القائمة بعلامة «لم يسدد».</p></div>`;
};
const drawBookings=()=>{
 let list=allB();
 if(bs==="unpaid")list=list.filter(b=>b.unpaid);else if(bs==="wait")list=list.filter(waitPay);else if(bs!=="all")list=list.filter(b=>(b.status||"new")===bs);
 if(bp!=="all")list=list.filter(b=>(b.lines||[]).some(l=>l.pid===bp));
 if(bq)list=list.filter(b=>(String(b.name)+b.phone+b.ref).includes(bq));
 return `<div class="tools"><input id="bq" type="search" placeholder="بحث بالاسم أو الجوال أو رقم الحجز" value="${esc(bq)}"><select id="bs"><option value="all">كل الحالات</option>${Object.keys(ST).map(k=>`<option value="${k}" ${bs===k?"selected":""}>${ST[k][0]}</option>`).join("")}<option value="wait" ${bs==="wait"?"selected":""}>بانتظار التحويل</option><option value="unpaid" ${bs==="unpaid"?"selected":""}>لم يسدد</option></select><select id="bp"><option value="all">كل البرامج</option>${P.map(p=>`<option value="${p.id}" ${bp===p.id?"selected":""}>${p.n}</option>`).join("")}</select><button class="btn ln" id="csv">نسخ كجدول</button></div>
 ${list.length?`<div class="scroll"><table class="stack"><thead><tr><th>رقم الحجز</th><th>تاريخ التسجيل</th><th>اسم الطالب</th><th>العمر</th><th>الحي</th><th>العدد</th><th>الإجمالي</th><th>طريقة الدفع</th><th>الحالة</th><th>إجراءات</th></tr></thead><tbody>${list.map(b=>{const st=stuOf(b);return `<tr><td data-l="رقم الحجز" dir="ltr">${esc(b.ref)}${b.sample?' <small class="note">تجريبي</small>':""}</td><td data-l="تاريخ التسجيل" class="nw">${day(b.at)}${b.imported?"":" · "+clock(b.at)}</td><td data-l="اسم الطالب">${ROLE[b.role]?`<span class="pill" style="--c:#8a4a68">${ROLE[b.role]}</span> `:""}${st.map(x=>`<span class="sl">${esc(x.name)}</span>`).join("")||"—"}${(b.lines||[]).length>1?`<small>${esc(b.lines.map(l=>l.n).join("، "))}</small>`:""}${b.shop?`<small>المتجر: ${esc(b.shop)}</small>`:""}${b.health?`<small style="color:var(--coral)">صحية: ${esc(b.health)}</small>`:""}</td><td data-l="العمر">${st.map(x=>`<span class="sl">${esc(x.age||"—")}</span>`).join("")||"—"}</td><td data-l="الحي">${esc(b.district||"—")}</td><td data-l="العدد">${num(b.count)}</td><td data-l="الإجمالي" class="nw">${sar(b.total)}${num(b.credit)?`<small>منه رصيد ${sar(b.credit)}</small>`:""}</td><td data-l="طريقة الدفع"><div><select data-payby="${esc(b.doc)}" data-i="${b.i}" aria-label="طريقة الدفع للحجز ${esc(b.ref)}" style="min-height:42px;max-width:190px;padding:6px 10px;border:1px solid var(--line,#d5e4ec);border-radius:10px;background:#fff;font:inherit"><option value="">${esc(PAYBY[payOf({...b,payBy:""})]||(b.status==="accepted"?"غير محددة":"ما دفع"))}</option>${Object.keys(PAYBY).filter(k=>k!==payOf({...b,payBy:""})).map(k=>`<option value="${k}" ${b.payBy===k?"selected":""}>${PAYBY[k]}</option>`).join("")}</select>${b.rcAt?`<small>الإيصال ${day(b.rcAt)} · ${clock(b.rcAt)}</small>`:""}</div></td><td data-l="الحالة">${b.unpaid?`<span class="pill" style="--c:#d4483a">ملغي · لم يسدد</span><small class="due">أُلغي تلقائيًا لعدم التحويل</small>`:b.hold&&!OFF(b.status)?HPILL:pill(b.status)}${waitPay(b)?`<small class="due">بانتظار التحويل · يُلغى ${esc(dueTxt(num(b.due)))}</small>`:""}${(b.status||"new")==="new"&&b.rcAt?`<small style="color:var(--mint)">أرفق الإيصال</small>`:""}${b.paid==="credit"?`<small>مدفوع من الرصيد</small>`:""}${b.toCredit?`<small>تحوّل لرصيد ${sar(b.toCredit)}</small>`:""}</td><td data-l="إجراءات"><div class="acts">${b.receipt?`<button class="mini" data-rcpt="${esc(b.doc)}" data-rref="${esc(b.ref)}">إيصال التحويل</button>`:""}${b.hold?`<button class="mini ok" data-tkok="${esc(b.ref)}" data-doc="${esc(b.doc)}">قبول وإرسال رابط الدفع</button>`:b.status!=="accepted"?`<button class="mini ok" data-st="accepted" data-doc="${esc(b.doc)}" data-i="${b.i}">تأكيد</button>`:""}${!OFF(b.status)?`<button class="mini" data-st="rejected" data-doc="${esc(b.doc)}" data-i="${b.i}">إلغاء الحجز</button>`:""}<a class="mini wa-m" target="_blank" rel="noopener" href="${esc(waLink(b.phone,""))}">محادثة واتساب</a>${!b.sample&&!b.toCredit&&!b.unpaid&&(b.receipt||b.status==="accepted")?`<button class="mini" data-tocr="${esc(b.doc)}" data-i="${b.i}">جعل الرسوم رصيد</button>`:""}<button class="mini del" data-delb="${esc(b.doc)}" data-i="${b.i}">حذف</button></div></td></tr>`}).join("")}</tbody></table></div>`:`<div class="empty">لا توجد حجوزات مطابقة.</div>`}
 ${BK.demo?`<p class="note" style="text-align:start">البيانات المعلّمة «تجريبي» للعرض فقط. <button class="btn ln" id="clrDemo">حذف البيانات التجريبية</button></p>`:""}`;
};
let RRAW={};const rateOf=(u,pid)=>{const r=RRAW[u]&&RRAW[u][pid];const v=Math.round(num(r&&r.s));return v>=1&&v<=5?v:0};
const stars=v=>v?`<span class="stz" title="${v} من 5">${"★".repeat(v)}<i>${"★".repeat(5-v)}</i></span>`:`<span class="note" style="margin:0">لم يقيّم</span>`;
const progRows=(id,cr,all)=>{const out=[];for(const b of allB()){if(OFF(b.status)&&!all&&!(cr&&b.toCredit))continue;const ls=(b.lines||[]).filter(l=>String(l.pid)===String(id));if(!ls.length)continue;let st=stuOf(b);if(Array.isArray(b.students)&&b.students.length&&b.students[0].pid!==undefined)st=st.filter(x=>String(x.pid)===String(id));else if((b.lines||[]).length>1)st=st.slice(0,num(ls[0].count));if(!st.length)st=[{name:"—",age:""}];const share=num(b.count)?num(b.total)*num(ls[0].count)/num(b.count):num(b.total);st.forEach((x,k)=>out.push({...x,pid:String(id),role:b.role||"",hold:b.hold===true,shop:b.shop||"",gnote:b.gnote||"",wait:waitPay(b),rc:b.receipt===true,pc:b.paid==="credit",uid:b.doc,rate:rateOf(b.doc,String(id)),rnote:k===0?String(b.rnote||""):"",ref:b.ref,at:b.at,phone:b.phone,district:b.district||"",health:k===0?b.health||"":"",values:k===0?b.values||"":"",status:b.status||"new",paid:share/st.length}))}return out};
const bars=(m,tot)=>{const e=[...m].sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0]),"ar",{numeric:true}));const mx=Math.max(1,...e.map(x=>x[1]));return e.length?e.map(([k,v])=>`<div class="sbar"><span>${esc(k)}</span><i><u style="width:${Math.round(v/mx*100)}%"></u></i><b>${v}</b></div>`).join(""):`<p class="note" style="text-align:start;margin:0">لا توجد بيانات بعد</p>`};
let sq="";
const allStu=()=>{const ids=new Set();allB().forEach(b=>(b.lines||[]).forEach(l=>ids.add(String(l.pid))));const m=new Map();
 for(const id of ids)for(const x of progRows(id,true)){if(!x.name||x.name==="—")continue;const key=x.name.replace(/\s+/g," ").trim()+"|"+intl(x.phone||"");const e=m.get(key)||{key,name:x.name.trim(),phone:x.phone,age:x.age,district:x.district,school:x.school||"",regs:[],health:"",values:""};
  e.regs.push(x);if(num(x.at)>=Math.max(0,...e.regs.map(r=>num(r.at))))Object.assign(e,{age:x.age||e.age,district:x.district||e.district,school:x.school||e.school});if(x.health)e.health=x.health;if(x.values)e.values=x.values;m.set(key,e)}
 return [...m.values()].map(e=>({...e,last:Math.max(...e.regs.map(r=>num(r.at)))})).sort((a,b)=>b.last-a.last)};
const pnm=pid=>{const r=rawById(pid);return r?r.n:"برنامج محذوف"};
const drawStudents=()=>{const all=allStu(),q=sq.trim(),list=q?all.filter(e=>(e.name+" "+e.phone+" "+e.district+" "+e.school).includes(q)):all;
 return `<div class="tools"><input id="sq" type="search" placeholder="ابحث باسم الطالب أو جوال ولي الأمر أو الحي" value="${esc(sq)}"></div>
 <p class="note" style="text-align:start">${all.length} طالب مسجل في البرامج (بدون الحجوزات الملغية). اضغط على اسم الطالب لعرض ملفه.</p>
 ${list.length?`<div class="scroll"><table class="stack"><thead><tr><th>اسم الطالب</th><th>العمر</th><th>المدرسة</th><th>الحي</th><th>جوال ولي الأمر</th><th>البرامج</th><th>آخر تسجيل</th></tr></thead><tbody>${list.map(e=>`<tr class="clk" data-stu="${esc(e.key)}"><td data-l="اسم الطالب"><b>${esc(e.name)}</b></td><td data-l="العمر">${esc(e.age||"—")}</td><td data-l="المدرسة">${esc(e.school||"—")}</td><td data-l="الحي">${esc(e.district||"—")}</td><td data-l="الجوال" dir="ltr">${esc(e.phone||"")}</td><td data-l="البرامج">${e.regs.length}</td><td data-l="آخر تسجيل">${day(e.last)}</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">${all.length?"ما فيه نتائج للبحث.":"ما فيه طلاب مسجلين للحين."}</div>`}`};
const stuCard=key=>{const e=allStu().find(x=>x.key===key);if(!e)return;const rs=e.regs.slice().sort((a,b)=>num(b.at)-num(a.at)),cu=rs[0].uid,ck=nk(e.name),cg=((CREDS[cu]||{}).g||[]).filter(x=>x&&x.n===ck),cbal=credBal((CREDS[cu]||{}).g,BK[cu],ck,BX[cu]),rated=rs.filter(r=>r.rate),avg=rated.length?(rated.reduce((t,r)=>t+r.rate,0)/rated.length).toFixed(1):"";
 $("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in psum" style="grid-column:1/-1"><h3>${esc(e.name)}</h3>
 <div class="kpis">${[["العمر",e.age||"—"],["المدرسة",e.school||"—"],["الحي",e.district||"—"],["جوال ولي الأمر",`<span dir="ltr">${esc(e.phone||"")}</span>`],["عدد البرامج",rs.length],["المدفوع",sar(rs.reduce((t,r)=>t+num(r.paid),0))],["متوسط تقييم ولي الأمر",avg?avg+" ★":"لم يقيّم"],["الرصيد",sar(cbal)]].map(k=>`<div class="kpi"><span>${k[0]}</span><b style="font-size:18px">${typeof k[1]==="string"&&k[1].startsWith("<span")?k[1]:esc(String(k[1]))}</b></div>`).join("")}</div>
 ${e.health?`<div class="panel"><h4>ملاحظات صحية</h4><p class="hn">${esc(e.health)}</p></div>`:""}${e.values?`<div class="panel"><h4>قيم يودّ ولي الأمر غرسها</h4><p class="hn">${esc(e.values)}</p></div>`:""}
 <div class="panel"><h4>البرامج اللي سجّل فيها</h4><div class="scroll"><table class="stack"><thead><tr><th>البرنامج</th><th>المسار</th><th>رقم الحجز</th><th>تاريخ التسجيل</th><th>الحالة</th><th>تقييم ولي الأمر</th></tr></thead><tbody>${rs.map(r=>{const p=byId(r.pid);return `<tr><td data-l="البرنامج">${esc(pnm(r.pid))}</td><td data-l="المسار">${p&&T[p.t]?T[p.t][0]:"—"}</td><td data-l="رقم الحجز" dir="ltr">${esc(r.ref)}</td><td data-l="التاريخ">${day(r.at)}</td><td data-l="الحالة">${pill(r.status)}</td><td data-l="التقييم">${stars(r.rate)}${r.rnote?`<small class="rnn">${esc(r.rnote)}</small>`:""}</td></tr>`}).join("")}</tbody></table></div></div>
 <div class="panel"><h4>رصيد الطالب</h4><p class="note" style="text-align:start;margin:0">الرصيد ينخصم من رسوم التسجيل الجاي بنفس اسم الطالب الثلاثي ونفس جوال ولي الأمر، ويقدر يكتب «رصيدي» في خانة الكود ويشوف كم له. وإذا سجّل أكثر من طالب، يتجمع رصيدهم. المتبقي الحين: <b>${sar(cbal)}</b></p>
 ${cg.length?cg.map(x=>`<div class="rrow"><span><b>${sar(x.amt)}</b><small>${day(x.at)}${x.note?" · "+esc(x.note):""}</small></span><button class="mini del" data-crdel="${esc(cu)}" data-crat="${num(x.at)}" data-crn="${esc(ck)}">حذف</button></div>`).join(""):""}
 <div class="crf"><input id="crA" type="number" min="1" inputmode="decimal" placeholder="المبلغ (ر.س)"><input id="crN" placeholder="ملاحظة (اختياري)"><button class="btn bl" id="crAdd" data-cru="${esc(cu)}" data-crk="${esc(ck)}" data-crname="${esc(e.name)}" data-stu="${esc(e.key)}" type="button">إضافة رصيد</button></div></div>
 <a class="btn wa-b" target="_blank" rel="noopener" href="${esc(waLink(e.phone,""))}">محادثة ولي الأمر على واتساب</a></div>`;
 $("#modal").classList.add("on");$("#ov").classList.add("on");$("#mx").onclick=closeAll};
const progSum=id=>{const r=rawById(id),p=byId(id);if(!r)return;const rows=progRows(id),rowsL=(()=>{const x=progRows(id,null,true);return [...x.filter(y=>!OFF(y.status)),...x.filter(y=>OFF(y.status))]})(),refs=new Set(rows.map(x=>x.ref)),seat=num(r.seat),left=num(r.left);
 const cnt=f=>{const m=new Map();rows.forEach(x=>{const k=String(f(x)||"").trim();if(k)m.set(k,(m.get(k)||0)+1)});return m};
 const ageM=new Map([...cnt(x=>x.age)].sort((a,b)=>parseInt(a[0])-parseInt(b[0])));
 let fr={book:0,inc:0,exp:0};try{const sv=ff;ff={from:"",to:"",pid:String(id)};fr=finCalc().list.find(x=>String(x.pid)===String(id))||fr;ff=sv}catch(e){}
 const hl=rows.filter(x=>x.health),vl=rows.filter(x=>x.values);
 $("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in psum" style="grid-column:1/-1"><h3>ملخص ${esc(r.n)}</h3><p class="note" style="text-align:start;margin:0">${esc(p?p.d:r.d||"")} ${p&&p.nl?"":`· المقاعد المتبقية ${left} من ${seat} `}· التقييم ${RT[id]?`<b class="stz">★</b> <b>${(RT[id].s/RT[id].n).toFixed(1)}</b> من ${RT[id].n} ${RT[id].n===1?"تقييم":"تقييمات"}`:"ما فيه تقييمات للحين"}</p>
 <div class="kpis">${[["الطلاب المسجلين",rows.length],["بانتظار التأكيد",rows.filter(x=>x.status!=="accepted").length],["المؤكدة",rows.filter(x=>x.status==="accepted").length],["الإيرادات",sar(fr.book+fr.inc)],["المصروفات",sar(fr.exp)],["صافي الإيرادات",sar(fr.book+fr.inc-fr.exp)]].map(k=>`<div class="kpi"><span>${k[0]}</span><b>${k[1]}</b></div>`).join("")}</div>
 ${false?`<div class="panel"><h4>شريط التقييم في الصفحة الرئيسية</h4><p class="note" style="text-align:start;margin:0 0 8px">يطلع لكل زوار الموقع: «شاركت في ${esc(r.n)}؟ قيّم البرنامج». اللي يضغطه يكتب اسمه وجواله، ونربطه بتسجيله ويقيّم.</p><button class="btn ${SET.rp===String(id)?"bl":""}" id="rpTog" data-pid="${esc(id)}" type="button">${SET.rp===String(id)?"إخفاء الشريط":"إظهار الشريط"}</button></div>`:""}
 <div class="panel"><h4>رسالة لأولياء أمور البرنامج</h4>${phonesOf(rows).length?`${p&&p.nl?(PMA="all",pmSeg(id)):""}<textarea id="pmT" rows="4" placeholder="اكتب الرسالة هنا… مثال: نذكّركم إن البرنامج يبدأ بكرة الساعة 4 العصر"></textarea><label class="pmimg" for="pmI">صورة مع الرسالة (اختياري)<input id="pmI" type="file" accept="image/*"></label><div class="imgprev" id="pmP"></div><label for="bcPh2" class="pmimg">رقمك للتجربة<input id="bcPh2" class="wlq" style="margin:4px 0 0" dir="ltr" inputmode="tel" placeholder="05xxxxxxxx" value="${esc(bcPh)}"></label><p class="note" id="pmN" style="text-align:start;margin:8px 0">تنرسل من واتساب المؤسسة إلى ${phonesOf(rows).length} ${pmW(id)} في هذا البرنامج فقط.</p><div id="pmBox" data-pid="${esc(id)}">${PM=null,pmHtml(id)}</div>`:`<p class="note" style="text-align:start;margin:0">ما فيه أولياء أمور مسجلين في هذا البرنامج للحين.</p>`}</div>
 <div class="two"><div class="panel"><h4>الأعمار</h4>${bars(ageM)}</div><div class="panel"><h4>الأحياء</h4>${bars(cnt(x=>x.district))}</div></div>
 ${(()=>{const rn=[];const seen=new Set();rows.forEach(x=>{if(x.rnote&&!seen.has(x.ref)){seen.add(x.ref);rn.push(x)}});return rn.length?`<div class="panel"><h4>ملاحظات أولياء الأمور على البرنامج</h4>${rn.map(x=>`<div class="rn">${stars(x.rate)}<p>${esc(x.rnote)}</p><small>ولي أمر ${esc(x.name)} · <span dir="ltr">${esc(x.phone||"")}</span></small></div>`).join("")}</div>`:""})()}
 ${hl.length?`<div class="panel"><h4>ملاحظات صحية</h4>${hl.map(x=>`<p class="hn"><b>${esc(x.name)}</b> ${esc(x.health)}</p>`).join("")}</div>`:""}
 ${vl.length?`<div class="panel"><h4>قيم يودّ أولياء الأمور غرسها</h4>${vl.map(x=>`<p class="hn"><b>${esc(x.name)}</b> ${esc(x.values)}</p>`).join("")}</div>`:""}
 ${p&&p.nl?`<div class="panel"><h4>التحضير والملاحظات</h4><p class="note" style="text-align:start;margin:0 0 8px">الزائرات ${rows.filter(x=>x.role!=="s").length} · البائعات ${rows.filter(x=>x.role==="s").length}</p><button class="btn bl" type="button" data-tkl="${esc(id)}">افتح قائمة الزائرات والبائعات</button> <button class="btn ln" type="button" data-tkm="${esc(id)}">تعديل رسائل الواتساب</button></div>`:rows.length?attHtml(id,r,rows):""}
 <div class="panel"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h4 style="margin:0">قائمة الطلاب</h4>${rowsL.length?`<button class="mini" data-csv="${esc(id)}">تنزيل Excel</button>`:""}</div>
 ${rowsL.length?`<div class="scroll"><table class="stack"><thead><tr><th>#</th><th>اسم الطالب</th><th>العمر</th>${p&&p.nl?"":"<th>المدرسة</th>"}<th>الحي</th><th>جوال ولي الأمر</th><th>رقم الحجز</th><th>تاريخ التسجيل</th><th>الحالة</th><th>تقييم ولي الأمر</th></tr></thead><tbody>${rowsL.map((x,i)=>`<tr${OFF(x.status)?' class="offr"':""}><td data-l="#">${i+1}</td><td data-l="اسم الطالب">${esc(x.name)}${ROLE[x.role]?`<small>${x.kind==="a"?TKA:ROLE[x.role]}</small>`:""}</td><td data-l="العمر">${esc(x.age||"—")}</td>${p&&p.nl?"":`<td data-l="المدرسة">${esc(x.school||"—")}</td>`}<td data-l="الحي">${esc(x.district||"—")}</td><td data-l="الجوال" dir="ltr">${esc(x.phone||"")}</td><td data-l="رقم الحجز" dir="ltr">${esc(x.ref)}</td><td data-l="التاريخ">${day(x.at)}</td><td data-l="الحالة">${pill(x.status)}</td><td data-l="التقييم">${stars(x.rate)}${x.rnote?`<small class="rnn">${esc(x.rnote)}</small>`:""}</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">ما فيه تسجيل في هذا البرنامج للحين.</div>`}</div></div>`;
 if(p&&p.nl)for(const w=document.createTreeWalker($("#mbox"),4),M=[["الطلاب المسجلين","المسجلات"],["قائمة الطلاب","قائمة المسجلات"],["اسم الطالب","الاسم"],["جوال ولي الأمر","الجوال"],["تقييم ولي الأمر","التقييم"],["رسالة لأولياء أمور البرنامج","رسالة لمسجلات البرنامج"],["أولياء أمور مسجلين","مسجلات"]];w.nextNode();)for(const[k,v]of M)if(w.currentNode.nodeValue.includes(k))w.currentNode.nodeValue=w.currentNode.nodeValue.replace(k,v);
 $("#modal").classList.add("on");$("#ov").classList.add("on");$("#mx").onclick=closeAll};
/* تكية: رسائل الواتساب تتعدل من داخل البرنامج وتنحفظ فيه (tm). نفس النصوص الأساسية في Code.gs: TKMSG */
const TKMSG={
  req: 'السلام عليكم {الاسم}\nوصلنا طلب تسجيلك كبائعة رقم {الرقم} في {البرنامج}\nنرجو التواصل مع الإدارة لتأكيد الحجز والدفع. بعد الموافقة يوصلك رابط الدفع هنا.\n\nنافس للترفيه',
  book: 'السلام عليكم زائرتنا العزيزة {الاسم}\nوصلنا تسجيلك رقم {الرقم} في {البرنامج}\nالمبلغ المطلوب: {المبلغ}\n\n{البنك} · {المستفيد}\nرقم الحساب: {الحساب}\nالآيبان: {الآيبان}\n\nلتأكيد الحجز حوّلي الرسوم وأرفقي صورة الإيصال من هنا:\n{الرابط}\n\nإذا لم يتم التحويل {المهلة} سيتم إلغاء الحجز تلقائيًا.\n\nتنبيه: يُمنع دخول الأطفال.\n\nنافس للترفيه',
  bookS: 'السلام عليكم {الاسم}\nتمت الموافقة على تسجيلك كبائعة رقم {الرقم} في {البرنامج}\nالمبلغ المطلوب: {المبلغ}\n\n{البنك} · {المستفيد}\nرقم الحساب: {الحساب}\nالآيبان: {الآيبان}\n\nرابط الدفع لتأكيد الحجز (حوّلي الرسوم وأرفقي الإيصال):\n{الرابط}\n\nإذا لم يتم التحويل {المهلة} سيتم إلغاء الحجز تلقائيًا.\n\nتنبيه: يُمنع دخول الأطفال.\n\nنافس للترفيه',
  bookPaid: 'السلام عليكم زائرتنا العزيزة {الاسم}\nتم تأكيد حجزك رقم {الرقم} في {البرنامج} ✓\nنتشرف بحضورك.\n\nتنبيه: يُمنع دخول الأطفال.\n\nنافس للترفيه',
  bookPaidS: 'السلام عليكم {الاسم}\nتم تأكيد حجزك رقم {الرقم} في {البرنامج} ✓\nنتشرف بحضورك.\n\nتنبيه: يُمنع دخول الأطفال.\n\nنافس للترفيه',
  warn: 'تنبيه: لم يتم تحويل رسوم الحجز رقم {الرقم} في {البرنامج} (المبلغ {المبلغ}).\nإذا لم يتم التحويل وإرفاق الإيصال {المهلة} سيتم إلغاء الحجز تلقائيًا.\n\nأرفقي الإيصال من هنا:\n{الرابط}\n\nنافس للترفيه',
  cancel: 'تم إلغاء الحجز رقم {الرقم} في {البرنامج} لعدم تحويل الرسوم.\nإذا تبين تسجلين من جديد تقدرين من الموقع، أو تواصلي معنا.\n\nنافس للترفيه',
  remind: 'تذكير: {البرنامج} بكرة {الموعد} {الوقت}\nالموقع: {الموقع}\nننتظرك على خير 🌟\n\nتنبيه: يُمنع دخول الأطفال.\n\nنافس للترفيه',
  rate: 'شكرًا لحضورك {البرنامج} 🌟\nيهمنا رأيك، قيّمينا من هنا:\n{الرابط}\n\nنافس للترفيه'
};
const TKMK=[["book","الزائرة: بعد التسجيل","مباشرة بعد التسجيل، ومعها باركود الحساب",1],["bookPaid","الزائرة: تأكيد الحجز","بعد ما ترفق الإيصال أو تأكد حجزها"],["req","البائعة: استلام الطلب","مباشرة بعد إرسال الطلب"],["bookS","البائعة: بعد موافقتك","فيها رابط الدفع، ومعها باركود الحساب",1],["bookPaidS","البائعة: تأكيد الحجز","بعد ما ترفق الإيصال أو تأكد حجزها"],["warn","تنبيه عدم التحويل","للكل، بعد 24 ساعة بدون إيصال",1],["cancel","إلغاء لعدم السداد","للكل، بعد 48 ساعة بدون إيصال"],["remind","تذكير البرنامج","للحجوزات المؤكدة، العصر قبل البرنامج بيوم. رابط الموقع تقدر تلصقه هنا"],["rate","طلب التقييم","بعد البرنامج بيوم",1]];
const TKV=["الاسم","الرقم","البرنامج","المبلغ","الرابط","المهلة","البنك","المستفيد","الحساب","الآيبان"],TKVR=["الموعد","الوقت","الموقع"],tkV=k=>["الاسم","الرقم","البرنامج",...(k==="remind"?TKVR:k==="req"||k==="cancel"||k.startsWith("bookPaid")?["المبلغ"]:k==="rate"?["الرابط"]:TKV.slice(3))];
const tkMsgs=id=>{const r=rawById(id);if(!r)return;const tm=r.tm||{};
 $("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in psum" style="grid-column:1/-1"><h3>رسائل ${esc(r.n)}</h3><p class="note" style="text-align:start;margin:0">تخص هذا البرنامج بس. الكلمات اللي بين { } تتعبى لحالها لكل وحدة، اضغط عليها وتنضاف مكان المؤشر.</p>
 ${TKMK.map(([k,l,h])=>`<div class="tkrow"><label for="tm_${k}"><b>${l}</b><small style="display:block;color:var(--mute)">${h}</small></label><textarea id="tm_${k}" data-tm="${k}" rows="8" maxlength="1500">${esc(String(tm[k]||"").trim()||TKMSG[k])}</textarea><div class="acts">${tkV(k).map(v=>`<button class="mini" type="button" data-tmv="${v}" data-k="${k}">{${v}}</button>`).join("")}<button class="mini del" type="button" data-tmd="${k}">رجوع للنص الأساسي</button></div></div>`).join("")}
 <div class="msg no" id="tmE"></div><button class="btn bl" type="button" data-tms="${esc(id)}">حفظ الرسائل</button></div>`;
 $("#modal").classList.add("on");$("#ov").classList.add("on");$("#mx").onclick=closeAll};
const tkMsgAct=t=>{const d=t.dataset;
 if(d.tkm){tkMsgs(d.tkm);return true}
 if(d.tmv){const x=$("#tm_"+d.k),v="{"+d.tmv+"}",s=x.selectionStart,e=x.selectionEnd;x.setRangeText(v,s,e,"end");x.focus();return true}
 if(d.tmd){$("#tm_"+d.tmd).value=TKMSG[d.tmd];return true}
 if(d.tms){const o={},bad=(k,m)=>{$("#tmE").textContent="«"+TKMK.find(x=>x[0]===k)[1]+"»: "+m;const x=$("#tm_"+k);x.scrollIntoView({block:"center"});x.focus()};
  for(const[k,,,lk]of TKMK){const v=$("#tm_"+k).value.trim(),u=(v.match(/\{([^{}]{1,20})\}/g)||[]).find(x=>!tkV(k).includes(x.slice(1,-1)));
   if(!v){bad(k,"الرسالة فاضية");toast("فيه رسالة فاضية");return true}
   if(u){bad(k,u+" ما تتعبى في هذي الرسالة، عدّلها أو شلها");toast(u+" ما تتعبى في هذي الرسالة");return true}
   if(lk&&!v.includes("{الرابط}")){bad(k,"لازم يبقى فيها {الرابط}");toast("لازم يبقى {الرابط} في الرسالة");return true}
   o[k]=v===TKMSG[k]?"":v}
  if(!live){toast("وضع العرض: لم يُحفظ");return true}t.disabled=true;
  db.doc("programs/"+d.tms).set({tm:o},{merge:true}).then(()=>{$("#tmE").textContent="";toast("تم حفظ الرسائل ✓")}).catch(()=>toast("تعذّر الحفظ")).finally(()=>{t.disabled=false});return true}
 return false};
/* تكية: قائمة الزائرات وقائمة البائعات، تحضير وملاحظة لكل تسجيل. الملاحظات في attend وما يقراها إلا الإدارة */
let TKD={id:"",d:{},n:{}},tkTab="v",tkDay="1";
/* رابط المشرفات: مستند مستقل فيه أسماء وجوالات البرنامج هذا بس. إذا انقفل تنشال القائمة منه، والتحضير يبقى */
let SVD={};const rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>"abcdefghijkmnpqrstuvwxyz23456789"[b%32]).join("");
const svUrl=s=>"https://nafesfun.com/sv#"+s.tok;
const svList=id=>progRows(id).filter(x=>x.name&&x.name!=="—").map(x=>({k:attKey(x),n:String(x.name).trim(),p:intl(x.phone||""),r:x.role==="s"?"s":"v",x:x.kind==="a"?"a":"",s:x.hold?"h":x.status==="accepted"||x.rc||x.pc?"ok":"w"}));
const svSig=l=>(l||[]).map(x=>[x.k,x.n,x.p,x.r,x.x,x.s].join("~")).sort().join("|");
const svInfo=id=>{const r=rawById(id)||{};return{pid:String(id),n:String(r.n||""),ds:num(r.ds),nd:pDays(r)}};
const svSync=()=>{if(!isAdmin||!live||!bkLoaded)return;for(const id in SVD){const s=SVD[id];if(!s.open||!rawById(id))continue;const l=svList(id),i=svInfo(id);if(svSig(l)!==svSig(s.list)||i.n!==s.n||i.ds!==num(s.ds)||i.nd!==num(s.nd))db.doc("bookings/"+s.id).set({sv:{...i,list:l}},{merge:true}).catch(e=>console.warn("sv",e))}};
let svT=0;const svSoon=()=>{clearTimeout(svT);svT=setTimeout(svSync,1200)};
const svMake=async(id,d,open)=>{const o="sv"+rnd(20),tok=rnd(24),h=await sha("sv|"+tok),sv={...svInfo(id),tok,h,open:!!open,list:open?svList(id):[]};await db.doc("bookings/"+o).set({sv,a:d||{}});await db.doc("lk/"+h).set({uid:o});SVD[String(id)]={...sv,id:o,a:d||{}}};
const svDel=async s=>{await db.doc("lk/"+s.h).delete();await db.doc("bookings/"+s.id).delete()};
const svHtml=id=>{const s=SVD[id],B=(a,l,c)=>`<button class="mini ${c||""}" type="button" data-svx="${a}" data-pid="${esc(id)}">${l}</button>`;
 return `<div class="tkrow" id="svBox"><div class="tkh"><div><b>رابط المشرفات للتحضير</b><small>${s?(s.open?"اللي عندها الرابط تشوف الأسماء وتحضّر بالاسم أو الجوال":"اللي تفتحه يطلع لها «تم إغلاق الرابط من قبل الإدارة»"):"رابط ترسله للمشرفات يحضّرون منه بدون دخول للوحة الإدارة"}</small></div>${s?`<span class="pill" style="--c:${s.open?"#2f8a50":"#d4483a"}">${s.open?"مفتوح":"مقفل 🔒"}</span>`:""}</div><div class="acts">${s?B(s.open?"close":"open",s.open?"إغلاق رابط المشرفات":"فتح رابط المشرفات",s.open?"del":"ok")+B("copy","نسخ الرابط")+B("new","تغيير الرابط"):B("make","إنشاء الرابط (يبدأ مقفل)","ok")}</div></div>`};
const svAct=async(a,id,t)=>{const s=SVD[id];if(!live){toast("وضع العرض: لم يُحفظ");return}
 if(a==="copy"){copy(svUrl(s));return}
 if(a==="new"&&!t.dataset.arm){t.dataset.arm=1;t.textContent="الرابط القديم يوقف نهائيًا، متأكد؟";return}
 t.disabled=true;try{if(a==="make")await svMake(id,TKD.d);else if(a==="new"){await svMake(id,s.a,s.open);await svDel(s)}else{const open=a==="open",list=open?svList(id):[];await db.doc("bookings/"+s.id).set({sv:{...svInfo(id),open,list}},{merge:true});s.open=open;s.list=list}
  const b=$("#svBox");if(b)b.outerHTML=svHtml(id);toast(a==="make"?"انسوى الرابط وهو مقفل، افتحه وقت البرنامج":a==="new"?"تغيّر الرابط ✓ انسخه وأرسله من جديد":a==="open"?"انفتح رابط المشرفات ✓":"انقفل رابط المشرفات ✓")}catch(e){console.warn("sv",e);t.disabled=false;toast("تعذّر التحديث")}};
const tkAtt=id=>(SVD[id]?SVD[id].a:TKD.d)||{};
const tkSyncUi=()=>{const q=[...document.querySelectorAll("[data-tka]")];if(!q.length||!$("#tkOn"))return;const D=tkAtt(q[0].dataset.pid)[tkDay]||{};q.forEach(t=>{const o=!!D[t.dataset.tka];t.classList.toggle("on",o);t.querySelector("b").textContent=o?"حاضرة ✓":"تحضير"});$("#tkOn").textContent="حضر "+q.filter(x=>x.classList.contains("on")).length+" من "+document.querySelectorAll(".tkrow[data-r]").length};
const tkLists=async(id,keep)=>{id=String(id);const r=rawById(id);if(!r)return;
 if(!keep||TKD.id!==id){TKD={id,d:{},n:{}};tkDay="1";if(live)try{const s=await db.doc("attend/"+id).get(),x=s.exists?s.data():{};TKD={id,d:x.d||{},n:x.n||{}}}catch(e){toast("تعذّر تحميل التحضير");return}}
 const all=progRows(id),L={v:all.filter(x=>x.role!=="s"),s:all.filter(x=>x.role==="s")},rows=L[tkTab],D=tkAtt(id)[tkDay]||{},n=pDays(r),on=rows.filter(x=>D[attKey(x)]).length;
 const st=x=>x.hold?HPILL.replace("بانتظار موافقة الإدارة","بانتظار موافقتك"):x.status==="accepted"?pill("accepted"):x.rc?`<span class="pill" style="--c:#1b75bb">أرفقت الإيصال</span>`:x.wait?`<span class="pill" style="--c:#f7931e">بانتظار الدفع</span>`:pill(x.status);
 $("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in psum" style="grid-column:1/-1"><h3>${esc(r.n)}</h3>
 ${svHtml(id)}
 <div class="tkt">${["v","s"].map(k=>`<button type="button" class="${tkTab===k?"on":""}" data-tkt="${k}" data-pid="${esc(id)}">${ROLES[k]} (${L[k].length})</button>`).join("")}</div>
 <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><span class="note" id="tkOn" style="margin:0">حضر ${on} من ${rows.length}</span>${n>1?`<select id="tkDay" data-pid="${esc(id)}">${[...Array(n)].map((_,i)=>`<option value="${i+1}" ${tkDay===String(i+1)?"selected":""}>اليوم ${i+1}</option>`).join("")}</select>`:""}${all.length?`<button class="mini" type="button" data-csv="${esc(id)}">تنزيل Excel</button>`:""}</div>
 ${rows.length?rows.map((x,i)=>{const k=attKey(x),o=!!D[k];return `<div class="tkrow" data-r="1"><div class="tkh"><div><b>${i+1}. ${esc(x.name)}</b>${x.kind==="a"?` <span class="pill" style="--c:#8a4a68">${TKA}</span>`:""}<small>${[esc(x.age),`<span dir="ltr">${esc(x.phone||"")}</span>`,`<span dir="ltr">${esc(x.ref)}</span>`,esc(x.district)].filter(Boolean).join(" · ")}</small>${x.shop?`<small>المتجر: ${esc(x.shop)}</small>`:""}${x.gnote?`<small>ملاحظتها: ${esc(x.gnote)}</small>`:""}</div>${st(x)}</div>
  <div class="acts">${x.hold&&x.kind==="a"?`<span class="note" style="margin:0;align-self:center">تنقبل مع البائعة بنفس الطلب</span>`:x.hold?`<button class="mini ok" type="button" data-tkok="${esc(x.ref)}" data-doc="${esc(x.uid)}" data-pid="${esc(id)}">قبول وإرسال رابط الدفع</button>`:`<button type="button" class="att${o?" on":""}" data-tka="${esc(k)}" data-pid="${esc(id)}"><b>${o?"حاضرة ✓":"تحضير"}</b></button>`}<a class="mini wa-m" target="_blank" rel="noopener" href="${esc(waLink(x.phone,""))}">واتساب</a></div>
  <textarea rows="2" data-tkn="${esc(k)}" data-pid="${esc(id)}" maxlength="500" placeholder="ملاحظة الإدارة (تنحفظ لحالها، وما يشوفها غيرك)" aria-label="ملاحظة على ${esc(x.name)}">${esc(TKD.n[k]||"")}</textarea></div>`}).join(""):`<div class="empty">ما فيه ${tkTab==="s"?"بائعات مسجلات":"زائرات مسجلات"} للحين.</div>`}</div>`;
 $("#modal").classList.add("on");$("#ov").classList.add("on");$("#mx").onclick=closeAll};
const tkModal=t=>{const id=t.dataset.pid;
 if(t.dataset.tkl){tkLists(t.dataset.tkl);return true}
 if(t.dataset.tkt){tkTab=t.dataset.tkt;tkLists(id,1);return true}
 if(t.dataset.tkok){t.disabled=true;tkAccept(t.dataset.doc,t.dataset.tkok).then(()=>tkLists(id,1));return true}
 if(t.dataset.svx){svAct(t.dataset.svx,id,t);return true}
 if(t.dataset.tka){const k=t.dataset.tka,A=tkAtt(id),d=A[tkDay]=A[tkDay]||{},o=!d[k],sv=SVD[id];d[k]=o;tkSyncUi();
  if(live)(sv?db.doc("bookings/"+sv.id).set({a:{[tkDay]:{[k]:o}}},{merge:true}):db.doc("attend/"+id).set({d:{[tkDay]:{[k]:o}}},{merge:true})).catch(()=>toast("تعذّر حفظ التحضير"));return true}
 return false};
document.addEventListener("change",e=>{const t=e.target;if(t.id==="tkDay"){tkDay=t.value;tkLists(t.dataset.pid,1);return}if(!t.dataset||!t.dataset.tkn)return;const k=t.dataset.tkn,v=t.value.trim();if(v)TKD.n[k]=v;else delete TKD.n[k];
 if(live)db.doc("attend/"+t.dataset.pid).set({n:{[k]:v||firebase.firestore.FieldValue.delete()}},{merge:true}).then(()=>toast("انحفظت الملاحظة ✓")).catch(()=>toast("تعذّر حفظ الملاحظة"))});
/* البرنامج لو انضاف قبل التعديلات: نحدّثه مرة وحدة */
let tkP1=false;const tkPatch=()=>{const r=rawById(TKP);if(!isAdmin||!live||!bkLoaded||tkP1||!r||r.pv!==undefined)return;tkP1=true;db.doc("programs/"+TKP).update({age:READYP.o.age,len:READYP.o.len,pv:30,ps:70,pa:30,p:30,unit:"",seat:TKN,left:TKN-progRows(TKP).length}).catch(()=>{tkP1=false})};
/* تحضير الطلاب: لكل يوم من أيام البرنامج. عدد المستفيدين يبقى من عدد المسجلين */
let ATT={},ATTP=null,ATTDAY="1";
const pDays=r=>{const a=ymd(r.ds),b=ymd(r.de||r.ds);return a&&b?Math.min(90,Math.max(1,Math.round((b-a)/864e5)+1)):1};
const attKey=x=>String(x.ref)+"|"+nk(x.name);
const attHtml=(id,r,rows)=>{if(ATTP!==String(id)){ATTP=String(id);ATT={};const n=pDays(r),a=ymd(r.ds);ATTDAY="1";if(a){const k=Math.floor((Date.now()-a.getTime())/864e5)+1;if(k>=1&&k<=n)ATTDAY=String(k)}
  if(live)db.doc("attend/"+id).get().then(s=>{ATT=(s.exists&&s.data().d)||{};if($("#attBox")&&ATTP===String(id))$("#attBox").outerHTML=attList(id,rows)}).catch(()=>{})}
 const n=pDays(r);return `<div class="panel"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h4 style="margin:0">تحضير الطلاب</h4>${n>1?`<select id="attDay" data-pid="${esc(id)}">${[...Array(n)].map((_,i)=>`<option value="${i+1}" ${ATTDAY===String(i+1)?"selected":""}>اليوم ${i+1}</option>`).join("")}</select>`:""}</div>${attList(id,rows)}<p class="note" style="text-align:start;margin:6px 0 0">التحضير للمتابعة فقط، وعدد المستفيدين يُحسب من عدد المسجلين.</p></div>`};
const attList=(id,rows)=>{const d=ATT[ATTDAY]||{},on=rows.filter(x=>d[attKey(x)]).length;return `<div id="attBox"><p class="note" style="text-align:start;margin:4px 0" id="attN">حضر ${on} من ${rows.length}</p><div class="attl">${rows.map(x=>{const k=attKey(x),o=!!d[k];return `<button type="button" class="att${o?" on":""}" data-att="${esc(k)}" data-pid="${esc(id)}"><span>${esc(x.name)}</span><b>${o?"حاضر ✓":"غائب"}</b></button>`}).join("")}</div></div>`};
const togAtt=async t=>{const k=t.dataset.att,id=t.dataset.pid,d=ATT[ATTDAY]=ATT[ATTDAY]||{},o=!d[k];if(o)d[k]=true;else delete d[k];
 t.classList.toggle("on",o);t.querySelector("b").textContent=o?"حاضر ✓":"غائب";const n=$("#attN"),all=document.querySelectorAll("#attBox .att").length;if(n)n.textContent="حضر "+Object.keys(d).length+" من "+all;
 if(!live)return;try{await db.doc("attend/"+id).set({d:{[ATTDAY]:{[k]:o?true:firebase.firestore.FieldValue.delete()}}},{merge:true})}catch(e){toast("تعذّر حفظ التحضير")}};
const phonesOf=rows=>[...new Set(rows.map(x=>intl(x.phone||"")).filter(x=>/^\d{10,15}$/.test(x)))];
const allPhones=()=>[...new Set(allB().filter(b=>!OFF(b.status)).map(b=>intl(b.phone||"")).filter(x=>/^\d{10,15}$/.test(x)))];
const queueMsg=async({text,file,phones,all,program})=>{const u=window.firebase&&firebase.auth&&firebase.auth().currentUser,hook=window.NAFES_FB&&NAFES_FB.hook;if(!hook||!u)throw new Error("login");
 let image="";if(file){const img=await shrinkMsgImg(file);const iid=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>"abcdefghijkmnpqrstuvwxyz23456789"[b%32]).join("");await db.doc("msgimg/"+iid).set({img,at:Date.now()});image="fs:"+iid}
 await fetch(hook,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"pmsg",idToken:await u.getIdToken(),text,phones:phones||[],all:!!all,program:program||"",image})})};
const progCsv=async id=>{const r=rawById(id),tk=!!(byId(id)||{}).nl;if(tk&&TKD.id!==String(id)&&live)try{const s=await db.doc("attend/"+id).get(),x=s.exists?s.data():{};TKD={id:String(id),d:x.d||{},n:x.n||{}}}catch(e){}const rows=progRows(id,null,true);const q=v=>'"'+String(v??"").replace(/"/g,'""')+'"';
 const csv="﻿"+[["#","اسم الطالب","العمر",...(tk?[]:["المدرسة"]),"الحي",tk?"الجوال":"جوال ولي الأمر","رقم الحجز","تاريخ التسجيل","الحالة","ملاحظات صحية","القيم",...(tk?["النوع","المتجر","الحضور","ملاحظات الإدارة"]:[])].map(q).join(",")].concat(rows.map((x,i)=>[i+1,x.name,x.age,...(tk?[]:[x.school||""]),x.district,x.phone,x.ref,day(x.at),(ST[x.status]||ST.new)[0],x.health,x.values,...(tk?[x.kind==="a"?TKA:ROLE[x.role]||"",x.shop,Object.values(tkAtt(String(id))).some(d=>d&&d[attKey(x)])?"حضرت":"",TKD.id===String(id)?TKD.n[attKey(x)]||"":""]:[])].map(q).join(","))).join("\r\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));a.download="طلاب "+String(r?r.n:id).replace(/[\\/:*?"<>|«»]/g,"").trim()+".csv";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
/* برنامج مجهز، تضيفه الإدارة بضغطة. يختفي بعد الإضافة أو بعد تاريخ بدايته */
const READYP={id:"takiya-shatwiya-1448",o:{"n": "شتوية تكية – جلسات ومبيعات للفتيات", "a": "girls", "t": "takiya", "age": "10 سنوات فأكثر", "d": "الخميس 20 شعبان 1448هـ (28 يناير 2027)", "ds": 20270128, "len": "يوم واحد · 5:00 م – 1:00 ص", "t1": "17:00", "loc": "استراحة دار زمان – حي السعادة", "p": 30, "pv": 30, "ps": 70, "pa": 30, "o": 0, "seat": 100000, "left": 100000, "ebP": 0, "ebA": 0, "ebN": 0, "tg": "", "unit": "", "img": "posters/shatwiyat-takiya.webp", "ended": false, "hidden": true, "base": false, "x": "نصنع أجواء آمنة لقضاء أوقات ممتعة بين الفتيات.", "inc": ["مسطحات خضراء", "جلسات متعددة", "متاجر منوعة", "سحوبات", "قيم", "بيئة نسائية"]}};
const readyP=()=>live&&!RAW.some(x=>x.id===READYP.id)&&READYP.o.ds>todayN();
const drawPrograms=()=>`${readyP()?`<div class="panel"><h3>برنامج جاهز للإضافة: ${esc(READYP.o.n)}</h3><p class="note" style="text-align:start;margin:0 0 10px">${esc(READYP.o.d)} · زائرة ${sar(READYP.o.pv)} · بائعة ${sar(READYP.o.ps)} · مساعدة ${sar(READYP.o.pa)}${READYP.o.hidden?" · ينضاف مخفي وما يطلع للزوار":""}</p><button class="btn bl" type="button" data-readyp="1">${READYP.o.hidden?"أضفه مخفي الآن":"أضفه للموقع الآن"}</button></div>`:""}<div class="tools"><button class="btn bl" id="newP">+ إضافة برنامج</button></div>
 ${(()=>{const up=p=>!p.ended,ord=(a,b)=>up(a)!==up(b)?(up(a)?-1:1):up(a)?a.ds-b.ds:b.ds-a.ds,nx=k=>{const u=P.filter(p=>p.t===k&&up(p)).map(p=>p.ds||99999999);return u.length?Math.min(...u):Infinity},lt=k=>Math.max(0,...P.filter(p=>p.t===k).map(p=>p.ds||0));
 const ks=Object.keys(T).filter(k=>P.some(p=>p.t===k)).sort((a,b)=>nx(a)-nx(b)||lt(b)-lt(a));return ks.length?ks.map(k=>{const ps=P.filter(p=>p.t===k).sort(ord);return `<h3 class="trk">مسار ${T[k][0]} <small>(${ps.length} ${ps.length===1?"برنامج":ps.length===2?"برنامجان":"برامج"})</small></h3><div class="plist">${ps.map(p=>`<div class="prow"><div class="th">${pic(p)}</div><div><b>${p.n}</b><small>${TAGE[p.t]?p.age+" سنة":A[p.a][0]} · ${p.d}</small><small>${p.nl?`زائرة ${sar(p.pv)} · بائعة ${sar(p.ps)} · مساعدة ${sar(p.pa)} · المسجلات ${p.seat-p.left}`:`${sar(p.p)} · متبقي ${p.left} من ${p.seat}`}${p.hidden?' · <span style="color:var(--coral)">مخفي</span>':""}${p.ended?' · منتهٍ':""}</small></div><div class="acts"><button class="mini ok" data-sum="${p.id}">ملخص</button>${p.nl?`<button class="mini ok" data-tkl="${p.id}">الزائرات والبائعات</button><button class="mini" data-tkm="${p.id}">الرسائل</button>`:""}<button class="mini" data-edit="${p.id}">تعديل</button><button class="mini" data-hide="${p.id}">${p.hidden?"إظهار":"إخفاء"}</button><button class="mini del" data-delp="${p.id}">حذف</button></div></div>`).join("")}</div>`}).join(""):`<div class="empty">لا توجد برامج. أضف أول برنامج.</div>`})()}`;
const recips=()=>{const m=new Map();allB().forEach(b=>{if(b.consent&&b.phone&&!m.has(intl(b.phone)))m.set(intl(b.phone),b.name)});return [...m]};
let annP=null;
/* ===== اتصال الواتساب ووصول الرسائل ===== */
let WST=null,WLOG=[],wlF="all",wlQ="",waWake=0;
const ago=ms=>{const m=Math.max(0,Math.round((Date.now()-ms)/6e4));return m<1?"الآن":m<60?"قبل "+m+" دقيقة":m<1440?"قبل "+Math.round(m/60)+" ساعة":"قبل "+Math.round(m/1440)+" يوم"};
const waStale=()=>!WST||Date.now()-num(WST.at)>18e4;
let waLatest="",waLatAt=0;
const chkVer=async()=>{if(!WST||!WST.ver||Date.now()-waLatAt<3e5)return;waLatAt=Date.now();try{const r=await fetch("https://raw.githubusercontent.com/manalhmd503-sudo/nafes/main/wa-sender/send.js?t="+Date.now(),{cache:"no-store"});if(!r.ok)return;const h=await crypto.subtle.digest("SHA-256",await r.arrayBuffer());waLatest=[...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,16);drawConn()}catch(e){}};
let waPend=null;/* طلب ما تنفذ للحين: ما نكتب فوقه، إلا «إيقاف الإرسال» */
/* إشعارات التطبيق للإدارة: الاشتراك ينرسل للسيرفر عن طريق wa/cmd، والمفتاح العام يجي من السيرفر */
const PU={can:"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window,key:"",reg:null,sub:null};
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const subB64=(s,t)=>b64u(new TextEncoder().encode(JSON.stringify({e:s.endpoint,p:b64u(s.getKey("p256dh")),a:b64u(s.getKey("auth")),...(t?{t:1}:{})})));
const pushKey=async()=>{try{const d=await db.doc("walog/vapidpub01").get(),k=d.exists?String(d.data().text||""):"";if(/^[\w-]{86,88}$/.test(k))PU.key=k}catch(e){}};
const pushOn=()=>!!PU.sub&&PU.can&&Notification.permission==="granted"&&(!PU.key||b64u(PU.sub.options.applicationServerKey||new ArrayBuffer(0))===PU.key);
const pushInit=async()=>{if(!PU.can)return;try{navigator.serviceWorker.addEventListener("message",e=>{if(e.data==="nf-bookings"){if(location.hash==="#admin-bookings")route();else location.hash="#admin-bookings"}});
  await navigator.serviceWorker.register("/sw.js");PU.reg=await navigator.serviceWorker.ready;PU.sub=await PU.reg.pushManager.getSubscription();await pushKey();
  if(pushOn()&&L("nf_push","")!==PU.sub.endpoint&&await waCmd("push:"+subB64(PU.sub),true))S("nf_push",PU.sub.endpoint);drawConn()}catch(e){console.warn("push",e)}};
const pushHtml=()=>{const box=(c,t,d,b)=>`<div class="wast ${c}" style="margin-top:12px"><i></i><div><b>${t}</b><span>${d}</span>${b?`<div class="acts" style="margin-top:8px">${b}</div>`:""}</div></div>`;
 if(!PU.can)return box("warn","إشعارات التطبيق",isIOS?"افتح نافس من أيقونته على الشاشة الرئيسية، مو من المتصفح، ثم ارجع لهذي الخانة.":"هذا المتصفح ما يدعم الإشعارات.");
 if(Notification.permission==="denied")return box("warn","إشعارات التطبيق مقفلة",isIOS?"فعّلها من إعدادات الآيفون ← الإشعارات ← نافس، ثم افتح التطبيق من جديد.":"اسمح بها من إعدادات المتصفح لهذا الموقع.");
 if(!PU.key)return box("warn","إشعارات التطبيق","تحتاج آخر نسخة من برنامج الواتساب. حدّثه، وانتظر دقيقة، ثم اضغط الزر.",'<button class="mini" type="button" data-push="key">تحقق مرة ثانية</button>');
 return pushOn()?box("ok","إشعارات التطبيق شغّالة على هذا الجهاز","يوصلك تنبيه مع كل حجز جديد، حتى لو الواتساب مفصول.",'<button class="mini" type="button" data-push="test">أرسل إشعار تجربة</button>'):box("warn","إشعارات التطبيق","يوصلك تنبيه على هذا الجهاز مع كل حجز جديد.",'<button class="mini ok" type="button" data-push="on">تفعيل الإشعارات</button>')};
document.addEventListener("click",async e=>{const t=e.target.closest("[data-push]");if(!t)return;const k=t.dataset.push;t.disabled=true;try{
  if(k==="key"){if(!PU.reg)await pushInit();else await pushKey();if(!PU.key)toast("للحين ما وصل المفتاح من السيرفر، حاول بعد دقيقة")}
  else{if(k==="on"){const p=await Notification.requestPermission();if(p!=="granted"){toast("ما انسمح بالإشعارات");return}
    if(PU.sub&&!pushOn()){await PU.sub.unsubscribe();PU.sub=null}
    if(!PU.sub)PU.sub=await PU.reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:PU.key})}
   if(await waCmd("push:"+subB64(PU.sub,1),false)){S("nf_push",PU.sub.endpoint);toast("تم ✓ بيوصلك إشعار تجربة خلال دقيقة")}}
 }catch(err){console.warn("push",err);toast("تعذّر تفعيل الإشعارات على هذا الجهاز")}finally{t.disabled=false;drawConn()}});
const waCmd=async(act,quiet)=>{if(!live)return;if(waPend&&act!=="pause"&&Date.now()-waPend.at<1e5&&WST&&WST.last!==waPend.id){if(!quiet)toast("انتظر لين يتنفذ الطلب السابق (أقل من دقيقة) ثم اضغط مرة ثانية");return}const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);try{if(act!=="wake")waPend={id,at:Date.now()};await db.doc("wa/cmd").set({id,act,at:Date.now(),...(act==="update"?{ver:waLatest}:{})});if(!quiet)toast("تم إرسال الطلب ✓ يتنفذ خلال دقيقة");return true}catch(e){if(!quiet)toast("تعذّر إرسال الطلب")}};
const qrSvg=(q,n)=>{let d="";for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q[y*n+x]==="1"){let w=1;while(x+w<n&&q[y*n+x+w]==="1")w++;d+=`M${x} ${y}h${w}v1h-${w}z`;x+=w}return `<svg class="waqr" viewBox="-4 -4 ${n+8} ${n+8}" role="img" aria-label="باركود ربط الواتساب"><rect x="-4" y="-4" width="${n+8}" height="${n+8}" fill="#fff"/><path d="${d}" fill="#000" shape-rendering="crispEdges"/></svg>`};
const waPaused=()=>/^الإرسال موقوف/.test(String((WST||{}).msg||""));
const waConnHtml=()=>{
 const s=WST||{},stale=waStale(),pz=waPaused(),k=!WST?"none":stale?"stale":s.state;
 const T={none:["bad","ما وصلت أي حالة من السيرفر للحين","إذا توه انربط، انتظر دقيقة."],stale:["bad","السيرفر ما يرد","آخر إشارة منه "+(WST?ago(num(s.at)):"")+". غالبًا السيرفر طافي أو النت فيه مقطوع. يرجع يتصل لحاله أول ما يشتغل، وإذا طوّل تأكد من السيرفر نفسه."],ready:["ok","الواتساب متصل","رقم المؤسسة "+(s.me?"0"+String(s.me).replace(/^966/,""):"")+" · متصل "+ago(num(s.since))],qr:["warn","الواتساب مفصول ويحتاج ربط","الرسائل متوقفة لين تربطه."],pair:["warn","اكتب رمز الربط في جوال المؤسسة",""],starting:["warn","جاري الاتصال…","ياخذ عادة أقل من دقيقتين."],off:["bad","انقطع الاتصال","جاري المحاولة من جديد لحاله، وإذا احتاج ربط يطلع الباركود هنا."]}[k]||["warn","جاري الاتصال…",""];
 const steps='<ol class="wasteps"><li>افتح واتساب في <b>جوال المؤسسة</b></li><li>الإعدادات ← الأجهزة المرتبطة ← ربط جهاز</li>';
 let body="";
 if(k==="qr"&&s.qr&&num(s.qrn)>20)body=`<div class="waqrb">${qrSvg(String(s.qr),num(s.qrn))}<div>${steps}<li>وجّه الكاميرا على الباركود. يتجدد لحاله.</li></ol><p class="note" style="text-align:start">فاتح الموقع من نفس الجوال؟ ما تقدر تصور شاشته، استخدم الرمز:</p><button class="mini" type="button" data-wac="pair">الربط برمز بدل الباركود</button></div></div>`;
 else if(k==="pair")body=`<div class="waqrb"><div class="wacode" dir="ltr">${esc(String(s.code||"").replace(/^(.{4})(.{4})$/,"$1-$2"))}</div><div>${steps}<li>اختر <b>الربط برقم الهاتف</b> واكتب هذا الرمز</li></ol></div></div>`;
 const upd=s.ver&&waLatest&&waLatest!==s.ver,btns=k==="stale"||k==="none"?"":`${upd?'<div class="wast warn" style="margin-top:12px"><i></i><div><b>فيه تحديث جديد لبرنامج الواتساب</b><span>ينزل لحاله خلال 10 دقايق تقريبًا، أو اضغط لتحديثه الآن. <button class="mini ok" type="button" data-wac="update">تحديث البرنامج</button></span></div></div>':""}<div class="acts" style="margin-top:12px">${k==="ready"&&!pz?'<button class="mini ok" type="button" data-wac="test">إرسال رسالة تجربة لرقمي</button>':""}<button class="mini" type="button" data-wac="restart">إعادة تشغيل الاتصال</button>${pz?'<button class="mini ok" type="button" data-wac="resume">تشغيل الإرسال</button>':'<button class="mini del" type="button" data-wac="pause">إيقاف الإرسال مؤقتًا</button>'}${k==="ready"?'<button class="mini del" type="button" data-wac="relink">فصل وربط من جديد</button>':""}</div>`;
 const ad=k==="none"||stale||!s.ver?"":`<div class="wast ${s.bc===true?"ok":"warn"}" style="margin-top:12px"><i></i><div><b>الرسائل العامة لكل العملاء: ${s.bc===true?"شغّالة":"موقوفة"}</b><span>${s.bc===true?"اللي بيننا وبينهم محادثة كل 6–15 ثانية بدون حد، وغيرهم كل 3–6 دقائق بحد 10 بالساعة و50 باليوم والباقي يكمل اليوم اللي بعده لحاله. الإرسال من 9 الصبح إلى 10 بالليل. توقفها لحالها وتبقى رسائل الحجز والبرامج شغّالة.":"رسائل الحجز والتأكيد والتذكير والبرامج ما تتأثر."}</span><div class="acts" style="margin-top:8px">${s.bc===true?'<button class="mini del" type="button" data-wac="adpause">إيقاف الرسائل العامة فقط</button>':'<button class="mini ok" type="button" data-wac="adresume">تشغيل الرسائل العامة</button>'}</div></div></div>`;
 return `<div class="wast ${T[0]}"><i></i><div><b>${T[1]}</b><span>${esc(T[2])}</span>${s.msg&&!stale?`<span>${esc(s.msg)}</span>`:""}</div></div>${body}${btns}${ad}${pushHtml()}${s.ver&&waLatest===s.ver?'<p class="note" style="text-align:start;margin:10px 0 0">البرنامج على آخر نسخة ✓</p>':""}`};
const drawConn=()=>{const el=$("#waConn");if(!el||el.dataset.arm)return;chkVer();el.innerHTML=waConnHtml();if(WST&&!waStale()&&(WST.state==="qr"||WST.state==="pair")&&Date.now()-waWake>6e5){waWake=Date.now();waCmd("wake",true)}};
const wlSt=x=>{const a=num(x.ack);return a<=-1?["bad","ما انرسلت",x.err||"رفضها واتساب"]:a>=3?["read","انقرت",x.rAt?ago(num(x.rAt)):""]:a===2?["ok","وصلت",x.dAt?ago(num(x.dAt)):""]:a===1?["warn","ما وصلت للحين","جواله مقفل أو بدون نت"]:["warn","بانتظار الإرسال",""]};
const wlIn=(x,f)=>{const a=num(x.ack);return f==="all"||(f==="ok"?a>=2:f==="read"?a>=3:f==="wait"?a===0||a===1:a<0)};
const wlWho=x=>{const ph=intl(x.phone||""),B=allB(),b=(x.ref&&B.find(y=>y.ref===x.ref))||B.find(y=>intl(y.phone||"")===ph);const k=b&&((b.students||[]).map(y=>y.name).filter(Boolean).join(" و ")||String(b.kids||"").split(/\s[–-]\s/)[0]);return x.type==="الملخص اليومي"||x.type==="تجربة"||/^تجربة/.test(x.prog||"")?"الإدارة":k||x.name||"—"};
const wlTime=t=>new Date(num(t)).toLocaleString("ar-SA-u-ca-gregory-nu-latn",{day:"numeric",month:"numeric",hour:"numeric",minute:"2-digit"});
const wlList=()=>{const q=wlQ.trim(),qd=intl(q),L=WLOG.filter(x=>wlIn(x,wlF)&&(!q||wlWho(x).includes(q)||String(x.name||"").includes(q)||String(x.prog||"").includes(q)||String(x.ref||"").includes(q.toUpperCase())||(/\d{3}/.test(qd)&&intl(x.phone||"").includes(qd.replace(/^0+/,"")))));
 if(!L.length)return `<div class="empty"><h3>${WLOG.length?"ما فيه رسائل بهذا الفلتر":"ما فيه رسائل مسجلة للحين"}</h3><p>${WLOG.length?"":"أي رسالة تنرسل من واتساب المؤسسة تلقائيًا من اليوم وطالع تطلع هنا."}</p></div>`;
 return `<div class="scroll"><table class="stack"><thead><tr><th>الوقت</th><th>لمن</th><th>الجوال</th><th>الرسالة</th><th>الحالة</th><th></th></tr></thead><tbody>${L.slice(0,200).map(x=>{const s=wlSt(x),p=intl(x.phone||"");return `<tr><td data-l="الوقت">${wlTime(x.at)}</td><td data-l="لمن"><b>${esc(wlWho(x))}</b></td><td data-l="الجوال"><span dir="ltr">${esc(p.replace(/^966/,"0"))}</span></td><td data-l="الرسالة"><span>${esc(x.type||"رسالة")}${x.prog?" · "+esc(x.prog):""}${x.ref?` <small dir="ltr">${esc(x.ref)}</small>`:""}<details class="wltx"><summary>النص</summary>${esc(x.text||"")}${String(x.text||"").length>=160?"…":""}</details></span></td><td data-l="الحالة"><span class="wls ${s[0]}">${s[1]}</span>${s[2]?` <small class="note" style="margin:0">${esc(s[2])}</small>`:""}</td><td data-l=""><a class="mini" target="_blank" rel="noopener" href="https://wa.me/${esc(p)}">فتح المحادثة</a></td></tr>`}).join("")}</tbody></table></div>${L.length>200?`<p class="note">تظهر آخر 200 رسالة. استخدم البحث للأقدم.</p>`:""}`};
const wlTop=()=>{const c=f=>WLOG.filter(x=>wlIn(x,f)).length;return `<div class="kpis">${[["all","كل الرسائل"],["ok","وصلت"],["read","انقرت"],["wait","ما وصلت للحين"],["bad","ما انرسلت"]].map(([f,l])=>`<button type="button" class="kpi wlk${wlF===f?" on":""}" data-wlf="${f}"><span>${l}</span><b>${c(f)}</b></button>`).join("")}</div>`};
const drawLogParts=()=>{if($("#wlTop"))$("#wlTop").innerHTML=wlTop();if($("#wlList"))$("#wlList").innerHTML=wlList();if($("#wlConn"))$("#wlConn").innerHTML=wlConn()};
const wlConn=()=>WST&&!waStale()&&WST.state==="ready"?"":`<div class="wast bad"><i></i><div><b>الواتساب غير متصل الآن</b><span>الرسائل الجديدة تنتظر لين يرجع الاتصال. <button class="mini" type="button" data-tab="wa">افتح الاتصال</button></span></div></div>`;
const drawLog=()=>`<div id="wlConn">${wlConn()}</div><div id="wlTop">${wlTop()}</div><div class="panel" style="margin-top:12px"><h3>وصول الرسائل</h3><p class="note" style="text-align:start;margin:0 0 10px">الحالة تتحدث لحالها من واتساب. «انقرت» ما تطلع إذا ولي الأمر مقفل علامات القراءة (الصح الأزرق)، فاعتمد على «وصلت».</p><input id="wlQ" class="wlq" placeholder="بحث بالاسم أو الجوال أو رقم الحجز" value="${esc(wlQ)}"><div id="wlList">${wlList()}</div></div>`;
const subWa=()=>{db.doc("wa/status").onSnapshot(s=>{const was=(WST||{}).bc;WST=s.exists?s.data():null;drawConn();if(was!==(WST||{}).bc&&!(BC&&BC.sure))drawBc();if(tab==="log"&&$("#wlConn"))$("#wlConn").innerHTML=wlConn()},e=>console.warn("wa",e));
 db.collection("walog").orderBy("at","desc").limit(500).onSnapshot(s=>{WLOG=s.docs.map(x=>({...x.data(),id:x.id})).sort((a,b)=>num(b.at)-num(a.at));if(tab==="log")drawLogParts();if(BC&&!BC.sure)drawBc();if(PM&&!PM.sure)drawPm()},e=>console.warn("walog",e));
 db.doc("wa/cfg").get().then(d=>{if(d.exists&&!bcPh){bcPh="0"+String(d.data().test||"").replace(/^966/,"");const i=$("#bcPh");if(i&&!i.value)i.value=bcPh}}).catch(()=>{});
 setInterval(()=>{if(tab==="wa")drawConn()},2e4)};
document.addEventListener("input",e=>{if(e.target.id==="bcT"){bcText=e.target.value;bcEdited()}if(e.target.id==="pmT")pmEdited();if(e.target.id==="bcPh"||e.target.id==="bcPh2")bcPh=e.target.value;if(e.target.id==="wlQ"){wlQ=e.target.value;$("#wlList").innerHTML=wlList()}});
document.addEventListener("click",e=>{const f=e.target.closest("[data-wlf]");if(f){wlF=f.dataset.wlf;drawLogParts();return}
 const c=e.target.closest("[data-wac]"),n=e.target.closest("[data-wan]"),el=$("#waConn");if(n&&el){delete el.dataset.arm;drawConn();return}if(!c||!el)return;const a=c.dataset.wac;
 if(a==="resume"&&!c.dataset.yes){el.dataset.arm="1";c.closest(".acts").innerHTML=`<p class="note" style="text-align:start;margin:0;flex-basis:100%">شغّله بس إذا رجع واتساب المؤسسة طبيعي في الجوال وانتهى الحظر. ${WST&&WST.bc===true?"الرسائل العامة شغّالة: إذا فيه إعلان ما كمل، بيكمل على الباقي مباشرة.":"بترسل رسائل الحجز والبرامج بس، والرسائل العامة تبقى موقوفة."}</p><button class="mini ok" type="button" data-wac="resume" data-yes="1">نعم، الرقم سليم، شغّله</button><button class="mini" type="button" data-wan="1">تراجع</button>`;return}
 if(a==="adresume"&&!c.dataset.yes){el.dataset.arm="1";c.closest(".acts").innerHTML=`<p class="note" style="text-align:start;margin:0;flex-basis:100%">إذا فيه إعلان عام ما كمل، بيكمل على الباقي مباشرة، واللي انرسل لهم ما يتكرر عليهم.</p><button class="mini ok" type="button" data-wac="adresume" data-yes="1">نعم، شغّلها</button><button class="mini" type="button" data-wan="1">تراجع</button>`;return}
 if(a==="relink"&&!c.dataset.yes){el.dataset.arm="1";c.closest(".acts").innerHTML=`<p class="note" style="text-align:start;margin:0;flex-basis:100%">بينفصل واتساب المؤسسة عن السيرفر، وتوقف الرسائل لين تربطه بباركود جديد. لازم جوال المؤسسة يكون معك.</p><button class="mini del" type="button" data-wac="relink" data-yes="1">نعم، افصل واربط من جديد</button><button class="mini" type="button" data-wan="1">تراجع</button>`;return}
 delete el.dataset.arm;c.disabled=true;waWake=Date.now();waCmd(a)});
/* الإرسال لجميع العملاء: لازم تنرسل تجربة على رقم الإدارة أولًا، وأي تعديل بعدها يحتاج تجربة جديدة */
let bcText="",bcFile=null,bcPh="",BC=null;
const testLog=B=>B&&WLOG.find(x=>intl(x.phone||"")===B.phone&&/^تجربة/.test(x.prog||"")&&!B.seen.has(x.id));
const bcLog=()=>testLog(BC);
const testLine=x=>{const a=x?num(x.ack):null,bad=a!==null&&a<0,ok=a!==null&&a>=1;return{bad,ok,line:bad?`ما انرسلت التجربة: ${esc(x.err||"رفضها واتساب")}`:a>=2?"✓ وصلت التجربة لجوالك. التنسيق والنص والصورة مناسبين؟":ok?"انرسلت التجربة. وصلتك؟ والتنسيق والنص والصورة مناسبين؟":"جارٍ إرسال التجربة لرقمك… عادة أقل من دقيقتين."}};
const testErr=(text)=>!text?"اكتب الرسالة أولًا":!/^9665\d{8}$/.test(intl(bcPh))?"اكتب رقمك للتجربة (05xxxxxxxx)":waPaused()?"الإرسال موقوف الآن. تشغّله من خانة الاتصال.":waStale()||WST.state!=="ready"?"الواتساب غير متصل الآن. شف الاتصال في الإعدادات والرسائل.":"";
const testSend=async(text,file,program)=>{const ph=intl(bcPh);db.doc("wa/cfg").set({test:ph}).catch(()=>{});const seen=new Set(WLOG.map(x=>x.id));await queueMsg({text,file,phones:[ph],program});return{phone:ph,seen,sure:false}};
/* رسالة برنامج واحد: نفس الشرط، تجربة على رقم الإدارة قبل كل رسالة */
let PM=null,PMA="all";/* تكية: الرسالة للكل أو الزائرات أو البائعات */
const isTk=id=>!!(byId(id)||{}).nl,PMW={all:"مسجلة",v:"زائرة",s:"بائعة"},pmPh=id=>phonesOf(progRows(id).filter(x=>!isTk(id)||PMA==="all"||(x.role==="s"?"s":"v")===PMA)),pmW=id=>isTk(id)?PMW[PMA]:"ولي أمر";
const pmSeg=id=>{const k=PMA,c=Object.fromEntries(["all","v","s"].map(x=>{PMA=x;return[x,pmPh(id).length]}));PMA=k;return `<div class="tkt" id="pmSeg" style="grid-template-columns:repeat(3,1fr);margin-bottom:10px">${[["all","الكل"],["v","الزائرات"],["s","البائعات"]].map(([x,l])=>`<button type="button" class="${PMA===x?"on":""}" data-pma="${x}" data-pid="${esc(id)}">${l} (${c[x]})</button>`).join("")}</div>`};
const pmHtml=id=>{const n=pmPh(id).length,r=rawById(id);
 if(!PM||PM.pid!==id)return `<button class="btn" data-pm="test" data-pid="${esc(id)}" type="button">1. أرسل تجربة على رقمي أولًا</button>`;
 const T=testLine(testLog(PM)),B=(a,l,c)=>`<button class="btn${c||""}" data-pm="${a}" data-pid="${esc(id)}" type="button">${l}</button>`,again=B("reset",T.ok?"لا، بعدّل":T.bad?"إعادة التجربة":"إلغاء"," ln");
 return PM.sure?`<div class="bcconf"><b>تم اعتماد التنسيق ✓ أرسلها الحين لـ ${n} ${pmW(id)} في «${esc(r?r.n:"")}»؟</b><p class="note" style="text-align:start;margin:6px 0 0">ما تقدر تسحبها بعد الإرسال.</p><div class="pbtns">${B("yes","نعم، أرسل")}${B("back","تراجع"," ln")}</div></div>`:`<div class="bcconf"><b>${T.line}</b><div class="pbtns">${T.ok?B("sure","✓ نعم، مناسب"):""}${again}</div></div>`};
const drawPm=()=>{const el=$("#pmBox");if(el)el.innerHTML=pmHtml(el.dataset.pid)};
const pmEdited=()=>{if(PM){PM=null;drawPm();const n=$("#pmN");if(n){n.className="note";n.textContent="عدّلت الرسالة، أرسل تجربة جديدة."}}};
const pmAct=(a,t)=>{const id=t.dataset.pid,r=rawById(id),text=($("#pmT").value||"").trim(),file=$("#pmI")&&$("#pmI").files[0]||null,say=(c,x)=>{const m=$("#pmN");if(m){m.className=c;m.textContent=x}},err=e=>say("msg no",e.message==="login"?"سجّل دخول الإدارة أولًا":"تعذّر الإرسال، حاول مرة ثانية.");
 say("note","");
 if(a==="reset"){PM=null;drawPm();if($("#pmT"))$("#pmT").focus();return}
 if(a==="sure"||a==="back"){if(PM){PM.sure=a==="sure";drawPm()}return}
 if(a==="test"){const e=testErr(text);if(e)return say("msg no",e);t.disabled=true;t.textContent="جارٍ الإرسال…";testSend(text,file,"تجربة: "+(r?r.n:"")).then(B=>{PM={...B,pid:id}}).catch(err).finally(drawPm);return}
 if(a==="yes"){const x=testLog(PM),ph=pmPh(id);if(!PM||!PM.sure||!x||num(x.ack)<1||!ph.length)return drawPm();t.disabled=true;t.textContent="جارٍ الإرسال…";const keep=PM;PM=null;
  queueMsg({text,file,phones:ph,program:r?r.n:""}).then(()=>{if($("#pmT"))$("#pmT").value="";if($("#pmI"))$("#pmI").value="";if($("#pmP"))$("#pmP").innerHTML="";say("note","✓ بدأ الإرسال. تابع وصولها في تبويب «وصول الرسائل».")}).catch(e=>{PM=keep;err(e)}).finally(drawPm)}};
const bcOpen=()=>!waStale()&&WST.bc===true;
const bcHtml=()=>{
 if(WST&&WST.ver&&WST.bc!==true)return `<div class="bcconf"><b>🔒 الرسائل العامة موقوفة</b><p class="note" style="text-align:start;margin:6px 0 0">شغّلها من خانة «الاتصال» فوق. اللي انرسل لهم محفوظين وما يتكرر عليهم.</p></div>`;
 if(!BC)return `<button class="btn" id="bcTest" type="button">1. أرسل تجربة على رقمي أولًا</button>`;
 const {bad,ok,line}=testLine(bcLog());
 const again='<button class="btn ln" data-bc="reset" type="button">'+(ok?"لا، بعدّل":bad?"إعادة التجربة":"إلغاء")+'</button>';
 if(!ok)return `<div class="bcconf"><b>${line}</b><div class="pbtns">${again}</div></div>`;
 if(!bcOpen())return `<div class="bcconf"><b>${line}</b><p class="note" style="text-align:start;margin:6px 0 0">الإرسال للجميع ينفتح بعد تحديث البرنامج على السيرفر وهو متصل.</p><div class="pbtns">${again}</div></div>`;
 return BC.sure?`<div class="bcconf"><b>تم اعتماد التنسيق ✓ أرسلها الحين لكل العملاء (أكثر من 350 رقم)؟</b><p class="note" style="text-align:start;margin:6px 0 0">ما تقدر تسحبها بعد الإرسال. اللي بيننا وبينهم محادثة قبل توصلهم أول بالسرعة الطبيعية، والباقين بعدهم بفاصل 3–6 دقائق وبحد 50 باليوم، والباقي يكمل الأيام الجاية لحاله. الإرسال من 9 الصبح إلى 10 بالليل.</p><div class="pbtns"><button class="btn" data-bc="yes" type="button">نعم، أرسل</button><button class="btn ln" data-bc="back" type="button">تراجع</button></div></div>`
 :`<div class="bcconf"><b>${line}</b><div class="pbtns"><button class="btn" data-bc="sure" type="button">✓ نعم، مناسب</button>${again}</div></div>`};
const drawBc=()=>{const el=$("#bcBox");if(el)el.innerHTML=bcHtml()};
const bcEdited=()=>{if(BC){BC=null;drawBc();const n=$("#bcN");if(n){n.className="msg";n.textContent="عدّلت الرسالة، أرسل تجربة جديدة."}}};
const bcAct=(a,t)=>{const n=$("#bcN"),say=(c,x)=>{const m=$("#bcN");if(m){m.className="msg "+c;m.textContent=x}};if(n){n.className="msg";n.textContent=""}
 const err=e=>say("no",e.message==="login"?"سجّل دخول الإدارة أولًا":"تعذّر الإرسال، حاول مرة ثانية.");
 if(a==="reset"){BC=null;drawBc();if($("#bcT"))$("#bcT").focus();return}
 if(a==="sure"||a==="back"){if(BC){BC.sure=a==="sure";drawBc()}return}
 if(a==="test"){const e=testErr(bcText.trim());if(e)return say("no",e);t.disabled=true;t.textContent="جارٍ الإرسال…";testSend(bcText.trim(),bcFile,"تجربة قبل الإرسال للجميع").then(B=>{BC=B}).catch(err).finally(drawBc);return}
 if(a==="yes"){const x=bcLog();if(!BC||!BC.sure||!x||num(x.ack)<1||!bcOpen())return drawBc();t.disabled=true;t.textContent="جارٍ الإرسال…";const keep=BC;BC=null;
  queueMsg({text:bcText.trim(),file:bcFile,all:true,program:"جميع العملاء"}).then(()=>{bcText="";bcFile=null;if($("#bcT"))$("#bcT").value="";if($("#bcI"))$("#bcI").value="";if($("#bcP"))$("#bcP").innerHTML="";say("ok","✓ بدأ الإرسال لجميع العملاء. تابع وصولها في تبويب «وصول الرسائل».")}).catch(e=>{BC=keep;err(e)}).finally(drawBc)}};
/* صورة مع كل رسالة تلقائية: تنحفظ في msgimg ومعرّفها في الإعدادات (mimg) */
let MIMG={};const mimgCache={};
const mimgHtml=k=>{const cur=k in MIMG?MIMG[k]:(SET.mimg||{})[k]||"",qr=k==="book"||k==="warn",src=/^data:/.test(cur)?cur:mimgCache[cur]||"";
 if(cur&&!src)db&&db.doc("msgimg/"+cur.slice(3)).get().then(d=>{const v=d.exists?String(d.data().img||""):"";if(/^data:image\/(jpeg|png);base64,/.test(v)){mimgCache[cur]=v;drawMimg(k)}}).catch(()=>{});
 return `${cur?`<div class="imgprev">${src?`<img src="${esc(src)}" alt="صورة الرسالة">`:'<small class="note">جارٍ تحميل الصورة…</small>'}</div>`:`<small class="note" style="margin:0">${qr?"تنرسل الآن مع باركود الحساب":"تنرسل بدون صورة"}</small>`}
 <span class="acts"><label class="mini" for="mi_${k}" style="flex-direction:row">${cur?"تغيير الصورة":"إضافة صورة"}<input id="mi_${k}" data-mimg="${k}" type="file" accept="image/*" hidden></label>${cur?`<button class="mini del" type="button" data-mimgx="${k}">${qr?"حذفها والرجوع للباركود":"حذف الصورة"}</button>`:""}</span>${k in MIMG?`<small class="due">اضغط «حفظ الرسائل» لتطبيق التغيير</small>`:""}`};
const mimgBox=k=>`<div class="mib" id="mib_${k}">${mimgHtml(k)}</div>`;
const drawMimg=k=>{const el=$("#mib_"+k);if(el)el.innerHTML=mimgHtml(k)};
document.addEventListener("change",e=>{const k=e.target.dataset&&e.target.dataset.mimg;if(!k)return;const f=e.target.files[0];if(!f)return;shrinkMsgImg(f).then(d=>{MIMG[k]=d;drawMimg(k)}).catch(()=>toast("تعذّرت قراءة الصورة"))});
document.addEventListener("click",e=>{const t=e.target.closest("[data-mimgx]");if(t){const k=t.dataset.mimgx;if((SET.mimg||{})[k])MIMG[k]="";else delete MIMG[k];drawMimg(k)}});
const saveMimg=async()=>{const o={...(SET.mimg||{})};for(const k of Object.keys(MIMG)){const v=MIMG[k];if(!v){delete o[k];continue}const iid=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>"abcdefghijkmnpqrstuvwxyz23456789"[b%32]).join("");if(live)await db.doc("msgimg/"+iid).set({img:v,at:Date.now()});mimgCache["fs:"+iid]=v;o[k]="fs:"+iid}return o};
const drawWa=()=>{
 return `<div class="panel" style="margin-bottom:14px"><h3>الاتصال</h3><div id="waConn">${waConnHtml()}</div></div><div class="two">
 <div class="panel"><h3>رسالة لجميع العملاء</h3>
  <p class="note" style="text-align:start;margin:0">تنرسل من واتساب المؤسسة لكل الأرقام في تبويب «العملاء» بالشيت (أكثر من 350 رقم)، ومنهم أرقام من محادثات الواتساب ما سجلت بالموقع. اللي حالته «متوقف» أو رد بكلمة «إيقاف» ما توصله.</p>
  <textarea id="bcT" rows="5" placeholder="اكتب الرسالة هنا… تقدر تستخدم {الاسم}">${esc(bcText)}</textarea>
  <label class="pmimg" for="bcI">صورة مع الرسالة (اختياري)<input id="bcI" type="file" accept="image/*"></label><div class="imgprev" id="bcP">${bcFile?`<img src="${URL.createObjectURL(bcFile)}" alt="">`:""}</div>
  <label for="bcPh" class="pmimg">رقمك للتجربة<input id="bcPh" class="wlq" style="margin:4px 0 0" dir="ltr" inputmode="tel" placeholder="05xxxxxxxx" value="${esc(bcPh)}"></label>
  <div id="bcBox">${bcHtml()}</div>
  <div class="msg" id="bcN"></div>
 </div>
 <div class="panel"><h3>الإعدادات</h3><form class="fm" id="setF">
  <label for="sWa">رقم واتساب المؤسسة<input id="sWa" dir="ltr" style="text-align:right" inputmode="tel"></label>
  <textarea id="sAcc" hidden></textarea>
  <textarea id="sAnn" hidden></textarea>
  <label for="sBkN">اسم البنك<input id="sBkN"></label>
  <label for="sBkH">اسم المستفيد<input id="sBkH"></label>
  <label for="sBkA">رقم الحساب<input id="sBkA" dir="ltr"></label>
  <label for="sBkI">الآيبان (IBAN)<input id="sBkI" dir="ltr" placeholder="SA…"></label>
  <label for="sBen">عدد المستفيدين (نفس الرقم في الصفحة الرئيسية، ويزيد تلقائيًا بعد انتهاء كل برنامج)<input id="sBen" type="number" min="0" inputmode="numeric"></label>
  <label for="sRate">التقييم الأساسي من 5<input id="sRate" type="number" min="0" max="5" step="0.1" inputmode="decimal"></label>
  <p class="note" style="text-align:start;margin:0">العدد الظاهر في الموقع = عدد المستفيدين الأساسي + المشاركين المؤكدين في كل برنامج جديد ينتهي. والتقييم الظاهر = التقييم الأساسي محسوبًا على عدد المستفيدين الأساسي، مدموجًا مع تقييمات أولياء الأمور الجديدة.</p>
    <button class="btn bl" id="saveSet" type="button">حفظ الإعدادات</button></form></div></div>
 <div class="panel"><h3>الرسائل التلقائية</h3><p class="note" style="text-align:start;margin:0 0 8px">تنرسل من واتساب المؤسسة بنفسها. الكلمات اللي بين { } تتعبّى تلقائيًا: {الطالب} {البرنامج} {الرقم} {المبلغ} {البنك} {المستفيد} {الحساب} {الآيبان} {الرابط} {المهلة} {الموعد} {الوقت} {الموقع}. والملخص اليومي يوصلك الساعة 10 مساءً.</p>
  <div class="msgs">${MSGK.map(([k,l,h])=>`<div class="msgc"><label for="m_${k}"><span>${l} <small class="note" style="margin:0">${h}</small></span><textarea id="m_${k}" rows="7"></textarea><button class="mini" type="button" data-mdef="${k}">رجوع للنص الأصلي</button></label>${mimgBox(k)}</div>`).join("")}</div>
  <button class="btn bl" id="saveMsg" type="button">حفظ الرسائل</button></div>`;
};
const drawCodes=()=>`<div class="two"><div class="panel"><h3>إضافة كود خصم</h3><form class="fm" id="cf" onsubmit="return false">
 <label for="cCode">الكود<input id="cCode" dir="ltr" placeholder="NAFES20" autocomplete="off"></label>
 <label for="cType">نوع الخصم<select id="cType"><option value="pct">نسبة مئوية (%)</option><option value="amt">مبلغ ثابت (ر.س)</option></select></label>
 <label for="cVal">القيمة<input id="cVal" type="number" min="1" inputmode="decimal" placeholder="مثال: 20"></label>
 <div class="msg no" id="cErr"></div><button class="btn bl" id="addCode" type="button">إضافة الكود</button></form>
 <p class="note" style="text-align:start">خصم الإخوة 10% يُطبَّق تلقائيًا على كل برنامج فيه أكثر من مشارك. لا يُجمع خصمان: إذا أدخل العميل كودًا، يُطبَّق الأكبر بينهما فقط.</p></div>
 <div class="panel"><h3>الأكواد الحالية</h3>${CODES.length?CODES.map((c,i)=>`<div class="rrow"><span><b dir="ltr">${esc(c.code)}</b><small>${c.type==="amt"?"خصم "+sar(c.val):"خصم "+c.val+"%"}${c.pid?" · لبرنامج "+((byId(c.pid)||{}).n||"محذوف"):" · لكل البرامج"}${c.on?"":' · <span style="color:var(--coral)">موقوف</span>'}</small></span><span class="acts"><button class="mini" data-ctog="${i}">${c.on?"إيقاف":"تفعيل"}</button><button class="mini del" data-cdel="${i}">حذف</button></span></div>`).join(""):`<p class="note" style="text-align:start">لا توجد أكواد بعد.</p>`}</div></div>`;
const writeCodes=async list=>{CODES=list.map(cleanCode);if(!live){drawAdmin();drawCart();toast("وضع العرض: لم يُحفظ");return}try{await db.doc("settings/codes").set({list:CODES});toast("تم الحفظ ✓")}catch(e){toast("تعذّر الحفظ")}};
const drawAdmin=()=>{
 const box=$("#admBody");if(!box)return;
 document.querySelectorAll(".atab").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));
 if(!isAdmin){if(window.fbAuth){box.innerHTML=`<div class="panel" style="max-width:420px;margin:30px auto"><h3>دخول الإدارة</h3><form class="fm" id="lf" onsubmit="return false"><label for="lE">الإيميل<input id="lE" type="email" dir="ltr" autocomplete="username"></label><label for="lP">كلمة المرور<input id="lP" type="password" dir="ltr" autocomplete="current-password"></label><div class="msg no" id="lM"></div><button class="btn bl" id="lB" type="button">دخول</button></form><a class="btn ln" href="#top" style="margin-top:10px">العودة للموقع</a></div>`;
  $("#lB").onclick=async()=>{const b=$("#lB");b.disabled=true;$("#lM").textContent="";try{await window.fbAuth.login($("#lE").value.trim(),$("#lP").value);location.reload()}catch(e){b.disabled=false;$("#lM").textContent="الإيميل أو كلمة المرور غير صحيحة، أو الحساب ليس من الإدارة."}};return}
 box.innerHTML=`<div class="empty"><h3>هذه الصفحة للإدارة فقط</h3><p>سجّل الدخول بحساب له صلاحية التعديل على الموقع.</p><a class="btn bl" href="#top">العودة للموقع</a></div>`;return}
 const keep=document.activeElement&&document.activeElement.id;
 box.innerHTML=adminLines()+(tab==="overview"?drawOverview():tab==="bookings"?drawBookings():tab==="programs"?drawPrograms():tab==="students"?drawStudents():tab==="codes"?drawCodes():tab==="fin"?drawFin():tab==="log"?drawLog():drawWa());
 if(tab==="wa")drawConn();
 if(tab==="wa"){const B=(SET.bank&&(SET.bank.iban||SET.bank.acc))?SET.bank:DEF_SET.bank;$("#sBkN").value=B.name||"";$("#sBkH").value=B.holder||"";$("#sBkA").value=B.acc||"";$("#sBkI").value=B.iban||"";$("#sWa").value=SET.wa;$("#sAcc").value=SET.accept;$("#sAnn").value=SET.announce;$("#sBen").value=benTotal();$("#sRate").value=num(SET.rate);MSGK.forEach(([k])=>{const el=$("#m_"+k);if(el)el.value=String((SET.msg||{})[k]||"").trim()||DEF_MSG[k]})}
 if((keep==="bq"||keep==="wlQ"||keep==="bcT")&&$("#"+keep)){const i=$("#"+keep);i.focus();i.setSelectionRange(i.value.length,i.value.length)}
};
const writeSet=async()=>{let mimg;try{mimg=await saveMimg()}catch(e){toast("تعذّر رفع الصورة، حاول مرة ثانية");return}const s={mimg,rp:SET.rp||"",bank:{name:$("#sBkN").value.trim().slice(0,60),holder:$("#sBkH").value.trim().slice(0,80),acc:$("#sBkA").value.replace(/\s/g,"").slice(0,40),iban:$("#sBkI").value.replace(/\s/g,"").toUpperCase().slice(0,40)},ben:Math.max(0,Math.round(num($("#sBen").value))-benAuto()),rate:Math.min(5,Math.max(0,num($("#sRate").value))),wa:intl($("#sWa").value)||DEF_SET.wa,accept:$("#sAcc").value.slice(0,1000),announce:$("#sAnn").value.slice(0,1000),msg:Object.fromEntries(MSGK.map(([k])=>{const v=($("#m_"+k)&&$("#m_"+k).value||"").trim().slice(0,1500);return[k,v===DEF_MSG[k]?"":v]}))};SET=s;setWa();if(live){try{await db.doc("settings/main").set(s);MIMG={};MSGK.forEach(([k])=>drawMimg(k));toast("تم حفظ الإعدادات ✓")}catch(e){toast("تعذّر الحفظ")}}else toast("وضع العرض: لم تُحفظ")};
document.addEventListener("change",async e=>{const t=e.target;if(!t.dataset||!t.dataset.payby)return;const doc=t.dataset.payby,items=(BK[doc]||[]).map(x=>({...x})),it=items[+t.dataset.i];if(!it)return;it.payBy=PAYBY[t.value]?t.value:"";if(!live){BK[doc]=items;toast("تم التحديث");return}try{await db.doc("bookings/"+doc).set({items},{merge:true});toast("تم حفظ طريقة الدفع ✓")}catch(err){toast("تعذّر الحفظ")}});
/* قبول البائعة: يفتح الدفع ويرسل لها رسالة فيها المبلغ والحساب ورابط الدفع */
const tkAccept=async(doc,ref)=>{const items=(BK[doc]||[]).map(x=>({...x})),it=items.find(x=>x.ref===ref);if(!it||!it.hold)return;const was=it.status||"new",now=Date.now(),dd=dueOf(now,(it.lines||[]).map(l=>l.pid));Object.assign(it,{hold:false,status:"new",okAt:now,due:dd.due,soon:dd.soon});
 if(!live){BK[doc]=items;drawAdmin();return}
 try{await db.doc("bookings/"+doc).set({items},{merge:true});BK[doc]=items;sendHook(it,doc);if(was==="rejected")for(const l of it.lines||[])await db.doc("programs/"+l.pid).update({left:firebase.firestore.FieldValue.increment(-num(l.count))});toast("تم القبول، وبيوصلها رابط الدفع على الواتساب ✓")}catch(e){toast("تعذّر التحديث")}};
const setStatus=async(doc,i,st)=>{
 const items=(BK[doc]||[]).map(x=>({...x})),it=items[i];if(!it)return;
 const was=it.status||"new";if(was===st)return;it.status=st;
 const delta=(was==="rejected"?0:1)-(st==="rejected"?0:1);
 if(!live){BK[doc]=items;if(delta)for(const l of it.lines||[]){const r=rawById(l.pid);if(r)r.left=Math.max(0,num(r.left)+delta*num(l.count))}setPrograms(RAW);toast("تم التحديث");return}
 try{await db.doc("bookings/"+doc).set({items},{merge:true});if(st==="accepted"&&!it.imported&&!it.sample)paidPing(doc,it.ref);
  if(delta)for(const l of it.lines||[]){const r=rawById(l.pid);if(r)await db.doc("programs/"+r.id).update({left:Math.max(0,num(r.left)+delta*num(l.count))})}
  toast(st==="accepted"?"تم تأكيد الحجز ✓":st==="rejected"?"تم إلغاء الحجز وأُعيدت المقاعد":"رجع الحجز «محجوز»")}catch(e){toast("تعذّر التحديث")}
};
const toCredit=async(doc,i)=>{const items=(BK[doc]||[]).map(x=>({...x})),it=items[i];if(!it)return;const amt=Math.round(num(it.pay!=null?it.pay:it.total)*100)/100,st=stuOf(it).filter(x=>x.name&&x.name!=="—");
 if(!(amt>0)||!st.length){toast("ما فيه مبلغ مدفوع لهذا الحجز");return}const was=it.status||"new";items[i]={...it,status:"rejected",toCredit:amt};
 const g=st.map(x=>({n:nk(x.name),name:String(x.name).trim().slice(0,80),amt:Math.round(amt/st.length*100)/100,at:Date.now(),note:"من الحجز "+it.ref,ref:it.ref}));
 if(!live){toast("وضع العرض: لم يُحفظ");return}
 try{await db.doc("credit/"+doc).set({g:firebase.firestore.FieldValue.arrayUnion(...g)},{merge:true});await db.doc("bookings/"+doc).set({items},{merge:true});
  if(was!=="rejected")for(const l of it.lines||[]){const r=rawById(l.pid);if(r)await db.doc("programs/"+r.id).update({left:Math.max(0,num(r.left)+num(l.count))})}
  toast("تم: صارت الرسوم رصيد "+sar(amt)+" ينخصم من التسجيل الجاي")}catch(e){toast("تعذّر التحويل لرصيد")}};
const delBooking=async(doc,i)=>{const items=(BK[doc]||[]).filter((_,j)=>j!==i);if(!live){BK[doc]=items;drawAdmin();return}try{await db.doc("bookings/"+doc).set({items},{merge:true})}catch(e){toast("تعذّر الحذف")}};
const ymd=n=>{const s=String(n);if(!/^\d{8}$/.test(s))return null;return new Date(+s.slice(0,4),+s.slice(4,6)-1,+s.slice(6,8),12)};
const when=(start,days,time)=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(start||""))return null;const n=Math.min(90,Math.max(1,Math.round(num(days)||1)));
 const a=new Date(start+"T12:00:00"),b=new Date(a);b.setDate(a.getDate()+n-1);
 const H=d=>{const p=Object.fromEntries(new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"long",year:"numeric"}).formatToParts(d).map(x=>[x.type,x.value]));return{d:p.day,m:p.month,y:String(p.year).replace(/\D/g,"")}};
 const G=d=>({d:d.getDate(),m:new Intl.DateTimeFormat("ar-EG",{month:"long"}).format(d),y:d.getFullYear()});
 const W=d=>new Intl.DateTimeFormat("ar-SA",{weekday:"long"}).format(d);
 const rng=(x,y,suf)=>n===1?`${x.d} ${x.m} ${x.y}${suf}`:x.m===y.m&&x.y===y.y?`${x.d} – ${y.d} ${x.m} ${x.y}${suf}`:x.y===y.y?`${x.d} ${x.m} – ${y.d} ${y.m} ${x.y}${suf}`:`${x.d} ${x.m} ${x.y} – ${y.d} ${y.m} ${y.y}${suf}`;
 const ha=H(a),hb=H(b),ga=G(a),gb=G(b);
 const d=(n===1?W(a)+" ":"")+rng(ha,hb,"هـ")+" ("+rng(ga,gb,"")+")";
 const dw=n===1?"يوم واحد":n===2?"يومان":n<=10?n+" أيام":n+" يومًا";
 const len=dw+(n>1?` (${W(a)} – ${W(b)})`:"")+(String(time||"").trim()?" · "+String(time).trim().slice(0,60):"");
 const de=b.getFullYear()*10000+(b.getMonth()+1)*100+b.getDate();
 return{d,len,de,endTxt:W(b)+" "+hb.d+" "+hb.m+" "+hb.y+"هـ ("+gb.d+" "+gb.m+" "+gb.y+")"}};
const shrinkMsgImg=f=>new Promise((res,rej)=>{if(!/^image\//.test(f.type))return rej(0);const u=URL.createObjectURL(f),img=new Image();
 img.onload=()=>{const k=Math.min(1,1280/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);let q=.85,d=c.toDataURL("image/jpeg",q);while(d.length>700000&&q>.4){q-=.1;d=c.toDataURL("image/jpeg",q)}res(d)};
 img.onerror=()=>{URL.revokeObjectURL(u);rej(0)};img.src=u});
const shrinkPoster=f=>new Promise((res,rej)=>{if(!/^image\//.test(f.type))return rej(0);const u=URL.createObjectURL(f),img=new Image();
 img.onload=()=>{URL.revokeObjectURL(u);
  // جودة أعلى للبوستر: أبعاد أكبر وتصغير على مراحل عشان النص يبقى واضح، مع حد لحجم المستند في قاعدة البيانات
  const draw=max=>{let w=img.naturalWidth,h=img.naturalHeight,src=img;const k=Math.min(1,max/Math.max(w,h)),tw=Math.round(w*k),th=Math.round(h*k);
   while(w/2>tw){const t=document.createElement("canvas");t.width=Math.round(w/2);t.height=Math.round(h/2);const tx=t.getContext("2d");tx.imageSmoothingQuality="high";tx.drawImage(src,0,0,t.width,t.height);src=t;w=t.width;h=t.height}
   const c=document.createElement("canvas");c.width=tw;c.height=th;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,tw,th);x.imageSmoothingQuality="high";x.drawImage(src,0,0,tw,th);return c};
  let d="";for(const max of [1800,1500,1200,1000]){const c=draw(max);let q=.92,t=c.toDataURL("image/webp",q);const ty=/^data:image\/webp/.test(t)?"image/webp":"image/jpeg";if(ty!=="image/webp")t=c.toDataURL(ty,q);
   while(t.length>900000&&q>.6){q-=.08;t=c.toDataURL(ty,q)}d=t;if(t.length<=900000)break}
  res(d)};
 img.onerror=()=>{URL.revokeObjectURL(u);rej(0)};img.src=u});
const shrinkLogo=f=>new Promise((res,rej)=>{if(!/^image\//.test(f.type))return rej(0);const u=URL.createObjectURL(f),img=new Image();
 img.onload=()=>{const k=Math.min(1,240/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(img.naturalWidth*k));c.height=Math.max(1,Math.round(img.naturalHeight*k));c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);let d=c.toDataURL("image/png");if(d.length>180000)d=c.toDataURL("image/webp",.9);res(d)};
 img.onerror=()=>{URL.revokeObjectURL(u);rej(0)};img.src=u});
const progForm=id=>{
 const r=id?rawById(id):{a:"prim",t:"camp",seat:20,left:20,p:0,inc:[]};
 $("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in" style="grid-column:1/-1"><h3>${id?"تعديل البرنامج":"برنامج جديد"}</h3><form class="fm g2" id="pf">
 <label class="full" for="fn">اسم البرنامج<input id="fn" required></label>
 <label for="fa">الفئة<select id="fa">${Object.keys(A).map(k=>`<option value="${k}">${A[k][0]}</option>`).join("")}</select></label>
 <label for="ft">المسار<select id="ft">${Object.keys(T).filter(k=>k!=="other"||r.t==="other").map(k=>`<option value="${k}">${T[k][0]}</option>`).join("")}<option value="__new">+ مسار جديد</option></select></label>
 <div class="full ntbox" id="ntBox" hidden><label for="ntN">اسم المسار الجديد (يظهر في الصفحة الرئيسية مع المسارات)<input id="ntN" placeholder="مثال: رحلات"></label><label for="ntL">شعار المسار (صورة، يفضّل بدون خلفية)<input id="ntL" type="file" accept="image/*"></label></div>
 <label for="fage">العمر (حسب الفئة)<input id="fage" readonly></label>
 <label for="fds">تاريخ البداية<input id="fds" type="date"></label>
 <label for="fdays">المدة (عدد الأيام)<input id="fdays" type="number" min="1" max="90" value="1" inputmode="numeric"></label>
 <label for="ft1">يبدأ الساعة (اختياري)<input id="ft1" type="time"></label>
 <label for="ft2">ينتهي الساعة (اختياري)<input id="ft2" type="time"></label>
 <p class="note full dprev" id="dprev"></p>
 <label for="floc">المكان<input id="floc"></label>
 <label for="fmap">رابط الخريطة (اختياري)<input id="fmap" dir="ltr" inputmode="url" placeholder="https://maps.app.goo.gl/..."></label>
 <label for="fpv" class="tkF">رسوم الزائرة (ر.س)<input id="fpv" type="number" min="1" inputmode="decimal"></label><label for="fps" class="tkF">رسوم البائعة (ر.س)<input id="fps" type="number" min="1" inputmode="decimal"></label><label for="fpa" class="tkF">رسوم البائعة المساعدة (ر.س)<input id="fpa" type="number" min="1" inputmode="decimal"></label>
 <label for="fp">السعر (ر.س)<input id="fp" type="number" min="0" inputmode="decimal"></label>
 <label for="fseat">عدد مقاعد البرنامج<input id="fseat" type="number" min="1"></label>
 <div class="full ntbox"><b style="font-size:14px">خصم التسجيل المبكر لأول عدد من الطلاب (اختياري)</b><div class="g3"><label for="feba">السعر المبكر (ر.س)<input id="feba" type="number" min="0" inputmode="decimal" placeholder="249"></label><label for="febp">أو نسبة %<input id="febp" type="number" min="0" max="100" inputmode="decimal" placeholder="50"></label><label for="febn">لأول كم طالب<input id="febn" type="number" min="0" inputmode="numeric" placeholder="15"></label></div><small class="note" style="text-align:start;margin:0">اكتب السعر المبكر أو النسبة (واحد منهم). ينطبق تلقائيًا على أول الطلاب المسجلين، وبعدهم يرجع السعر الطبيعي وينشطب على الشارة.</small></div>
 <div class="full ntbox"><b style="font-size:14px">كود خصم لهذا البرنامج (اختياري)</b><div class="g3"><label for="fcc">الكود<input id="fcc" dir="ltr" autocomplete="off" placeholder="KHAYYIM10"></label><label for="fcv">الخصم<input id="fcv" type="number" min="0" inputmode="decimal"></label><label for="fct">النوع<select id="fct"><option value="pct">نسبة %</option><option value="amt">مبلغ ر.س</option></select></label></div></div>
 <label for="ftg">شارة (اختياري)<input id="ftg" placeholder="جديد"></label>
 <label for="funit">وحدة السعر (اختياري)<input id="funit" placeholder="للفرد"></label>
 <label class="full" for="fx">الوصف<textarea id="fx" rows="3"></textarea></label>
 <label class="full" for="finc">يشمل البرنامج (كل بند في سطر)<textarea id="finc" rows="3"></textarea></label>
 <label class="full" for="fimgf">صورة الإعلان (اختياري · المقاس المناسب 1080×1920)<input id="fimgf" type="file" accept="image/*"></label>
 <div class="full imgprev" id="imgPrev"></div>
 <label class="ck full"><input type="checkbox" id="fend"> برنامج منتهٍ (يظهر كسابقة أعمال بدون حجز)</label>
 <label class="ck full"><input type="checkbox" id="fh"> إخفاء البرنامج من الموقع</label>
 <div class="msg no full" id="pmsg"></div>
 <button class="btn bl full" type="submit">حفظ البرنامج</button></form></div>`;
 const f={fn:"n",fa:"a",ft:"t",fage:"age",floc:"loc",fmap:"map",fp:"p",fseat:"seat",febp:"ebP",feba:"ebA",febn:"ebN",ftg:"tg",funit:"unit",fx:"x"};
 for(const k in f)$("#"+k).value=r[f[k]]??"";$("#fpv").value=r.pv||30;$("#fps").value=r.ps||70;$("#fpa").value=r.pa||30;
 const tkF=()=>$("#ft").value==="takiya"&&!(id&&r.base),tkV=()=>{const y=tkF();document.querySelectorAll(".tkF").forEach(x=>x.style.display=y?"":"none");["fp","fseat"].forEach(k=>$("#"+k).closest("label").style.display=y?"none":"");$("#feba").closest(".ntbox").style.display=y?"none":"";$("#fage").readOnly=!y};
 $("#finc").value=(r.inc||[]).join("\n");$("#fh").checked=!!r.hidden;$("#fend").checked=!!r.ended;
 if(r.ds){const s=String(r.ds);$("#fds").value=s.slice(0,4)+"-"+s.slice(4,6)+"-"+s.slice(6,8)}
 if(r.ds&&r.de){const a=ymd(r.ds),b=ymd(r.de);if(a&&b)$("#fdays").value=Math.max(1,Math.round((b-a)/864e5)+1)}
 const oldTime=String(r.len||"").includes("·")?String(r.len).split("·").slice(1).join("·").trim():"";
 {const m=oldTime.match(/^(\d{1,2}):(\d{2})\s*–\s*(\d{1,2}):(\d{2})\s*(صباحًا|مساءً)?$/);if(m){const pm=m[5]==="مساءً",h=x=>{x=+x;if(pm&&x<12)x+=12;return String(x).padStart(2,"0")};$("#ft1").value=h(m[1])+":"+m[2];$("#ft2").value=h(m[3])+":"+m[4]}}
 if(r.t==="takiya"){const m=oldTime.match(/^(\d{1,2}):(\d{2}) ([مص]) – (\d{1,2}):(\d{2}) ([مص])$/),h=(x,y)=>String(+x%12+(y==="م"?12:0)).padStart(2,"0");if(m){$("#ft1").value=h(m[1],m[3])+":"+m[2];$("#ft2").value=h(m[4],m[6])+":"+m[5]}}
 const timeTxt=()=>{const a=$("#ft1").value,b=$("#ft2").value;if(!a&&!b)return $("#ft1").dataset.touched?"":oldTime;const f=v=>{if(!v)return"";let[h,mi]=v.split(":").map(Number);const pm=h>=12;h=h%12||12;return{t:h+":"+String(mi).padStart(2,"0"),pm}};const x=f(a),y=f(b);
  if(x&&y)return x.pm===y.pm?`${x.t} – ${y.t} ${x.pm?"مساءً":"صباحًا"}`:`${x.t} ${x.pm?"م":"ص"} – ${y.t} ${y.pm?"م":"ص"}`;const z=x||y;return (x?"من ":"حتى ")+z.t+" "+(z.pm?"مساءً":"صباحًا")};
 const cc=CODES.find(c=>id&&c.pid===String(id));if(cc){$("#fcc").value=cc.code;$("#fcv").value=cc.val;$("#fct").value=cc.type}
 let newImg=null;const showImg=src=>{$("#imgPrev").innerHTML=src?`<img src="${esc(src)}" alt=""><button type="button" class="mini del" id="imgDel">حذف الصورة</button>`:""};showImg(r.img||"");
 $("#imgPrev").addEventListener("click",e=>{if(e.target.id==="imgDel"){newImg="";$("#fimgf").value="";showImg("")}});
 $("#fimgf").onchange=async()=>{const f=$("#fimgf").files[0];if(!f)return;$("#pmsg").textContent="جارٍ تجهيز الصورة…";try{newImg=await shrinkPoster(f);showImg(newImg);$("#pmsg").textContent=""}catch(e){$("#pmsg").textContent="تعذّرت قراءة الصورة"}};
 const prev=()=>{const w=when($("#fds").value,$("#fdays").value,timeTxt());$("#dprev").innerHTML=w?`الموعد: <b>${esc(w.d)}</b><br>المدة: <b>${esc(w.len)}</b> · ينتهي ${esc(w.endTxt)}`:"اختر تاريخ البداية وعدد الأيام"};
 ["fds","fdays","ft1","ft2"].forEach(k=>$("#"+k).addEventListener("input",()=>{if(k[1]==="t")$("#ft1").dataset.touched=1;prev()}));prev();
 $("#modal").classList.add("on");$("#ov").classList.add("on");$("#mx").onclick=closeAll;
 if(!T[r.t]||(r.t==="other"&&!id))$("#ft").value=Object.keys(T)[0];
 $("#ft").onchange=()=>{$("#ntBox").hidden=$("#ft").value!=="__new"};
 const ageOf=k=>String(A[k]?A[k][1]:"").replace(/\s*(سنة|سنوات)$/,"");$("#fa").onchange=()=>{tkV();$("#fage").value=tkF()?(id&&r.t==="takiya"&&/\d/.test(r.age||"")?r.age:"10 سنوات فأكثر"):tAge($("#ft").value)||ageOf($("#fa").value)};$("#fa").onchange();$("#ft").addEventListener("change",$("#fa").onchange);
 $("#pf").onsubmit=async e=>{e.preventDefault();
  const o={};for(const k in f)o[f[k]]=$("#"+k).value.trim();
  if(!o.n){$("#pmsg").textContent="اكتب اسم البرنامج";return}
  if(o.map&&!clean({map:o.map}).map){$("#pmsg").textContent="رابط الخريطة لازم يكون من خرائط قوقل";return}
  if(o.t==="__new"){const nn=$("#ntN").value.trim();if(!nn){$("#pmsg").textContent="اكتب اسم المسار الجديد";return}
   const lf=$("#ntL").files[0];let logo="";if(lf){try{logo=await shrinkLogo(lf)}catch(err){$("#pmsg").textContent="تعذّرت قراءة صورة الشعار";return}}
   const k="nt"+Date.now().toString(36),list=[...XT,{k,n:nn.slice(0,40),logo}];
   if(live){try{await db.doc("settings/types").set({list})}catch(err){$("#pmsg").textContent="تعذّر حفظ المسار الجديد، تأكد من صلاحياتك.";return}}
   applyTypes(list);o.t=k}
  ["p","seat","ebP","ebA","ebN"].forEach(k=>o[k]=num(o[k]));if(o.ebA&&o.ebA>=o.p){$("#pmsg").textContent="السعر المبكر لازم يكون أقل من السعر الأساسي";return}if(!(o.ebA>0))o.ebA=0;if(o.ebA)o.ebP=0;o.ebP=Math.min(100,Math.max(0,o.ebP));o.ebN=Math.max(0,Math.round(o.ebN));if((!o.ebP&&!o.ebA)||!o.ebN){o.ebP=0;o.ebA=0;o.ebN=0}if(o.seat<1)o.seat=1;o.o=0;
  o.left=id?Math.max(0,Math.min(o.seat,num(r.left)+o.seat-num(r.seat))):o.seat;
  if(tkF()){o.pv=num($("#fpv").value);o.ps=num($("#fps").value);o.pa=num($("#fpa").value);if(!(o.pv>0&&o.ps>0&&o.pa>0)){$("#pmsg").textContent="اكتب رسوم الزائرة والبائعة والمساعدة";return}o.p=o.pv;o.seat=TKN;o.left=TKN-(id?Math.max(0,num(r.seat)-num(r.left)):0);o.ebP=o.ebA=o.ebN=0}
  if(r.tm)o.tm=r.tm;
  o.img=newImg===null?(r.img||""):newImg;
  const ccode=$("#fcc").value.trim().toUpperCase(),cval=num($("#fcv").value);
  if(ccode&&!(cval>0)){$("#pmsg").textContent="اكتب قيمة الخصم للكود";return}
  if(ccode&&CODES.some(c=>c.code===ccode&&c.pid!==String(id||""))&&!(id&&CODES.some(c=>c.code===ccode&&c.pid===String(id)))){$("#pmsg").textContent="هذا الكود مستخدم، اختر كود ثاني";return}
  o.ds=num(($("#fds").value||"").replace(/-/g,""));o.t1=/^\d{2}:\d{2}$/.test($("#ft1").value)?$("#ft1").value:"";{const w=when($("#fds").value,$("#fdays").value,timeTxt());if(!w){$("#pmsg").textContent="اختر تاريخ البداية وعدد الأيام";return}o.de=w.de;o.d=w.d;o.len=w.len}o.inc=$("#finc").value.split("\n").map(s=>s.trim()).filter(Boolean);o.hidden=$("#fh").checked;o.ended=$("#fend").checked;o.base=!!(id&&r.base);
  const pid=id||"p"+Date.now().toString(36);
  const nc=(()=>{const others=CODES.filter(c=>c.pid!==pid);return ccode?[...others,cleanCode({code:ccode,type:$("#fct").value,val:cval,pid})]:others})();
  if(!live){CODES=nc;const i=RAW.findIndex(x=>x.id===pid);const next={...o,id:pid};if(i>=0)RAW[i]=next;else RAW.push(next);setPrograms(RAW);closeAll();toast("وضع العرض: لم يُحفظ");return}
  try{await db.doc("programs/"+pid).set(o);
   if(JSON.stringify(nc)!==JSON.stringify(CODES))await writeCodes(nc);
   closeAll();toast("تم حفظ البرنامج ✓")}catch(err){$("#pmsg").textContent="تعذّر الحفظ، تأكد من صلاحياتك."}
 };
};
$("#admin").addEventListener("click",async e=>{
 const t=e.target.closest("button,a");if(!t)return;
 if(t.dataset.tab){tab=t.dataset.tab;drawAdmin();return}
 if(t.dataset.readyp){t.disabled=true;try{const d=db.doc("programs/"+READYP.id);if(!(await d.get()).exists)await d.set(READYP.o);toast("تمت إضافة البرنامج ✓");setTimeout(()=>{if(tab==="programs")drawAdmin()},600)}catch(err){t.disabled=false;toast("تعذّرت الإضافة، تأكد من دخولك بحساب الإدارة")}return}
 if(t.dataset.tkok){t.disabled=true;tkAccept(t.dataset.doc,t.dataset.tkok).then(()=>t.disabled=false);return}
 if(t.dataset.tkl){tkLists(t.dataset.tkl);return}
 if(t.dataset.tkm){tkMsgs(t.dataset.tkm);return}
 if(t.dataset.st){setStatus(t.dataset.doc,+t.dataset.i,t.dataset.st);return}
 if(t.dataset.tocr!==undefined){if(!t.dataset.arm){t.dataset.arm=1;t.textContent="يُلغى الحجز وتصير رسومه رصيد للطالب، متأكد؟";return}toCredit(t.dataset.tocr,+t.dataset.i);return}
 if(t.dataset.rcpt){$("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in" style="grid-column:1/-1"><h3>إيصال التحويل · <span dir="ltr">${esc(t.dataset.rref)}</span></h3><div id="rbox" class="note">جارٍ التحميل…</div></div>`;$("#modal").classList.add("on");$("#ov").classList.add("on");$("#mx").onclick=closeAll;
  try{if(!live)throw 0;const s=await db.doc("receipts/"+t.dataset.rcpt+"_"+t.dataset.rref).get();const d=s.exists?String(s.data().img||""):"";if(/^data:image\/(jpeg|png|webp);base64,/.test(d)){const im=document.createElement("img");im.src=d;im.alt="إيصال التحويل";im.style.cssText="width:100%;border-radius:12px;border:1px solid var(--line)";$("#rbox").replaceWith(im)}else $("#rbox").textContent="الإيصال غير متاح."}catch(e){$("#rbox").textContent="تعذّر تحميل الإيصال."}return}
 if(t.dataset.delb!==undefined){if(t.dataset.arm){delBooking(t.dataset.delb,+t.dataset.i)}else{t.dataset.arm=1;t.textContent="تأكيد الحذف؟"}return}
 if(t.dataset.sum){progSum(t.dataset.sum);return}
 if(t.dataset.edit){progForm(t.dataset.edit);return}
 if(t.id==="newP"){progForm(null);return}
 if(t.dataset.hide){const r=rawById(t.dataset.hide);if(!live){r.hidden=!r.hidden;setPrograms(RAW);return}try{await db.doc("programs/"+r.id).update({hidden:!r.hidden})}catch(err){toast("تعذّر التحديث")}return}
 if(t.dataset.delp&&SVD[t.dataset.delp]&&t.dataset.arm)svDel(SVD[t.dataset.delp]).catch(()=>{});
 if(t.dataset.delp){if(!t.dataset.arm){t.dataset.arm=1;t.textContent="تأكيد الحذف؟";return}if(!live){RAW=RAW.filter(x=>x.id!==t.dataset.delp);setPrograms(RAW);return}try{await db.doc("programs/"+t.dataset.delp).delete()}catch(err){toast("تعذّر الحذف")}return}
 if(t.id==="csv"){const rows=[["رقم الحجز","التاريخ","الوقت","ولي الأمر","الجوال","البرامج","المشاركون","الإجمالي","طريقة الدفع","الحالة"],...allB().map(b=>[b.ref,day(b.at),b.imported?"":clock(b.at),b.name,b.phone,(b.lines||[]).map(l=>l.n+" x"+l.count).join(" | "),b.count,b.total,payTxt(b),(ST[b.status]||ST.new)[0]])];copy(rows.map(r=>r.map(c=>String(c??"").replace(/[\t\n]/g," ")).join("\t")).join("\n"));return}
 if(t.id==="clrDemo"){if(!t.dataset.arm){t.dataset.arm=1;t.textContent="تأكيد حذف البيانات التجريبية؟";return}if(!live){delete BK.demo;drawAdmin();return}try{await db.doc("bookings/demo").delete()}catch(err){toast("تعذّر الحذف")}return}
 if(t.id==="saveSet"||t.id==="saveMsg"){writeSet();return}
 if(t.dataset.mdef){const el=$("#m_"+t.dataset.mdef);if(el)el.value=DEF_MSG[t.dataset.mdef];return}
 if(t.id==="addCode"){const c=cleanCode({code:$("#cCode").value,type:$("#cType").value,val:$("#cVal").value});
  if(!c.code){$("#cErr").textContent="اكتب الكود";return}if(!(c.val>0)){$("#cErr").textContent="اكتب قيمة الخصم";return}if(c.type==="pct"&&c.val>100){$("#cErr").textContent="النسبة لا تزيد عن 100%";return}
  if(CODES.some(x=>x.code===c.code)){$("#cErr").textContent="الكود موجود مسبقًا";return}writeCodes([...CODES,c]);return}
 if(t.dataset.ctog!==undefined){const i=+t.dataset.ctog;writeCodes(CODES.map((c,j)=>j===i?{...c,on:!c.on}:c));return}
 if(t.dataset.cdel!==undefined){if(!t.dataset.arm){t.dataset.arm=1;t.textContent="تأكيد الحذف؟";return}const i=+t.dataset.cdel;writeCodes(CODES.filter((_,j)=>j!==i));return}
 if(t.id==="cpMsg"){const p=rawById(annP)||RAW[0];if(p)copy(fill(SET.announce,{"الاسم":"","البرنامج":p.n,"الفئة":A[p.a]?A[p.a][0]:"","العمر":p.age,"الموعد":p.d,"السعر":sar(p.p)}));return}
 if(t.id==="cpNums"){copy(recips().map(r=>"+"+r[0]).join("\n"));return}
 if(t.id==="bcTest"){bcAct("test",t);return}
 if(t.dataset.bc){bcAct(t.dataset.bc,t);return}
 if(t.dataset.sent!==undefined)t.classList.add("done");
});
$("#admin").addEventListener("click",e=>{const r=e.target.closest("[data-stu]");if(r)stuCard(r.dataset.stu)});
$("#admin").addEventListener("change",e=>{if(e.target.id==="bcI"){const f=e.target.files[0];bcFile=f||null;bcEdited();const pv=$("#bcP");if(pv)pv.innerHTML=f?`<img src="${URL.createObjectURL(f)}" alt="">`:""}});
$("#admin").addEventListener("input",e=>{if(e.target.id==="sq"){sq=e.target.value;drawAdmin();const i=$("#sq");if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}if(e.target.id==="bq"){bq=e.target.value.trim();drawAdmin()}});
$("#admin").addEventListener("change",e=>{const id=e.target.id;if(id==="bs"){bs=e.target.value;drawAdmin()}if(id==="bp"){bp=e.target.value;drawAdmin()}if(id==="annP"){annP=e.target.value;drawAdmin()}});

/* ===== parent rating of past programs ===== */
const checkRate=()=>{
 if(HASHQ||!live||!uid||!myrLoaded||!mineLoaded||document.body.classList.contains("adm")||$("#modal").classList.contains("on")||$("#drawer").classList.contains("on"))return;
 const seen=new Set();
 for(const b of mine){if(b.status!=="accepted")continue;for(const l of b.lines||[]){const p=byId(l.pid);if(!p||!p.ended||MYR[p.id]||rateSkip.includes(p.id)||seen.has(p.id))continue;seen.add(p.id);return openRate(p)}}
};
const openRate=p=>{
 let s=0;
 $("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in" style="grid-column:1/-1;text-align:center;align-items:center"><h3>كيف كانت تجربتكم؟</h3><p style="margin:0">شاركتم معنا في <b>${p.n}</b>، قيّموا البرنامج من 5 نجوم.</p>
 <div class="rstars" role="radiogroup" aria-label="التقييم">${[1,2,3,4,5].map(i=>`<button type="button" data-rs="${i}" aria-label="${i} من 5">★</button>`).join("")}</div>
 <div class="msg" id="rmsg"></div><label class="rnote" for="rnote">ملاحظاتكم (اختياري)<textarea id="rnote" rows="3" maxlength="500" placeholder="اكتبوا رأيكم أو اقتراحاتكم عن البرنامج"></textarea></label><button class="btn bl" id="rsend" disabled>إرسال التقييم</button><button class="btn ln" id="rlater" type="button">لاحقًا</button></div>`;
 $("#modal").classList.add("on");$("#ov").classList.add("on");
 const later=()=>{rateSkip.push(p.id);closeAll();setTimeout(checkRate,400)};
 $("#mx").onclick=later;$("#rlater").onclick=later;
 $("#mbox").querySelectorAll("[data-rs]").forEach(b=>b.onclick=()=>{s=+b.dataset.rs;$("#mbox").querySelectorAll("[data-rs]").forEach(x=>x.classList.toggle("on",+x.dataset.rs<=s));$("#rsend").disabled=false;$("#rmsg").textContent=["","ضعيف","مقبول","جيد","جيد جدًا","ممتاز"][s]});
 $("#rsend").onclick=async()=>{if(!s)return;$("#rsend").disabled=true;try{const next={...MYR,[p.id]:{s,at:Date.now()}};await db.doc("ratings/"+uid).set({r:next});MYR=next;
  const note=($("#rnote").value||"").trim().slice(0,500);if(note){try{const items=mine.map(b=>(b.lines||[]).some(l=>String(l.pid)===String(p.id))?{...b,rnote:note}:b);await db.doc("bookings/"+uid).set({items},{merge:true});mine=items}catch(e){}}closeAll();toast("شكرًا لتقييمكم ⭐");setTimeout(checkRate,600)}catch(e){$("#rsend").disabled=false;$("#rmsg").textContent="تعذّر حفظ التقييم، حاول مرة أخرى."}};
};

/* ===== روابط الواتساب: إرفاق الإيصال #pay-NF-12345 والتقييم #rate-<برنامج> ===== */
let HASHQ=null;
let bkLoaded=false;
const checkHash=()=>{let h="";try{h=decodeURIComponent(location.hash||"")}catch(e){}const m=/^#(pay|rate)-(.{1,60}?)(?:~([0-9a-f]{64}))?$/.exec(h);if(m)HASHQ={k:m[1],v:m[2].trim(),h:m[3]||""};
 if(!HASHQ||!live||!mineLoaded||(isAdmin&&!bkLoaded))return;const q=HASHQ;HASHQ=null;try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
 const go=()=>q.k==="pay"?openPay(q.v):openRateLink(q.v);
 const has=q.k==="pay"?mine.some(b=>b.ref===q.v):mine.some(b=>(b.lines||[]).some(l=>String(l.pid)===q.v));
 // الرابط المرسل لولي الأمر فيه بصمة حجزه: يدخل على حجوزاته مباشرة من أي متصفح بدون كتابة بيانات
 if(!has&&!isAdmin&&q.h&&window.NAFES_FB&&NAFES_FB.linkByHash){NAFES_FB.linkByHash(q.h).then(o=>o?useOwner(o):null).then(go).catch(go);return}
 go()};
const useOwner=async o=>{uid=o;MYR=RRAW[o]||{};subCred();const s=await db.doc("bookings/"+o).get();mine=s.exists&&Array.isArray(s.data().items)?s.data().items:[];subMine()};
const mbox=html=>{closeAll();$("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in" style="grid-column:1/-1">${html}</div>`;$("#modal").classList.add("on");$("#ov").classList.add("on");$("#mx").onclick=closeAll};
// إذا فتح الرابط من جهاز ثاني: يكتب اسم الطالب الثلاثي وجواله ونربطه بحسابه
const askLink=(title,retry)=>{mbox(`<h3>${title}</h3><p style="margin:0">عشان نوصل لتسجيلكم، اكتبوا اسم المشارك ورقم الجوال اللي سجلتوا فيه.</p><form class="fm" onsubmit="return false"><label for="lkN">اسم المشارك<input id="lkN" autocomplete="off"></label><label for="lkP">رقم الجوال<input id="lkP" inputmode="tel" dir="ltr" style="text-align:right" placeholder="05xxxxxxxx"></label><div class="msg no" id="lkM"></div><button class="btn bl" id="lkB" type="button">متابعة</button></form>`);
 $("#lkB").onclick=async()=>{const b=$("#lkB"),n=$("#lkN").value.trim(),ph=$("#lkP").value;if(n.split(/\s+/).length<2||!/^\d{10,15}$/.test(intl(ph))){$("#lkM").textContent="اكتب الاسم ورقم الجوال صح";return}
  b.disabled=true;try{const o=(await NAFES_FB.linkByHash(await stuHash(n,ph)))||(await NAFES_FB.linkByHash(await phHash(ph)));if(!o){b.disabled=false;$("#lkM").textContent="ما لقينا تسجيل بهذا الاسم والرقم. تأكد منها أو تواصل معنا على واتساب.";return}
   await useOwner(o);retry()}catch(e){b.disabled=false;$("#lkM").textContent="تعذّر الربط، حاول مرة ثانية."}}};
const openPay=ref=>{if(mine.some(x=>x.ref===ref))return showMine(ref);
 if(isAdmin){tab="bookings";bq=ref;bs="all";if(location.hash!=="#admin")location.hash="#admin";else route();return}   // جهاز الإدارة: يفتح الحجز في لوحة التحكم
 askLink("إرفاق إيصال التحويل",()=>showMine(ref))};
const rateBar=()=>{const el=$("#rateBar");if(!el)return;if(isAdmin){el.hidden=true;return}const lim=+String(rKey(Date.now()-90*864e5));
 const p=null;void lim;
 if(!p||MYR[p.id]||L("nf_rbx","")===p.id){el.hidden=true;return}
 el.innerHTML=`<span>★ شاركت في «${p.n}»؟ يهمنا رأيك</span><button class="btn bl" type="button" data-rb="${esc(p.id)}">قيّم البرنامج</button><button class="x" type="button" aria-label="إخفاء" data-rbx="${esc(p.id)}">✕</button>`;el.hidden=false};
document.addEventListener("click",e=>{const t=e.target.closest("[data-rb],[data-rbx]");if(!t)return;if(t.dataset.rbx){S("nf_rbx",t.dataset.rbx);$("#rateBar").hidden=true;return}openRateLink(t.dataset.rb)});
const openRateLink=pid=>{const p=byId(pid);if(!p)return;const mineHas=mine.some(b=>!OFF(b.status)&&(b.lines||[]).some(l=>String(l.pid)===String(pid)));
 if(!mineHas)return askLink("تقييم "+p.n,()=>openRateLink(pid));
 if(MYR[p.id])return mbox(`<h3>شكرًا لكم 🌟</h3><p>قيّمتوا برنامج ${p.n} من قبل، نقدّر رأيكم.</p>`);openRate(p)};

/* ===== finance (admin) ===== */
let FIN=[],ASSETS=null,DL=null,ff={from:"",to:"",pid:"all",mode:"all",y:new Date().getFullYear(),m:new Date().getMonth()+1};
const EXPC=["أدوات ومستلزمات","تغذية وضيافة","مكان وإيجار","أجور ومكافآت","نقل ومواصلات","تسويق وتصميم","جوائز وهدايا","أخرى"];
const OPC=["رواتب","إيجار مقر","اشتراكات وأنظمة","تسويق عام","رسوم حكومية","صيانة","أخرى"];
const INC=["رعاية","تسجيل خارج الموقع","مبيعات","دعم","أخرى"];
const isoD=n=>{const s=String(n||"");return /^\d{4}-\d{2}-\d{2}$/.test(s)?s:""};
const dayISO=ts=>{const d=new Date(num(ts));return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const todayISO=()=>dayISO(Date.now());
const inPer=d=>(!ff.from||d>=ff.from)&&(!ff.to||d<=ff.to);
const pName=pid=>pid==="op"?"مصاريف تشغيلية":pid==="gen"?"إيرادات عامة":((P.find(p=>p.id===pid)||{}).n)||((FIN.find(e=>e.pid===pid&&e.pn)||{}).pn&&esc(FIN.find(e=>e.pid===pid&&e.pn).pn))||"برنامج محذوف";
const finCalc=()=>{
 const rows={},row=pid=>rows[pid]=rows[pid]||{pid,book:0,inc:0,exp:0,cats:{}};
 for(const b of allB()){if(b.status!=="accepted"||b.sample||!inPer(dayISO(b.at)))continue;const ls=b.lines||[],tot=ls.reduce((s,l)=>s+num(l.price)*num(l.count),0);if(!tot)continue;
  for(const l of ls){if(ff.pid!=="all"&&l.pid!==ff.pid)continue;row(String(l.pid)).book+=num(b.total)*num(l.price)*num(l.count)/tot}}
 const op={total:0,cats:{}},gen={total:0};
 for(const e of FIN){if(!inPer(isoD(e.date)))continue;const a=num(e.amt);
  if(e.pid==="op"){if(ff.pid!=="all")continue;if(e.kind==="exp"){op.total+=a;op.cats[e.cat]=(op.cats[e.cat]||0)+a}continue}
  if(e.pid==="gen"){if(ff.pid==="all"&&e.kind==="inc")gen.total+=a;continue}
  if(ff.pid!=="all"&&e.pid!==ff.pid)continue;const r=row(e.pid);
  if(e.kind==="inc")r.inc+=a;else{r.exp+=a;r.cats[e.cat]=(r.cats[e.cat]||0)+a}}
 const list=Object.values(rows).sort((a,b)=>(b.book+b.inc)-(a.book+a.inc));
 const rev=list.reduce((s,r)=>s+r.book+r.inc,0)+gen.total,pexp=list.reduce((s,r)=>s+r.exp,0);
 return{list,op,gen,rev,pexp,net:rev-pexp-op.total,pnet:rev-gen.total-pexp};
};
const GM=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const setPer=()=>{const p2=n=>String(n).padStart(2,"0");if(ff.mode==="year"){ff.from=ff.y+"-01-01";ff.to=ff.y+"-12-31"}else if(ff.mode==="month"){const last=new Date(ff.y,ff.m,0).getDate();ff.from=ff.y+"-"+p2(ff.m)+"-01";ff.to=ff.y+"-"+p2(ff.m)+"-"+p2(last)}else{ff.from="";ff.to=""}};
const finYears=()=>{const ys=new Set([new Date().getFullYear()]);FIN.forEach(e=>{const y=+String(isoD(e.date)).slice(0,4);if(y>2000)ys.add(y)});allB().forEach(b=>{const y=new Date(num(b.at)).getFullYear();if(y>2000)ys.add(y)});return [...ys].sort((a,b)=>b-a)};
const perLabel=()=>ff.mode==="year"?"سنة "+ff.y:ff.mode==="month"?"شهر "+GM[ff.m-1]+" "+ff.y:"عام (كل الفترات)";
const drawFin=()=>{
 const c=finCalc(),pl=[...P].sort((a,b)=>b.ds-a.ds);
 const ents=FIN.filter(e=>inPer(isoD(e.date))&&(ff.pid==="all"||e.pid===ff.pid)).sort((a,b)=>String(b.date).localeCompare(String(a.date))||num(b.at)-num(a.at));
 return `<div class="tools"><button class="btn bl" data-fin="exp">+ مصروف / فاتورة</button><button class="btn ln" data-fin="inc">+ إيراد</button><button class="btn" data-fin="stmt">القائمة المالية</button></div>
 <div class="tools fl-row"><label class="fl">الفترة<select id="ffMode"><option value="all" ${ff.mode==="all"?"selected":""}>عام</option><option value="year" ${ff.mode==="year"?"selected":""}>سنة</option><option value="month" ${ff.mode==="month"?"selected":""}>شهر</option></select></label>${ff.mode!=="all"?`<label class="fl">السنة<select id="ffY">${finYears().map(y=>`<option value="${y}" ${+ff.y===y?"selected":""}>${y}</option>`).join("")}</select></label>`:""}${ff.mode==="month"?`<label class="fl">الشهر<select id="ffM">${GM.map((n,i)=>`<option value="${i+1}" ${+ff.m===i+1?"selected":""}>${n}</option>`).join("")}</select></label>`:""}
 <label class="fl">البرنامج<select id="ffP"><option value="all">كل البرامج</option>${pl.map(p=>`<option value="${p.id}" ${ff.pid===p.id?"selected":""}>${p.n}</option>`).join("")}</select></label>
 ${ff.from||ff.to||ff.pid!=="all"?`<button class="btn ln" data-fin="clr">مسح الفلتر</button>`:""}</div>
 <div class="kpis"><div class="kpi"><span>إجمالي الإيرادات</span><b style="color:var(--mint)">${sar(c.rev)}</b></div><div class="kpi"><span>مصروفات البرامج</span><b style="color:var(--coral)">${sar(c.pexp)}</b></div>${ff.pid==="all"?`<div class="kpi"><span>المصاريف التشغيلية</span><b style="color:var(--coral)">${sar(c.op.total)}</b></div>`:""}<div class="kpi"><span>${ff.pid==="all"?"صافي الربح":"صافي البرنامج"}</span><b style="color:${c.net<0?"var(--coral)":"var(--blue)"}">${sar(c.net)}</b></div></div>
 <div class="panel"><h3>البرامج: الإيرادات والمصروفات والصافي</h3>${c.list.length?`<div class="scroll"><table class="stack ftab"><thead><tr><th>البرنامج</th><th>إيرادات الحجوزات</th><th>إيرادات أخرى</th><th>المصروفات</th><th>الصافي</th></tr></thead><tbody>
 ${c.list.map(r=>{const n=r.book+r.inc-r.exp;return `<tr><td data-l="البرنامج">${pName(r.pid)}</td><td data-l="إيرادات الحجوزات" class="nw">${sar(r.book)}</td><td data-l="إيرادات أخرى" class="nw">${sar(r.inc)}</td><td data-l="المصروفات" class="nw">${sar(r.exp)}</td><td data-l="الصافي" class="nw"><b style="color:${n<0?"var(--coral)":"var(--mint)"}">${sar(n)}</b></td></tr>`}).join("")}
 <tr class="tot"><td data-l="">مجموع البرامج</td><td data-l="إيرادات الحجوزات" class="nw">${sar(c.list.reduce((s,r)=>s+r.book,0))}</td><td data-l="إيرادات أخرى" class="nw">${sar(c.list.reduce((s,r)=>s+r.inc,0))}</td><td data-l="المصروفات" class="nw">${sar(c.pexp)}</td><td data-l="الصافي" class="nw"><b>${sar(c.pnet)}</b></td></tr>
 ${ff.pid==="all"?`${c.gen.total?`<tr><td data-l="">إيرادات عامة</td><td></td><td data-l="المبلغ" class="nw">${sar(c.gen.total)}</td><td></td><td class="nw" data-l="الأثر">+ ${sar(c.gen.total)}</td></tr>`:""}<tr><td data-l="">المصاريف التشغيلية</td><td></td><td></td><td data-l="المصروفات" class="nw">${sar(c.op.total)}</td><td class="nw" data-l="الأثر">− ${sar(c.op.total)}</td></tr><tr class="tot"><td data-l="">صافي الربح</td><td></td><td></td><td></td><td data-l="الصافي" class="nw"><b style="color:${c.net<0?"var(--coral)":"var(--blue)"}">${sar(c.net)}</b></td></tr>`:""}
 </tbody></table></div>`:`<p class="note" style="text-align:start">لا توجد حركات مالية في هذه الفترة.</p>`}
 <p class="note" style="text-align:start">إيرادات الحجوزات تُحسب تلقائيًا من الحجوزات المؤكدة في الموقع بعد الخصم. أضف أي إيراد آخر (تسجيل خارج الموقع، رعاية…) من زر «+ إيراد».</p></div>
 <div class="panel"><h3>الحركات والفواتير (${ents.length})</h3>${ents.length?`<div class="scroll"><table class="stack"><thead><tr><th>التاريخ</th><th>النوع</th><th>البرنامج</th><th>البند</th><th>المبلغ</th><th>الفاتورة</th><th></th></tr></thead><tbody>${ents.map(e=>`<tr><td data-l="التاريخ" class="nw">${esc(e.date)}</td><td data-l="النوع">${e.kind==="inc"?'<span class="pill" style="--c:#2f8a50">إيراد</span>':'<span class="pill" style="--c:#d4483a">مصروف</span>'}</td><td data-l="البرنامج">${pName(e.pid)}</td><td data-l="البند">${esc(e.cat)}${e.vendor?`<small>${esc(e.vendor)}</small>`:""}${e.note?`<small>${esc(e.note)}</small>`:""}</td><td data-l="المبلغ" class="nw"><b>${sar(e.amt)}</b></td><td data-l="الفاتورة">${e.inv?`<small dir="ltr">#${esc(e.inv)}</small>`:""}${e.file&&(e.file.id||e.file.url)?`<button class="mini" type="button" data-fview="${esc(e.id)}">عرض الفاتورة</button>`:""}</td><td data-l=""><div class="acts"><button class="mini" data-fedit="${esc(e.id)}">تعديل</button><button class="mini del" data-fdel="${esc(e.id)}">حذف</button></div></td></tr>`).join("")}</tbody></table></div>`:`<p class="note" style="text-align:start">لا توجد حركات بعد. ابدأ بإضافة مصروف أو فاتورة.</p>`}</div>`;
};
const finForm=(kind,id)=>{
 const e=id?FIN.find(x=>x.id===id):null;kind=e?e.kind:kind;const exp=kind==="exp";const pl=[...P].sort((a,b)=>b.ds-a.ds);
 const pid0=e?e.pid:(ff.pid!=="all"?ff.pid:(exp?(pl[0]||{}).id||"op":(pl[0]||{}).id||"gen"));
 $("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in" style="grid-column:1/-1"><h3>${e?"تعديل":"إضافة"} ${exp?"مصروف / فاتورة":"إيراد"}</h3><form class="fm g2" id="ef" onsubmit="return false">
 <label class="full" for="eP">${exp?"على":"لصالح"}<select id="eP">${pl.map(p=>`<option value="${p.id}">${p.n}</option>`).join("")}<option value="${exp?"op":"gen"}">${exp?"مصاريف تشغيلية (عامة للمؤسسة)":"إيرادات عامة (ليست لبرنامج)"}</option></select></label>
 <label for="eC">البند<select id="eC"></select></label>
 <label for="eA">المبلغ (ر.س)<input id="eA" type="number" min="0" step="0.01" inputmode="decimal"></label>
 <label for="eD">التاريخ<input id="eD" type="date"></label>
 <label for="eV">${exp?"المورد / الجهة":"المصدر"} (اختياري)<input id="eV"></label>
 ${exp?`<label for="eI">رقم الفاتورة (اختياري)<input id="eI" dir="ltr"></label>`:""}
 <label class="full" for="eN">ملاحظات (اختياري)<textarea id="eN" rows="2"></textarea></label>
 ${ASSETS?`<label class="full" for="eF">${exp?"صورة الفاتورة":"مرفق"} (${window.fbAuth?"صورة":"صورة أو PDF"}، اختياري)<input id="eF" type="file" accept="${window.fbAuth?"image/*":"image/*,application/pdf"}"></label>${e&&e.file&&e.file.id?`<p class="note full" style="margin:0;text-align:start">يوجد مرفق محفوظ: ${esc(e.file.name||"ملف")}. اختر ملفًا جديدًا لاستبداله.</p>`:""}`:""}
 <div class="msg no full" id="eErr"></div><button class="btn bl full" id="eSave" type="button">حفظ</button></form></div>`;
 const setCats=()=>{const p=$("#eP").value,list=exp?(p==="op"?OPC:EXPC):INC;$("#eC").innerHTML=list.map(x=>`<option>${x}</option>`).join("");if(e&&list.includes(e.cat))$("#eC").value=e.cat};
 $("#eP").value=pid0;if($("#eP").value!==pid0)$("#eP").selectedIndex=0;setCats();$("#eP").onchange=setCats;
 $("#eA").value=e?num(e.amt):"";$("#eD").value=e?isoD(e.date):todayISO();$("#eV").value=e?e.vendor||"":"";if($("#eI"))$("#eI").value=e?e.inv||"":"";$("#eN").value=e?e.note||"":"";
 $("#modal").classList.add("on");$("#ov").classList.add("on");$("#mx").onclick=closeAll;
 $("#eSave").onclick=async()=>{
  const amt=Math.round(num($("#eA").value)*100)/100,date=isoD($("#eD").value);
  if(!(amt>0)){$("#eErr").textContent="اكتب المبلغ";return}if(!date){$("#eErr").textContent="اختر التاريخ";return}
  const pid=$("#eP").value,o={kind,pid,pn:pid==="op"||pid==="gen"?"":String((rawById(pid)||{}).n||""),cat:$("#eC").value,amt,date,vendor:$("#eV").value.trim().slice(0,120),inv:$("#eI")?$("#eI").value.trim().slice(0,60):"",note:$("#eN").value.trim().slice(0,400),file:e&&e.file?e.file:null,at:e?num(e.at):Date.now()};
  const btn=$("#eSave");btn.disabled=true;btn.textContent="جارٍ الحفظ…";
  try{const f=$("#eF")&&$("#eF").files[0];if(f){if(f.size>20*1024*1024)throw{msg:"حجم الملف أكبر من 20 ميجا"};const up=await ASSETS.upload(f);o.file={id:up.id||"",url:up.id?"":String(up.url||""),name:f.name.slice(0,120)}}
   if(!live){const i=FIN.findIndex(x=>x.id===id);const n={...o,id:id||"f"+Date.now()};if(i>=0)FIN[i]=n;else FIN.push(n);closeAll();drawAdmin();toast("وضع العرض: لم يُحفظ");return}
   await db.doc("finance/"+(id||"f"+Date.now().toString(36)+Math.random().toString(36).slice(2,6))).set(o);closeAll();toast("تم الحفظ ✓")}
  catch(err){btn.disabled=false;btn.textContent="حفظ";$("#eErr").textContent=err&&err.msg?err.msg:"تعذّر الحفظ، حاول مرة أخرى."}
 };
};
const stmtData=()=>{
 const c=finCalc(),L=[];const ecat={};c.list.forEach(r=>{for(const k in r.cats)ecat[k]=(ecat[k]||0)+r.cats[k]});
 return{c,ecat};
};
const stmtInner=()=>{
 const{c,ecat}=stmtData(),R=(l,v,cls="")=>`<tr class="${cls}"><td>${l}</td><td class="v">${sar(v)}</td></tr>`;
 const title=ff.pid==="all"?"قائمة الدخل":"قائمة دخل برنامج: "+pName(ff.pid);
 return `<h1>نافس للترفيه – ${title}</h1><p class="sub">الفترة: ${perLabel()} · تاريخ الإصدار: ${todayISO()}</p>
 <h2>الإيرادات</h2><table>${c.list.map(r=>R(pName(r.pid),r.book+r.inc)).join("")}${c.gen.total?R("إيرادات عامة",c.gen.total):""}${R("إجمالي الإيرادات",c.rev,"t")}</table>
 <h2>مصروفات البرامج</h2><table>${c.list.filter(r=>r.exp).map(r=>R(pName(r.pid),r.exp)).join("")||'<tr><td>لا يوجد</td><td></td></tr>'}${R("إجمالي مصروفات البرامج",c.pexp,"t")}</table>
 ${Object.keys(ecat).length?`<h2>مصروفات البرامج حسب البند</h2><table>${Object.entries(ecat).sort((a,b)=>b[1]-a[1]).map(([k,v])=>R(esc(k),v)).join("")}</table>`:""}
 ${ff.pid==="all"?`<h2>المصاريف التشغيلية</h2><table>${Object.entries(c.op.cats).sort((a,b)=>b[1]-a[1]).map(([k,v])=>R(esc(k),v)).join("")||'<tr><td>لا يوجد</td><td></td></tr>'}${R("إجمالي المصاريف التشغيلية",c.op.total,"t")}</table>`:""}
 <h2>النتيجة</h2><table>${R("إجمالي الإيرادات",c.rev)}${R("ناقص: مصروفات البرامج",c.pexp)}${ff.pid==="all"?R("ناقص: المصاريف التشغيلية",c.op.total):""}${R(ff.pid==="all"?"صافي الربح":"صافي البرنامج",c.net,"n"+(c.net<0?" neg":""))}</table>
 <footer>إيرادات الحجوزات محسوبة من الحجوزات المؤكدة في الموقع بعد الخصم، مضافًا إليها الإيرادات المسجّلة يدويًا.</footer>`;
};
const STMT_CSS=`body{font:15px/1.6 Tahoma,Arial,sans-serif;color:#17344a;margin:32px auto;max-width:760px;padding:0 20px}h1{font-size:24px;margin:0}h2{font-size:16px;margin:26px 0 6px;color:#1b75bb;border-bottom:2px solid #1b75bb;padding-bottom:4px}.sub{color:#587083;margin:4px 0 0}table{width:100%;border-collapse:collapse}td{padding:7px 4px;border-bottom:1px solid #e0ebf1}.v{text-align:left;white-space:nowrap;direction:ltr}.t td{font-weight:700;border-top:2px solid #17344a}.n td{font-size:18px;font-weight:700;background:#eef6fb}.neg{color:#d4483a}footer{margin-top:28px;color:#587083;font-size:12px}@media print{body{margin:0}}`;
const stmtHTML=()=>{const title=ff.pid==="all"?"قائمة الدخل":"قائمة دخل برنامج: "+pName(ff.pid);return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${title} – نافس للترفيه</title><style>${STMT_CSS}</style></head><body>${stmtInner()}</body></html>`};
const stmtCSV=()=>{
 const{c}=stmtData(),q=v=>'"'+String(v??"").replace(/"/g,'""')+'"',r2=v=>(Math.round(v*100)/100).toFixed(2);
 const rows=[["نافس للترفيه – القائمة المالية"],["الفترة",perLabel()],[],["البرنامج","إيرادات الحجوزات","إيرادات أخرى","المصروفات","الصافي"],
  ...c.list.map(r=>[pName(r.pid),r2(r.book),r2(r.inc),r2(r.exp),r2(r.book+r.inc-r.exp)]),["مجموع البرامج",r2(c.list.reduce((s,r)=>s+r.book,0)),r2(c.list.reduce((s,r)=>s+r.inc,0)),r2(c.pexp),r2(c.pnet)]];
 if(ff.pid==="all")rows.push(["إيرادات عامة","",r2(c.gen.total),"",r2(c.gen.total)],["المصاريف التشغيلية","","",r2(c.op.total),r2(-c.op.total)],["صافي الربح","","","",r2(c.net)]);
 rows.push([],["الحركات"],["التاريخ","النوع","البرنامج","البند","المبلغ","المورد/المصدر","رقم الفاتورة","ملاحظات"]);
 FIN.filter(e=>inPer(isoD(e.date))&&(ff.pid==="all"||e.pid===ff.pid)).sort((a,b)=>String(a.date).localeCompare(String(b.date))).forEach(e=>rows.push([e.date,e.kind==="inc"?"إيراد":"مصروف",pName(e.pid).replace(/&[^;]+;/g,""),e.cat,r2(num(e.amt)),e.vendor,e.inv,e.note]));
 return "﻿"+rows.map(r=>r.map(q).join(",")).join("\r\n");
};
const openStmt=()=>{
 const{c}=stmtData();
 $("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in" style="grid-column:1/-1"><h3>القائمة المالية</h3><p class="note" style="text-align:start;margin:0">${ff.pid==="all"?"كل البرامج":pName(ff.pid)} · ${perLabel()}</p>
 <div class="kpis"><div class="kpi"><span>الإيرادات</span><b>${sar(c.rev)}</b></div><div class="kpi"><span>المصروفات</span><b>${sar(c.pexp+(ff.pid==="all"?c.op.total:0))}</b></div><div class="kpi"><span>الصافي</span><b style="color:${c.net<0?"var(--coral)":"var(--mint)"}">${sar(c.net)}</b></div></div>
 <div class="stmt">${stmtInner()}</div>
 ${DL?`<div class="tools"><button class="btn bl" id="dlH">تنزيل القائمة للطباعة (HTML)</button><button class="btn ln" id="dlC">تنزيل Excel (CSV)</button></div>`:`<p class="note">التنزيل غير متاح هنا، انسخ الجدول من زر «نسخ».</p>`}<button class="btn ln" id="cpS">نسخ كجدول</button><div class="msg" id="dlMsg"></div></div>`;
 $("#modal").classList.add("on");$("#ov").classList.add("on");$("#mx").onclick=closeAll;
 const nm="نافس-القائمة-المالية-"+todayISO();
 const save=async(ext,data)=>{try{await DL.save({filename:nm+"."+ext,data});$("#dlMsg").className="msg ok";$("#dlMsg").textContent="تم التنزيل ✓"}catch(e){$("#dlMsg").className="msg no";$("#dlMsg").textContent=e&&e.code==="declined"?"تم إلغاء التنزيل.":"تعذّر التنزيل هنا."}};
 if(DL){$("#dlH").onclick=()=>save("html",stmtHTML());$("#dlC").onclick=()=>save("csv",stmtCSV())}
 $("#cpS").onclick=()=>copy(stmtCSV().replace(/^﻿/,"").replace(/","/g,"\t").replace(/^"|"$/gm,""));
};
$("#admin").addEventListener("click",async e=>{
 const t=e.target.closest("button");if(!t)return;
 const f=t.dataset.fin;
 if(f==="exp"||f==="inc")finForm(f);
 if(f==="stmt")openStmt();
 if(f==="clr"){ff={...ff,from:"",to:"",pid:"all",mode:"all"};drawAdmin()}
 if(t.dataset.fedit)finForm(null,t.dataset.fedit);
 if(t.id==="fbOut"){await window.fbAuth.logout();location.hash="";location.reload()}
 if(t.dataset.fview){const x=FIN.find(y=>y.id===t.dataset.fview);if(!x||!x.file)return;const src=x.file.id?"/_blob/"+encodeURIComponent(x.file.id):(/^data:image\/(jpeg|png|webp);base64,/.test(x.file.url)?x.file.url:"");const pdf=/\.pdf$/i.test(x.file.name||"");
  $("#mbox").innerHTML=`<button class="x" id="mx" aria-label="إغلاق">✕</button><div class="in" style="grid-column:1/-1"><h3>فاتورة: ${esc(x.cat)} · ${sar(x.amt)}</h3>${pdf&&x.file.id?`<a class="btn bl" href="${src}" target="_blank" rel="noopener">فتح ملف PDF</a>`:src?`<img src="${src}" alt="صورة الفاتورة" style="width:100%;border-radius:12px;border:1px solid var(--line)">`:`<p class="note">المرفق غير متاح.</p>`}</div>`;
  $("#modal").classList.add("on");$("#ov").classList.add("on");$("#mx").onclick=closeAll}
 if(t.dataset.fdel){if(!t.dataset.arm){t.dataset.arm=1;t.textContent="تأكيد الحذف؟";return}const id=t.dataset.fdel;if(!live){FIN=FIN.filter(x=>x.id!==id);drawAdmin();return}try{await db.doc("finance/"+id).delete();toast("تم الحذف")}catch(err){toast("تعذّر الحذف")}}
});
$("#admin").addEventListener("change",e=>{const id=e.target.id;if(id==="ffMode"){ff.mode=e.target.value;setPer();drawAdmin()}if(id==="ffY"){ff.y=+e.target.value;setPer();drawAdmin()}if(id==="ffM"){ff.m=+e.target.value;setPer();drawAdmin()}if(id==="ffP"){ff.pid=e.target.value;drawAdmin()}});

/* ===== phone menu ===== */
{const mb=$("#menuBtn"),mn=$("#mnav");mn.innerHTML=$("nav.mn").innerHTML;
 const setM=o=>{mn.classList.toggle("on",o);mb.setAttribute("aria-expanded",o?"true":"false")};
 mb.onclick=e=>{e.stopPropagation();setM(!mn.classList.contains("on"))};
 mn.addEventListener("click",e=>{if(e.target.closest("a"))setM(false)});
 document.addEventListener("click",e=>{if(!e.target.closest("#mnav,#menuBtn"))setM(false)});}

/* ===== routing ===== */
let typed=false;
const route=()=>{if(location.hash==="#admin-bookings"){tab="bookings";typed=false;history.replaceState(null,"","#admin")}if(/^#(pay|rate)-/.test(location.hash)){if(document.body.classList.contains("adm"))document.body.classList.remove("adm");checkHash();return}const adm=location.hash==="#admin";document.body.classList.toggle("adm",adm);if(adm){closeAll();window.scrollTo(0,0);drawAdmin()}};
window.addEventListener("hashchange",route);
/* النسخة الجديدة من الموقع تركب لحالها: نشيّك عند تغيير القسم أو الرجوع للصفحة وكل 10 دقايق.
   ما نحدّث أبدًا وأحد يكتب أو يحجز أو فاتح نافذة، ونرجّعه لنفس القسم ونفس المكان */
const APPV=((document.querySelector('script[src*="app.js?v="]')||{}).src||"").split("?v=")[1]||"";
let newV="",verAt=0;
document.addEventListener("input",()=>{typed=true},true);
const verBusy=()=>typed||!!PM||!!BC||$("#drawer").classList.contains("on")||$("#modal").classList.contains("on")||/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||"")||[...document.querySelectorAll('input[type="file"]')].some(i=>i.files.length)||/^#(pay|rate)-/.test(location.hash);
const verGo=()=>{if(!newV||newV===APPV||verBusy())return;try{if(sessionStorage.getItem("nf_rl")===newV)return;sessionStorage.setItem("nf_rl",newV);sessionStorage.setItem("nf_at",JSON.stringify({y:window.scrollY,tab:document.body.classList.contains("adm")?tab:"",t:Date.now()}))}catch(e){return}location.reload()};
const verChk=async()=>{if(!APPV||document.hidden)return;if(newV&&newV!==APPV)return verGo();if(Date.now()-verAt<3e4)return;verAt=Date.now();try{const x=await fetch("/index.html",{cache:"no-cache"});if(!x.ok)return;const m=(await x.text()).match(/app\.js\?v=(\w+)/);if(m){newV=m[1];verGo()}}catch(e){}};
document.addEventListener("click",e=>{const t=e.target.closest('[data-tab],a[href^="#"],[data-f],#types button');if(!t)return;if(t.dataset.tab)typed=false;setTimeout(verChk,50)});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)verChk()});
setInterval(verChk,6e5);
try{const o=JSON.parse(sessionStorage.getItem("nf_at")||"null");sessionStorage.removeItem("nf_at");if(o&&Date.now()-o.t<3e4){if(o.tab)tab=o.tab;let n=0;const go=()=>{window.scrollTo(0,o.y);if(++n<12&&Math.abs(window.scrollY-o.y)>4)setTimeout(go,300)};if(o.y>0)setTimeout(go,400)}}catch(e){}

/* ===== boot: local demo first, then live data ===== */
const H=36e5,now=Date.now(),ln=(pid,n,a,count,price)=>({pid,n,a,count,price});
const DEMO_B=[
 {ref:"NF-41207",at:now-2*H,name:"أم ريم",phone:"0555550101",kids:"ريم – 12 سنة",consent:true,count:1,total:598,status:"new",sample:true,lines:[ln("p4","نادي الفنون والتصميم","girls",1,520)]},
 {ref:"NF-38812",at:now-26*H,name:"أبو فيصل",phone:"0555550102",kids:"فيصل – 9، سلمان – 7",consent:true,count:2,total:1955,status:"accepted",sample:true,lines:[ln("p1","مخيم المستكشفين الشتوي","prim",2,850)]},
 {ref:"NF-37720",at:now-50*H,name:"نورة العتيبي",phone:"0555550103",kids:"لين – 10",consent:false,count:1,total:793.5,status:"accepted",sample:true,lines:[ln("p2","أكاديمية المبرمج الصغير – روبوتات","prim",1,690)]},
 {ref:"NF-36154",at:now-75*H,name:"أبو عبدالله",phone:"0555550104",kids:"عبدالله – 16",consent:true,count:1,total:1380,status:"new",sample:true,lines:[ln("p3","برنامج قادة المستقبل","high",1,1200)]},
 {ref:"NF-35501",at:now-120*H,name:"أم سارة",phone:"0555550105",kids:"سارة، هند، الأب والأم",consent:true,count:4,total:690,status:"accepted",sample:true,lines:[ln("p5","اليوم العائلي الترفيهي","prim",4,150)]},
 {ref:"NF-34099",at:now-170*H,name:"خالد الشهري",phone:"0555550106",kids:"تركي – 11",consent:true,count:1,total:977.5,status:"rejected",sample:true,lines:[ln("p1","مخيم المستكشفين الشتوي","prim",1,850)]}
];
BK={};isAdmin=false;
setPrograms([]);$("#loadNote").textContent="جارٍ تحميل البرامج…";setWa();route();
(async()=>{
 const fail=()=>{$("#loadNote").textContent="تعذّر تحميل البرامج الآن، حدّث الصفحة أو تواصل معنا على واتساب."};
 const c=window.claude;if(!c||!c.use)return fail();
 let d=null,u=null;try{[d,u]=await Promise.all([c.use("db"),c.use("user")])}catch(e){}
 if(!d)return fail();
 db=d;live=true;BK={};isAdmin=false;
 try{uid=u?await u.id():null}catch(e){uid=null}
 try{isAdmin=u?!!(await u.canEdit()):false}catch(e){isAdmin=false}
 document.querySelectorAll(".adm-only").forEach(x=>x.hidden=!isAdmin);if(location.hash==="#admin")drawAdmin();
 const slow=setTimeout(()=>{$("#loadNote").textContent="تعذّر الوصول للبيانات الآن، المعروض قد لا يكون محدّثًا."},10000);
 db.collection("programs").onSnapshot(s=>{if(!s.metadata.fromCache){clearTimeout(slow);$("#loadNote").textContent=""}setPrograms(s.docs.map(x=>({...x.data(),id:x.id})))},()=>{clearTimeout(slow)});
 db.doc("settings/types").onSnapshot(s=>{applyTypes(s.exists&&Array.isArray(s.data().list)?s.data().list:[]);setPrograms(RAW)},()=>{});
 db.doc("settings/codes").onSnapshot(s=>{CODES=s.exists&&Array.isArray(s.data().list)?s.data().list.map(cleanCode).filter(c=>c.code):[];softCart();if(isAdmin&&tab==="codes")drawAdmin()},()=>{});
 db.collection("ratings").onSnapshot(s=>{RT={};RRAW={};s.docs.forEach(x=>{const r=x.data().r||{};RRAW[x.id]=r;for(const k in r){const v=Math.round(num(r[k]&&r[k].s));if(v<1||v>5)continue;RT[k]=RT[k]||{s:0,n:0};RT[k].s+=v;RT[k].n++}if(x.id===uid){MYR=r;myrLoaded=true}});if(uid)myrLoaded=true;try{rateBar()}catch(e){console.warn("rb",e)};setStats();render();checkRate();if(isAdmin&&tab==="programs")drawAdmin()},()=>{});
 db.doc("settings/main").onSnapshot(s=>{if(s.exists){SET={...DEF_SET,...s.data()};setWa();if(isAdmin&&tab!=="wa")drawAdmin()}},()=>{});
 subMine();subCred();trackVisit();
 try{const mv=JSON.parse(sessionStorage.getItem("nf_mvh")||"[]");if(mv.length&&!isAdmin&&window.NAFES_FB&&NAFES_FB.linkByHash){sessionStorage.removeItem("nf_mvh");(async()=>{for(const h of mv){try{const o=await NAFES_FB.linkByHash(h);if(o){switchUid(o);break}}catch(e){}}})()}}catch(e){}
 if(isAdmin){db.collection("credit").onSnapshot(s=>{CREDS={};s.docs.forEach(x=>{CREDS[x.id]=x.data()||{}})},()=>{});db.collection("stats").where(firebase.firestore.FieldPath.documentId(),">=",rKey(Date.now()-60*864e5)).onSnapshot(s=>{STATS={};s.docs.forEach(x=>{STATS[x.id]=x.data()||{}});if(tab==="overview"&&!$("#modal").classList.contains("on"))drawAdmin()},e=>console.warn("stats",e))}
 if(isAdmin){db.collection("finance").onSnapshot(s=>{FIN=s.docs.map(x=>({...x.data(),id:x.id}));if(tab==="fin"&&!$("#modal").classList.contains("on"))drawAdmin()},()=>{});try{ASSETS=await c.use("assets")}catch(e){}try{DL=await c.use("downloads")}catch(e){}}
 if(isAdmin){subWa();pushInit()}
 if(isAdmin)db.collection("bookings").onSnapshot(s=>{BK={};BX={};SVD={};s.docs.forEach(x=>{const d=x.data();if(d.sv&&d.sv.pid){SVD[d.sv.pid]={...d.sv,id:x.id,a:d.a||{}};return}BK[x.id]=d.items||[];if(Array.isArray(d.x)&&d.x.length)BX[x.id]=d.x});bkLoaded=true;tkPatch();svSoon();tkSyncUi();if(!s.metadata.fromCache)reconSoon();drawAdmin();checkHash()},()=>{});
 drawAdmin();
})();
}
