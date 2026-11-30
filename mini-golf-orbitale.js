window.cosmicMiniGolf=function mountGolf(bridge){
  let style=document.getElementById('mgo-style');
  if(!style){style=document.createElement('style');style.id='mgo-style';style.textContent = `
body:has(#mgo[open]){overflow:hidden}
#mgo, #mgo *{box-sizing:border-box}
#mgo {
  --panel:#121d32;--well:#10192e;--line:#314665;--ink:#edf4ff;--muted:#b1c4dc;--wash:#1e3c47;--accent:#a7f7eb;
  inset:0;position:fixed;width:100%;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;color:var(--ink);
  background:#0b1428;font:14px/1.32 system-ui,sans-serif;overflow:hidden;
}
#mgo[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}
#mgo::backdrop{background:#060b18}
#mgo [hidden]{display:none!important}
#mgo :is(h1,h2,p,ol){margin:0}
#mgo button{font:inherit;min-height:37px;padding:5px 11px;border:1px solid var(--line);border-radius:9px;background:var(--panel);color:var(--ink)}
#mgo button:not(:disabled){cursor:pointer}
#mgo button:hover,#mgo button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}
#mgo button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
#mgo .mg-head,#mgo .mg-foot{display:flex;justify-content:space-between;align-items:center;gap:9px;padding:6px clamp(8px,2vw,24px);background:#111a2e}
#mgo .mg-head{padding-top:max(6px,env(safe-area-inset-top));border-bottom:1px solid var(--line)}
#mgo .mg-title{min-width:0}
#mgo h1{font-size:clamp(1rem,2.7vw,1.4rem);line-height:1.12}
#mgo .mg-context{color:var(--muted);font-size:.78rem;margin-top:3px;overflow-wrap:anywhere}
#mgo .mg-head-actions{display:flex;align-items:center;gap:5px;flex:none}
#mgo button[data-help]{min-width:36px;color:var(--cyan-glow,#65eaff);font-weight:800;font-size:1rem}
#mgo [data-leave]{color:#ffc1cc;border-color:#754658}
#mgo .mg-play{display:grid;grid-template-columns:minmax(0,1fr) clamp(174px,25vw,310px);min-height:0}
#mgo .mg-field{position:relative;min-height:0;min-width:0}
#mgo .mg-stage{
  position:absolute;inset:0;overflow:hidden;
  background:
    radial-gradient(circle at 24% 20%,#f4f1ffa6 0 1px,transparent 2px) 0 0 / 91px 76px,
    radial-gradient(circle at 55% 38%,#acd6ff80 0 1px,transparent 2px) 14px 31px / 107px 91px,
    radial-gradient(ellipse at 47% 12%,var(--sky-light,#302354),transparent 65%),
    linear-gradient(var(--sky-near,#18152f),var(--sky-far,#090f23))
}
#mgo canvas{width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y}
#mgo canvas[data-dragging],#mgo button[data-grabbed]{cursor:grabbing}
#mgo button.mg-ball-handle{position:absolute;left:0;top:0;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:transparent;touch-action:none;z-index:2}
#mgo .mg-ball-handle::before{content:"";position:absolute;inset:10px;border:1px solid #adfff0b0;border-radius:50%;box-shadow:0 0 8px #83ffdf74;pointer-events:none}
@media(prefers-reduced-motion:no-preference){
 #mgo button{transition:border-color 150ms,color 150ms,background-color 150ms}
 #mgo .mg-ball-handle::before{transition:scale 160ms,box-shadow 160ms}
 #mgo .mg-ball-handle[data-grabbed]::before{scale:.83;box-shadow:0 0 15px #83ffdfbe}
}
#mgo .mg-pull{position:absolute;inset:0;pointer-events:none;color:#cdfff2}
#mgo .mg-pull[data-full]{color:#ffe08a}
#mgo .mg-elastic{position:absolute;left:0;top:0;height:8px;transform-origin:0 50%;border-radius:999px;background:linear-gradient(90deg,#a9ffee20,currentColor);clip-path:polygon(0 36%,100% 0,100% 100%,0 64%)}
#mgo .mg-grip{position:absolute;left:0;top:0;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;border:2px solid currentColor;background:#092535ed;font:800 .76rem/1 system-ui}
#mgo .mg-course-overlay{position:absolute;top:8px;left:8px;right:8px;display:flex;justify-content:space-between;align-items:start;gap:6px;pointer-events:none}
#mgo .mg-ball-status,#mgo [data-time]{padding:5px 8px;border-radius:7px;background:#091528e6;color:#d9f5ff;font-size:.82rem}
#mgo [data-time]{flex:none;font-variant-numeric:tabular-nums;font-weight:700}
#mgo [data-time][data-low]{color:#ffafbb}
#mgo .mg-gesture{position:absolute;left:10px;bottom:8px;pointer-events:none;background:#0b162bdd;color:#d7f5ff;border-radius:7px;padding:5px 8px;font-size:.76rem}
#mgo .mg-foot{padding-bottom:max(6px,env(safe-area-inset-bottom));border-top:1px solid var(--line);min-height:34px}
#mgo .mg-foot p{min-width:0;overflow-wrap:anywhere}
#mgo .mg-foot [data-progress]{flex:none;color:var(--muted);font-size:.72rem}
#mgo .mg-pop{width:min(94%,530px);max-height:94dvh;margin:auto;padding:13px;color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:13px}
#mgo .mg-pop::backdrop{background:#050a15b9}
#mgo .mg-pop h2{font-size:1.08rem}
#mgo .mg-pop-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:7px}
#mgo .mg-standing{min-width:0;padding:clamp(5px,1.35dvh,12px);background:#121d32;border-inline-start:1px solid var(--line)}
#mgo .mg-standing-head{display:flex;align-items:center;justify-content:space-between;gap:5px;margin-bottom:6px;min-width:0}
#mgo .mg-standing-head h2{font-size:.95rem}
#mgo .mg-standing-head [data-score-unit]{color:var(--muted);font-size:.68rem;text-align:end}
#mgo .mg-standing-head [data-rematch]{padding:3px 6px;font-size:.72rem;white-space:nowrap}
#mgo .mg-score{display:grid;gap:clamp(2px,.6dvh,5px);list-style:none;padding:0}
#mgo .mg-score li{
  display:grid;grid-template-columns:2ch minmax(0,1fr) auto;column-gap:6px;align-items:center;
  min-width:0;padding:clamp(2px,.7dvh,6px) 7px;border-inline-start:2px solid var(--player);border-radius:6px;
  background:var(--well);background:linear-gradient(100deg,color-mix(in srgb,var(--player) 15%,var(--well)),var(--well) 80%);font-size:.8rem;
}
#mgo .mg-score li[aria-current=true]{box-shadow:inset 0 0 0 1px var(--player)}
#mgo .mg-score li>span,#mgo .mg-score b{font-variant-numeric:tabular-nums;text-align:end}
#mgo .mg-score li>span{color:var(--muted)}
#mgo .mg-score strong{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--player)}
#mgo .mg-score small{display:none;grid-column:2/-1;color:var(--muted)}
#mgo .mg-rules{margin:0;padding-left:18px;font-size:.85rem}
#mgo .mg-rules li+li{margin-top:6px}
@media(min-width:701px) and (min-height:610px){
 #mgo .mg-score small{display:block}
}
@media(pointer:coarse){
 #mgo button{min-height:44px}
 #mgo button.mg-ball-handle{width:58px;height:58px}
 #mgo .mg-ball-handle::before{inset:15px}
}
@media(max-width:700px) and (orientation:portrait){
 #mgo .mg-play{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto}
 #mgo .mg-standing{padding:4px 8px 5px;border-inline-start:0;border-top:1px solid var(--line);background:#101a2c}
 #mgo .mg-standing-head{margin-bottom:3px}
 #mgo .mg-standing-head h2{font-size:.79rem}
 #mgo .mg-score{grid-template-columns:repeat(2,minmax(0,1fr));gap:3px}
 #mgo .mg-score li{padding:2px 5px;column-gap:4px;font-size:.74rem}
}
@media(max-width:585px) and (orientation:portrait){
 #mgo .mg-head{display:grid;gap:4px}
 #mgo .mg-head-actions{justify-content:space-between}
 #mgo .mg-head-actions button{flex:1;min-width:0;padding-inline:4px;font-size:.75rem}
 #mgo .mg-head-actions [data-help]{flex:0 0 36px}
 #mgo .mg-foot{gap:5px;font-size:.75rem}
 #mgo .mg-course-overlay{top:5px;left:5px;right:5px}
}
@media (orientation:landscape) and (max-height:500px){
 #mgo .mg-head,#mgo .mg-foot{padding-block:2px}
 #mgo .mg-rules{columns:2;column-gap:25px}
 #mgo .mg-standing-head{margin-bottom:3px}
 #mgo .mg-standing-head h2{font-size:.78rem}
 #mgo .mg-score li{padding:1px 5px;font-size:.74rem}
}
@media (orientation:landscape) and (max-height:320px){
 #mgo .mg-play{grid-template-columns:minmax(0,1fr) clamp(192px,33vw,280px)}
 #mgo .mg-score{grid-template-columns:repeat(2,minmax(0,1fr))}
 #mgo .mg-score li{column-gap:3px}
}
`;
    document.head.append(style);
  }
  const root=document.createElement('dialog');root.id='mgo';root.setAttribute('aria-label','Mini Golf Orbitale');
  root.innerHTML = `
<header class="mg-head">
  <div class="mg-title"><h1 data-course-name>Mini Golf Orbitale</h1><p class="mg-context" data-course-feature></p></div>
  <div class="mg-head-actions">
    <button type="button" data-top aria-pressed="false">Vista</button>
    <button type="button" data-help aria-label="Come si gioca">?</button>
    <button type="button" data-leave>Esci</button>
  </div>
</header>
<div class="mg-play">
  <div class="mg-field">
    <div class="mg-stage" data-stage>
      <canvas data-view role="img" aria-label="Percorso di minigolf tridimensionale"></canvas>
      <div class="mg-pull" data-pull hidden aria-hidden="true">
        <div class="mg-elastic" data-elastic></div>
        <span class="mg-grip" data-grip><span data-grip-value>0%</span></span>
      </div>
      <button type="button" class="mg-ball-handle" data-handle aria-label="Pallina. Frecce per mira e potenza, Invio per tirare." hidden></button>
      <div class="mg-course-overlay"><span class="mg-ball-status" data-hits></span><span data-time aria-label="Tempo rimasto"></span></div>
      <span class="mg-gesture" data-gesture>Trascina la pallina e rilascia</span>
    </div>
  </div>
  <aside class="mg-standing" aria-labelledby="mg-standing-title">
    <div class="mg-standing-head">
      <h2 id="mg-standing-title">Classifica</h2>
      <span data-score-unit>Colpi · buche concluse</span>
      <button type="button" data-rematch hidden>Rivincita</button>
    </div>
    <ol class="mg-score" data-players role="list"></ol>
  </aside>
</div>
<footer class="mg-foot"><p data-state role="status"></p><span data-progress></span></footer>
<dialog class="mg-pop" data-guide aria-label="Come si gioca">
  <div class="mg-pop-head"><h2>Come si gioca</h2><form method="dialog"><button type="submit" autofocus>Chiudi</button></form></div>
  <ul class="mg-rules">
    <li>Trascina la pallina nella direzione opposta al tiro. Rilascia per tirare. Per annullare, torna vicino alla pallina.</li>
    <li>Fai scorrere il dito sul campo per ruotare. Premi Vista per osservare tutta la buca. Con Tab selezioni la pallina, poi puoi mirare con le frecce e tirare con Invio.</li>
    <li>Tutti giocano in parallelo. Le palline trasparenti mostrano i colpi degli altri giocatori.</li>
    <li>Hai 2:30 per buca e al massimo 8 tentativi. Una buca incompleta vale 9 colpi. Vince chi totalizza meno colpi.</li>
    <li>Un anello continuo indica un’imbucata prevista. Un anello tratteggiato segnala un possibile rimbalzo.</li>
  </ul>
</dialog>
`;
  document.body.append(root);
  const el=key=>root.querySelector('[data-'+key+']');
  const view=el('view'),handle=el('handle'),pull=el('pull');
  const palette=['#7ef4e8','#ffb57f','#c8abff','#f397c7','#98ed88','#87aaff','#f6e378','#ff8a8e','#78ddd5','#c3f097'];
  const peerOpacity=.68;
  const classic=[
    {
      name:'Cantiere Orbitale',feature:'Pendii e pannelli rotanti',bumper:'metal',
      traits:['Pannelli rotanti sul fairway','Pendenze laterali in avvicinamento','Green sopraelevato'],
      map:[
        '......gggg.','.....ggggg.','.....ggggg.','.....ttttt.','....rrrrr..','...tt.tttt.','...ttttttt.',
        '...ttttttt.','..ttttttt..','..tt..ttt..','.ttt..ttt..','.ttttttt...','.tttt......','.tttt......'
      ],
      tee:[2,12],cup:[8,1],ramp:4,rotor:[6,7],crystals:[[7,2],[3,10]],
      hills:[{at:[4,8],width:5,depth:5,rise:.78},{at:[9,6],width:4,depth:5,rise:.38}],
      open:[[3,8],[6,5],[9,5],[5,11]],ground:['#344b87','#3c588e'],green:['#258f87','#2b9a92'],
      side:'#172442',rail:'#859ccd',trim:'#e3ac72',sky:['#18152f','#090f23'],planet:['#d8a4ff','#55428d','#22224d']
    },
    {
      name:'Faglia Prismatica',feature:'Salto sul ghiaccio',bumper:'crystal',
      traits:['Doppia rampa sopra la fenditura','Il ghiaccio conserva lo slancio','Geyser e cristalli deviano il tiro'],
      map:[
        '..gggg.....','.gggggg....','.tttttttt..','.tiittttt..','.tiit.tttt.','.tiit.t..t.','.t...tijjt.',
        '.tt..tiiit.','.tt..ttttt.','.tttttttt..','..ttiiiit..','...ttiiit..','....ttttt..','....ttttt..'
      ],
      tee:[6,12],cup:[3,1],geyser:[5,8],crystals:[[7,7],[4,3],[6,10],[1,7]],
      jumps:[{row:6,from:7,to:8,rise:.92}],
      hills:[{at:[9,9],width:4,depth:7,rise:.57},{at:[1,5],width:5,depth:5,rise:.42}],
      open:[[5,8],[4,5],[2,7],[5,7],[3,9],[7,6],[8,6]],ground:['#236374','#277084'],green:['#248a71','#309a7f'],
      side:'#122e46',rail:'#a9ebf1',trim:'#dcf6ff',sky:['#102946','#061625'],planet:['#a1fff1','#3a92ae','#183959']
    },
    {
      name:'Tempio della Gravità',feature:'Salto, portali e nucleo',bumper:'stone',
      traits:['Rampa a sinistra del nucleo','I portali conservano lo slancio','Le conche curvano la traiettoria'],
      map:[
        '.....ggggg.','.....ggggg.','.....ttttt.','.....ttttt.','..tttttttt.','..tt..tttt.','..tt..tttt.',
        '..t...tttt.','..tjtttttt.','..ttttt.tt.','..ttttt.tt.','..ttttt.tt.','..ttttt....','..ttttt....'
      ],
      tee:[4,12],cup:[8,1],portals:[[2,9],[7,4]],vortex:[7,6],crystals:[[5,10],[8,2],[2,5]],
      jumps:[{row:8,from:3,to:3,rise:1.08}],
      hills:[{at:[5,9],width:4,depth:5,rise:.64},{at:[7,5],width:4.3,depth:5,rise:-.55}],
      open:[[6,5],[6,6],[6,7],[5,8],[3,8]],ground:['#4c3881','#58468d'],green:['#8e5c70','#9e6680'],
      side:'#261d48',rail:'#cab7ff',trim:'#ffd499',sky:['#2d193e','#100e24'],planet:['#ffb888','#b16a93','#402851']
    }
  ];
  function mapFrom(cols,rows,sections){
    const grid=Array.from({length:rows},()=>Array(cols).fill('.'));
    for(const [kind,left,top,right,bottom] of sections){
      for(let r=top;r<=bottom;r++)for(let c=left;c<=right;c++)grid[r][c]=kind;
    }
    return grid.map(line=>line.join(''));
  }
  const marea={
    name:'Giardini di Marea',feature:'Acqua bassa e correnti',par:3,bumper:'stone',
    map:mapFrom(13,13,[['t',1,8,5,12],['t',3,6,8,10],['t',6,3,11,7],['g',8,1,11,3],['w',5,7,7,8],['w',7,4,8,5]]),
    tee:[3,11],cup:[9,2],crystals:[[8,5],[4,9]],hills:[{at:[4,7],width:4,depth:4,rise:.45}],open:[],current:[1.7,.25],
    ground:['#328278','#3b8a79'],green:['#3b9b74','#58a985'],side:'#15364a',rail:'#a0ddd2',trim:'#ffd99c',
    sky:['#124056','#091a2f'],planet:['#c7fecf','#569998','#234c75']
  };
  const fucina={
    name:'Forgia di Io',feature:'Lava e pedane a spinta',par:4,bumper:'metal',
    map:mapFrom(13,14,[['t',7,10,11,13],['t',4,7,10,10],['t',2,4,6,8],['g',1,0,4,4],['l',5,8,7,9],['l',5,5,5,6],['a',4,7,4,8]]),
    tee:[9,12],cup:[2,1],crystals:[[9,9],[3,5]],hills:[{at:[7,10],width:5,depth:4,rise:.51}],open:[[10,7],[6,6]],boost:[0,-3.85],
    ground:['#835949','#8b604e'],green:['#9c8661','#a99670'],side:'#4f2631',rail:'#e9a975',trim:'#ffd266',
    sky:['#4d2023','#1d1328'],planet:['#ffc37d','#a95146','#431e39']
  };
  const vele={
    name:'Vele Solari',feature:'Vento laterale e mulini spaziali',par:5,bumper:'metal',
    map:mapFrom(14,16,[['t',1,12,5,15],['t',3,9,11,12],['t',8,4,11,10],['g',7,1,12,4],['b',4,9,7,10],['b',8,6,9,8],['b',9,3,10,4]]),
    tee:[2,14],cup:[10,1],crystals:[[10,8],[8,2]],hills:[{at:[8,10],width:5,depth:5,rise:.48}],open:[[5,9],[6,9],[8,7],[8,8]],
    wind:[3.6,-1.05],mills:[{at:[5,11],rate:1.18},{at:[10,5],rate:-1.43}],
    ground:['#546f94','#627f9d'],green:['#468589','#62a7a4'],side:'#252f51',rail:'#aedee9',trim:'#ffc58d',
    sky:['#283762','#111a35'],planet:['#fcdfb1','#7b86bf','#3e5177']
  };
  const titano={
    name:'Condotti di Titano',feature:'Tubi tra piattaforme sospese',par:5,bumper:'metal',
    map:mapFrom(14,14,[['t',1,8,5,13],['t',8,6,12,10],['t',8,3,12,6],['g',9,0,12,3],['w',10,6,11,7],['a',2,11,3,11]]),
    tee:[3,12],cup:[11,1],crystals:[[5,10],[9,6],[12,2]],hills:[{at:[9,6],width:5,depth:5,rise:.35}],open:[],
    current:[-.92,-.44],boost:[0,-2.1],tubes:[{inlet:[4,9],outlet:[9,8],dir:[0,-1]},{inlet:[11,5],outlet:[11,3],dir:[0,-1]}],
    ground:['#687986','#74848d'],green:['#507d78','#629d80'],side:'#253946',rail:'#b2dbde',trim:'#e6b0ff',
    sky:['#25334e','#0c1527'],planet:['#b7d9ff','#52688d','#263956']
  };
  const officina={
    name:'Officina Autonoma',feature:'Robot di servizio e nastri',par:6,bumper:'metal',
    map:mapFrom(15,16,[['t',8,12,13,15],['t',2,9,12,12],['t',2,5,6,10],['t',2,3,11,6],['g',1,0,4,4],['a',6,10,9,11],['a',3,6,4,8],['l',10,5,11,6]]),
    tee:[11,14],cup:[2,1],crystals:[[10,9],[5,6],[4,3]],hills:[{at:[6,10],width:6,depth:4,rise:.6}],open:[[2,9],[9,9]],
    boost:[-3.1,-1.8],robots:[{from:[4,11],to:[9,11],rate:1.05},{from:[5,5],to:[5,8],rate:1.45}],
    ground:['#7d6677','#8c7180'],green:['#6f8476','#7c9a86'],side:'#332849',rail:'#cad4f1',trim:'#ffd485',
    sky:['#3b284e','#101629'],planet:['#ffc6e5','#8c649b','#4e3d72']
  };
  const alieni={
    name:'Caccia agli UFO',feature:'Raggio traente e scorciatoie',par:6,bumper:'stone',
    map:mapFrom(15,16,[['t',1,12,5,15],['t',2,9,12,12],['t',2,5,5,10],['t',10,4,13,9],['t',4,4,12,6],['g',10,0,13,4],['w',5,10,8,11],['b',10,6,11,7]]),
    tee:[2,14],cup:[12,1],crystals:[[3,8],[11,7],[11,2]],hills:[{at:[5,5],width:5,depth:5,rise:.61}],open:[[4,6],[5,4],[7,6]],
    current:[1.25,.4],wind:[-2.3,-1.2],ufo:{from:[4,10],to:[10,10],release:[10,5],rate:1.03},
    ground:['#497f71','#68856d'],green:['#26977b','#57a386'],side:'#1c3841',rail:'#9dd8b5',trim:'#dafe9b',
    sky:['#233f57','#111726'],planet:['#e4feb1','#6c9d68','#344a62']
  };
  const cuore={
    name:'Cuore della Nebulosa',feature:'Lava, vento, salto e UFO',par:7,bumper:'crystal',
    map:mapFrom(16,16,[['t',10,12,14,15],['t',5,10,13,12],['t',4,7,8,10],['t',7,5,13,8],['t',2,3,12,5],['g',1,0,5,3],
      ['l',7,10,9,11],['w',10,5,12,6],['b',6,7,7,8],['a',4,8,4,9],['j',5,7,5,7],['.',5,6,5,6]]),
    tee:[12,14],cup:[3,1],crystals:[[12,11],[8,5],[4,3]],hills:[{at:[7,8],width:4,depth:5,rise:.74},{at:[3,4],width:4,depth:4,rise:-.48}],
    open:[[8,7],[11,5],[6,5],[5,7]],jumps:[{row:7,from:5,to:5,rise:1.09}],wind:[3.05,-1.4],boost:[0,-4.1],current:[-.75,-1.1],
    mills:[{at:[7,8],rate:1.2}],robots:[{from:[7,4],to:[11,4],rate:1.5}],
    tubes:[{inlet:[12,12],outlet:[12,8],dir:[-.7,-.7]}],ufo:{from:[8,11],to:[12,11],release:[7,5],rate:1.25},
    ground:['#6157a0','#775ca9'],green:['#6556a0','#886dae'],side:'#2a285b',rail:'#cabcf2',trim:'#f8bc89',
    sky:['#402958','#120f2d'],planet:['#ffc0ea','#9374c6','#452377']
  };
  const courses=[{...classic[0],par:3},marea,{...classic[1],par:4},fucina,vele,titano,{...classic[2],par:5},officina,alieni,cuore];
  const tournament={3:[0,4,9],5:[0,2,5,7,9],10:courses.map((_,i)=>i)};
  const size=2,radius=.18,cupRadius=.40,cupDepth=.74,cupFlagOffset=.63,gravity=12,step=1/120,TWO_PI=Math.PI*2;
  // Separate the short-putt range from the drives, with one scale for both aim modes.
  const launchCurve=[[0,0],[12,1.9],[25,5.2],[40,15.2],[65,23.6],[87,30.1],[100,32.8]];
  const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
  const length=(a,b)=>Math.hypot(a,b);
  const degrees=angle=>angle*Math.PI/180;
  const point=(course,[col,row])=>({x:(col-(course.cols-1)/2)*size,z:(row-(course.rows-1)/2)*size});
  const cell=(course,x,z)=>({col:Math.floor(x/size+course.cols/2),row:Math.floor(z/size+course.rows/2)});
  const tile=(course,col,row)=>course.map[row]?.[col]||'.';
  function floorAt(course,x,z){
    const gx=clamp(x/size+course.cols/2,0,course.cols),gz=clamp(z/size+course.rows/2,0,course.rows);
    const col=Math.min(Math.floor(gx),course.cols-1),row=Math.min(Math.floor(gz),course.rows-1),u=gx-col,v=gz-row;
    const [north,south]=[course.heights[row],course.heights[row+1]];
    const across=u>=v?north[col+1]-north[col]:south[col+1]-south[col];
    const down=u>=v?south[col+1]-north[col+1]:south[col]-north[col];
    return [north[col]+across*u+down*v,across/size,down/size];
  }
  const surface=(course,x,z)=>floorAt(course,x,z)[0];
  function liveEdge(course,col,row,dz){
    if(tile(course,col,row)==='j')return dz!==-1;
    return !course.open.some(([x,z])=>x===col&&z===row);
  }
  const directions=[[1,0],[-1,0],[0,1],[0,-1]];
  courses.forEach(course=>{
    course.cols=course.map[0].length;
    course.rows=course.map.length;
    course.start=point(course,course.tee);
    course.hole=point(course,course.cup);
    course.solid=course.crystals.map(pos=>point(course,pos));
    const hills=course.hills.map(({at,...hill})=>({...hill,...point(course,at)}));
    const ramp=course.ramp==null?null:point(course,[0,course.ramp]).z;
    course.heights=Array.from({length:course.rows+1},(_,row)=>Array.from({length:course.cols+1},(_,col)=>{
      const x=(col-course.cols/2)*size,z=(row-course.rows/2)*size;
      let y=ramp===null?0:1.25*clamp((ramp+1-z)/2,0,1);
      for(const hill of hills){
        const h=clamp(1-Math.hypot((x-hill.x)/hill.width,(z-hill.z)/hill.depth),0,1);
        y+=hill.rise*h*h*(3-2*h);
      }
      for(const jump of course.jumps||[])if(row===jump.row&&col>=jump.from&&col<=jump.to+1)y+=jump.rise;
      return y;
    }));
    course.mesh=[];
    course.boundaries=[];
    course.map.forEach((row,r)=>Array.from(row).forEach((type,c)=>{
      if(type==='.')return;
      const {x,z}=point(course,[c,r]);
      course.mesh.push({x,z,c,r,type});
      directions.forEach(([dx,dz])=>{
        if(tile(course,c+dx,r+dz)==='.')course.boundaries.push({x:x+dx,z:z+dz,dx,dz,rail:liveEdge(course,c,r,dz)});
      });
    }));
  });

  function freshBall(course,seat){
    const x=course.start.x+((seat%5)-2)*.27,z=course.start.z+(seat<5?-.19:.19);
    return {x,z,y:surface(course,x,z),vx:0,vz:0,vy:0,rotation:[0,0,0,1],hits:0,aim:0,holed:false,capped:false};
  }
  let room=null,players=[],ball=null,selected=0,rolling=null,angle=0,power=65,mapYaw=-.4,overhead=false,worldTime=0,showing=false;
  let follow=null,drag=null,lastTime=0,accumulated=0,lastPose=0,destroyed=false,frameId=0;
  let turnKey='',restored=false,pendingScore=null,ticking=false,lastStatus='',lastSeconds=-1;
  const ghosts=new Map(),colorsById=new Map();
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const touchScreen=window.matchMedia('(pointer: coarse)');
  const activeCourse=()=>courses[selected];
  const activeBall=()=>ball;
  const ended=piece=>Boolean(piece&&(piece.holed||piece.capped));
  const canShoot=()=>room?.state==='running'&&!!ball&&ball.hits<8&&!ended(ball)&&!(bridge.uid in room.scores)&&remaining()>0;
  const remaining=()=>room?.state==='running'?Math.max(0,bridge.holeTime+room.holeAt.toMillis()-bridge.now()):0;
  const notice=text=>{if(lastStatus!==text){lastStatus=text;el('state').textContent=text;}};
  function impact(text){
    rolling.event=text;
    notice(text);
  }
  const total=id=>room.records.reduce((sum,hole)=>sum+(hole[id]??9),0);
  const playerColor=id=>palette[colorsById.get(id)??0];
  function paintScores(){
    if(!room)return;
    const ranked=players.map(player=>({...player,total:total(player.uid)}))
      .sort((a,b)=>a.total-b.total||a.name.localeCompare(b.name,'it'));
    const votes=room.rematchVotes||[];
    const rematch=el('rematch');
    rematch.hidden=room.state!=='finished';
    rematch.disabled=players.length<2||votes.includes(bridge.uid)||room.rematchVotes===null;
    rematch.textContent=room.rematchVotes===null?'Rivincita annullata':'Rivincita ('+votes.length+'/'+players.length+')';
    el('score-unit').hidden=!rematch.hidden;
    let place=0;
    el('players').replaceChildren(...ranked.map((player,index)=>{
      const row=document.createElement('li'),position=document.createElement('span'),name=document.createElement('strong'),sum=document.createElement('b');
      const mine=player.uid===bridge.uid;
      if(mine)row.setAttribute('aria-current','true');
      if(ranked[index-1]?.total!==player.total)place=index+1;
      row.style.setProperty('--player',playerColor(player.uid));
      position.textContent=room.records.length?place:'–';
      name.textContent=player.name;name.title=player.name;
      sum.textContent=player.total;
      row.append(position,name,sum);
      if(room.state==='running'){
        const current=document.createElement('small');
        const score=room.scores[player.uid],pose=mine?ball:ghosts.get(player.uid);
        const hits=score??pose?.hits??0;
        const strokes=hits+(hits===1?' colpo':' colpi');
        current.textContent=score===9||pose?.capped?'Limite raggiunto':score!=null||pose?.holed?'In buca · '+strokes:
          (mine?rolling:pose?.moving)?'In movimento · '+strokes:strokes+' in questa buca';
        row.append(current);
      }
      return row;
    }));
  }
  function refresh(){
    if(!room||!ball)return;
    const course=activeCourse(),done=Object.keys(room.players).filter(id=>id in room.scores).length;
    el('course-name').textContent=course.name;
    el('course-feature').textContent='Buca '+(room.hole+1)+'/'+room.settings.holes+' · Par '+course.par+' · '+course.feature;
    el('hits').textContent=ended(ball)?'Buca conclusa':'Colpi · '+ball.hits+'/8';
    el('progress').textContent=room.state==='finished'?'Torneo concluso':done+'/'+players.length+' hanno finito';
    updateView();updateAim();
  }
  function updateAim(){
    const level=drag?.kind==='shot'?drag.power:power;
    el('grip-value').textContent=level+'%';
  }
  function nearCup(){
    return ball&&length(ball.x-activeCourse().hole.x,ball.z-activeCourse().hole.z)<2.8;
  }
  const wrapAngle=value=>((value+180)%360+360)%360-180;
  function setAim(value){
    angle=wrapAngle(value);
    ball.aim=angle;
    updateAim();
  }
  function updateView(){
    el('top').setAttribute('aria-pressed',String(overhead));
    el('top').textContent=overhead?'Torna al tiro':'Vista';
    el('gesture').textContent=overhead?'Scorri per ruotare':drag?.kind==='shot'?'Rilascia per tirare':'Trascina la pallina e rilascia';
    el('gesture').hidden=!overhead&&(!canShoot()||!!rolling);
    view.setAttribute('aria-label',overhead?'Vista 3D della buca intera':'Campo 3D. Trascina la pallina all’indietro per tirare.');
  }
  function selectHole(index){
    const old=activeCourse();
    if(old&&old!==courses[index]){renderer?.release?.(old);old.geometry=null;}
    selected=index;mapYaw=-.4;overhead=false;follow=null;rolling=null;accumulated=0;pendingScore=null;
    clearDrag();restored=false;lastSeconds=-1;ghosts.clear();
    const course=activeCourse(),stage=el('stage');
    window.cosmicCue?.(el('course-name'),'enter');
    if(!course.geometry)course.geometry=terrain(course);
    const seat=colorsById.get(bridge.uid)??0;
    ball=freshBall(course,seat);angle=0;power=65;
    stage.style.setProperty('--sky-near',course.sky[0]);stage.style.setProperty('--sky-far',course.sky[1]);stage.style.setProperty('--sky-light',course.planet[2]);
    notice('Trascina la tua pallina per tirare.');
  }
  function validRoundPose(p){
    return p&&p.round===room.round&&p.hole===room.hole&&[p.x,p.y,p.z,p.aim,p.hits].every(Number.isFinite);
  }
  function update(r,poses){
    if(destroyed||!r||r.state==='lobby')return;
    const old=room;
    room=r;
    let refreshScores=old!==r;
    if(old?.round!==r.round)colorsById.clear();
    const ids=Object.keys(r.players).sort();
    (r.order?.length?r.order:ids).forEach(id=>{if(!colorsById.has(id))colorsById.set(id,colorsById.size);});
    for(const id of ghosts.keys())if(!r.players[id])ghosts.delete(id);
    players=ids.map(uid=>({uid,name:r.players[uid].name}));
    const key=r.round+'-'+r.hole;
    if(key!==turnKey){
      turnKey=key;
      selectHole(tournament[r.settings.holes][r.hole]);
    }
    const found=new Map(poses.filter(validRoundPose).map(p=>[p.uid,p]));
    for(const {uid} of players){
      const p=found.get(uid);
      if(uid===bridge.uid){
        if(p&&!restored&&!rolling&&ball.hits===0){
          const floor=cell(activeCourse(),p.x,p.z);
          if(tile(activeCourse(),floor.col,floor.row)!=='.')Object.assign(ball,{x:p.x,z:p.z,y:surface(activeCourse(),p.x,p.z)});
          ball.hits=p.hits;ball.holed=p.holed;ball.aim=p.aim;angle=p.aim;restored=true;
          refreshScores=true;
          if(p.hits===8&&!p.holed&&!(bridge.uid in r.scores)&&r.state==='running'){
            ball.capped=true;
            pendingScore={key,value:9,pose:sample(false),retry:0,sending:false};
            notice('Limite di colpi raggiunto.');
          }
        }
        continue;
      }
      if(!ghosts.has(uid)){
        const spawned=freshBall(activeCourse(),colorsById.get(uid));
        ghosts.set(uid,p?{...p,target:p}:{...spawned,target:spawned});
      }else if(p){
        const ghost=ghosts.get(uid);
        refreshScores||=ghost.hits!==p.hits||ghost.holed!==p.holed||ghost.moving!==p.moving;
        ghost.target=p;ghost.hits=p.hits;ghost.holed=p.holed;ghost.moving=p.moving;
      }
    }
    if(bridge.uid in r.scores){
      if(pendingScore?.key===key)pendingScore=null;
      if(r.scores[bridge.uid]===9)ball.capped=true;else ball.holed=true;
      if(!rolling)notice('In attesa degli altri giocatori.');
    }
    if(r.state==='finished'){
      rolling=null;clearDrag();pendingScore=null;
      notice('Torneo concluso.');
    }
    if(refreshScores){refresh();paintScores();}
    if(old!==r){tick();draw();}
  }
  function sample(moving){
    return {round:room.round,hole:room.hole,x:clamp(ball.x,-48,48),y:clamp(ball.y,-15,22),z:clamp(ball.z,-48,48),
      aim:angle,hits:ball.hits,moving,holed:ball.holed&&!moving};
  }
  function sendPose(moving){
    if(room?.state!=='running')return;
    lastPose=bridge.now();
    bridge.pose(sample(moving));
  }
  function flushScore(){
    const pending=pendingScore;
    if(!pending||pending.sending||pending.key!==turnKey||bridge.now()<pending.retry)return;
    pending.sending=true;
    void bridge.score(pending.key,pending.value,pending.pose).then(()=>{
      if(pendingScore===pending)pendingScore=null;
    }).catch(()=>{
      if(pendingScore!==pending)return;
      pending.sending=false;pending.retry=bridge.now()+1200;
      notice('Invio del punteggio in corso…');
    });
  }
  function finishStroke(message){
    const restoreFocus=rolling.keyboard;
    if(message==='Tiro concluso'&&rolling.event)message=rolling.event;
    ball.vx=ball.vz=ball.vy=0;
    if(ball.hits>=8&&!ball.holed)ball.capped=true;
    rolling=null;
    if(ended(ball)){
      notice(ball.holed?'In buca! Aspettiamo gli altri.':'Limite di colpi raggiunto.');
      if(ball.holed)window.cosmicCue?.(el('state'),'confirm');
      pendingScore={key:turnKey,value:ball.holed?ball.hits:9,pose:sample(false),retry:0,sending:false};
      flushScore();
    }else{
      notice(message);sendPose(false);
    }
    refresh();
    paintScores();
    if(restoreFocus&&canShoot()){draw();handle.focus({preventScroll:true});}
  }
 
  function fire(keyboard=false){
    if(!canShoot()||rolling||drag?.kind==='shot')return;
    overhead=false;restored=true;
    const speed=shotSpeed(),aim=degrees(angle);
    lastTime=performance.now();accumulated=0;
    rolling={x:ball.x,z:ball.z,y:ball.y,elapsed:0,settling:0,dropping:0,cooldown:0,event:'',sink:null,lipped:false,keyboard,
      trail:[],airborne:false,landing:null,lastTrail:-1,transfer:null,dropMessage:'Fuori pista'};
    ball.vx=Math.sin(aim)*speed;ball.vz=-Math.cos(aim)*speed;ball.hits++;
    notice('Palla in movimento.');refresh();paintScores();sendPose(true);
  }
  function shotSpeed(level=power){
    for(let i=1;i<launchCurve.length;i++){
      const [high,fast]=launchCurve[i];
      if(level>high)continue;
      const [low,slow]=launchCurve[i-1];
      return slow+(fast-slow)*clamp((level-low)/(high-low),0,1);
    }
    return launchCurve[launchCurve.length-1][1];
  }
  function rollingGrip(type,speed,dt){
    if(!speed)return 0;
    // Surface resistance slows the roll, with extra drag on harder shots.
    const [resistance,drag,fast]=type==='i'?[.14,.28,.015]:type==='g'?[.28,1.45,.007]:type==='w'?[1.2,3.8,.035]:[.72,.67,.010];
    return Math.max(0,1-(resistance/speed+drag+fast*speed)*dt);
  }

  function rollOnGround(course,ball,type,across,down,dt){
    const speed=length(ball.vx,ball.vz),grip=rollingGrip(type,speed,dt);
    ball.vx=ball.vx*grip-across*gravity*.59*dt;
    ball.vz=ball.vz*grip-down*gravity*.59*dt;
    const push=type==='b'?course.wind:type==='w'&&speed>.42?course.current:type==='a'?course.boost:null;
    if(push){
      const strength=type==='b'?1+.41*Math.sin(worldTime*2.2):1;
      ball.vx+=push[0]*strength*dt;ball.vz+=push[1]*strength*dt;
    }
    const dx=course.hole.x-ball.x,dz=course.hole.z-ball.z,range=length(dx,dz);
    const edge=cupRadius+.045;
    if(range>=edge||range<.001)return;
    // A shallow bevel gives a grounded ball a small inward roll once it touches the rim.
    const blend=(1-range/edge)**.7;
    const braking=1-2.9*blend*dt,pull=10.8*blend*dt/range;
    ball.vx=ball.vx*braking+dx*pull;
    ball.vz=ball.vz*braking+dz*pull;
  }

  function bump(ball,x,z,influence,kick=0){
    const dx=ball.x-x,dz=ball.z-z,dist=length(dx,dz);
    if(dist>=influence)return false;
    const nx=dist>.002?dx/dist:1,nz=dist>.002?dz/dist:0;
    const inward=ball.vx*nx+ball.vz*nz;
    ball.x=x+nx*influence;ball.z=z+nz*influence;
    const impulse=Math.max(0,-1.65*inward)+kick;
    ball.vx+=nx*impulse;ball.vz+=nz*impulse;
    return true;
  }

  function movingPoint(course,actor){
    const a=point(course,actor.from),b=point(course,actor.to),t=.5+.5*Math.sin(worldTime*actor.rate);
    return {x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t};
  }
  function tubePosition(course,tube,t){
    const a=point(course,tube.inlet),b=point(course,tube.outlet);
    const y1=surface(course,a.x,a.z),y2=surface(course,b.x,b.z);
    return {x:a.x+(b.x-a.x)*t,y:y1+(y2-y1)*t-.92*Math.sin(Math.PI*t),z:a.z+(b.z-a.z)*t};
  }
  function startTransfer(ball,transfer,text){
    rolling.transfer={...transfer,x:ball.x,y:ball.y,z:ball.z,at:rolling.elapsed};
    ball.vx=ball.vy=ball.vz=0;
    impact(text);
  }
  function advanceTransfer(course,ball,shot){
    const via=shot.transfer,t=clamp((shot.elapsed-via.at)/via.duration,0,1);
    if(via.tube){
      const p=tubePosition(course,via.tube,t);
      const edge=Math.max(0,1-t*5);
      Object.assign(ball,{x:p.x+(via.x-p.x)*edge,y:p.y+(via.y-p.y)*edge,z:p.z+(via.z-p.z)*edge});
    }else{
      const exit=point(course,via.ufo.release),d=clamp((t-.22)/.66,0,1),ease=d*d*(3-2*d);
      ball.x=via.x+(exit.x-via.x)*ease;ball.z=via.z+(exit.z-via.z)*ease;
      const floor=via.y+(surface(course,exit.x,exit.z)-via.y)*ease;
      ball.y=floor+3.4*Math.sin(t*Math.PI);
    }
    if(t<1)return;
    const d=via.tube?via.tube.dir:[0,-1],speed=via.tube?5.8:2.4;
    ball.vx=d[0]*speed;ball.vz=d[1]*speed;ball.vy=0;
    ball.y=surface(course,ball.x,ball.z);
    shot.transfer=null;shot.cooldown=1.25;shot.airborne=false;
  }

  function gizmos(course,ball,air,dt){
    if(air<.5){
      for(const rock of course.solid){
        if(bump(ball,rock.x,rock.z,.48+radius))impact('Rimbalzo sui cristalli');
      }
    }
    if(course.rotor&&air<.65){
      const pivot=point(course,course.rotor),spin=worldTime*.85,c=Math.cos(spin),s=Math.sin(spin);
      const t=clamp((ball.x-pivot.x)*c+(ball.z-pivot.z)*s,-2.65,2.65);
      const kick=rolling.cooldown<=0?Math.abs(t)*1.45:0;
      if(bump(ball,pivot.x+t*c,pivot.z+t*s,.19+radius,kick)&&kick>0){
        rolling.cooldown=.18;impact('Pannello solare · tiro deviato');
      }
    }
    if(course.geyser&&air<.1&&Math.sin(worldTime*2.1)>.1&&rolling.cooldown<=0){
      const spot=point(course,course.geyser);
      if(length(ball.x-spot.x,ball.z-spot.z)<.88){
        ball.vy=5.6;ball.vx-=2.1;rolling.cooldown=1;
        impact('Getto attivo · palla sollevata');
      }
    }
    if(course.portals&&air<.22&&rolling.cooldown<=0){
      for(let i=0;i<2;i++){
        const start=point(course,course.portals[i]),end=point(course,course.portals[1-i]);
        if(length(ball.x-start.x,ball.z-start.z)>.56)continue;
        ball.x=end.x;ball.z=end.z;ball.y=surface(course,ball.x,ball.z);rolling.cooldown=.85;
        impact('Portale · slancio conservato');break;
      }
    }
    if(course.vortex){
      const center=point(course,course.vortex),dx=center.x-ball.x,dz=center.z-ball.z,r=length(dx,dz);
      if(r<2.85&&r>.06&&air<.65){
        const force=(2.85-r)*1.35*dt/r;
        ball.vx+=(dx-dz*.9)*force;ball.vz+=(dz+dx*.9)*force;
        bump(ball,center.x,center.z,.73);
        impact('Campo gravitazionale · traiettoria curva');
      }
    }
    if(air<.62){
      for(const mill of course.mills||[]){
        const p=point(course,mill.at),spin=worldTime*mill.rate,c=Math.cos(spin),s=Math.sin(spin);
        const length=mill.length??1.92;
        const d=clamp((ball.x-p.x)*c+(ball.z-p.z)*s,-length,length);
        const force=rolling.cooldown<=0?1.1+Math.abs(d)*1.6:0;
        if(bump(ball,p.x+d*c,p.z+d*s,.25+radius,force)&&force){rolling.cooldown=.26;impact('Mulino spaziale · tiro deviato');}
      }
      for(const robot of course.robots||[]){
        const p=movingPoint(course,robot);
        const force=rolling.cooldown<=0?1.9:0;
        if(bump(ball,p.x,p.z,.48+radius,force)&&force){rolling.cooldown=.32;impact('Robot di servizio · rimbalzo');}
      }
    }
    if(air<.14&&rolling.cooldown<=0){
      for(const tube of course.tubes||[]){
        const entry=point(course,tube.inlet);
        if(length(ball.x-entry.x,ball.z-entry.z)>.53)continue;
        startTransfer(ball,{tube,duration:.78},'Palla nel condotto');
        return;
      }
      if(course.ufo&&Math.sin(worldTime*1.8)>-.34){
        const p=movingPoint(course,course.ufo);
        if(length(ball.x-p.x,ball.z-p.z)<1.05)startTransfer(ball,{ufo:course.ufo,duration:1.12},'UFO · pallina riposizionata');
      }
    }
  }

  function rotateBall(ball,dx,dz){
    const travel=length(dx,dz);
    if(travel<.0001)return;
    const half=travel/(2*radius),c=Math.cos(half),s=Math.sin(half)/travel;
    const ax=dz*s,az=-dx*s,[x,y,z,w]=ball.rotation;
    ball.rotation=[c*x+ax*w-az*y,c*y+az*x-ax*z,c*z+az*w+ax*y,c*w-ax*x-az*z];
  }

  function cupContact(course,ball,fromX,fromZ){
    const cup=course.hole,dx=ball.x-fromX,dz=ball.z-fromZ;
    if(length(cup.x-ball.x,cup.z-ball.z)>cupRadius+.08+length(dx,dz))return null;
    const travel=length(dx,dz);
    const speed=length(ball.vx,ball.vz);
    const ux=travel>.0001?dx/travel:ball.vx/(speed||1);
    const uz=travel>.0001?dz/travel:ball.vz/(speed||1);
    const toward=(cup.x-fromX)*ux+(cup.z-fromZ)*uz;
    const reach=clamp(toward,0,travel);
    const nearest=length(fromX+ux*reach-cup.x,fromZ+uz*reach-cup.z);
    if(nearest>cupRadius+.08)return null;
    const offset=(fromX-cup.x)*-uz+(fromZ-cup.z)*ux;
    const chord=Math.sqrt(Math.max(0,cupRadius**2-offset**2));
    const pastCenter=travel-toward;
    // A more central approach gives the ball a longer path over the opening.
    const speedLimit=15.9*(chord/cupRadius)**.72;
    const sink=nearest<=cupRadius-radius*.22&&speed<=speedLimit&&(pastCenter<=chord*.34||speed<.8);
    const skip=!sink&&nearest<=cupRadius&&speed>=1.3&&pastCenter>=chord*.68;
    return {ux,uz,speed,offset,sink,skip};
  }

  function guideIntoCup(course,ball,shot,fromX,fromZ){
    const entry=cupContact(course,ball,fromX,fromZ);
    if(!entry){shot.lipped=false;return;}
    if(shot.lipped)return;
    const {ux,uz,speed,offset,sink,skip}=entry;
    if(sink){
      shot.sink={start:shot.elapsed,x:ball.x,z:ball.z,y:ball.y,ux,uz,speed};
      ball.vx=ball.vz=ball.vy=0;
      notice('In buca!');
      return;
    }
    if(!skip)return;

    // Keep forward momentum on a hard shot and deflect only a rim strike.
    const glanced=Math.abs(offset)>.15;
    const turn=glanced?Math.sign(offset)*Math.min(1.3,speed*.24):0;
    ball.vx=ball.vx*.91-uz*turn;
    ball.vz=ball.vz*.91+ux*turn;
    ball.vy=clamp(speed*.073,.26,.70);
    shot.lipped=true;
    impact(glanced?'Rimbalzo sul bordo':'La pallina scavalca la buca');
  }

  function integrate(dt){
    const ball=activeBall(),course=activeCourse(),shot=rolling;
    shot.elapsed+=dt;shot.cooldown=Math.max(0,shot.cooldown-dt);
    if(shot.sink){
      const sink=shot.sink,cup=course.hole,duration=reduceMotion.matches ? .38 : .72;
      const t=clamp((shot.elapsed-sink.start)/duration,0,1);
      const pull=(1-clamp(t/.53,0,1))**2;
      const drift=.115*clamp(sink.speed/5,0,1)*Math.sin(Math.PI*clamp(t/.86,0,1));
      const previousX=ball.x,previousZ=ball.z;
      ball.x=cup.x+(sink.x-cup.x)*pull+sink.ux*drift;
      ball.z=cup.z+(sink.z-cup.z)*pull+sink.uz*drift;
      const rim=surface(course,cup.x,cup.z);
      const fall=clamp((t-.14)/.80,0,1);
      ball.y=rim+(sink.y-rim)*pull-(cupDepth-.025)*fall**1.8;
      rotateBall(ball,ball.x-previousX,ball.z-previousZ);
      if(t===1){
        ball.holed=true;finishStroke('In buca!');
      }
      return;
    }
    if(shot.dropping){
      shot.dropping+=dt;ball.y-=dt*9;
      if(shot.dropping>.36){
        Object.assign(ball,{x:shot.x,z:shot.z,y:shot.y});
        finishStroke(shot.dropMessage);
      }
      return;
    }
    if(shot.transfer){advanceTransfer(course,ball,shot);return;}

    const old=cell(course,ball.x,ball.z),from=tile(course,old.col,old.row);
    const [height,across,down]=floorAt(course,ball.x,ball.z);
    const air=ball.y-height,ground=air<.035&&ball.vy===0&&from!=='.';
    if(from==='l'&&ground){
      shot.dropping=dt;shot.dropMessage='Lava · riparti dall’ultimo tiro';
      notice('Pallina nella lava');return;
    }
    if(ground)rollOnGround(course,ball,from,across,down,dt);
    gizmos(course,ball,air,dt);
    if(shot.transfer)return;
    const prevX=ball.x,prevZ=ball.z,prevY=ball.y;
    const x=prevX+ball.vx*dt,z=prevZ+ball.vz*dt,next=cell(course,x,z);
    const voidAhead=tile(course,next.col,next.row)==='.';
    if(voidAhead&&ground&&ball.vy===0){
      const dz=Math.sign(next.row-old.row);
      if(liveEdge(course,old.col,old.row,dz)){
        if(next.col!==old.col)ball.vx*=-.80;
        if(next.row!==old.row)ball.vz*=-.80;
      }else{
        if(from==='j'&&dz===-1&&ball.vz<-4.8){
          ball.vy=clamp(-ball.vz*.46,3.4,6.8);
          impact('Salto dalla rampa');
        }
        ball.x=x;ball.z=z;
      }
    }else{
      ball.x=x;ball.z=z;
    }
    const destination=cell(course,ball.x,ball.z),onFloor=tile(course,destination.col,destination.row)!=='.';
    const level=surface(course,ball.x,ball.z);
    if(ground&&onFloor&&ball.vy===0){
      ball.y=level;
      rotateBall(ball,ball.x-prevX,ball.z-prevZ);
    }else{
      ball.vy-=gravity*dt;ball.y+=ball.vy*dt;
      const canLand=prevY>=level-.095||from!=='.';
      if(onFloor&&canLand&&ball.y<=level){
        if(shot.airborne&&ball.vy<-2.1){
          shot.landing={x:ball.x,z:ball.z,y:level,time:shot.elapsed};
          impact('Atterraggio');
          ball.vx*=.87;ball.vz*=.87;
        }
        ball.y=level;ball.vy=0;shot.airborne=false;
      }else if(ball.y<Math.min(-1.4,level-1.15)||(!canLand&&onFloor&&ball.y<level-.14)){
        shot.dropping=dt;notice('Fuori pista…');return;
      }else{
        shot.airborne=true;
        rotateBall(ball,(ball.x-prevX)*.37,(ball.z-prevZ)*.37);
        if(shot.elapsed-shot.lastTrail>=.047){
          shot.trail.push({x:ball.x,z:ball.z,y:ball.y,time:shot.elapsed});
          if(shot.trail.length>12)shot.trail.shift();
          shot.lastTrail=shot.elapsed;
        }
      }
    }
    if(onFloor&&ball.vy===0){
      guideIntoCup(course,ball,shot,prevX,prevZ);
      if(shot.sink||ball.vy!==0)return;
      shot.settling=length(ball.vx,ball.vz)<.195?shot.settling+dt:0;
      if(shot.settling>=.19||shot.elapsed>13)finishStroke('Tiro concluso');
    }else shot.settling=0;
  }

  let lastPreview=null;
  function previewPutt(course,ball,bearing,level){
    if(length(ball.x-course.hole.x,ball.z-course.hole.z)>4.8)return null;
    if(lastPreview?.course===course&&lastPreview.x===ball.x&&lastPreview.z===ball.z&&
      lastPreview.bearing===bearing&&lastPreview.level===level)return lastPreview;
    const aim=degrees(bearing),speed=shotSpeed(level);
    const probe={x:ball.x,z:ball.z,vx:Math.sin(aim)*speed,vz:-Math.cos(aim)*speed};
    const preview={course,x:ball.x,z:ball.z,level,bearing,points:[],outcome:null};
    let total=0,mark=.24,settled=0;
    for(let time=0;time<3.6&&total<7.2;time+=step){
      const {x:fromX,z:fromZ}=probe;
      const before=cell(course,fromX,fromZ);
      const [,across,down]=floorAt(course,fromX,fromZ);
      rollOnGround(course,probe,tile(course,before.col,before.row),across,down,step);
      probe.x+=probe.vx*step;
      probe.z+=probe.vz*step;
      const next=cell(course,probe.x,probe.z);
      if(tile(course,next.col,next.row)==='.'||course.solid.some(rock=>length(rock.x-probe.x,rock.z-probe.z)<.48+radius))break;
      if(length(probe.x-course.hole.x,probe.z-course.hole.z)>5.2)break;
      total+=length(probe.x-fromX,probe.z-fromZ);
      const entry=cupContact(course,probe,fromX,fromZ);
      if(entry?.sink||entry?.skip){
        preview.outcome=entry.sink?'cup':'rim';
        break;
      }
      if(total>=mark){
        preview.points.push({x:probe.x,z:probe.z});
        mark+=.25;
      }
      settled=length(probe.vx,probe.vz)<.195?settled+step:0;
      if(settled>=.19){
        preview.outcome='stop';
        preview.end={x:probe.x,z:probe.z};
        break;
      }
    }
    lastPreview=preview;
    return preview;
  }

  function paintPuttPreview(models,course,preview){
    const {outcome,points,end}=preview;
    const color=outcome==='cup'?'#99ffe3':outcome==='rim'?'#ffd283':'#e8fff5';
    for(const {x,z} of points)models.disk(x,surface(course,x,z)+.035,z,.043,color,8);
    if(outcome==='stop'){
      const {x,z}=end,y=surface(course,x,z);
      models.disk(x,y+.039,z,.117,color,12);
      models.disk(x,y+.044,z,.077,course.green[0],12);
    }else if(outcome==='cup'||outcome==='rim'){
      const {x,z}=course.hole;
      const ring=(a,r)=>{
        const xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r;
        return [xx,surface(course,xx,zz)+.037,zz];
      };
      for(let i=0;i<20;i+=outcome==='cup'?1:2){
        const a=i*TWO_PI/20,b=(i+1)*TWO_PI/20;
        models.polygon([ring(a,.55),ring(b,.55),ring(b,.515),ring(a,.515)],color,false);
      }
    }
  }


  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const subtract=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  function unit(v){
    const n=Math.hypot(...v)||1;
    return v.map(a=>a/n);
  }
  const colors=new Map();
  function rgb(hex){
    if(!colors.has(hex)){
      const n=Number.parseInt(hex.slice(1),16);
      colors.set(hex,[(n>>16)/255,((n>>8)&255)/255,(n&255)/255]);
    }
    return colors.get(hex);
  }
  const blend=(a,b,t)=>a.map((value,i)=>value+(b[i]-value)*t);

  function mesh(){
    const vertices=[];
    const sun=unit([-.46,.74,.57]);
    function tinted(points,inks){
      for(let i=1;i<points.length-1;i++){
        for(const index of [0,i,i+1])vertices.push(...points[index],...inks[index]);
      }
    }
    function polygon(points,color,light=true){
      const normal=unit(cross(subtract(points[1],points[0]),subtract(points[2],points[0])));
      const shade=light ? .64+Math.abs(dot(normal,sun))*.38 : 1;
      const ink=rgb(color).map(n=>n*shade);
      tinted(points,points.map(()=>ink));
    }
    function smooth(points,color,normals){
      const base=rgb(color);
      const inks=normals.map(normal=>{
        const shade=.46+Math.max(0,dot(normal,sun))*.64+Math.max(0,normal[1])*.12;
        return base.map(channel=>Math.min(1,channel*shade));
      });
      tinted(points,inks);
    }
    function box(x,y,z,hx,hz,height,color,yaw=0){
      const c=Math.cos(yaw),s=Math.sin(yaw);
      const ring=level=>[[-hx,-hz],[hx,-hz],[hx,hz],[-hx,hz]].map(([u,v])=>[x+u*c-v*s,level,z+u*s+v*c]);
      const bottom=ring(y),top=ring(y+height);
      for(let i=0;i<4;i++){
        const j=(i+1)%4;
        polygon([bottom[i],bottom[j],top[j],top[i]],color);
      }
      polygon(top,color);
      polygon(bottom,color);
    }
    function roundedDeck(x,y,z,hx,hz,height,corner,color,yaw=0,arcs=3){
      const c=Math.cos(yaw),s=Math.sin(yaw);
      const round=Math.min(corner,hx,hz);
      const bevel=Math.min(round*.56,height*.3);
      const layers=[[0,bevel,-.7],[bevel,0,0],[height-bevel,0,0],[height,bevel,.75]];
      const rings=layers.map(([elevation,inset,vertical])=>{
        const result=[];
        for(let quadrant=0;quadrant<4;quadrant++){
          const sx=quadrant===0||quadrant===3?1:-1,sz=quadrant<2?1:-1;
          for(let i=0;i<=arcs;i++){
            const a=(quadrant+i/arcs)*Math.PI/2,u=Math.cos(a),v=Math.sin(a);
            const xx=sx*(hx-round)+(round-inset)*u,zz=sz*(hz-round)+(round-inset)*v;
            result.push({p:[x+xx*c-zz*s,y+elevation,z+xx*s+zz*c],n:unit([u*c-v*s,vertical,u*s+v*c])});
          }
        }
        return result;
      });
      for(let j=0;j<rings.length-1;j++){
        const a=rings[j],b=rings[j+1];
        for(let i=0;i<a.length;i++){
          const k=(i+1)%a.length,quad=[a[i],a[k],b[k],b[i]];
          smooth(quad.map(v=>v.p),color,quad.map(v=>v.n));
        }
      }
      polygon(rings[3].map(v=>v.p),color);
      polygon(rings[0].map(v=>v.p),color);
    }
    function tube(path,radius,height,color,closed=false,axis=[0,1,0],sides=8){
      const rings=path.map((point,i)=>{
        const previous=path[i===0?(closed?path.length-1:0):i-1];
        const next=path[i===path.length-1?(closed?0:i):i+1];
        const tangent=unit(subtract(next,previous)),across=unit(cross(tangent,axis)),up=unit(cross(across,tangent));
        return Array.from({length:sides},(_,j)=>{
          const a=j*TWO_PI/sides,c=Math.cos(a),s=Math.sin(a);
          return {
            p:point.map((n,k)=>n+across[k]*c*radius+up[k]*s*height),
            n:unit(across.map((n,k)=>n*c/radius+up[k]*s/height))
          };
        });
      });
      const intervals=closed?rings.length:rings.length-1;
      for(let i=0;i<intervals;i++){
        const first=rings[i],next=rings[(i+1)%rings.length];
        for(let j=0;j<sides;j++){
          const k=(j+1)%sides,quad=[first[j],first[k],next[k],next[j]];
          smooth(quad.map(v=>v.p),color,quad.map(v=>v.n));
        }
      }
      if(!closed){
        polygon(rings[0].map(v=>v.p),color);
        polygon(rings[rings.length-1].map(v=>v.p),color);
      }
    }
    function circle(x,y,z,r,n=18){
      return Array.from({length:n},(_,i)=>[x+r*Math.cos(i*TWO_PI/n),y,z+r*Math.sin(i*TWO_PI/n)]);
    }
    function disk(x,y,z,r,color,n=18){
      polygon(circle(x,y,z,r,n),color,false);
    }
    function pillar(x,y,z,r,h,color,n=8,topRadius=r){
      const low=circle(x,y,z,r,n),high=circle(x,y+h,z,topRadius,n);
      for(let i=0;i<n;i++){
        const j=(i+1)%n;
        polygon([low[i],low[j],high[j],high[i]],color);
      }
      polygon(high,color);polygon(low,color);
    }
    function ovoid(x,y,z,radii,color,n=12,levels=7,rotation=null){
      const axis=rotation?.slice(0,3);
      function row(j){
        const t=j*Math.PI/levels;
        return circle(0,Math.cos(t),0,Math.sin(t),n).map(local=>{
          let p=local;
          if(rotation){
            const twist=cross(axis,p).map(v=>2*v),turned=cross(axis,twist);
            p=p.map((v,i)=>v+rotation[3]*twist[i]+turned[i]);
          }
          return {p:[x+p[0]*radii[0],y+p[1]*radii[1],z+p[2]*radii[2]],n:unit(p.map((v,i)=>v/radii[i]))};
        });
      }
      let upper=row(0);
      for(let j=1;j<=levels;j++){
        const lower=row(j);
        for(let i=0;i<n;i++){
          const k=(i+1)%n;
          const ink=rotation&&(i===1||i===2)&&j>=3&&j<=levels-1?'#f9feff':color;
          const face=j===1?[upper[i],lower[k],lower[i]]:j===levels?[upper[i],upper[k],lower[i]]:
            [upper[i],upper[k],lower[k],lower[i]];
          smooth(face.map(v=>v.p),ink,face.map(v=>v.n));
        }
        upper=lower;
      }
    }
    function sphere(x,y,z,r,color,n=12,levels=7,rotation=null){
      ovoid(x,y,z,[r,r,r],color,n,levels,rotation);
    }
    return {polygon,tinted,box,roundedDeck,tube,disk,pillar,sphere,ovoid,data:()=>new Float32Array(vertices)};
  }

  function camera(){
    const course=activeCourse(),ball=follow||activeBall();
    const aspect=width/height;
    let target,eye,verticalFov;
    if(overhead){
      target=course.center;
      verticalFov=48;
      const offset=unit([Math.sin(mapYaw)*.52,.91,Math.cos(mapYaw)*.52]);
      const forward=offset.map(n=>-n),right=unit(cross(forward,[0,1,0])),up=cross(right,forward);
      const limit=Math.tan(degrees(verticalFov/2))*.77;
      const distance=course.bounds.reduce((minimum,point)=>{
        const relative=subtract(point,target);
        const depth=dot(relative,forward);
        return Math.max(minimum,Math.abs(dot(relative,right))/(limit*aspect)-depth,Math.abs(dot(relative,up))/limit-depth);
      },10);
      eye=target.map((n,i)=>n+offset[i]*distance);
    }else{
      const yaw=degrees(angle),dx=Math.sin(yaw),dz=-Math.cos(yaw);
      const sink=rolling?.sink;
      const closing=sink&&!reduceMotion.matches?clamp((rolling.elapsed-sink.start)/.51,0,1):0;
      const approaching=closing*closing*(3-2*closing);
      const cupRange=length(ball.x-course.hole.x,ball.z-course.hole.z);
      const reach=5.4-clamp((3.3-cupRange)/1.4,0,1)*.48-approaching*1.26;
      const ahead=2.6-approaching*2.1;
      eye=[ball.x-dx*reach,Math.max(.7,ball.y)+2.05+approaching*.28,ball.z-dz*reach];
      target=[ball.x+dx*ahead,Math.max(0,ball.y)+.28,ball.z+dz*ahead];
      verticalFov=width/height<1.16?62:53;
    }
    const forward=unit(subtract(target,eye)),right=unit(cross(forward,[0,1,0])),up=cross(right,forward);
    const slope=Math.tan(degrees(verticalFov/2));
    return {eye,forward,right,up,slope,aspect};
  }

  function projectToView(cam,point){
    const relative=subtract(point,cam.eye),depth=dot(relative,cam.forward);
    if(depth<.08)return null;
    return {
      x:width/2*(1+dot(relative,cam.right)/(depth*cam.slope*cam.aspect)),
      y:height/2*(1-dot(relative,cam.up)/(depth*cam.slope))
    };
  }

  function paintPull(cam){
    const ball=activeBall(),point=projectToView(cam,[ball.x,ball.y+radius,ball.z]);
    const available=!overhead&&!rolling&&canShoot()&&point&&point.x>=0&&point.x<=width&&point.y>=0&&point.y<=height;
    handle.hidden=!available;
    const draft=drag?.kind==='shot'?drag:null;
    pull.hidden=!(available&&draft);
    if(!available)return;
    handle.style.transform='translate3d('+point.x+'px,'+point.y+'px,0) translate(-50%,-50%)';
    if(!draft)return;
    const distance=length(draft.dx,draft.dy),shown=Math.min(distance,draft.limit);
    const factor=distance?shown/distance:0;
    const endpointX=clamp(point.x+draft.dx*factor,22,width-22);
    const endpointY=clamp(point.y+draft.dy*factor,22,height-22);
    const dx=endpointX-point.x,dy=endpointY-point.y;
    const elastic=el('elastic'),grip=el('grip');
    elastic.style.width=length(dx,dy)+'px';
    elastic.style.transform='translate3d('+point.x+'px,'+(point.y-4)+'px,0) rotate('+Math.atan2(dy,dx)+'rad)';
    grip.style.transform='translate3d('+endpointX+'px,'+endpointY+'px,0) translate(-50%,-50%)';
    pull.toggleAttribute('data-full',draft.power>=85);
  }

  function createWebGL(){
    const gl=view.getContext('webgl',{alpha:true,antialias:true});
    if(!gl||typeof gl.createShader!=='function')return null;
    const vertex=[
      'attribute vec3 pos; attribute vec3 ink;',
      'uniform vec3 eye, side, up, forward; uniform vec2 lens;',
      'varying vec3 vColor; varying float vDepth;',
      'void main(){',
      ' vec3 v=pos-eye; float d=dot(v,forward);',
      ' gl_Position=vec4(dot(v,side)/lens.x,dot(v,up)/lens.y,1.00134*d-.160107,d);',
      ' vColor=ink; vDepth=d;',
      '}'
    ].join('\n');
    const fragment=[
      'precision mediump float;',
      'varying vec3 vColor; varying float vDepth; uniform vec3 mist; uniform float opacity;',
      'void main(){ gl_FragColor=vec4(mix(vColor,mist,smoothstep(26.0,100.0,vDepth)*0.54),opacity); }'
    ].join('\n');
    function shader(type,code){
      const result=gl.createShader(type);
      gl.shaderSource(result,code);gl.compileShader(result);
      if(!gl.getShaderParameter(result,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(result));
      return result;
    }
    const program=gl.createProgram();
    const shaders=[shader(gl.VERTEX_SHADER,vertex),shader(gl.FRAGMENT_SHADER,fragment)];
    for(const compiled of shaders)gl.attachShader(program,compiled);
    gl.linkProgram(program);
    for(const compiled of shaders)gl.deleteShader(compiled);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    const pos=gl.getAttribLocation(program,'pos'),ink=gl.getAttribLocation(program,'ink');
    const uniforms=Object.fromEntries(['eye','side','up','forward','lens','mist','opacity'].map(key=>[key,gl.getUniformLocation(program,key)]));
    const buffers=new Map();
    const moving=gl.createBuffer();
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0,0,0,0);
    gl.useProgram(program);
    function paint(buffer,count){
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.enableVertexAttribArray(pos);gl.enableVertexAttribArray(ink);
      gl.vertexAttribPointer(pos,3,gl.FLOAT,false,24,0);
      gl.vertexAttribPointer(ink,3,gl.FLOAT,false,24,12);
      gl.drawArrays(gl.TRIANGLES,0,count);
    }
    return {
      draw(course,cam,live){
        gl.viewport(0,0,view.width,view.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.uniform3fv(uniforms.eye,cam.eye);gl.uniform3fv(uniforms.side,cam.right);
        gl.uniform3fv(uniforms.up,cam.up);gl.uniform3fv(uniforms.forward,cam.forward);
        gl.uniform3fv(uniforms.mist,rgb(course.sky[0]));
        gl.uniform2f(uniforms.lens,cam.slope*cam.aspect,cam.slope);
        if(!buffers.has(course)){
          const buffer=gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
          gl.bufferData(gl.ARRAY_BUFFER,course.geometry,gl.STATIC_DRAW);
          buffers.set(course,buffer);
        }
        gl.uniform1f(uniforms.opacity,1);
        paint(buffers.get(course),course.geometry.length/6);
        gl.bindBuffer(gl.ARRAY_BUFFER,moving);gl.bufferData(gl.ARRAY_BUFFER,live.solid,gl.DYNAMIC_DRAW);
        paint(moving,live.solid.length/6);
        if(live.ghost.length){
          gl.enable(gl.BLEND);gl.enable(gl.CULL_FACE);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
          gl.depthMask(false);gl.uniform1f(uniforms.opacity,peerOpacity);
          gl.bufferData(gl.ARRAY_BUFFER,live.ghost,gl.DYNAMIC_DRAW);paint(moving,live.ghost.length/6);
          gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);
        }
      },
      release(course){
        if(buffers.has(course)){gl.deleteBuffer(buffers.get(course));buffers.delete(course);}
      },
      destroy(){
        for(const buffer of buffers.values())gl.deleteBuffer(buffer);
        buffers.clear();gl.deleteBuffer(moving);gl.deleteProgram(program);
      }
    };
  }

  // The same perspective geometry is available when a browser lacks WebGL.
  function createSoftwareView(){
    const ctx=view.getContext('2d');
    if(!ctx)return null;
    return {
      frameInterval:33,
      draw(course,cam,live){
        const faces=[];
        function project(data,alpha=1){
          for(let i=0;i<data.length;i+=18){
            const projected=[];
            for(let v=0;v<3;v++){
              const j=i+v*6,rel=subtract([data[j],data[j+1],data[j+2]],cam.eye),d=dot(rel,cam.forward);
              if(d<.08||d>119)break;
              projected.push([width/2*(1+dot(rel,cam.right)/(d*cam.slope*cam.aspect)),
                height/2*(1-dot(rel,cam.up)/(d*cam.slope)),d]);
            }
            if(projected.length!==3)continue;
            if(projected.every(p=>p[0]<0)||projected.every(p=>p[0]>width)||
              projected.every(p=>p[1]<0)||projected.every(p=>p[1]>height))continue;
            const color=[3,4,5].map(c=>Math.round((data[i+c]+data[i+c+6]+data[i+c+12])*85));
            faces.push({projected,color,alpha,depth:projected.reduce((sum,p)=>sum+p[2],0)/3});
          }
        }
        project(course.geometry);project(live.solid);project(live.ghost,peerOpacity);
        ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);
        faces.sort((a,b)=>b.depth-a.depth);
        for(const {projected,color,alpha} of faces){
          ctx.globalAlpha=alpha;
          ctx.beginPath();projected.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
          ctx.fillStyle='rgb('+color.join(',')+')';ctx.fill();
        }
        ctx.globalAlpha=1;
      }
    };
  }

  function modelCup(field,course,palette){
    const {x,z}=course.hole,centerY=surface(course,x,z);
    const collar=cupRadius+.10,lip=cupRadius+.032,inside=cupRadius-.031;
    function at(a,r,offset=0){
      const xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r;
      return [xx,surface(course,xx,zz)+offset,zz];
    }
    const below=(a,r,depth)=>[x+Math.cos(a)*r,centerY-depth,z+Math.sin(a)*r];
    function square(a){
      return at(a,1/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))));
    }
    for(let i=0;i<40;i++){
      const a=i*TWO_PI/40,b=(i+1)*TWO_PI/40;
      field.polygon([square(a),square(b),at(b,collar),at(a,collar)],palette,false);
      field.polygon([at(a,collar),at(b,collar),at(b,lip,.018),at(a,lip,.018)],'#a9b8aa');
      field.polygon([at(a,lip,.018),at(b,lip,.018),at(b,cupRadius,.010),at(a,cupRadius,.010)],'#f3f3d8');
      field.polygon([at(a,cupRadius,.010),at(b,cupRadius,.010),below(b,inside,.15),below(a,inside,.15)],'#8599a6');
      field.polygon([below(a,inside,.15),below(b,inside,.15),below(b,inside,.43),below(a,inside,.43)],'#44596e');
      field.polygon([below(a,inside,.43),below(b,inside,.43),below(b,inside,cupDepth),below(a,inside,cupDepth)],'#23384b');
    }
    field.disk(x,centerY-cupDepth,z,inside+.006,'#111b30',40);
    field.disk(x,centerY-cupDepth+.004,z,inside*.76,'#0b1325',24);
    const flagX=x+cupFlagOffset,flagZ=z+.06,flagY=surface(course,flagX,flagZ);
    field.pillar(flagX,flagY,flagZ,.10,.09,'#d6d8b7',8,.06);
    field.pillar(flagX,flagY+.06,flagZ,.029,2.08,'#ecf1e5',8);
    field.sphere(flagX,flagY+2.17,flagZ,.059,'#fff5c4',9,6);
  }

  function roundedBoundaries(edges){
    const key=point=>point.join(',');
    const segments=edges.map(edge=>({
      ...edge,from:[edge.x+edge.dz,edge.z-edge.dx],to:[edge.x-edge.dz,edge.z+edge.dx]
    }));
    const starts=new Map(),ends=new Set();
    for(const edge of segments){
      const id=key(edge.from);
      if(!starts.has(id))starts.set(id,[]);
      starts.get(id).push(edge);
      ends.add(key(edge.to));
    }
    const ordered=[...segments.filter(edge=>!ends.has(key(edge.from))),...segments];
    const paths=[],unused=new Set(segments);
    for(const seed of ordered){
      if(!unused.has(seed))continue;
      const path=[seed.from],origin=key(seed.from);
      let edge=seed,closed=false;
      while(edge){
        unused.delete(edge);
        const end=key(edge.to);
        if(end===origin){closed=true;break;}
        path.push(edge.to);
        const candidates=(starts.get(end)||[]).filter(next=>unused.has(next));
        const turn=next=>edge.dx*next.dz-edge.dz*next.dx;
        edge=candidates.sort((a,b)=>turn(b)-turn(a))[0];
      }
      const points=path.flatMap((corner,i)=>{
        if(!closed&&(i===0||i===path.length-1))return [corner];
        const incoming=path[(i-1+path.length)%path.length];
        const outgoing=path[(i+1)%path.length];
        if(incoming[0]===outgoing[0]||incoming[1]===outgoing[1])return [corner];
        const before=blend(corner,incoming,.18),after=blend(corner,outgoing,.18);
        return Array.from({length:5},(_,j)=>{
          const t=j/4;
          return blend(blend(before,corner,t),blend(corner,after,t),t);
        });
      });
      paths.push({points,closed});
    }
    return paths;
  }

  function sculptBumper(field,course,x,y,z){
    if(course.bumper==='metal'){
      field.pillar(x,y,z,.48,.11,'#364e66',19,.45);
      field.ovoid(x,y+.29,z,[.47,.24,.47],'#b4c9db',18,10);
      field.ovoid(x,y+.38,z,[.29,.21,.29],'#557f9f',16,8);
      field.pillar(x,y+.545,z,.14,.047,'#e8c888',14,.116);
    }else if(course.bumper==='crystal'){
      field.pillar(x,y,z,.48,.11,'#285170',12,.43);
      for(const [dx,dz,r,h,tint] of [[0,0,.32,.96,'#75c6e1'],[.24,.20,.16,.57,'#9ff2f5'],[-.28,-.14,.15,.69,'#6594ca']]){
        field.pillar(x+dx,y+.06,z+dz,r,h*.71,tint,6,r*.65);
        field.pillar(x+dx,y+.06+h*.71,z+dz,r*.65,h*.29,tint,6,.008);
      }
    }else{
      field.ovoid(x,y+.12,z,[.48,.14,.48],'#534275',18,9);
      field.ovoid(x,y+.51,z,[.35,.59,.33],'#a585bc',18,12);
      field.pillar(x,y+.075,z,.41,.077,'#e2b982',20,.385);
      field.ovoid(x,y+1.06,z,[.17,.165,.17],'#ffd997',14,8);
    }
  }

  function modelFixtures(field,course){
    if(course.rotor){
      const {x,z}=point(course,course.rotor),y=surface(course,x,z);
      field.disk(x,y+.038,z,.81,'#26375d');
      field.ovoid(x,y+.21,z,[.58,.23,.58],'#8b9ecc',20,10);
      field.ovoid(x,y+.64,z,[.42,.60,.42],'#bccfef',20,11);
      field.ovoid(x,y+1.02,z,[.32,.19,.32],'#f6bd62',17,9);
      field.ovoid(x,y+1.10,z,[.22,.15,.22],'#648eb9',16,8);
      field.pillar(x,y+1.24,z,.037,.48,'#e2f9ff',10);
      field.sphere(x,y+1.72,z,.072,'#7fffe0',8,5);
    }
    if(course.geyser){
      const {x,z}=point(course,course.geyser),y=surface(course,x,z);
      field.disk(x,y+.025,z,1.0,'#8fdbd5');
      field.ovoid(x,y+.09,z,[.59,.15,.59],'#b0ddeb',17,8);
      field.pillar(x,y+.09,z,.39,.15,'#427f9e',16,.35);
      field.disk(x,y+.251,z,.326,'#99f4e7',24);
    }
    course.portals?.forEach((pos,i)=>{
      const {x,z}=point(course,pos),y=surface(course,x,z),color=i?'#ffbaf2':'#85fff0';
      field.disk(x,y+.023,z,.79,color);
      field.disk(x,y+.029,z,.66,i?'#9b4dba':'#278eaa');
      for(const side of [-1,1]){
        field.ovoid(x+side*.85,y+.14,z,[.22,.18,.22],i?'#724f93':'#487894',14,8);
      }
      const arch=Array.from({length:22},(_,k)=>{
        const a=k*Math.PI/21;
        return [x+Math.cos(a)*.84,y+.24+Math.sin(a)*1.39,z];
      });
      field.tube(arch,.124,.145,i?'#7d579e':'#547e9f',false,[0,0,1],10);
      for(const face of [-1,1]){
        field.tube(arch.map(([x,y,z])=>[x,y,z+face*.112]),.038,.035,color,false,[0,0,1],7);
      }
    });
    if(course.vortex){
      const {x,z}=point(course,course.vortex),y=surface(course,x,z);
      field.ovoid(x,y+.13,z,[.73,.22,.73],'#9060bd',22,11);
      field.ovoid(x,y+.55,z,[.47,.60,.47],'#72608c',18,11);
    }
    for(const tube of course.tubes||[]){
      const path=Array.from({length:16},(_,i)=>{
        const p=tubePosition(course,tube,i/15);
        return [p.x,p.y-.14,p.z];
      });
      field.tube(path,.38,.32,'#467995',false,[0,1,0],12);
      for(const [i,pos] of [tube.inlet,tube.outlet].entries()){
        const {x,z}=point(course,pos),y=surface(course,x,z);
        field.pillar(x,y-.03,z,.63,.15,'#50708c',16,.58);
        field.disk(x,y+.13,z,.54,i?'#f1a8ed':'#9cece3',24);
        field.disk(x,y+.133,z,.37,'#1e314c',24);
      }
    }
    for(const mill of course.mills||[]){
      const {x,z}=point(course,mill.at),y=surface(course,x,z);
      field.ovoid(x,y+.11,z,[.56,.16,.56],'#505f82',14,8);
      field.pillar(x,y+.12,z,.26,.47,'#a1b8d9',12,.17);
    }
  }

  const surfaceTones={
    i:['#5ca5bc','#72b7cb'],j:['#3a8f83','#4a9a8e'],w:['#20729a','#2d9cbb'],
    l:['#b63b2f','#f56f2c'],b:['#586abb','#7689ce'],a:['#ac7546','#d29159']
  };
  function terrain(course){
    const field=mesh();
    course.mesh.forEach(({x,z,c,r,type})=>{
      const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
      const top=corners.map(([dx,dz])=>[x+dx,surface(course,x+dx,z+dz),z+dz]),base=top.map(([a,b,c])=>[a,b-1,c]);
      directions.forEach(([dx,dz],i)=>{
        if(tile(course,c+dx,r+dz)!=='.')return;
        const edge=[1,3,2,0][i],j=(edge+1)%4;
        const n=top[edge],m=top[j],lip=[n[0],n[1]-.26,n[2]],edgeLip=[m[0],m[1]-.26,m[2]];
        field.polygon([base[edge],base[j],edgeLip,lip],course.side);
        field.polygon([lip,edgeLip,m,n],course.ground[0]);
      });
      const tones=type==='g'?course.green:surfaceTones[type]||course.ground;
      const tint=([x,,z])=>blend(rgb(tones[0]),rgb(tones[1]),.50+.34*Math.sin(x*.48+z*.27)+.13*Math.cos(z*.79));
      if(c===course.cup[0]&&r===course.cup[1])modelCup(field,course,tones[0]);
      else field.tinted(top,top.map(tint));
      if(type==='i'||type==='r'){
        for(const shift of [-.36,.33]){
          const at=z+shift,other=at+.16;
          const mark=(x,z)=>[x,surface(course,x,z)+.021,z];
          field.polygon([mark(x-.66,at),mark(x+.56,other),mark(x+.56,other+.035),mark(x-.66,at+.035)],type==='i'?'#d0f8ff':'#9abeea',false);
        }
      }
      if(type==='w'||type==='l'){
        const bright=type==='w'?'#5bb6ce':'#ffb54d',base=type==='w'?'#2a8dab':'#f27531';
        for(let i=0;i<3;i++){
          const zz=z-.62+i*.58,xx=x+Math.sin((c+1)*(r+3)+i)*.28;
          const mark=(x,z)=>[x,surface(course,x,z)+.023,z];
          field.polygon([mark(xx-.38,zz),mark(xx+.23,zz-.08),mark(xx+.35,zz+.035),mark(xx-.26,zz+.09)],i===1?bright:base,false);
        }
      }
      if(type==='b'||type==='a'){
        const dx=type==='b'?course.wind[0]:course.boost[0],dz=type==='b'?course.wind[1]:course.boost[1];
        const d=Math.hypot(dx,dz),vx=dx/d,vz=dz/d;
        const mark=(side,along)=>{
          const xx=x+vx*along+vz*side,zz=z+vz*along-vx*side;
          return [xx,surface(course,xx,zz)+.029,zz];
        };
        field.polygon([mark(-.35,-.28),mark(0,.44),mark(.35,-.28),mark(0,-.11)],type==='b'?'#d0dfff':'#fff0b4',false);
      }
      if(type==='j'){
        const arrow=(dx,dz)=>[x+dx,surface(course,x+dx,z+dz)+.032,z+dz];
        for(const offset of [-.56,-.06,.43]){
          field.polygon([arrow(-.62,offset+.22),arrow(0,offset-.24),arrow(.62,offset+.22),
            arrow(.4,offset+.26),arrow(0,offset-.005),arrow(-.4,offset+.26)],'#cbffe0',false);
        }
        field.roundedDeck(x,surface(course,x,z-1)-.31,z-.999,.93,.073,.10,.063,'#83ffe4');
      }
    });
    const loft=(points,offset,closed)=>{
      const lifted=points.map(([x,z])=>[x,surface(course,x,z)+offset,z]);
      return lifted.filter((p,i)=>{
        if(!closed&&(i===0||i===lifted.length-1))return true;
        const previous=lifted[(i+lifted.length-1)%lifted.length],next=lifted[(i+1)%lifted.length];
        return Math.hypot(...cross(subtract(p,previous),subtract(next,p)))>.001;
      });
    };
    for(const {points,closed} of roundedBoundaries(course.boundaries)){
      field.tube(loft(points,-.15,closed),.19,.17,course.ground[0],closed);
      field.tube(loft(points,-.34,closed),.087,.083,course.rail,closed);
    }
    for(const {points,closed} of roundedBoundaries(course.boundaries.filter(edge=>edge.rail))){
      field.tube(loft(points,.064,closed),.116,.143,course.rail,closed);
      field.tube(loft(points,.203,closed),.065,.041,course.trim,closed);
    }
    course.boundaries.forEach(({x,z,dx,dz,rail})=>{
      if(rail)return;
      const y=surface(course,x,z);
      for(const shift of [-.68,0,.68]){
        field.roundedDeck(x-dz*shift,y+.013,z-dx*shift,dx ? .06 : .24,dz ? .06 : .24,.033,.042,course.trim);
      }
    });
    for(const jump of course.jumps||[]){
      const first=point(course,[jump.from,jump.row]),last=point(course,[jump.to,jump.row]);
      const z=first.z-.83,left=first.x-.88,right=last.x+.88;
      const yl=surface(course,left,z),yr=surface(course,right,z);
      const arch=Array.from({length:19},(_,i)=>{
        const t=i/18;
        return [left+(right-left)*t,yl+(yr-yl)*t+.93+.94*Math.sin(t*Math.PI),z];
      });
      for(const x of [left,right]){
        const y=surface(course,x,z);
        field.pillar(x,y,z,.17,.13,'#546386',12,.135);
        field.pillar(x,y+.10,z,.106,.91,'#537d9a',14,.099);
      }
      field.tube(arch,.125,.105,'#82cfc9',false,[0,0,1],10);
      field.tube(arch.map(([x,y,z])=>[x,y,z+.091]),.035,.033,'#d2fff2',false,[0,0,1],7);
    }
    course.solid.forEach(({x,z})=>{
      sculptBumper(field,course,x,surface(course,x,z),z);
    });
    modelFixtures(field,course);
    const tee=course.start,teeY=surface(course,tee.x,tee.z);
    field.disk(tee.x,teeY+.010,tee.z,.89,'#426479',32);
    field.disk(tee.x,teeY+.016,tee.z,.83,'#94bac3',32);
    field.disk(tee.x,teeY+.023,tee.z,.74,'#548294',32);
    field.roundedDeck(tee.x,teeY+.021,tee.z-1.34,.035,.44,.012,.035,course.trim);
    field.polygon([[tee.x-.26,teeY+.025,tee.z-1.72],[tee.x+.26,teeY+.025,tee.z-1.72],[tee.x,teeY+.025,tee.z-2.12]],'#dbffff',false);
    const px=-13,py=13,pz=-43,pr=8;
    field.sphere(px,py,pz,pr,course.planet[1],23,14);
    for(const r of [9.55,10.7,11.35]){
      for(let j=0;j<48;j++){
        const band=(i,rad)=>[px+rad*Math.cos(i*TWO_PI/48),py+rad*Math.cos(i*TWO_PI/48)*.26,
          pz+rad*Math.sin(i*TWO_PI/48)];
        field.polygon([band(j,r),band(j+1,r),band(j+1,r+.25),band(j,r+.25)],course.planet[0],false);
      }
    }
    return field.data();
  }

  function movingScenery(models,course){
    for(const mill of course.mills||[]){
      const {x,z}=point(course,mill.at),y=surface(course,x,z),spin=worldTime*mill.rate;
      const c=Math.cos(spin),s=Math.sin(spin),reach=mill.length??1.92;
      models.tube([[x-c*reach,y+.46,z-s*reach],[x+c*reach,y+.46,z+s*reach]],.10,.065,'#d8e6ff');
      for(const direction of [-1,1]){
        const d=direction*(reach-.39),xx=x+c*d,zz=z+s*d;
        models.roundedDeck(xx,y+.39,zz,.4,.31,.14,.14,'#7a9fe0',spin,2);
        models.roundedDeck(xx,y+.523,zz,.31,.232,.02,.11,'#bde7f0',spin,2);
      }
      models.ovoid(x,y+.56,z,[.23,.15,.23],'#ffe2a2',12,7);
    }
    for(const robot of course.robots||[]){
      const p=movingPoint(course,robot),y=surface(course,p.x,p.z),{x,z}=p;
      models.disk(x,y+.026,z,.50,'#594a79',16);
      models.ovoid(x,y+.43+Math.sin(worldTime*5+robot.rate)*.055,z,[.48,.35,.43],'#e7a86a',14,8);
      models.roundedDeck(x,y+.68,z,.285,.27,.17,.095,'#625b94',0,2);
      for(const eye of [-.10,.10])models.sphere(x+eye,y+.74,z+.262,.043,'#bdfff1',7,5);
      models.pillar(x,y+.83,z,.028,.15,'#d7e4f6',6);
      models.sphere(x,y+.98,z,.055,'#ffe2a2',7,5);
    }
    if(course.ufo){
      const {x,z}=movingPoint(course,course.ufo),floor=surface(course,x,z),y=floor+3.15+.20*Math.sin(worldTime*2);
      models.ovoid(x,y,z,[1.14,.32,.86],'#9aafce',19,9);
      models.ovoid(x,y+.24,z,[.52,.44,.45],'#a8ecca',16,8);
      models.ovoid(x,y-.20,z,[.61,.15,.52],'#667db2',15,7);
      for(let i=0;i<7;i++){
        const a=i*TWO_PI/7+worldTime*.8;
        models.sphere(x+Math.cos(a)*.90,y-.065,z+Math.sin(a)*.69,.073,'#ddffc7',7,5);
      }
      if(Math.sin(worldTime*1.8)>-.34){
        for(let ring=0;ring<3;ring++){
          const t=((worldTime*.65+ring/3)%1);
          const path=Array.from({length:14},(_,i)=>{
            const a=i*TWO_PI/14;
            return [x+Math.cos(a)*(.32+t*.7),floor+.12+(y-floor-0.41)*(1-t),z+Math.sin(a)*(.32+t*.7)];
          });
          models.tube(path,.034,.023,'#c4fcca',true,[0,1,0],5);
        }
      }
    }
  }

  function animated(course){
    const models=mesh();
    const cup=course.hole,cupY=surface(course,cup.x,cup.z);
    const flagX=cup.x+cupFlagOffset,flagY=surface(course,flagX,cup.z+.06);
    const wave=reduceMotion.matches?0:worldTime*4.3;
    const fabric=(u,v)=>[flagX+.87*u,flagY+2.07-v*(.46-.17*u*u)-.15*u,
      cup.z+.06+Math.sin(u*5.7-wave)*u*.15];
    for(let i=0;i<9;i++){
      const u=i/9,next=(i+1)/9;
      models.polygon([fabric(u,0),fabric(next,0),fabric(next,1),fabric(u,1)],i%2?'#ffd776':'#f3b849');
    }
    if(course.rotor){
      const {x,z}=point(course,course.rotor),y=surface(course,x,z);
      const spin=worldTime*.85,c=Math.cos(spin),s=Math.sin(spin);
      models.tube([[x-2.66*c,y+.47,z-2.66*s],[x+2.66*c,y+.47,z+2.66*s]],.089,.070,'#d8dded');
      for(const sign of [-1,1]){
        for(const [distance,color] of [[.91,'#416fc1'],[1.98,'#557ddd']]){
          const d=sign*distance,px=x+c*d,pz=z+s*d;
          models.roundedDeck(px,y+.40,pz,.51,.44,.169,.18,'#b1c6f3',spin,2);
          models.roundedDeck(px,y+.561,pz,.442,.369,.035,.13,color,spin,2);
          for(const line of [-.182,.181]){
            models.box(px+c*line,y+.598,pz+s*line,.008,.30,.006,'#9cb5ee',spin);
          }
          models.box(px,y+.598,pz,.398,.008,.006,'#93adec',spin);
        }
        models.ovoid(x+c*2.55,y+.493,z+s*2.55,[.13,.115,.13],'#ffe092',12,7);
      }
    }
    if(course.geyser){
      const {x,z}=point(course,course.geyser),y=surface(course,x,z),pulse=Math.max(0,Math.sin(worldTime*2.1));
      for(let i=0;i<11;i++){
        const a=i*2.4+worldTime,b=.12+(i%4)*.09;
        models.sphere(x+Math.cos(a)*b,y+.23+pulse*(.16+i*.17),z+Math.sin(a)*b,.047+pulse*.073,
          i%3?'#9cf9f2':'#e0ffff',6,4);
      }
    }
    if(course.vortex){
      const {x,z}=point(course,course.vortex),y=surface(course,x,z);
      for(const r of [1.08,1.92,2.83]){
        const curve=(a,r)=>{
          const xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r;
          return [xx,surface(course,xx,zz)+.033,zz];
        };
        for(let j=0;j<32;j+=2){
          const a=(j/32+worldTime*.07)*TWO_PI,b=a+TWO_PI/36;
          models.polygon([curve(a,r),curve(b,r),curve(b,r-.035),curve(a,r-.035)],'#d9b0f7',false);
        }
      }
      models.ovoid(x,y+1.16+Math.sin(worldTime*2.4)*.072,z,[.38,.47,.38],'#df9ded',19,12);
      const orbit=Array.from({length:25},(_,i)=>{
        const a=i*TWO_PI/25+worldTime;
        return [x+Math.cos(a)*.59,y+1.17+.2*Math.sin(a),z+Math.sin(a)*.59];
      });
      models.tube(orbit,.038,.037,'#f9d0ff',true,[0,1,0],7);
    }
    movingScenery(models,course);
    const ball=activeBall();
    const draft=drag?.kind==='shot'?drag:null,level=draft?.power??power;
    if(!rolling&&canShoot()&&level){
      const bearing=draft?.angle??angle,forecast=previewPutt(course,ball,bearing,level);
      if(forecast)paintPuttPreview(models,course,forecast);
      else{
        const direction=degrees(bearing),dx=Math.sin(direction),dz=-Math.cos(direction);
        const reach=.9+shotSpeed(level)*.19,interval=draft ? .31 : .36;
        for(let d=.55;d<reach;d+=interval){
          const x=ball.x+dx*d,z=ball.z+dz*d,where=cell(course,x,z);
          if(tile(course,where.col,where.row)==='.')break;
          if(length(x-cup.x,z-cup.z)<cupRadius)break;
          if(draft){
            const acrossX=Math.cos(direction),acrossZ=Math.sin(direction);
            const at=(side,ahead)=>{
              const xx=x+acrossX*side+dx*ahead,zz=z+acrossZ*side+dz*ahead;
              return [xx,surface(course,xx,zz)+.038,zz];
            };
            const color=level>=85?'#ffe388':'#a4ffe9';
            models.polygon([at(-.12,-.08),at(0,.07),at(0,.14),at(-.17,-.04)],color,false);
            models.polygon([at(.12,-.08),at(.17,-.04),at(0,.14),at(0,.07)],color,false);
          }else models.disk(x,surface(course,x,z)+.032,z,.06,'#edfff2',8);
        }
      }
    }
    if(rolling&&!reduceMotion.matches){
      const {trail,landing,sink,elapsed}=rolling;
      for(const mark of trail){
        const faded=clamp(1-(elapsed-mark.time)/.48,0,1);
        if(faded>0)models.sphere(mark.x,mark.y+.17,mark.z,.052*faded,'#b7f7ff',5,3);
      }
      const effect=sink?{x:cup.x,z:cup.z,y:cupY,time:sink.start+.26}:landing;
      if(effect){
        const t=(elapsed-effect.time)/.35;
        if(t>0&&t<1)for(let i=0;i<10;i++){
          const a=i*TWO_PI/10,x=effect.x+Math.cos(a)*(.21+t*.68),z=effect.z+Math.sin(a)*(.21+t*.68);
          models.sphere(x,effect.y+.06+Math.sin(t*Math.PI)*.39,z,.057*(1-t),'#ffe9a5',5,3);
        }
      }
    }
    if(!ball.holed){
      const floor=cell(course,ball.x,ball.z);
      if(tile(course,floor.col,floor.row)!=='.'&&length(ball.x-cup.x,ball.z-cup.z)>.70){
        const level=surface(course,ball.x,ball.z),shadow=clamp(.24-(ball.y-level)*.06,.10,.24);
        if(canShoot()&&!rolling)models.disk(ball.x,level+.035,ball.z,.29,'#c8ffef',15);
        models.disk(ball.x,level+.044,ball.z,shadow,'#26374d',15);
      }
      models.sphere(ball.x,ball.y+radius,ball.z,radius,playerColor(bridge.uid),14,9,ball.rotation);
    }
    const visitors=mesh();
    for(const {uid} of players){
      const piece=ghosts.get(uid);
      if(!piece||piece.holed||uid in room.scores)continue;
      visitors.sphere(piece.x,piece.y+radius,piece.z,radius,playerColor(uid),10,6);
    }
    return {solid:models.data(),ghost:visitors.data()};
  }

  let width=650,height=430,ratio=1;
  const renderer=createWebGL()||createSoftwareView();
  courses.forEach(course=>{
    const xs=course.mesh.map(tile=>tile.x),zs=course.mesh.map(tile=>tile.z);
    course.center=[(Math.min(...xs)+Math.max(...xs))/2,.15,(Math.min(...zs)+Math.max(...zs))/2];
    course.bounds=course.mesh.flatMap(({x,z})=>[-1,1].flatMap(dx=>[-1,1].map(dz=>[x+dx,surface(course,x+dx,z+dz),z+dz])));
    course.bounds.push([course.hole.x,surface(course,course.hole.x,course.hole.z)+2.26,course.hole.z]);
  });
  function resize(){
    const box=view.getBoundingClientRect();
    if(!box.width||!box.height)return;
    width=box.width;height=box.height;ratio=Math.min(touchScreen.matches?1.35:1.55,window.devicePixelRatio||1);
    view.width=Math.round(width*ratio);view.height=Math.round(height*ratio);
    draw();
  }
  function draw(){
    if(!renderer||!ball||!activeCourse().geometry)return;
    const course=activeCourse(),cam=camera();
    renderer.draw(course,cam,animated(course));
    paintPull(cam);
  }
  function trackBall(dt){
    const ball=activeBall();
    if(!rolling||!follow){follow={x:ball.x,y:ball.y,z:ball.z};return;}
    const speed=1-Math.exp(-dt*7);
    follow.x+=(ball.x-follow.x)*speed;
    follow.y+=(ball.y-follow.y)*speed;
    follow.z+=(ball.z-follow.z)*speed;
  }
  let lastPaint=0;
  function tick(){
    if(!room)return;
    const seconds=Math.ceil(remaining()/1000);
    if(seconds!==lastSeconds){
      lastSeconds=seconds;
      el('time').textContent=room.state==='finished'?'—':Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
      el('time').toggleAttribute('data-low',room.state==='running'&&seconds<=20);
    }
    if(room.state==='running'&&seconds===0){
      if(rolling){rolling=null;clearDrag();paintScores();}
      notice('Tempo scaduto. Passaggio alla prossima buca…');
      updateView();
    }
    flushScore();
  }
  function simulate(time){
    const dt=lastTime?Math.min(.75,Math.max(0,(time-lastTime)/1000)):0;
    lastTime=time;
    if(!room||!ball)return dt;
    const elapsed=room.holeAt?Math.max(0,(bridge.now()-room.holeAt.toMillis())/1000):0;
    if(rolling&&remaining()>0){
      accumulated+=dt;
      while(accumulated>=step&&rolling){
        worldTime=Math.max(0,elapsed-accumulated+step);
        integrate(step);accumulated-=step;
      }
      if(rolling&&bridge.now()-lastPose>=210)sendPose(true);
    }else accumulated=0;
    worldTime=elapsed;
    for(const ghost of ghosts.values()){
      const f=1-Math.exp(-dt*12),target=ghost.target;
      ghost.x+=(target.x-ghost.x)*f;ghost.y+=(target.y-ghost.y)*f;ghost.z+=(target.z-ghost.z)*f;
    }
    return dt;
  }
  function frame(time){
    if(destroyed)return;
    const wasRolling=Boolean(rolling),dt=simulate(time);
    if(ball&&showing&&(rolling||wasRolling||ghosts.size||!reduceMotion.matches)){
      trackBall(dt);
      const interval=touchScreen.matches?Math.max(28,renderer?.frameInterval||0):renderer?.frameInterval||0;
      if((wasRolling&&!rolling)||time-lastPaint>=interval){
        lastPaint=time;draw();
      }
    }
    frameId=requestAnimationFrame(frame);
  }

  el('top').addEventListener('click',()=>{clearDrag();overhead=!overhead;refresh();draw();});
  el('leave').addEventListener('click',bridge.leave);
  el('rematch').addEventListener('click',bridge.rematch);
  el('help').addEventListener('click',()=>{
    clearDrag();refresh();draw();el('guide').showModal();
  });
  function clearDrag(){
    if(!drag)return;
    const owner=drag.kind==='shot'?handle:view,id=drag.id;
    drag=null;
    delete handle.dataset.grabbed;
    delete view.dataset.dragging;
    if(owner.hasPointerCapture?.(id))owner.releasePointerCapture(id);
  }

  handle.addEventListener('pointerdown',event=>{
    if(drag||!event.isPrimary||event.button!==0||rolling||overhead||!canShoot())return;
    const cam=camera(),ball=activeBall(),yaw=degrees(angle),y=ball.y+radius;
    const origin=projectToView(cam,[ball.x,y,ball.z]);
    const ahead=projectToView(cam,[ball.x+Math.sin(yaw),y,ball.z-Math.cos(yaw)]);
    const side=projectToView(cam,[ball.x+Math.cos(yaw),y,ball.z+Math.sin(yaw)]);
    if(!origin||!ahead||!side)return;
    const tilt=clamp(Math.abs(ahead.y-origin.y)/Math.max(1,Math.abs(side.x-origin.x)),.15,.8);
    drag={kind:'shot',id:event.pointerId,startX:event.clientX,startY:event.clientY,dx:0,dy:0,
      yaw:angle,angle,power:0,tilt,limit:clamp(height*.27,69,130),deadZone:event.pointerType==='touch'?10:7};
    handle.dataset.grabbed='';
    handle.setPointerCapture(event.pointerId);
    refresh();draw();
  });
  function readPull(event){
    drag.dx=event.clientX-drag.startX;drag.dy=event.clientY-drag.startY;
    const distance=length(drag.dx,drag.dy);
    const fraction=clamp((distance-drag.deadZone)/(drag.limit-drag.deadZone),0,1);
    const charge=fraction+.24*fraction*(1-fraction);
    drag.power=Math.round(100*charge);
    drag.angle=drag.power?wrapAngle(drag.yaw+Math.atan2(-drag.dx*drag.tilt,drag.dy)/Math.PI*180):drag.yaw;
  }
  handle.addEventListener('pointermove',event=>{
    if(drag?.kind!=='shot'||drag.id!==event.pointerId)return;
    readPull(event);updateAim();draw();
  });
  handle.addEventListener('pointerup',event=>{
    if(drag?.kind!=='shot'||drag.id!==event.pointerId)return;
    readPull(event);
    const {angle:direction,power:strength}=drag;
    clearDrag();
    if(strength){power=strength;setAim(direction);fire();}
    else refresh();
    draw();
  });
  for(const name of ['pointercancel','lostpointercapture']){
    handle.addEventListener(name,event=>{
      if(drag?.kind!=='shot'||drag.id!==event.pointerId)return;
      clearDrag();refresh();draw();
    });
  }
  handle.addEventListener('keydown',event=>{
    if(rolling||drag||overhead||!canShoot())return;
    const direction=event.key==='ArrowLeft'?-1:event.key==='ArrowRight'?1:0;
    const strength=event.key==='ArrowDown'?-1:event.key==='ArrowUp'?1:0;
    if(!direction&&!strength)return;
    event.preventDefault();
    if(direction)setAim(angle+direction*(nearCup() ? .7 : 4));
    else{power=clamp(power+strength*(nearCup() ? 2 : 5),1,100);updateAim();}
    notice('Mira '+angle.toFixed(1).replace('.',',')+'° · Potenza '+power+'%');
    draw();
  });
  handle.addEventListener('click',event=>{
    if(event.detail===0&&!event.pointerType&&!drag&&!overhead)fire(true);
  });
  root.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&drag?.kind==='shot'){clearDrag();refresh();draw();}
  });

  view.addEventListener('pointerdown',event=>{
    if(drag||!ball||!event.isPrimary||event.button!==0||(!overhead&&rolling))return;
    drag={kind:'camera',id:event.pointerId,lastX:event.clientX};
    view.dataset.dragging='';
    view.setPointerCapture(event.pointerId);
  });
  view.addEventListener('pointermove',event=>{
    if(drag?.kind!=='camera'||drag.id!==event.pointerId)return;
    const delta=event.clientX-drag.lastX;
    if(!delta)return;
    drag.lastX=event.clientX;
    if(overhead)mapYaw-=delta*.012;
    else if(!rolling)setAim(angle+delta*(nearCup() ? .095 : .57));
    draw();
  });
  for(const event of ['pointerup','pointercancel','lostpointercapture']){
    view.addEventListener(event,({pointerId})=>{
      if(drag?.kind!=='camera'||drag.id!==pointerId)return;
      clearDrag();
    });
  }
  root.addEventListener('cancel',event=>{
    if(event.target!==root)return;
    event.preventDefault();
    if(drag){clearDrag();refresh();draw();}else bridge.leave();
  });
  const observer=new ResizeObserver(resize),visibility=new IntersectionObserver(([entry])=>{showing=entry.isIntersecting;});
  observer.observe(view);visibility.observe(root);
  const clock=setInterval(()=>{
    if(!showing||document.hidden)simulate(performance.now());
    tick();
  },180);
  frameId=requestAnimationFrame(frame);
  return {
    update,
    message:notice,
    show(){if(!root.open)root.showModal();showing=true;resize();},
    destroy(){
      destroyed=true;clearInterval(clock);cancelAnimationFrame(frameId);
      observer.disconnect();visibility.disconnect();renderer?.destroy?.();
      root.close();root.remove();
    }
  };
};
