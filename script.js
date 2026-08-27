const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

addEventListener("scroll",()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  $("#progress").style.width=`${Math.min(100,scrollY/max*100)}%`;
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")}),{threshold:.12});
$$(".reveal").forEach(x=>io.observe(x));

const menu=$("#menu"),nav=$("#nav");
menu?.addEventListener("click",()=>nav.classList.toggle("open"));
$$("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const sections=$$("section[id]");
addEventListener("scroll",()=>{
 let current="home";
 sections.forEach(s=>{if(scrollY>=s.offsetTop-180)current=s.id});
 $$("nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")===`#${current}`));
});

const orb=$("#productOrb"), hero=$("#heroProduct");
hero?.addEventListener("pointermove",e=>{
 const r=hero.getBoundingClientRect();
 const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 orb.style.transform=`translateX(-50%) rotateX(${-y*13}deg) rotateY(${x*18}deg) translateZ(12px)`;
});
hero?.addEventListener("pointerleave",()=>orb.style.transform="translateX(-50%)");

const word=$("#skillWord"),text=$("#skillText");
$$(".skill").forEach(btn=>btn.addEventListener("click",()=>{
 $$(".skill").forEach(x=>x.classList.remove("active"));btn.classList.add("active");
 word.textContent=btn.dataset.word;text.textContent=btn.dataset.text;
 word.animate([{opacity:.2,transform:"translateY(12px)"},{opacity:.95,transform:"translateY(0)"}],{duration:350,easing:"ease-out"});
}));

const futureOrbit=document.querySelector(".future-orbit");
futureOrbit?.addEventListener("pointermove",e=>{
  const r=futureOrbit.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  futureOrbit.style.transform=`perspective(900px) rotateX(${y*-2.5}deg) rotateY(${x*3.5}deg)`;
});
futureOrbit?.addEventListener("pointerleave",()=>futureOrbit.style.transform="");
