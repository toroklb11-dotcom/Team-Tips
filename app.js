const STORAGE_KEY = "team-tips-v1";
const defaults = {
  lang:"hu", theme:"dark", setupDone:false, fineAmount:200, currency:"HUF", nextId:5,
  players:[
    {id:1,name:"Lackó",avatar:"👾",fines:[]},
    {id:2,name:"Peti",avatar:"🐸",fines:[]},
    {id:3,name:"Dani",avatar:"👽",fines:[]},
    {id:4,name:"Bence",avatar:"🦊",fines:[]}
  ],
  history:[]
};
let state = loadState();
let page = state.setupDone ? "home" : "settings", selectedPlayer = state.players[0]?.id ?? null, newAvatar = "👾";
const $ = s => document.querySelector(s);
const content = $("#content");
const currencies = {HUF:"Ft",EUR:"€",USD:"$",GBP:"£"};
const avatars = ["👾","🤡","🐸","👽","🦊","🐵","👻","🤖","🐙","🦖","🍄","🧌"];
const translations = {
 hu:{tagline:"A társaságod kasszája.",home:"Főoldal",players:"Játékosok",fund:"Kassza",history:"Napló",settings:"Beállítások",footer:"Egy eszköz • Egy társaság • Egy kassza",total:"KÖZÖS KASSZA",ranking:"Ranglista",fines:"tartozás összesen",per:"alkalom",addPlayer:"Új játékos",playerName:"Játékos neve",add:"Hozzáadás",remove:"Eltávolít",selectPlayer:"Játékos kiválasztása",fine:"Tartozás rögzítése",undo:"Utolsó tartozás visszavonása",appearance:"Megjelenés",dark:"Sötét",light:"Világos",language:"Nyelv",amount:"Tartozás összege",currency:"Pénznem",save:"Mentés",empty:"Még nincs esemény.",noPlayers:"Még nincs játékos. Adj hozzá egyet!",confirmRemove:"Biztosan eltávolítod ezt a játékost? A hozzá tartozó előzmények is megmaradnak a naplóban.",saved:"Mentve!",added:"Játékos hozzáadva.",removed:"Játékos eltávolítva.",fineAdded:"Tartozás rögzítve.",fineUndone:"Utolsó tartozás visszavonva.",invalid:"Adj meg pozitív összeget.",backup:"Adatok exportálása",backupHelp:"Készíts biztonsági másolatot a játékosokról és az előzményekről.",import:"Biztonsági másolat visszaállítása",importConfirm:"A jelenlegi adatok lecserélődnek. Folytatod?",exported:"Biztonsági másolat letöltve.",imported:"Adatok visszaállítva.",resetAll:"Összes tartozás nullázása",reset1:"Biztosan lenullázod MINDENKI tartozását?",reset2:"Tényleg biztos? Ezt nem lehet visszavonni.",resetDone:"Minden tartozás lenullázva.",oink:"Röf!",stamp:"FELÍRVA",loading:"Tipi töltődik…",welcome:"Üdv! Állítsd be az appot.",start:"Kezdés",currencyNote:"A korábban rögzített tartozások az eredeti összegükkel és pénznemükkel maradnak meg."},
 en:{tagline:"Your group's shared fund.",home:"Home",players:"Players",fund:"Fund",history:"History",settings:"Settings",footer:"One device • One group • One fund",total:"SHARED FUND",ranking:"Leaderboard",fines:"fines in total",per:"per occurrence",addPlayer:"Add player",playerName:"Player name",add:"Add player",remove:"Remove",selectPlayer:"Select player",fine:"Record fine",undo:"Undo last fine",appearance:"Appearance",dark:"Dark",light:"Light",language:"Language",amount:"Fine amount",currency:"Currency",save:"Save",empty:"No activity yet.",noPlayers:"No players yet. Add one!",confirmRemove:"Remove this player? Their existing history will remain in the log.",saved:"Saved!",added:"Player added.",removed:"Player removed.",fineAdded:"Fine recorded.",fineUndone:"Last fine undone.",invalid:"Enter a positive amount.",backup:"Export data",backupHelp:"Create a backup of players and activity.",import:"Restore backup",importConfirm:"Current data will be replaced. Continue?",exported:"Backup downloaded.",imported:"Data restored.",resetAll:"Reset all debts",reset1:"Reset EVERYONE’s debts to zero?",reset2:"Are you really sure? This cannot be undone.",resetDone:"All debts reset.",oink:"Oink!",stamp:"NOTED",loading:"Tipi is loading…",welcome:"Welcome! Set up your app.",start:"Get started",currencyNote:"Previously recorded fines keep their original amount and currency."},
 de:{tagline:"Die Kasse eurer Runde.",home:"Start",players:"Spieler",fund:"Kasse",history:"Verlauf",settings:"Einstellungen",footer:"Ein Gerät • Eine Runde • Eine Kasse",total:"GEMEINSAME KASSE",ranking:"Rangliste",fines:"Schulden insgesamt",per:"pro Mal",addPlayer:"Neuer Spieler",playerName:"Name des Spielers",add:"Hinzufügen",remove:"Entfernen",selectPlayer:"Spieler auswählen",fine:"Schuld eintragen",undo:"Letzte Schuld rückgängig machen",appearance:"Darstellung",dark:"Dunkel",light:"Hell",language:"Sprache",amount:"Betrag der Schuld",currency:"Währung",save:"Speichern",empty:"Noch keine Einträge.",noPlayers:"Noch keine Spieler. Füge einen hinzu!",confirmRemove:"Diesen Spieler wirklich entfernen? Seine Einträge bleiben im Verlauf.",saved:"Gespeichert!",added:"Spieler hinzugefügt.",removed:"Spieler entfernt.",fineAdded:"Schuld eingetragen.",fineUndone:"Letzte Schuld rückgängig gemacht.",invalid:"Gib einen positiven Betrag ein.",backup:"Daten exportieren",backupHelp:"Sichere Spieler und Verlauf.",import:"Sicherung wiederherstellen",importConfirm:"Die aktuellen Daten werden ersetzt. Fortfahren?",exported:"Sicherung heruntergeladen.",imported:"Daten wiederhergestellt.",currencyNote:"Früher eingetragene Schulden behalten Betrag und Währung.",resetAll:"Alle Schulden auf null setzen",reset1:"Schulden von ALLEN auf null setzen?",reset2:"Wirklich sicher? Das kann nicht rückgängig gemacht werden.",resetDone:"Alle Schulden auf null gesetzt.",oink:"Grunz!",stamp:"NOTIERT",loading:"Tipi lädt…",welcome:"Willkommen! Stell die App ein.",start:"Los geht’s"}
};
function locale(){return {hu:"hu-HU",en:"en-US",de:"de-DE"}[state.lang] || "hu-HU";}
function loadState(){
  try {
    const saved=JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(saved && Array.isArray(saved.players)) return {...defaults,...saved};
  } catch(e) {}
  return structuredClone(defaults);
}
function save(){ localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); applyTheme(); }
function tr(key){return translations[state.lang][key] || key;}
function money(amount,currency){
  const symbol=currencies[currency] || currency;
  const formatted=new Intl.NumberFormat(locale(),{maximumFractionDigits:2}).format(amount);
  return currency==="HUF" ? `${formatted} ${symbol}` : `${symbol}${formatted}`;
}
function allTotals(){
  const totals={HUF:0,EUR:0,USD:0,GBP:0};
  state.players.forEach(p=>p.fines.forEach(f=>totals[f.currency]=(totals[f.currency]||0)+f.amount));
  return totals;
}
function playerTotals(p){const t={HUF:0,EUR:0,USD:0,GBP:0};p.fines.forEach(f=>t[f.currency]=(t[f.currency]||0)+f.amount);return t;}
function totalFineCount(){return state.players.reduce((n,p)=>n+p.fines.length,0);}
function applyTheme(){
  document.documentElement.dataset.theme=state.theme;
  document.documentElement.lang=state.lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=tr(el.dataset.i18n));
  $("#settingsBtn").title=tr("settings"); $("#settingsBtn").setAttribute("aria-label",tr("settings"));
  $(".tabs").hidden=$("#settingsBtn").hidden=!state.setupDone;
  document.querySelector('meta[name="theme-color"]').content=state.theme==="dark"?"#1f1636":"#f1ebfb";
}
function toast(message){
  const el=$("#toast"); el.textContent=message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),1900);
}
function log(message){state.history.unshift({message,time:Date.now()}); state.history=state.history.slice(0,250);}
function setPage(next){page=next;render();replay(content,"enter");}
function replay(el,name){if(!el?.classList)return;el.classList.remove(name);el.getBoundingClientRect?.();el.classList.add(name);}
function breakPig(){
  const source=$(".splash-pig");
  if(!source?.cloneNode || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;
  const box=document.createElement("div"); box.className="smash"; box.setAttribute("aria-hidden","true");
  const shards=[["0 0,52% 0,45% 38%,56% 55%,0 48%",-120,-90,-50],["52% 0,100% 0,100% 45%,56% 55%,45% 38%",130,-80,45],
    ["0 48%,56% 55%,43% 72%,50% 100%,0 100%",-110,170,-35],["56% 55%,100% 45%,100% 100%,50% 100%,43% 72%",115,180,40]];
  shards.forEach(([points,x,y,r])=>{
    const shard=document.createElement("div"); shard.className="shard";
    shard.style.cssText=`clip-path:polygon(${points});--x:${x}px;--y:${y}px;--r:${r}deg`;
    const pig=source.cloneNode(true); pig.querySelector(".coin-drop")?.parentNode.remove(); shard.appendChild(pig); box.appendChild(shard);
  });
  for(let i=0;i<14;i++){
    const coin=document.createElement("span"), angle=i/14*Math.PI*2;
    coin.style.cssText=`--x:${Math.cos(angle)*(110+i%3*35)}px;--y:${Math.sin(angle)*(110+i%3*35)+90}px`; box.appendChild(coin);
  }
  document.body.appendChild(box); setTimeout(()=>box.remove(),2300);
}
function render(){
  applyTheme();
  document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  if(page==="settings"){renderSettings();return;}
  if(page==="home") renderHome();
  if(page==="players") renderPlayers();
  if(page==="fund") renderFund();
  if(page==="history") renderHistory();
}
function renderHome(){
  const totals=allTotals();
  const totalBlocks=Object.entries(totals).filter(([,v])=>v>0);
  const order=[state.currency,...Object.keys(currencies).filter(c=>c!==state.currency)];
  const ranking=[...state.players].sort((a,b)=>{const x=playerTotals(a),y=playerTotals(b);for(const c of order){if(x[c]!==y[c])return x[c]-y[c];}return 0;});
  content.innerHTML=`
    <div class="hero"><div class="eyebrow">${tr("total")}</div>
      ${totalBlocks.length?totalBlocks.map(([c,v])=>`<div class="amount-big" data-v="${v}" data-c="${c}">${money(v,c)}</div>`).join(""):`<div class="amount-big" data-v="0" data-c="${state.currency}">${money(0,state.currency)}</div>`}
      <div class="muted">${totalFineCount()} ${tr("fines")}</div>
    </div>
    <h2>${tr("ranking")}</h2>
    ${ranking.length?ranking.map((p,i)=>`<div class="card row" data-id="${p.id}"><span class="rank">${isKing(p,ranking[0])?"👑":i+1+"."}</span><span class="avatar">${p.avatar}</span><span class="name">${escapeHtml(p.name)}</span><span class="money amounts">${Object.entries(playerTotals(p)).filter(([,v])=>v>0).map(([c,v])=>money(v,c)).join("<br>") || money(0,state.currency)}</span></div>`).join(""):`<div class="empty">${tr("noPlayers")}</div>`}
    <button class="btn danger full" id="resetAll" ${totalFineCount()?"":"disabled"}>${tr("resetAll")}</button>
  `;
  countUp("home"); swapRanks(ranking);
  $("#resetAll").onclick=()=>{
    if(!confirm(tr("reset1")))return;
    state.players.forEach(p=>p.fines=[]); log(tr("resetDone")); save(); renderHome(); toast(tr("resetDone")); breakPig();
  };
}
function renderPlayers(){
  content.innerHTML=`
    <h2>${tr("players")}</h2>
    ${state.players.length?state.players.map(p=>`<div class="card row"><span class="avatar">${p.avatar}</span><span class="name">${escapeHtml(p.name)}</span><button class="btn danger small" data-remove="${p.id}">${tr("remove")}</button></div>`).join(""):`<div class="empty">${tr("noPlayers")}</div>`}
    <div class="card"><h3>${tr("addPlayer")}</h3>
      <div class="field"><label for="playerName">${tr("playerName")}</label><input id="playerName" maxlength="24" placeholder="${tr("playerName")}"></div>
      <div class="field"><label>Avatar</label><div class="avatar-grid">${avatars.map(a=>`<button class="avatar-choice ${newAvatar===a?"selected":""}" data-avatar="${a}" aria-label="${a}">${a}</button>`).join("")}</div></div>
      <button class="btn full" id="addPlayer">${tr("add")}</button>
    </div>`;
  content.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{
    const p=state.players.find(x=>x.id===Number(b.dataset.remove)); if(!p||!confirm(tr("confirmRemove")))return;
    const done=()=>{state.players=state.players.filter(x=>x.id!==p.id); log(`${p.name} – ${tr("remove")}`); save(); render(); toast(tr("removed"));};
    const card=b.closest?.(".card"); b.disabled=true;
    if(card?.animate) card.animate([{transform:"none",opacity:1},{transform:"translateX(-18px)",opacity:1,offset:.25},{transform:"translateX(120%) rotate(8deg)",opacity:0}],{duration:500,easing:"ease-in",fill:"forwards"}).onfinish=done; else done();
  }));
  content.querySelectorAll("[data-avatar]").forEach(b=>b.addEventListener("click",()=>{newAvatar=b.dataset.avatar;renderPlayers();}));
  $("#addPlayer").addEventListener("click",()=>{
    const input=$("#playerName"), name=input.value.trim(); if(!name){input.focus();return;}
    state.players.push({id:state.nextId++,name,avatar:newAvatar,fines:[]}); log(`${name} – ${tr("added")}`); save(); newAvatar="👾"; render(); toast(tr("added"));
  });
}
function renderFund(){
  if(!state.players.length){content.innerHTML=`<div class="empty">${tr("noPlayers")}</div>`;return;}
  if(!state.players.some(p=>p.id===selectedPlayer)) selectedPlayer=state.players[0].id;
  const p=state.players.find(x=>x.id===selectedPlayer);
  const sums={HUF:0,EUR:0,USD:0,GBP:0}; p.fines.forEach(f=>sums[f.currency]+=f.amount);
  content.innerHTML=`
    <h2>${tr("fund")}</h2>
    <div class="field"><label for="playerSelect">${tr("selectPlayer")}</label><select id="playerSelect">${state.players.map(x=>`<option value="${x.id}" ${x.id===p.id?"selected":""}>${x.avatar} ${escapeHtml(x.name)}</option>`).join("")}</select></div>
    <div class="hero"><div class="eyebrow">${escapeHtml(p.name)}</div>
      ${Object.entries(sums).filter(([,v])=>v>0).map(([c,v])=>`<div class="amount-big" data-v="${v}" data-c="${c}">${money(v,c)}</div>`).join("") || `<div class="amount-big" data-v="0" data-c="${state.currency}">${money(0,state.currency)}</div>`}
      <div class="muted">${p.fines.length} ${tr("fines")}</div>
    </div>
    <div class="card"><div class="field"><label for="debtAmount">${tr("amount")} (${currencies[state.currency]})</label><input id="debtAmount" type="text" inputmode="decimal" autocomplete="off" placeholder="0"></div>
      <button class="btn full" id="recordFine">${tr("fine")}</button>
      <button class="btn secondary full" id="undoFine" ${p.fines.length?"":"disabled"}>${tr("undo")}</button>
    </div>`;
  countUp("p"+p.id);
  $("#playerSelect").addEventListener("change",e=>{selectedPlayer=Number(e.target.value);renderFund();});
  $("#recordFine").addEventListener("click",()=>{
    const amount=Number($("#debtAmount").value.replace(/\s/g,"").replace(",",".")); if(!Number.isFinite(amount)||amount<=0){toast(tr("invalid"));return;}
    const fine={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),amount,currency:state.currency,time:Date.now()};
    p.fines.push(fine); animateLogo(); log(`${p.avatar} ${p.name}: +${money(amount,state.currency)}`); save(); renderFund(); replay($(".hero"),"bump"); toast(tr("fineAdded"));
  });
  $("#undoFine").addEventListener("click",()=>{
    if(!p.fines.length)return; const f=p.fines.pop(); log(`${p.name}: −${money(f.amount,f.currency)} (undo)`); save(); renderFund(); toast(tr("fineUndone"));
  });
}
function animateLogo(){const l=$("#logo");if(!l)return;l.classList?.remove("poke");l.classList?.remove("feed");l.getBoundingClientRect?.();l.classList?.add("feed");}
function isKing(p,first){const a=playerTotals(p),b=playerTotals(first);return Object.keys(currencies).every(c=>a[c]===b[c]);}
const shownAmounts={}; let lastOrder=[];
function countUp(scope){
  content.querySelectorAll?.(".amount-big[data-v]").forEach(el=>{
    const key=scope+el.dataset.c, to=Number(el.dataset.v), from=shownAmounts[key] ?? 0; shownAmounts[key]=to;
    if(from===to || !window.requestAnimationFrame || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;
    const start=performance.now();
    const step=now=>{const t=Math.min((now-start)/800,1), value=from+(to-from)*(1-Math.pow(1-t,3));
      el.textContent=money(t<1?Math.round(value):to,el.dataset.c); if(t<1)requestAnimationFrame(step);};
    el.textContent=money(from,el.dataset.c); requestAnimationFrame(step);
  });
}
function swapRanks(ranking){
  const order=ranking.map(p=>p.id);
  content.querySelectorAll?.(".card[data-id]").forEach((card,i)=>{
    const old=lastOrder.indexOf(Number(card.dataset.id));
    if(old<0 || old===i || !card.animate || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;
    const distance=(old-i)*(card.offsetHeight+11);
    card.animate([{transform:`translateY(${distance}px)`},{transform:`translateY(${distance/2}px) scale(1.05)`},{transform:"none"}],{duration:750,delay:250,easing:"ease-in-out",fill:"backwards"});
  });
  lastOrder=order;
}
function poke(){
  const logo=$("#logo"); logo.classList.remove("feed"); replay(logo,"poke");
  const box=logo.getBoundingClientRect?.(); if(!box)return;
  const pop=document.createElement("div"); pop.className="oink"; pop.textContent="Tipi: "+tr("oink"); pop.appendChild(document.createElement("span"));
  pop.style.cssText=`left:${box.left+box.width/2}px;top:${box.bottom}px`;
  document.body.appendChild(pop); setTimeout(()=>pop.remove(),900);
}
function renderHistory(){
  content.innerHTML=`<h2>${tr("history")}</h2>${state.history.length?state.history.map(h=>`<div class="history-item"><span>◷</span><span>${escapeHtml(h.message)}<div class="muted">${new Date(h.time).toLocaleString(locale())}</div></span></div>`).join(""):`<div class="empty">${tr("empty")}</div>`}`;
}
function renderSettings(){
  content.innerHTML=`
    <h2>${tr(state.setupDone?"settings":"welcome")}</h2>
    <div class="card setting-group"><h3>${tr("appearance")}</h3><div class="segment">
      <button class="btn ${state.theme==="dark"?"":"secondary"}" id="darkMode">🌙 ${tr("dark")}</button>
      <button class="btn ${state.theme==="light"?"":"secondary"}" id="lightMode">☀️ ${tr("light")}</button>
    </div></div>
    <div class="card setting-group"><h3>${tr("language")}</h3><div class="segment">
      <button class="btn ${state.lang==="hu"?"":"secondary"}" id="huLang">🇭🇺 Magyar</button>
      <button class="btn ${state.lang==="en"?"":"secondary"}" id="enLang">🇬🇧 English</button>
      <button class="btn ${state.lang==="de"?"":"secondary"}" id="deLang">🇩🇪 Deutsch</button>
    </div></div>
    <div class="card setting-group">
      <h3>${tr("currency")}</h3>
      <div class="field"><select id="currency">
        <option value="HUF" ${state.currency==="HUF"?"selected":""}>🇭🇺 Forint (HUF · Ft)</option>
        <option value="EUR" ${state.currency==="EUR"?"selected":""}>🇪🇺 Euro (EUR · €)</option>
        <option value="USD" ${state.currency==="USD"?"selected":""}>🇺🇸 Dollar (USD · $)</option>
        <option value="GBP" ${state.currency==="GBP"?"selected":""}>🇬🇧 Font (GBP · £)</option>
      </select></div>
      <div class="muted">${tr("currencyNote")}</div>
    </div>
    <div class="card setting-group"><h3>${tr("backup")}</h3><div class="muted">${tr("backupHelp")}</div>
      <button class="btn secondary full" id="exportData">${tr("backup")}</button>
      <button class="btn secondary full" id="importData">${tr("import")}</button>
      <input id="importFile" type="file" accept="application/json,.json" hidden>
    </div>
    ${state.setupDone?"":`<button class="btn full" id="finishSetup">${tr("start")}</button>`}`;
  $("#darkMode").onclick=()=>{state.theme="dark";save();renderSettings();};
  $("#lightMode").onclick=()=>{state.theme="light";save();renderSettings();};
  $("#huLang").onclick=()=>{state.lang="hu";save();renderSettings();};
  $("#enLang").onclick=()=>{state.lang="en";save();renderSettings();};
  $("#deLang").onclick=()=>{state.lang="de";save();renderSettings();};
  $("#currency").onchange=e=>{state.currency=e.target.value;save();};
  if(!state.setupDone) $("#finishSetup").onclick=()=>{
    state.setupDone=true;save();setPage("home");
  };
  $("#exportData").onclick=()=>{
    const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="team-tips-backup.json";a.click();URL.revokeObjectURL(url);toast(tr("exported"));
  };
  $("#importData").onclick=()=>$("#importFile").click();
  $("#importFile").onchange=async e=>{
    const file=e.target.files[0];if(!file)return;
    try{
      const data=JSON.parse(await file.text());
      if(!Array.isArray(data.players)||!confirm(tr("importConfirm")))return;
      state={...defaults,...data,setupDone:true};save();selectedPlayer=state.players[0]?.id??null;render();toast(tr("imported"));
    }catch(err){toast("Invalid backup file");}
  };
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s){return String(s).replace(/["&<>]/g,c=>({"&":"&amp;",'"':"&quot;","<":"&lt;",">":"&gt;"}[c]));}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>setPage(b.dataset.page)));
$("#logo")?.addEventListener("click",poke);
$("#settingsBtn").addEventListener("click",()=>setPage(page==="settings"?"home":"settings"));
save();render();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
