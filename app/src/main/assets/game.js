(()=> {
'use strict';
const $ = (selector) => document.querySelector(selector);
const screen = $('#screen');
const content = $('#content');
const nav = $('#nav');
const music = $('#menu-music');
const soundEffects={attack:new Audio('guardian/sfx/attack.wav'),capture:new Audio('guardian/sfx/capture.wav'),reward:new Audio('guardian/sfx/reward.wav')};
function playSfx(name){const sound=soundEffects[name];if(!sound)return;try{sound.currentTime=0;sound.volume=.58;sound.play().catch(()=>{});}catch(error){console.warn('Efecto de sonido no disponible:',error);}}
const SAVE_KEY = 'cartelmon-save';
const SAVE_SCHEMA = 4;
const APP_VERSION_CODE = 6;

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
  const tile=16,mapW=64,mapH=27;
  const state={running:true,x:32,y:22,dir:'down',frame:0,moving:false,last:0,keys:{},encounter:0};
  worldEngine=state;
  const mapImage=new Image();mapImage.src='maps/route-29.png';
  const spriteImages={hero:{down:new Image(),up:new Image(),left:new Image(),right:new Image()},mother:new Image(),father:new Image()};
  spriteImages.hero.down.src='guardian/hero.png';spriteImages.hero.up.src='guardian/hero-up.png';spriteImages.hero.left.src='guardian/hero-left.png';spriteImages.hero.right.src='guardian/hero-right.png';spriteImages.mother.src='guardian/mother.png';spriteImages.father.src='guardian/father.png';
  const npcs=[
    {id:'naira',sprite:'mother',name:'Doctora Naira',x:29,y:15,color:'#e5d5a3',hair:'#69452e',text:'Tom, el meteorito cayó hace millones de años y sus fragmentos despertaron a los Crats. Los Chips no los dominan: crean un vínculo entre ambos. La Orden del Eclipse está buscando el núcleo del meteorito. No podemos dejar que lo encuentre.'},
    {id:'yeyo',sprite:'father',name:'Yeyo, explorador',x:37,y:18,color:'#6fa9bd',hair:'#47372b',text:'Este sendero conecta el pueblo con el bosque. La hierba alta esconde Crats salvajes. Si uno aparece, puedes combatirlo o usar un Chip para intentar que se una a tu equipo.'},
    {id:'darek',sprite:'father',name:'Darek',x:46,y:12,color:'#bd775d',hair:'#332d3a',text:'Yo también quiero reunir los ocho Metals, pero no por fama. Cada Metal protege un fragmento de energía del meteorito. Si la Orden los reúne primero, los Crats podrían perder el control.'},
    {id:'lia',sprite:'mother',name:'Guardiana Lía',x:53,y:17,color:'#d4b45e',hair:'#553b28',text:'Soy Lía, guardiana del primer Metal. Antes de entregártelo debo comprobar que tú y tu Crat podéis luchar en equipo. Cuando estés preparado, acepta mi prueba.'}
  ];
  state.npcs=npcs;
  const blocked=(x,y)=>x<1||y<1||x>mapW-2||y>mapH-2||npcs.some(n=>Math.hypot(n.x-x,n.y-y)<.58);
  function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.max(1,Math.floor(r.width*d));canvas.height=Math.max(1,Math.floor(r.height*d));ctx.setTransform(d,0,0,d,0,0);}
  function fill(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
  function drawPerson(px,py,color,hair,kind='hero',direction='down'){
    const sprite=kind==='hero'?(spriteImages.hero[direction]||spriteImages.hero.down):(spriteImages[kind]||spriteImages.hero.down);
    if(sprite&&sprite.complete&&sprite.naturalWidth){ctx.imageSmoothingEnabled=false;ctx.drawImage(sprite,px-16,py-43,32,43);}
    else{fill(px-7,py-2,14,5,'#26352b');fill(px-5,py-13,10,13,color);fill(px-5,py-20,10,8,'#e5b98a');fill(px-6,py-22,12,4,hair);}
  }
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight,vw=w/tile,vh=h/tile;
    const camX=Math.max(0,Math.min(mapW-vw,state.x-vw/2)),camY=Math.max(0,Math.min(mapH-vh,state.y-vh/2));
    ctx.clearRect(0,0,w,h);
    if(mapImage.complete&&mapImage.naturalWidth){ctx.imageSmoothingEnabled=false;ctx.drawImage(mapImage,-camX*tile,-camY*tile,mapW*tile,mapH*tile);}
    else{fill(0,0,w,h,'#477b48');ctx.fillStyle='#f4e2a0';ctx.font='14px monospace';ctx.fillText('Cargando Sendero del Primer Metal…',16,28);}
    for(const n of npcs){const nx=(n.x-camX)*tile,ny=(n.y-camY)*tile;drawPerson(nx,ny,n.color,n.hair,n.sprite);fill(nx-22,ny-37,44,12,'rgba(12,22,27,.8)');ctx.fillStyle='#fff4cf';ctx.font='8px PixelOperator,monospace';ctx.textAlign='center';ctx.fillText(n.name.split(' ')[0],nx,ny-28);ctx.textAlign='left';}
    drawPerson((state.x-camX)*tile,(state.y-camY)*tile,'#315d9a','#5b3425','hero',state.dir);
    fill(8,8,Math.min(236,w-16),25,'rgba(10,23,29,.84)');ctx.fillStyle='#fff0bd';ctx.font='13px PixelOperator,monospace';ctx.fillText('SENDERO DEL PRIMER METAL',15,25);
  }
  function nearestNpc(){return npcs.map(n=>({...n,d:Math.hypot(n.x-state.x,n.y-state.y)})).sort((a,b)=>a.d-b.d)[0];}
  function talk(){
    const n=nearestNpc();if(!n||n.d>1.55){toast('Acércate a un personaje para hablar.');return;}
    const guardian=n.id==='lia';
    content.insertAdjacentHTML('beforeend','<div class="dialog-shade" id="npc-dialog"><div class="dialog-box"><b>'+n.name.toUpperCase()+'</b><p>'+n.text+'</p><div class="button-row"><button id="dialog-close">SEGUIR</button>'+(guardian&&save.metals<1?'<button id="metal-challenge" class="button-blue">ACEPTAR PRUEBA</button>':'')+'</div></div></div>');
    $('#dialog-close').onclick=()=>$('#npc-dialog')?.remove();
    if($('#metal-challenge'))$('#metal-challenge').onclick=()=>{$('#npc-dialog')?.remove();save.story=Math.max(save.story,1);persist();startBattle('metal1');};
  }
  function step(now){
    if(!state.running)return;const dt=Math.min(.05,(now-state.last)/1000||0);state.last=now;
    let dx=0,dy=0;if(state.keys.ArrowLeft||state.keys.a)dx=-1;if(state.keys.ArrowRight||state.keys.d)dx=1;if(state.keys.ArrowUp||state.keys.w)dy=-1;if(state.keys.ArrowDown||state.keys.s)dy=1;
    if(dx&&dy){dx*=.707;dy*=.707;}state.moving=!!(dx||dy);
    if(state.moving){state.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');const speed=3.1*dt,nx=state.x+dx*speed,ny=state.y+dy*speed;if(!blocked(nx,state.y))state.x=nx;if(!blocked(state.x,ny))state.y=ny;
      if(state.x>8&&state.x<57&&state.y>4&&state.y<23&&state.encounter<=0&&Math.random()<dt*.035){state.encounter=5;toast('¡Un Crat salvaje apareció!');window.setTimeout(()=>{if(worldEngine===state&&state.running)startBattle('wild');},650);}
    }
    draw();requestAnimationFrame(step);
  }
  function keyDown(e){if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if((e.key==='Enter'||e.key===' ')&&!state.keys[e.key])talk();state.keys[e.key]=true;}
  function keyUp(e){state.keys[e.key]=false;}
  window.addEventListener('keydown',keyDown);window.addEventListener('keyup',keyUp);
  document.querySelectorAll('[data-move]').forEach(button=>{const dir=button.dataset.move,down=e=>{e.preventDefault();state.keys[dir]=true;},up=e=>{e.preventDefault();state.keys[dir]=false;};button.addEventListener('pointerdown',down);button.addEventListener('pointerup',up);button.addEventListener('pointerleave',up);button.addEventListener('pointercancel',up);});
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
  if(migrated.crats.length===0 && migrated.story>0) migrated.crats=[{...starter}];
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
function showOpeningScene(){
  stopWorld();screen.hidden=true;nav.hidden=true;content.hidden=false;
  let stage=0;
  const render=()=>{
    if(stage===0){
      content.innerHTML='<div class="opening-scene"><div class="opening-title">UNA NUEVA AVENTURA</div><div class="opening-home"><div class="opening-family"><img src="guardian/mother.png" alt="Mamá de Tom"><img src="guardian/father.png" alt="Papá de Tom"></div><div class="opening-copy"><b>MAMÁ Y PAPÁ</b><p>Tom, hoy cumples la edad para comenzar tu propio viaje. Desde que cayó aquel meteorito, los Crats viven junto a nosotros. No son simples criaturas: pueden convertirse en nuestros compañeros.</p><button id="opening-next">CONTINUAR</button></div></div></div>';
    }else if(stage===1){
      content.innerHTML='<div class="opening-scene"><div class="opening-title">EL REGALO DE TUS PADRES</div><div class="opening-home"><div class="opening-family"><img src="guardian/father.png" alt="Papá de Tom"><img src="guardian/mother.png" alt="Mamá de Tom"></div><div class="opening-copy"><b>PAPÁ</b><p>Tu madre y yo hemos preparado tres Chips. Dentro están Brasal, Burbu y Voltín. No elijas por su fuerza: elige al Crat con el que quieras compartir este camino.</p><button id="opening-next">ELEGIR MI PRIMER CRAT</button></div></div></div>';
    }else{
      content.innerHTML='<div class="opening-scene"><div class="opening-title">ESCOGE A TU COMPAÑERO</div><p class="opening-subtitle">Tu primer Crat viajará contigo desde el comienzo.</p><div class="starter-grid">'+catalog.slice(0,3).map(c=>'<button class="starter-choice" data-starter="'+c.id+'">'+cratSprite(c.sprite)+'<b>'+c.name+'</b><small>'+c.element+' · NIVEL '+c.level+'</small><span>ESCOGER</span></button>').join('')+'</div></div>';
      content.querySelectorAll('[data-starter]').forEach(button=>button.addEventListener('click',()=>{
        const picked=catalog.find(c=>c.id===button.dataset.starter)||catalog[0];
        save.crats=[{...picked,captured:true}];save.seen=[picked.id];save.story=1;persist();showPage('world');
        toast('¡'+picked.name+' será tu primer compañero!');
      }));
    }
    const next=$('#opening-next');if(next)next.onclick=()=>{stage++;render();};
  };
  render();
}
function startNewGame(){
  save={schemaVersion:SAVE_SCHEMA,tom:'Tom',metals:0,chips:5,story:0,crats:[],seen:[],createdAt:Date.now()};
  persist();showOpeningScene();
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
  return '<div class="character-frame"><img class="hero-sprite" src="guardian/hero.png" alt="Tom"></div>';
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
  content.innerHTML='<div class="world-heading"><b>PUEBLO COMETA · RUTA 29</b><small>Cruza el Bosque Antiguo, conoce a sus habitantes y busca la primera Metal</small></div>'+
    '<div class="world-viewport"><canvas id="world-canvas" aria-label="Mapa explorable de Cartel Mon"></canvas></div>'+
    '<div class="world-controls"><div class="dpad" aria-label="Control direccional"><button data-move="ArrowUp" aria-label="Arriba"></button><div><button data-move="ArrowLeft" aria-label="Izquierda"></button><button data-move="ArrowDown" aria-label="Abajo"></button><button data-move="ArrowRight" aria-label="Derecha"></button></div></div>'+
    '<button id="world-action" class="world-action" type="button">HABLAR / ACCIÓN</button><div class="world-tip"><b>TOM</b><p>Muévete libremente, recorre los caminos y descubre lugares nuevos.</p><small>CHIPS: '+save.chips+' · METALS: '+save.metals+'/8</small></div></div>';
  startWorld();
}
function startBattle(type='wild'){
  stopWorld();
  const isMetal=type==='metal1';
  const foe={name:isMetal?'Vigía de Piedra':'Rocoso',hp:isMetal?42:24,maxHp:isMetal?42:24,atk:isMetal?7:5,sprite:4};
  let ended=false;
  content.innerHTML='<div class="battle-scene"><div class="battle-sky"></div><div class="enemy-side">'+cratSprite(foe.sprite)+'<div class="status-box"><b>'+foe.name.toUpperCase()+'</b><span>Nv. '+(isMetal?6:3)+'</span><div class="hp-track"><i id="enemy-hp"></i></div><small id="enemy-hp-text"></small></div></div><div class="player-side">'+cratSprite(save.crats[0].sprite||0)+'<div class="status-box"><b>'+save.crats[0].name+'</b><span>Nv. '+save.crats[0].level+'</span><div class="hp-track"><i id="player-hp"></i></div><small id="player-hp-text"></small></div></div></div><div class="battle-message" id="battle-message">'+(isMetal?'¡La Guardiana Lía inicia la prueba del primer Metal!':'¡Un Rocoso salvaje apareció!')+'</div><div class="button-row battle-actions"><button id="attack-button">GOLPEAR</button>'+(isMetal?'':'<button id="chip-button" class="button-blue">LANZAR CHIP</button>')+'<button id="escape-button" class="button-blue">'+(isMetal?'RETIRARSE':'HUIR')+'</button></div>';
  const player=save.crats[0];
  const refresh=()=>{$('#enemy-hp').style.width=Math.max(0,foe.hp/foe.maxHp*100)+'%';$('#player-hp').style.width=Math.max(0,player.hp/player.maxHp*100)+'%';$('#enemy-hp-text').textContent=Math.max(0,foe.hp)+' / '+foe.maxHp+' HP';$('#player-hp-text').textContent=player.hp+' / '+player.maxHp+' HP';};
  refresh();
  $('#attack-button').onclick=()=>{
    if(ended)return;playSfx('attack');
    foe.hp=Math.max(0,foe.hp-player.atk);
    if(foe.hp===0){
      ended=true;player.level=Math.min(99,player.level+1);player.hp=player.maxHp;save.chips=Math.min(999,save.chips+1);
      if(isMetal){save.metals=Math.max(save.metals,1);save.story=Math.max(save.story,2);playSfx('reward');toast('¡Has conseguido la Metal 1!');}
      if(!save.seen.includes('rocoso'))save.seen.push('rocoso');
      persist();refresh();$('#battle-message').textContent=isMetal?'¡Victoria! Lía te entrega la primera Metal. ¡Un paso más cerca de reunir las ocho!':'¡Victoria! Tu Crat ganó experiencia y recibiste un Chip.';
      $('#attack-button').disabled=true;if($('#chip-button'))$('#chip-button').disabled=true;$('#attack-button').textContent='VICTORIA';$('#escape-button').textContent='CONTINUAR';updateHud();return;
    }
    player.hp=Math.max(1,player.hp-foe.atk);$('#battle-message').textContent=player.name+' ataca. '+foe.name+' contraataca.';refresh();persist();
  };
  if($('#chip-button'))$('#chip-button').onclick=()=>{
    if(ended)return;
    if(save.crats.length>=6){$('#battle-message').textContent='Tu equipo ya tiene seis Crats.';return;}
    if(save.chips<1){$('#battle-message').textContent='No te quedan Chips.';return;}
    save.chips--;
    const chance=foe.hp<=foe.maxHp*.5?.8:.45;
    if(Math.random()<chance){
      const base=catalog.find(c=>c.id==='rocoso')||catalog[4];
      const captured={...base,captured:true,hp:base.maxHp};
      save.crats.push(captured);if(!save.seen.includes(captured.id))save.seen.push(captured.id);
      ended=true;playSfx('capture');persist();$('#battle-message').textContent='¡Rocoso quedó vinculado a tu Chip y se unió al equipo!';$('#attack-button').disabled=true;$('#chip-button').disabled=true;$('#escape-button').textContent='CONTINUAR';updateHud();
    }else{$('#battle-message').textContent='¡Rocoso rompió el vínculo y escapó del Chip! Inténtalo de nuevo.';persist();updateHud();}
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
$('#continue').addEventListener('click',()=>{playMusic();if(loadSave()){if(save.crats.length)showPage('world');else showOpeningScene();}else startNewGame();});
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