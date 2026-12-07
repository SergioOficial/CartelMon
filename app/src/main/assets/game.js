(()=> {
'use strict';
const $ = (selector) => document.querySelector(selector);
const screen = $('#screen');
const content = $('#content');
const nav = $('#nav');
const music = $('#menu-music');
const SAVE_KEY = 'cartelmon-save';
const SAVE_SCHEMA = 3;
const APP_VERSION_CODE = 4;

const catalog = [
  {id:'brasal',name:'Brasal',element:'Fuego',rarity:'Común',hp:32,maxHp:32,atk:9,level:5,sprite:0},
  {id:'burbu',name:'Burbu',element:'Agua',rarity:'Común',hp:30,maxHp:30,atk:8,level:4,sprite:1},
  {id:'voltin',name:'Voltín',element:'Rayo',rarity:'Poco común',hp:27,maxHp:27,atk:11,level:4,sprite:2},
  {id:'musgon',name:'Musgón',element:'Naturaleza',rarity:'Común',hp:35,maxHp:35,atk:7,level:3,sprite:3},
  {id:'rocoso',name:'Rocoso',element:'Tierra',rarity:'Común',hp:25,maxHp:25,atk:6,level:3,sprite:4}
];
const starter = {...catalog[0],captured:true};
let save = null;
let currentPage = 'world';
let musicEnabled = true;

let worldEngine=null;
function stopWorld(){if(worldEngine){worldEngine.running=false;if(worldEngine.cleanup)worldEngine.cleanup();worldEngine=null;}}
function startWorld(){
  stopWorld();
  const canvas=$('#world-canvas'),ctx=canvas.getContext('2d');
  const state={running:true,x:7.5,y:18.5,dir:'down',frame:0,moving:false,last:0,keys:{},encounter:0};
  worldEngine=state;
  const mapW=48,mapH=36,tile=24;
  // Mapa 1: trazado de aventura inspirado en Route 29 de Project Palladium,
  // redibujado para Cartel Mon con geografía, colores y elementos propios.
  const tiles=Array.from({length:mapH},(_,y)=>Array.from({length:mapW},(_,x)=>{
    if(x===0||y===0||x===mapW-1||y===mapH-1)return 3;
    if(x<5||x>42||y<3)return 3;
    return 0;
  }));
  const rect=(x1,y1,x2,y2,t)=>{for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++)if(tiles[y]&&tiles[y][x]!==undefined)tiles[y][x]=t;};
  // Bosque exterior y laguna.
  rect(1,1,46,34,3);
  rect(5,5,42,31,0);
  rect(2,2,45,4,3);rect(2,5,4,30,3);rect(43,5,45,30,3);rect(2,31,45,34,3);
  // Laguna al noreste y riachuelo que atraviesa el bosque; el puente de piedra
  // permite cruzar hacia el claro donde se celebra la prueba de la primera Metal.
  rect(27,5,39,10,2);rect(29,10,31,17,2);rect(28,13,32,14,1);rect(33,7,37,9,0);
  rect(6,7,12,12,4);rect(17,5,23,9,4);rect(6,23,12,29,4);
  rect(19,24,26,29,4);rect(37,21,41,28,4);
  // Senderos que conectan Villa Meteoro, la laguna y el claro de la primera Metal.
  rect(20,10,23,30,1);rect(13,17,32,20,1);rect(32,17,35,20,1);
  rect(30,13,31,16,1);rect(33,12,35,24,1);rect(36,17,41,20,1);
  rect(16,28,24,32,1);rect(8,17,15,20,1);
  // Casas y centro de investigación.
  rect(8,14,12,16,5);rect(14,14,18,16,5);rect(20,13,24,16,5);
  // Plaza de desafío, cercada con piedras.
  rect(36,13,41,15,4);rect(36,22,41,24,4);rect(36,15,37,22,4);rect(40,15,41,22,4);rect(36,18,37,19,1);
  rect(38,17,39,20,1);
  // Hierba alta en zonas concretas.
  rect(6,8,10,10,6);rect(16,6,21,7,6);rect(7,25,10,27,6);rect(25,25,27,28,6);rect(38,26,40,27,6);
  // Bordes de camino limpios y entrada desde el sur.
  rect(20,29,23,35,1);rect(19,32,24,34,1);
  const npcs=[
    {id:'naira',name:'Naira · investigadora',x:10.5,y:17.5,color:'#e5d5a3',hair:'#69452e',text:'Tom, escucha bien. Hace millones de años un meteorito cayó en esta región y de sus fragmentos surgieron los primeros Crats. No son herramientas ni trofeos: cada uno tiene voluntad propia. Los Chips ayudan a crear un vínculo cuando un Crat decide acompañarte. Cuídalo y creceréis juntos.'},
    {id:'nilo',name:'Nilo · rastreador',x:17.5,y:18.5,color:'#6fa9bd',hair:'#47372b',text:'Esta es la Ruta del Bosque Antiguo. La laguna se formó alrededor de un fragmento del meteorito. Los Crats salvajes se esconden entre la hierba alta. Si encuentras uno, mantén la calma y usa un Chip cuando esté listo para confiar en ti.'},
    {id:'darek',name:'Darek · rival',x:22.5,y:12.5,color:'#bd775d',hair:'#332d3a',text:'¡Tom! Ya sé lo de los ocho Metals. No pienso dejar que llegues primero. La primera prueba está al otro lado del puente, en el Claro de la Piedra Antigua. Entrena a tu Crat; la guardiana no acepta atajos.'},
    {id:'lia',name:'Lía · guardiana',x:38.5,y:18.5,color:'#d4b45e',hair:'#553b28',text:'Soy Lía, protectora del primer santuario. La primera Metal no se entrega por ganar una pelea sin más. Quiero comprobar que sabes confiar en tu Crat y luchar a su lado. Si estás preparado, acepta la prueba.'}
  ];
  state.npcs=npcs;
  const blocked=(x,y)=>{
    const tx=Math.floor(x),ty=Math.floor(y),t=tiles[ty]?.[tx];
    if(t===undefined||[2,3,4,5].includes(t))return true;
    return npcs.some(n=>Math.floor(n.x)===tx&&Math.floor(n.y)===ty);
  };
  function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.max(1,Math.floor(r.width*d));canvas.height=Math.max(1,Math.floor(r.height*d));ctx.setTransform(d,0,0,d,0,0);}
  function fill(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
  function drawPerson(px,py,color,hair,frame=0){
    fill(px-7,py-2,14,5,'#26352b');fill(px-5,py-13,10,13,color);fill(px-5,py-20,10,8,'#e5b98a');
    fill(px-6,py-22,12,4,hair);fill(px-6,py-16,3,2,'#28303a');fill(px+3,py-16,3,2,'#28303a');
    fill(px-5,py-1,4,5,'#46312a');fill(px+1,py-1,4,5,'#46312a');
  }
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight,vw=w/tile,vh=h/tile;
    const camX=Math.max(0,Math.min(mapW-vw,state.x-vw/2)),camY=Math.max(0,Math.min(mapH-vh,state.y-vh/2));
    ctx.clearRect(0,0,w,h);
    const colors=['#79a95d','#b79a60','#397e9b','#294d36','#477747','#9c704d','#4c8746'];
    for(let y=Math.floor(camY);y<Math.min(mapH,camY+vh+2);y++)for(let x=Math.floor(camX);x<Math.min(mapW,camX+vw+2);x++){
      const px=Math.floor((x-camX)*tile),py=Math.floor((y-camY)*tile),t=tiles[y][x];
      fill(px,py,tile+1,tile+1,colors[t]);
      if(t===0&&(x*7+y*11)%4===0){fill(px+5,py+8,2,3,'#8fba6d');fill(px+17,py+17,2,2,'#5c914d');}
      if(t===1){fill(px,py+3,tile,2,'#c7ae7c');fill(px+4,py+17,4,2,'#9c8053');}
      if(t===2){fill(px,py+5,tile,2,'#6eb9c2');fill(px+7,py+14,8,2,'#79c6c9');}
      if(t===3){fill(px+3,py+10,18,14,'#5a422e');fill(px+1,py+2,22,14,'#28563a');fill(px+5,py+4,14,8,'#39774a');fill(px+8,py+1,8,5,'#477f4a');}
      if(t===4){fill(px+3,py+7,18,15,'#625b4d');fill(px+5,py+5,14,13,'#8b8672');}
      if(t===5){fill(px+2,py+6,20,17,'#b77d51');fill(px,py+2,24,7,'#744338');fill(px+9,py+14,6,9,'#48332b');}
      if(t===6){fill(px+4,py+6,4,15,'#2d6738');fill(px+1,py+2,10,11,'#4b9148');fill(px+13,py+7,5,14,'#2d6738');fill(px+11,py+3,11,11,'#559b4e');}
    }
    for(const n of npcs){const nx=(n.x-camX)*tile,ny=(n.y-camY)*tile;drawPerson(nx,ny,n.color,n.hair);}
    drawPerson((state.x-camX)*tile,(state.y-camY)*tile,'#315d9a','#5b3425',state.frame);
    fill(8,8,Math.min(250,w-16),26,'rgba(10,23,29,.82)');
    ctx.fillStyle='#fff0bd';ctx.font='14px PixelOperator,monospace';ctx.fillText('PUEBLO COMETA · RUTA DEL BOSQUE',16,26);
  }
  function nearestNpc(){return npcs.map(n=>({...n,d:Math.hypot(n.x-state.x,n.y-state.y)})).sort((a,b)=>a.d-b.d)[0];}
  function talk(){
    const n=nearestNpc();if(!n||n.d>1.5){toast('No hay nadie cerca.');return;}
    const isGuardian=n.id==='lia';
    content.insertAdjacentHTML('beforeend','<div class="dialog-shade" id="npc-dialog"><div class="dialog-box"><b>'+n.name.toUpperCase()+'</b><p>'+n.text+'</p><div class="button-row"><button id="dialog-close">SEGUIR</button>'+(isGuardian&&save.metals<1?'<button id="metal-challenge" class="button-blue">ACEPTAR DESAFÍO</button>':'')+'</div></div></div>');
    $('#dialog-close').onclick=()=>$('#npc-dialog')?.remove();
    if($('#metal-challenge'))$('#metal-challenge').onclick=()=>{save.story=Math.max(save.story,1);persist();startBattle('metal1');};
  }
  function step(now){
    if(!state.running)return;const dt=Math.min(.05,(now-state.last)/1000||0);state.last=now;
    let dx=0,dy=0;if(state.keys.ArrowLeft||state.keys.a)dx=-1;if(state.keys.ArrowRight||state.keys.d)dx=1;if(state.keys.ArrowUp||state.keys.w)dy=-1;if(state.keys.ArrowDown||state.keys.s)dy=1;
    if(dx&&dy){dx*=.707;dy*=.707;}state.moving=!!(dx||dy);
    if(state.moving){state.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');const speed=3.1*dt,nx=state.x+dx*speed,ny=state.y+dy*speed;if(!blocked(nx,state.y))state.x=nx;if(!blocked(state.x,ny))state.y=ny;state.frame+=dt*18;
      const t=tiles[Math.floor(state.y)]?.[Math.floor(state.x)];
      if(t===6&&state.encounter<=0&&Math.random()<dt*.18){state.encounter=6;toast('¡Un Crat salvaje salió de la hierba!');window.setTimeout(()=>{if(worldEngine===state&&state.running)startBattle('wild');},700);}
    }
    draw();requestAnimationFrame(step);
  }
  function keyDown(e){if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if((e.key==='Enter'||e.key===' ')&&!state.keys[e.key]){talk();}state.keys[e.key]=true;}
  function keyUp(e){state.keys[e.key]=false;}
  window.addEventListener('keydown',keyDown);window.addEventListener('keyup',keyUp);
  const buttons=document.querySelectorAll('[data-move]');
  buttons.forEach(b=>{const dir=b.dataset.move,down=e=>{e.preventDefault();state.keys[dir]=true;},up=e=>{e.preventDefault();state.keys[dir]=false;};b.addEventListener('pointerdown',down);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up);});
  state.cleanup=()=>{window.removeEventListener('keydown',keyDown);window.removeEventListener('keyup',keyUp);window.removeEventListener('resize',resize);};
  const action=$('#world-action');if(action)action.addEventListener('click',talk);
  window.addEventListener('resize',resize);resize();requestAnimationFrame(step);
}

