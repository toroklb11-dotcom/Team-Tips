// Extra animációk
(()=>{
const calm=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const logo=document.querySelector("#logo"); if(!logo)return;
function float(cls,text,x,y,ms,vars=""){
  if(calm())return;
  const el=document.createElement("div"); el.className="fx "+cls; el.textContent=text;
  el.style.cssText=`left:${x}px;top:${y}px;${vars}`; document.body.appendChild(el); setTimeout(()=>el.remove(),ms);
}
const center=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];};
function rain(symbol,n){for(let i=0;i<n;i++)float("rain",symbol,Math.random()*innerWidth,-30,2400,`animation-delay:${Math.random()*.7}s`);}

// 1. alvó malac, 2. szemkövetés
let idle,snore;
function rest(){
  clearTimeout(idle); clearInterval(snore);
  if(logo.classList.contains("sleep")){logo.classList.remove("sleep","feed");replay(logo,"poke");}
  idle=setTimeout(()=>{logo.classList.remove("feed","poke");logo.classList.add("sleep");
    snore=setInterval(()=>{const r=logo.getBoundingClientRect();float("zzz","Zzz",r.right-8,r.top,1800);},1400);},20000);
}
let look;
document.addEventListener("pointerdown",e=>{
  rest();
  const eye=logo.querySelector('circle[r="14"]'); if(!eye||calm())return;
  const [x,y]=center(logo), d=Math.hypot(e.clientX-x,e.clientY-y)||1;
  eye.style.transform=`translate(${(e.clientX-x)/d*14}px,${(e.clientY-y)/d*14}px)`;
  clearTimeout(look); look=setTimeout(()=>eye.style.transform="",900);
},true);
document.addEventListener("keydown",rest); rest();

// 5. titkos pörgés
let pokes=[];
logo.addEventListener("click",()=>{
  const now=Date.now(); pokes=[...pokes.filter(t=>now-t<2500),now];
  if(pokes.length>=5){pokes=[];logo.classList.remove("poke","feed");replay(logo,"flip");rain("🪙",24);}
});
logo.addEventListener("animationend",e=>{if(e.target===logo)logo.classList.remove("flip");});

// 3. pecsét, 8. nap és hold
let before;
document.addEventListener("click",()=>{before={count:totalFineCount(),theme:state.theme};},true);
document.addEventListener("click",e=>{
  if(!before)return;
  if(totalFineCount()>before.count){const hero=content.querySelector(".hero");
    if(hero){const r=hero.getBoundingClientRect();float("stamp",tr("stamp"),r.right-80,r.top+r.height/2,1300);}}
  if(state.theme!==before.theme)float("sky",state.theme==="dark"?"🌙":"☀️",innerWidth/2,innerHeight*.45,1500);
});

// 4. koronázás
let king;
const home=renderHome;
renderHome=function(){
  home();
  const card=content.querySelector(".card[data-id]"); if(!card)return;
  const id=card.dataset.id;
  if(king && king!==id && totalFineCount()){
    setTimeout(()=>{if(!card.isConnected)return;const r=card.getBoundingClientRect();
      float("crown","👑",r.left+30,r.top+r.height/2,1500);rain("🎉",14);},900);
  }
  king=id;
};
render();
})();
