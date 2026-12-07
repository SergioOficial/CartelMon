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
  const intro=save.story===0
    ? 'Una luz cayó del cielo cerca del pueblo. Tom encuentra una criatura junto al cráter.'
    : 'El camino continúa. Hay nuevos lugares por explorar y Crats por descubrir.';
  content.innerHTML=
    '<div class="scene-banner"><span>RUTA DEL METEORITO</span><small>REGIÓN INICIAL</small></div>'+
    panel('LA AVENTURA DE TOM','<div class="story-row">'+heroSprite()+'<div><strong>Tom</strong><p>'+intro+'</p><small>Chips disponibles: <b>'+save.chips+'</b></small></div></div>')+
    panel(save.story===0?'¡UN CRAT SALVAJE!':'SIGUE EXPLORANDO',
      '<div class="story-row">'+cratSprite(4)+'<div><strong>Rocoso</strong><p>Elemento Tierra · Nivel 3</p><small>Una criatura pequeña emerge de las piedras.</small></div></div>'+
      '<div class="button-row"><button id="battle-button">COMBATIR</button><button id="capture-button" class="button-blue">LANZAR CHIP</button></div>')+
    '<div class="bottom-hint">EXPLORA · ENTRENA · CAPTURA · CONSIGUE LAS 8 METALS</div>';
  $('#battle-button').onclick=()=>startBattle();
  $('#capture-button').onclick=()=>captureWild();
}
function startBattle(){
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
  const cards=save.crats.map(crat=>
    '<article class="pixel-panel team-card">'+cratSprite(crat.sprite||0)+'<div><b>'+crat.name+'</b><p>'+crat.element+' · NIVEL '+crat.level+'</p><small>'+crat.hp+'/'+crat.maxHp+' HP · ATAQUE '+crat.atk+'</small></div></article>'
  ).join('');
  content.innerHTML='<div class="scene-banner"><span>MI EQUIPO</span><small>'+save.crats.length+'/6 CRATS</small></div>'+cards;
}
function renderDex(){
  content.innerHTML='<div class="scene-banner"><span>CRATOPEDIA</span><small>'+save.seen.length+' DESCUBIERTOS</small></div>'+
    catalog.map(crat=>{
      const known=save.seen.includes(crat.id);
      return '<article class="pixel-panel dex-card">'+cratSprite(crat.sprite)+'<div><b>'+(known?crat.name:'???')+'</b><p>'+(known?crat.element+' · '+crat.rarity:'Todavía no descubierto')+'</p></div></article>';
    }).join('');
}
function renderMetals(){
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