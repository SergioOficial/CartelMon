(()=> {
'use strict';
const $ = (selector) => document.querySelector(selector);
const screen = $('#screen');
const content = $('#content');
const nav = $('#nav');
const music = $('#menu-music');
const SAVE_KEY = 'cartelmon-save';
const SAVE_SCHEMA = 3;
const APP_VERSION_CODE = 2;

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
  const state={running:true,x:7.5,y:8.5,dir:'down',frame:0,moving:false,last:0,keys:{},touch:null,encounter:0};
  worldEngine=state;
  const mapW=64,mapH=44,tile=24;
  const tiles=Array.from({length:mapH},(_,y)=>Array.from({length:mapW},(_,x)=>{
    if(x===0||y===0||x===mapW-1||y===mapH-1)return 3;
    if((x===18&&y>3&&y<39)||(y===16&&x>25&&x<61))return 2;
    if((x>2&&x<16&&y>3&&y<13)||(x>32&&x<59&&y>20&&y<40))return ((x*7+y*11)%13===0)?4:1;
    if((x>20&&x<29&&y>5&&y<12)||(x>39&&x<47&&y>5&&y<12))return 5;
    if((x*13+y*17)%37===0)return 3;
    if((x*3+y*5)%29===0)return 4;
    return 0;
  }));
  for(let x=4;x<17;x++)tiles[10][x]=0;
  for(let y=7;y<20;y++)tiles[y][9]=0;
  for(let x=8;x<14;x++)tiles[6][x]=0;
  const blocked=(x,y)=>{const tx=Math.floor(x),ty=Math.floor(y);return tx<0||ty<0||tx>=mapW||ty>=mapH||[2,3,5].includes(tiles[ty][tx]);};
  function resize(){const rect=canvas.getBoundingClientRect();const dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.max(1,Math.floor(rect.width*dpr));canvas.height=Math.max(1,Math.floor(rect.height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);}
  function roundedRect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
  function drawHero(px,py){
    const bob=state.moving&&Math.floor(state.frame/6)%2?2:0;
    ctx.save();ctx.translate(px,py+bob);
    roundedRect(-7,-2,14,5,'#17251d');
    roundedRect(-5,-13,10,13,'#315d9a');
    roundedRect(-5,-20,10,8,'#e9b47c');
    roundedRect(-6,-22,12,4,'#5b3425');
    roundedRect(-7,-17,3,3,'#222b36');roundedRect(4,-17,3,3,'#222b36');
    roundedRect(-5,-1,4,5,'#47302b');roundedRect(1,-1,4,5,'#47302b');
    if(state.dir==='left')roundedRect(-7,-12,3,8,'#e9b47c');
    if(state.dir==='right')roundedRect(4,-12,3,8,'#e9b47c');
    ctx.restore();
  }
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    const viewW=w/tile,viewH=h/tile;
    const camX=Math.max(0,Math.min(mapW-viewW,state.x-viewW/2));
    const camY=Math.max(0,Math.min(mapH-viewH,state.y-viewH/2));
    ctx.clearRect(0,0,w,h);
    const colors=['#6f9b55','#6a9650','#3c83a0','#344d36','#4c7441','#9b7650'];
    const sx=Math.floor(camX),sy=Math.floor(camY);
    for(let y=sy;y<Math.min(mapH,sy+viewH+2);y++)for(let x=sx;x<Math.min(mapW,sx+viewW+2);x++){
      const px=Math.floor((x-camX)*tile),py=Math.floor((y-camY)*tile),t=tiles[y][x];
      roundedRect(px,py,tile+1,tile+1,colors[t]);
      if(t===0||t===1){
        if((x*7+y*3)%5===0){roundedRect(px+5,py+7,2,3,'#91b76a');roundedRect(px+16,py+17,2,3,'#4d7d46');}
      }
      if(t===2){roundedRect(px,py+4,tile,2,'#65b3bd');roundedRect(px+7,py+14,7,2,'#77bdc2');}
      if(t===3){roundedRect(px+3,py+8,18,15,'#60452f');roundedRect(px+1,py+1,22,13,'#28563b');roundedRect(px+5,py+3,14,8,'#397449');}
      if(t===5){roundedRect(px+2,py+5,20,18,'#b77c50');roundedRect(px,py+2,24,7,'#7b4637');roundedRect(px+9,py+14,6,9,'#4b302b');}
      if(t===4){roundedRect(px+3,py+10,5,8,'#32633d');roundedRect(px+1,py+4,10,8,'#3f7c46');roundedRect(px+14,py+11,5,7,'#32633d');roundedRect(px+12,py+5,10,8,'#477f4b');}
    }
    const npcX=11.5,npcY=8.5,nx=(npcX-camX)*tile,ny=(npcY-camY)*tile;
    roundedRect(nx-5,ny-12,10,12,'#d8bd65');roundedRect(nx-5,ny-19,10,8,'#d78d63');roundedRect(nx-6,ny-21,12,4,'#60462e');
    drawHero((state.x-camX)*tile,(state.y-camY)*tile);
    ctx.fillStyle='rgba(10,23,29,.78)';ctx.fillRect(8,8,Math.min(210,w-16),25);
    ctx.fillStyle='#fff0bd';ctx.font='14px PixelOperator,monospace';ctx.fillText('PRADERA DEL METEORITO',16,25);
  }
  function step(now){
    if(!state.running)return;
    const dt=Math.min(.05,(now-state.last)/1000||0);state.last=now;
    let dx=0,dy=0;
    if(state.keys.ArrowLeft||state.keys.a)dx=-1;
    if(state.keys.ArrowRight||state.keys.d)dx=1;
    if(state.keys.ArrowUp||state.keys.w)dy=-1;
    if(state.keys.ArrowDown||state.keys.s)dy=1;
    if(dx&&dy){dx*=.707;dy*=.707;}
    state.moving=!!(dx||dy);
    if(state.moving){
      if(Math.abs(dx)>Math.abs(dy))state.dir=dx<0?'left':'right';else state.dir=dy<0?'up':'down';
      const speed=3.25*dt,nx=state.x+dx*speed,ny=state.y+dy*speed;
      if(!blocked(nx, state.y))state.x=nx;
      if(!blocked(state.x,ny))state.y=ny;
      state.frame+=dt*18;
      if(state.encounter>0)state.encounter-=dt;
      const tx=Math.floor(state.x),ty=Math.floor(state.y);
      if(tiles[ty]?.[tx]===1&&Math.random()<dt*.12&&state.encounter<=0){
        state.encounter=5;
        toast('¡Un Crat salvaje apareció entre la hierba!');
        window.setTimeout(()=>{if(worldEngine===state&&state.running)startBattle();},650);
      }
    }
    draw();requestAnimationFrame(step);
  }
  function keyDown(e){if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();state.keys[e.key]=true;}
  function keyUp(e){state.keys[e.key]=false;}
  window.addEventListener('keydown',keyDown);window.addEventListener('keyup',keyUp);
  const cleanup=()=>{window.removeEventListener('keydown',keyDown);window.removeEventListener('keyup',keyUp);window.removeEventListener('resize',resize);};
  const buttons=document.querySelectorAll('[data-move]');
  buttons.forEach(b=>{
    const dir=b.dataset.move;
    const down=e=>{e.preventDefault();state.keys[dir]=true;};
    const up=e=>{e.preventDefault();state.keys[dir]=false;};
    b.addEventListener('pointerdown',down);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up);
  });
  state.cleanup=cleanup;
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
  content.innerHTML='<div class="world-heading"><b>PRADERA DEL METEORITO</b><small>Explora con las flechas o el pad táctil</small></div>'+
    '<div class="world-viewport"><canvas id="world-canvas" aria-label="Mapa explorable de Cartel Mon"></canvas></div>'+
    '<div class="world-controls"><div class="dpad"><button data-move="ArrowUp" aria-label="Arriba">▲</button><div><button data-move="ArrowLeft" aria-label="Izquierda">◀</button><button data-move="ArrowDown" aria-label="Abajo">▼</button><button data-move="ArrowRight" aria-label="Derecha">▶</button></div></div>'+
    '<div class="world-tip"><b>TOM</b><p>Muévete libremente, recorre los caminos y descubre lugares nuevos.</p><small>CHIPS: '+save.chips+' · METALS: '+save.metals+'/8</small></div></div>';
  startWorld();
}
function startBattle(){
  stopWorld();
  const foe={name:'Rocoso',hp:24,maxHp:24,atk:5,sprite:4};
  let ended=false;
  content.innerHTML=
    '<div class="battle-scene"><div class="battle-sky"></div>'+
    '<div class="enemy-side">'+cratSprite(foe.sprite)+'<div class="status-box"><b>ROcoso</b><span>Nv. 3</span><div class="hp-track"><i id="enemy-hp"></i></div><small id="enemy-hp-text">24 / 24 HP</small></div></div>'+
    '<div class="player-side">'+cratSprite(save.crats[0].sprite||0)+'<div class="status-box"><b>'+save.crats[0].name+'</b><span>Nv. '+save.crats[0].level+'</span><div class="hp-track"><i id="player-hp"></i></div><small id="player-hp-text"></small></div></div>'+
    '</div><div class="battle-message" id="battle-message">¡Un Rocoso salvaje apareció!</div><div class="button-row battle-actions"><button id="attack-button">GOLPEAR</button><button id="escape-button" class="button-blue">HUIR</button></div>';
  const player=save.crats[0];
  const refresh=()=>{
    $('#enemy-hp').style.width=Math.max(0,foe.hp/foe.maxHp*100)+'%';
    $('#player-hp').style.width=Math.max(0,player.hp/player.maxHp*100)+'%';
    $('#enemy-hp-text').textContent=Math.max(0,foe.hp)+' / '+foe.maxHp+' HP';
    $('#player-hp-text').textContent=player.hp+' / '+player.maxHp+' HP';
  };
  refresh();
  $('#attack-button').onclick=()=>{
    if(ended)return;
    foe.hp=Math.max(0,foe.hp-player.atk);
    if(foe.hp===0){
      ended=true;save.story=Math.max(save.story,1);player.level=Math.min(99,player.level+1);
      player.hp=player.maxHp;save.chips=Math.min(999,save.chips+1);
      if(save.metals===0)save.metals=1;
      if(!save.seen.includes('rocoso'))save.seen.push('rocoso');
      persist();refresh();
      $('#battle-message').textContent='¡Victoria! '+player.name+' subió de nivel. Ganaste tu primera Metal y un Chip.';
      $('#attack-button').disabled=true;$('#attack-button').textContent='VICTORIA';$('#escape-button').textContent='CONTINUAR';
      updateHud();
      return;
    }
    player.hp=Math.max(1,player.hp-foe.atk);
    $('#battle-message').textContent=player.name+' golpea. Rocoso contraataca.';
    refresh();persist();
  };
  $('#escape-button').onclick=()=>showPage('world');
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