function playMusic(){
  if(!music || !musicEnabled) return;
  music.volume = 0.28;
  if(music.paused) music.play().catch(()=>setMusicLabel('♫ TOCA PARA OÍR'));
}
function setMusicLabel(label){
  const button = $('#music-toggle');
  if(button) button.textContent = label || (musicEnabled ? '♫ MÚSICA ON' : '♫ MÚSICA OFF');
}
function safeNumber(value,min,max,fallback){
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(min,Math.min(max,number)) : fallback;
}
function persist(){
  if(!save) return;
  save.schemaVersion = SAVE_SCHEMA;
  save.updatedAt = Date.now();
  try { localStorage.setItem(SAVE_KEY,JSON.stringify(save)); } catch(error) { toast('No se pudo guardar la partida en este dispositivo.'); }
}
function migrateSave(data){
  if(!data || typeof data !== 'object') return null;
  const migrated = {...data};
  migrated.tom = typeof migrated.tom === 'string' ? migrated.tom : 'Tom';
  migrated.metals = safeNumber(migrated.metals,0,8,0);
  migrated.chips = safeNumber(migrated.chips,0,999,5);
  migrated.story = safeNumber(migrated.story,0,99,0);
  migrated.crats = Array.isArray(migrated.crats) ? migrated.crats.filter(c=>c && typeof c==='object') : [];
  migrated.seen = Array.isArray(migrated.seen) ? migrated.seen.filter(x=>typeof x==='string') : [];
  if(migrated.crats.length===0) migrated.crats=[{...starter}];
  migrated.crats = migrated.crats.map((crat)=>{
    const base = catalog.find(item=>item.id===crat.id) || catalog[0];
    return {...base,...crat,
      hp:safeNumber(crat.hp,0,safeNumber(crat.maxHp,1,999,base.maxHp),base.hp),
      maxHp:safeNumber(crat.maxHp,1,999,base.maxHp),
      atk:safeNumber(crat.atk,1,999,base.atk),
      level:safeNumber(crat.level,1,99,base.level),
      captured:true
    };
  });
  migrated.crats.forEach(crat=>{if(!migrated.seen.includes(crat.id))migrated.seen.push(crat.id);});
  if(migrated.story>0 && !migrated.seen.includes('rocoso')) migrated.seen.push('rocoso');
  migrated.schemaVersion=SAVE_SCHEMA;
  return migrated;
}
function loadSave(){
  try{
    const raw=localStorage.getItem(SAVE_KEY);
    if(!raw) return null;
    const migrated=migrateSave(JSON.parse(raw));
    if(migrated){save=migrated;persist();return save;}
  }catch(error){console.warn('No se pudo leer la partida:',error);}
  return null;
}
function startNewGame(){
  save={schemaVersion:SAVE_SCHEMA,tom:'Tom',metals:0,chips:5,story:0,crats:[{...starter}],seen:['brasal'],createdAt:Date.now()};
  persist();
  showPage('world');
}
function toast(message){
  const element=document.createElement('div');
  element.className='toast';
  element.textContent=message;
  content.appendChild(element);
  window.setTimeout(()=>element.remove(),2600);
}
function panel(title,body){
  return '<section class="pixel-panel"><h2>'+title+'</h2>'+body+'</section>';
}
function heroSprite(){
  return '<div class="character-frame"><div class="hero-sprite" role="img" aria-label="Entrenador de Cartel Mon"></div></div>';
}
function cratSprite(index=0){
  return '<div class="crat-frame"><div class="crat-sprite crat-'+(index%5)+'" role="img" aria-label="Crat"></div></div>';
}
function updateHud(){
  $('#trainer').textContent=save.tom.toUpperCase();
  $('#metals').textContent='METALS '+save.metals+'/8';
}
function showPage(page){
  if(!save) return;
  stopWorld();
  currentPage=page;
  screen.hidden=true;
  nav.hidden=false;
  content.hidden=false;
  document.querySelectorAll('#nav button').forEach(button=>{
    button.classList.toggle('selected',button.dataset.page===page);
    button.setAttribute('aria-current',button.dataset.page===page?'page':'false');
  });
  updateHud();
  if(page==='world') renderWorld();
  else if(page==='team') renderTeam();
  else if(page==='dex') renderDex();
  else if(page==='metals') renderMetals();
}
function renderWorld(){
  stopWorld();
  content.innerHTML='<div class="world-heading"><b>PUEBLO COMETA · LAGUNA ESMERALDA</b><small>Explora la ruta, cruza el puente y habla con sus habitantes</small></div>'+
    '<div class="world-viewport"><canvas id="world-canvas" aria-label="Mapa explorable de Cartel Mon"></canvas></div>'+
    '<div class="world-controls"><div class="dpad"><button data-move="ArrowUp" aria-label="Arriba">▲</button><div><button data-move="ArrowLeft" aria-label="Izquierda">◀</button><button data-move="ArrowDown" aria-label="Abajo">▼</button><button data-move="ArrowRight" aria-label="Derecha">▶</button></div></div>'+
    '<button id="world-action" class="world-action" type="button">HABLAR / ACCIÓN</button><div class="world-tip"><b>TOM</b><p>Muévete libremente, recorre los caminos y descubre lugares nuevos.</p><small>CHIPS: '+save.chips+' · METALS: '+save.metals+'/8</small></div></div>';
  startWorld();
}
function startBattle(type='wild'){
  stopWorld();
  const isMetal=type==='metal1';
  const foe={name:isMetal?'Vigía de la Piedra':'Rocoso salvaje',hp:isMetal?42:24,maxHp:isMetal?42:24,atk:isMetal?7:5,sprite:4};
  let ended=false;
  content.innerHTML='<div class="battle-scene"><div class="battle-sky"></div><div class="enemy-side">'+cratSprite(foe.sprite)+'<div class="status-box"><b>'+foe.name.toUpperCase()+'</b><span>Nv. '+(isMetal?6:3)+'</span><div class="hp-track"><i id="enemy-hp"></i></div><small id="enemy-hp-text"></small></div></div><div class="player-side">'+cratSprite(save.crats[0].sprite||0)+'<div class="status-box"><b>'+save.crats[0].name+'</b><span>Nv. '+save.crats[0].level+'</span><div class="hp-track"><i id="player-hp"></i></div><small id="player-hp-text"></small></div></div></div><div class="battle-message" id="battle-message">'+(isMetal?'¡Lía invoca al Vigía de la Piedra para probar vuestro vínculo!':'¡Un Rocoso salvaje apareció!')+'</div><div class="button-row battle-actions"><button id="attack-button">GOLPEAR</button><button id="escape-button" class="button-blue">'+(isMetal?'RENDIRSE':'HUIR')+'</button></div>';
  const player=save.crats[0];
  const refresh=()=>{$('#enemy-hp').style.width=Math.max(0,foe.hp/foe.maxHp*100)+'%';$('#player-hp').style.width=Math.max(0,player.hp/player.maxHp*100)+'%';$('#enemy-hp-text').textContent=Math.max(0,foe.hp)+' / '+foe.maxHp+' HP';$('#player-hp-text').textContent=player.hp+' / '+player.maxHp+' HP';};
  refresh();
  $('#attack-button').onclick=()=>{
    if(ended)return;
    foe.hp=Math.max(0,foe.hp+0-player.atk);
    if(foe.hp===0){
      ended=true;player.level=Math.min(99,player.level+1);player.hp=player.maxHp;save.chips=Math.min(999,save.chips+1);
      if(isMetal){save.metals=Math.max(save.metals,1);save.story=Math.max(save.story,2);toast('¡Has conseguido la Metal 1 del Santuario de la Piedra!');}
      if(!save.seen.includes('rocoso'))save.seen.push('rocoso');
      persist();refresh();$('#battle-message').textContent=isMetal?'¡Victoria! Lía reconoce el vínculo entre tú y tu Crat y te entrega la primera Metal.':'¡Victoria! Tu Crat ganó experiencia y un Chip.';
      $('#attack-button').disabled=true;$('#attack-button').textContent='VICTORIA';$('#escape-button').textContent='CONTINUAR';updateHud();return;
    }
    player.hp=Math.max(1,player.hp-foe.atk);$('#battle-message').textContent=player.name+' ataca. '+foe.name+' contraataca.';refresh();persist();
  };
  $('#escape-button').onclick=()=>{if(isMetal&&!ended){toast('Puedes volver cuando estés preparado.');}showPage('world');};
}
function captureWild(){
  if(save.crats.length>=6){toast('Tu equipo ya tiene seis Crats.');return;}
  if(save.chips<1){toast('No te quedan Chips.');return;}
  save.chips--;
  const wild={...catalog[4],captured:true,hp:catalog[4].maxHp};
  save.crats.push(wild);
  if(!save.seen.includes(wild.id))save.seen.push(wild.id);
  persist();renderWorld();toast('¡Rocoso se unió a tu equipo!');
}
function renderTeam(){
  stopWorld();
  const cards=save.crats.map(crat=>
    '<article class="pixel-panel team-card">'+cratSprite(crat.sprite||0)+'<div><b>'+crat.name+'</b><p>'+crat.element+' · NIVEL '+crat.level+'</p><small>'+crat.hp+'/'+crat.maxHp+' HP · ATAQUE '+crat.atk+'</small></div></article>'
  ).join('');
  content.innerHTML='<div class="scene-banner"><span>MI EQUIPO</span><small>'+save.crats.length+'/6 CRATS</small></div>'+cards;
}
function renderDex(){
  stopWorld();
  content.innerHTML='<div class="scene-banner"><span>CRATOPEDIA</span><small>'+save.seen.length+' DESCUBIERTOS</small></div>'+
    catalog.map(crat=>{
      const known=save.seen.includes(crat.id);
      return '<article class="pixel-panel dex-card">'+cratSprite(crat.sprite)+'<div><b>'+(known?crat.name:'???')+'</b><p>'+(known?crat.element+' · '+crat.rarity:'Todavía no descubierto')+'</p></div></article>';
    }).join('');
}
function renderMetals(){
  stopWorld();
  content.innerHTML='<div class="scene-banner"><span>LAS OCHO METALS</span><small>'+save.metals+'/8 CONSEGUIDAS</small></div>'+
    '<p class="page-intro">Cada Metal representa una prueba importante en el viaje de Tom.</p>'+
    Array.from({length:8},(_,index)=>{
      const earned=index<save.metals;
      return '<article class="pixel-panel metal-card"><div class="medal-icon">'+(earned?'★':'?')+'</div><div><b>METAL '+(index+1)+'</b><p>'+(earned?'CONSEGUIDA':'DESAFÍO PENDIENTE')+'</p></div></article>';
    }).join('');
}
function setMusic(enabled){
  musicEnabled=enabled;
  if(musicEnabled)playMusic();else if(music)music.pause();
  setMusicLabel();
  const button=$('#music-toggle');
  if(button)button.classList.toggle('off',!musicEnabled);
}
$('#music-toggle').addEventListener('click',()=>setMusic(!musicEnabled));
$('#new').addEventListener('click',()=>{playMusic();startNewGame();});
$('#continue').addEventListener('click',()=>{playMusic();if(loadSave())showPage('world');else startNewGame();});
document.querySelectorAll('#nav button').forEach(button=>button.addEventListener('click',()=>showPage(button.dataset.page)));
$('#continue').hidden=!localStorage.getItem(SAVE_KEY);

window.cartelMonUpdateResult=(raw)=>{
  try{
    if(!raw)return;
    const info=JSON.parse(raw);
    if(!info || Number(info.versionCode)<=APP_VERSION_CODE)return;
    const banner=$('#update-banner');
    banner.hidden=false;
    $('#update-message').textContent=String(info.message||'Hay una nueva versión disponible.');
    $('#update-download').onclick=()=>{
      const url=String(info.downloadUrl||'');
      if(/^https:\/\/github\.com\/SergioOficial\/CartelMon\/releases\//.test(url) && window.CartelMonAndroid)
        window.CartelMonAndroid.openUpdatePage(url);
    };
  }catch(error){console.warn('Aviso de actualización no disponible:',error);}
};
if(window.CartelMonAndroid)window.CartelMonAndroid.checkForUpdates();
})();