const COURSES=[
{id:1,title:"Web Development Bootcamp: HTML to React",cat:"Development",level:"Beginner",price:49,old:129,rating:4.9,reviews:2841,lessons:186,hours:42,instructor:"Ayesha Rahman",icon:"💻",grad:"linear-gradient(135deg,#6c3ce9,#00b8a9)",desc:"Build real websites step by step — HTML, CSS, JavaScript, Git and React with 12 portfolio projects."},
{id:2,title:"UI/UX Design Masterclass with Figma",cat:"Design",level:"Beginner",price:39,old:99,rating:4.8,reviews:1932,lessons:124,hours:28,instructor:"Marco Silva",icon:"🎨",grad:"linear-gradient(135deg,#ff5d8f,#ffb703)",desc:"Design beautiful apps and websites: research, wireframes, prototypes and design systems in Figma."},
{id:3,title:"Data Science & Python for Analysts",cat:"Data",level:"Intermediate",price:59,old:149,rating:4.9,reviews:2210,lessons:210,hours:55,instructor:"Dr. Lena Hoffmann",icon:"📊",grad:"linear-gradient(135deg,#0f4c81,#00b8a9)",desc:"Python, pandas, SQL and dashboards — turn raw data into decisions employers actually want."},
{id:4,title:"Digital Marketing Growth Playbook",cat:"Marketing",level:"Beginner",price:35,old:89,rating:4.7,reviews:1544,lessons:98,hours:21,instructor:"Tanvir Chowdhury",icon:"📣",grad:"linear-gradient(135deg,#f97316,#ff5d8f)",desc:"SEO, social media, ads and email funnels — a practical system to grow any business online."},
{id:5,title:"English Speaking Confidence Course",cat:"Language",level:"Beginner",price:25,old:69,rating:4.8,reviews:3120,lessons:140,hours:30,instructor:"Sarah Mitchell",icon:"🗣️",grad:"linear-gradient(135deg,#00b8a9,#6c3ce9)",desc:"Speak English fluently in daily life, interviews and meetings with guided speaking practice."},
{id:6,title:"Mobile App Development with Flutter",cat:"Development",level:"Intermediate",price:55,old:139,rating:4.8,reviews:1276,lessons:168,hours:38,instructor:"Kenji Watanabe",icon:"📱",grad:"linear-gradient(135deg,#2563eb,#06b6d4)",desc:"One codebase, iOS and Android. Build and publish 6 real apps with Flutter and Dart."},
{id:7,title:"Personal Finance & Investing Basics",cat:"Business",level:"Beginner",price:29,old:79,rating:4.7,reviews:986,lessons:76,hours:16,instructor:"Priya Nair",icon:"💰",grad:"linear-gradient(135deg,#059669,#ffb703)",desc:"Budgeting, saving, index funds and retirement planning explained in plain language."},
{id:8,title:"Machine Learning Foundations",cat:"Data",level:"Advanced",price:69,old:179,rating:4.9,reviews:1105,lessons:195,hours:60,instructor:"Dr. Lena Hoffmann",icon:"🤖",grad:"linear-gradient(135deg,#312e81,#db2777)",desc:"Regression to neural networks with hands-on notebooks and a capstone ML project."},
{id:9,title:"Graphic Design & Branding Essentials",cat:"Design",level:"Beginner",price:33,old:85,rating:4.6,reviews:843,lessons:88,hours:19,instructor:"Marco Silva",icon:"✏️",grad:"linear-gradient(135deg,#7c3aed,#f59e0b)",desc:"Logo design, typography, color theory and complete brand identity projects."},
{id:10,title:"Entrepreneurship: Launch Your Startup",cat:"Business",level:"Intermediate",price:45,old:119,rating:4.8,reviews:1320,lessons:112,hours:26,instructor:"David Okafor",icon:"🚀",grad:"linear-gradient(135deg,#dc2626,#f97316)",desc:"Validate ideas, build an MVP, price your product and pitch investors with confidence."},
{id:11,title:"SEO & Content Writing Pro",cat:"Marketing",level:"Intermediate",price:37,old:95,rating:4.7,reviews:764,lessons:92,hours:20,instructor:"Tanvir Chowdhury",icon:"🔍",grad:"linear-gradient(135deg,#0d9488,#84cc16)",desc:"Rank on Google and write content that converts readers into customers."},
{id:12,title:"IELTS Preparation Complete Course",cat:"Language",level:"Intermediate",price:42,old:109,rating:4.9,reviews:2455,lessons:160,hours:36,instructor:"Sarah Mitchell",icon:"🌍",grad:"linear-gradient(135deg,#1d4ed8,#9333ea)",desc:"Listening, reading, writing and speaking strategies to reach band 7.0 and above."}];
const INSTRUCTORS=[
{name:"Ayesha Rahman",role:"Senior Web Developer",courses:8,students:"48k",rating:4.9,color:"#6c3ce9",bio:"10 years building products for startups in Dhaka and Berlin. Teaches code the practical way."},
{name:"Marco Silva",role:"Product Designer",courses:6,students:"35k",rating:4.8,color:"#ff5d8f",bio:"Former agency design lead. Believes great design is 90% clear thinking."},
{name:"Dr. Lena Hoffmann",role:"Data Scientist",courses:9,students:"52k",rating:4.9,color:"#0f4c81",bio:"PhD in statistics, ex-fintech lead. Makes hard math feel friendly."},
{name:"Tanvir Chowdhury",role:"Growth Marketer",courses:5,students:"29k",rating:4.7,color:"#f97316",bio:"Has managed ad budgets for 100+ brands across South Asia and Europe."},
{name:"Sarah Mitchell",role:"Language Coach",courses:7,students:"61k",rating:4.8,color:"#00b8a9",bio:"Certified IELTS examiner with 12 years of teaching experience."},
{name:"Kenji Watanabe",role:"Mobile Engineer",courses:4,students:"22k",rating:4.8,color:"#2563eb",bio:"Published 20+ apps. Flutter contributor and conference speaker."}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3200)}
function enrolled(){return store.get("learnloop_enrolled",[1,5])}
function wishlist(){return store.get("learnloop_wishlist",[])}
function enroll(id){const e=enrolled();if(e.includes(id)){location.href="dashboard.html";return}e.push(id);store.set("learnloop_enrolled",e);toast("🎉 Enrolled successfully! Find it in your dashboard.");renderCourses&&renderCourses();if(window.renderDetail)renderDetail()}
function toggleWish(id,btn){let w=wishlist();if(w.includes(id)){w=w.filter(x=>x!==id);toast("Removed from wishlist")}else{w.push(id);toast("❤️ Saved to your wishlist")}store.set("learnloop_wishlist",w);if(btn)btn.classList.toggle("on",w.includes(id))}
function courseCard(c){const e=enrolled().includes(c.id),w=wishlist().includes(c.id);
return `<article class="card course"><a href="course.html?id=${c.id}"><div class="thumb" style="background:${c.grad}"><span class="big">${c.icon}</span><span class="tag">${c.cat} · ${c.level}</span></div></a>
<div class="body"><a href="course.html?id=${c.id}"><h3>${c.title}</h3></a><p class="meta">by ${c.instructor}</p>
<p class="meta"><span class="stars">★ ${c.rating}</span> (${c.reviews.toLocaleString()} reviews) · ${c.lessons} lessons · ${c.hours}h</p>
<div class="price-row"><span class="price">$${c.price} <s>$${c.old}</s></span><span style="display:flex;gap:8px"><button class="wish ${w?"on":""}" aria-label="Wishlist" onclick="toggleWish(${c.id},this)">♥</button><button class="btn small ${e?"teal":""}" onclick="enroll(${c.id})">${e?"Go to course":"Enroll"}</button></span></div></div></article>`}
let renderCourses=null;
function initChrome(){
 const th=store.get("learnloop_theme","light");if(th==="dark")document.body.classList.add("dark");
 const tb=$("#themeBtn");if(tb)tb.onclick=()=>{document.body.classList.toggle("dark");store.set("learnloop_theme",document.body.classList.contains("dark")?"dark":"light");toast(document.body.classList.contains("dark")?"🌙 Dark theme on":"☀️ Light theme on")};
 const bg=$("#burger");if(bg)bg.onclick=()=>$("#navLinks").classList.toggle("open");
 $$(".acc>button").forEach(b=>b.onclick=()=>b.parentElement.classList.toggle("open"));
 $$("form[data-validate]").forEach(f=>f.addEventListener("submit",ev=>{ev.preventDefault();let ok=true;
  f.querySelectorAll("[required]").forEach(inp=>{const err=inp.parentElement.querySelector(".err");let bad=!inp.value.trim()||(inp.type==="email"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value))||(inp.type==="password"&&inp.value.length<6);
   if(err)err.style.display=bad?"block":"none";if(bad)ok=false});
  if(!ok){toast("⚠️ Please fix the highlighted fields.");return}
  const action=f.dataset.validate;
  if(action==="login"||action==="signup"){f.querySelectorAll('input[type=password]').forEach(p=>p.value="");toast("✅ Welcome to LearnLoop (demo login — nothing was sent or stored).");setTimeout(()=>location.href="dashboard.html",900)}
  else if(action==="forgot"){toast("📧 Demo: a reset link would be emailed to you.");f.reset()}
  else if(action==="contact"){toast("✅ Message sent! We reply within 1 business day.");f.reset()}
  else if(action==="newsletter"){toast("🎉 Subscribed! Welcome to the LearnLoop newsletter.");f.reset()}
  else if(action==="settings"){toast("✅ Profile settings saved (demo).")}
  else toast("✅ Done!")}));
}
document.addEventListener("DOMContentLoaded",initChrome);
