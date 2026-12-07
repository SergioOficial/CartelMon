(()=>{'use strict';
const $=s=>document.querySelector(s),screen=$('#screen'),content=$('#content'),nav=$('#nav'),music=$('#menu-music');
const SAVE_KEY='cartelmon-save',SAVE_SCHEMA=2,INSTALLED_VERSION_CODE=1;
function playMusic(){if(music&&!music.paused){return;}if(music){music.volume=.26;music.play().catch(()=>{});}}\nconst musicToggle=$('#music-toggle');let musicEnabled=true;\nif(musicToggle){musicToggle.onclick=()=>{musicEnabled=!musicEnabled;if(music){if(musicEnabled){playMusic();}else{music.pause();}}musicToggle.textContent=musicEnabled?'♫ MÚSICA ON':'♫ MÚSICA OFF';musicToggle.classList.toggle('off',!musicEnabled);};}\n
function heroSprite(){return '<div class="sprite tom" role="img" aria-label="Tom, entrenador"></div>';}
function cratSprite(){return '<div class="sprite crat" role="img" aria-label="Crat"></div>';}
const starter={id:'brasal',name:'Brasal',emoji:'🦎',element:'Fuego',rarity:'Común',hp:32,maxHp:32,atk:9,level:5,known:true};
let save=null;
const catalog=[starter,{id:'burbu',name:'Burbu',emoji:'🐢',element:'Agua',rarity:'Común',hp:30,maxHp:30,atk:8,level:4,known:false},{id:'voltín',name:'Voltín',emoji:'🐾',element:'Rayo',rarity:'Poco común',hp:27,maxHp:27,atk:11,level:4,known:false},{id:'musgón',name:'Musgón',emoji:'🌱',element:'Naturaleza',rarity:'Común',hp:35,maxHp:35,atk:7,level:3,known:false}];
function persist(){if(!save)return;save.schemaVersion=SAVE_SCHEMA;save.updatedAt=Date.now();localStorage.setItem(SAVE_KEY,JSON.stringify(save));}
function loadSave(){
 try{
  const raw=localStorage.getItem(SAVE_KEY);if(!raw)return null;
  const data=JSON.parse(raw);if(!data||typeof data!=='object')return null;
  data.tom=data.tom||'Tom';data.metals=Math.max(0,Math.min(8,Number(data.metals)||0));
  data.crats=Array.isArray(data.crats)?data.crats:[];data.seen=Array.isArray(data.seen)?data.seen:[];
  data.chips=Math.max(0,Number(data.chips)||0);data.story=Math.max(0,Number(data.story)||0);
  if(!data.crats.length)data.crats.push({...starter,captured:true});
  data.crats.forEach(c=>{if(c&&c.id&&!data.seen.includes(c.id))data.seen.push(c.id);});
  save=data;persist();return save;
 }catch(e){return null;}
}
function start(){save={schemaVersion:SAVE_SCHEMA,tom:'Tom',metals:0,crats:[{...starter,captured:true}],seen:['brasal'],chips:5,story:0};persist();show('world');}
function show(page){nav.hidden=false;screen.hidden=true;content.hidden=false;$('#trainer').textContent='TOM';$('#metals').textContent='METALS '+save.metals+'/8';document.querySelectorAll('nav button').forEach(b=>b.disabled=b.dataset.page===page);
if(page==='world')world();if(page==='team')team();if(page==='dex')dex();if(page==='metals')metals();}
function world(){content.innerHTML='<div class="panel"><h2>🌠 Ruta del Meteorito</h2><p>Tom acaba de comenzar su viaje. Un fragmento del antiguo meteorito brilla al borde del camino.</p><div class="row">'+heroSprite()+'<div><b>Tom</b><div class="muted">Entrenador principiante · Chips: '+save.chips+'</div></div></div></div><div class="panel"><h3>Un Crat salvaje apareció</h3><div class="row">'+cratSprite()+'<div><b>Rocoso</b><div class="muted">Elemento Tierra · Nivel 3</div><div class="muted">Una criatura pequeña emerge de una roca.</div></div></div><div class="actions"><button id="fight">COMBATIR</button><button id="capture">LANZAR CHIP</button><button id="rest" class="secondary">DESCANSAR</button></div></div><p class="muted">Progreso de historia: '+(save.story?'Primer encuentro superado':'Primer encuentro')+'</p>';
$('#fight').onclick=()=>battle();$('#capture').onclick=()=>capture();$('#rest').onclick=()=>{save.crats.forEach(c=>c.hp=c.maxHp);persist();worldToast('El equipo recuperó sus fuerzas.');}}
function worldToast(msg){const p=document.createElement('p');p.className='muted';p.textContent=msg;content.append(p);}
function battle(){let foe={name:'Rocoso',emoji:'🪨',hp:22,maxHp:22,atk:5};content.innerHTML='<h2>¡Combate Crat!</h2><div class="battle"><div class="panel">'+cratSprite()+'<b>'+foe.name+'</b><div class="bar"><i id="foehp" style="width:100%"></i></div><small id="foetxt">22/22 HP</small></div><div class="panel">'+cratSprite()+'<b>'+save.crats[0].name+'</b><div class="bar"><i id="myhp" style="width:100%"></i></div><small id="mytxt"></small></div></div><p id="log">¡Tu Crat está listo!</p><div class="actions"><button id="attack">ATACAR</button><button id="run" class="secondary">HUIR</button></div>';
let me=save.crats[0];const update=()=>{$('#foehp').style.width=(foe.hp/foe.maxHp*100)+'%';$('#foetxt').textContent=Math.max(0,foe.hp)+'/'+foe.maxHp+' HP';$('#myhp').style.width=(me.hp/me.maxHp*100)+'%';$('#mytxt').textContent=me.hp+'/'+me.maxHp+' HP';};
update();$('#attack').onclick=()=>{foe.hp-=me.atk;$('#log').textContent=me.name+' usa Golpe básico.';if(foe.hp<=0){save.story=1;me.level++;save.chips++;persist();$('#log').textContent='¡Victoria! '+me.name+' subió al nivel '+me.level+'. Has ganado un Chip.';$('#attack').disabled=true;$('#run').textContent='VOLVER';$('#run').onclick=()=>show('world');}else{me.hp=Math.max(1,me.hp-foe.atk);update();persist();}};$('#run').onclick=()=>show('world');}
function capture(){if(save.chips<=0){worldToast('No tienes Chips.');return;}save.chips--;const caught={id:'rocoso',name:'Rocoso',emoji:'🪨',element:'Tierra',rarity:'Común',hp:25,maxHp:25,atk:6,level:3,captured:true};if(save.crats.length<6){save.crats.push(caught);save.seen.push('rocoso');persist();worldToast('¡Rocoso se unió al equipo!');}else worldToast('Tu equipo está lleno.');}
function team(){content.innerHTML='<h2>Mis Crats</h2>'+save.crats.map(c=>'<div class="panel row"><div class="sprite">'+c.emoji+'</div><div><b>'+c.name+'</b><div class="muted">'+c.element+' · Nivel '+c.level+'</div><div class="muted">'+c.hp+'/'+c.maxHp+' HP</div></div></div>').join('');}
function dex(){content.innerHTML='<h2>Cratopedia</h2><p class="muted">Las criaturas que Tom ha descubierto.</p>'+catalog.map(c=>'<div class="panel row"><div class="sprite">'+(save.seen.includes(c.id)?c.emoji:'❔')+'</div><div><b>'+(save.seen.includes(c.id)?c.name:'Crat desconocido')+'</b><div class="muted">'+(save.seen.includes(c.id)?c.element+' · '+c.rarity:'Aún no descubierto')+'</div></div></div>').join('');}
function metals(){content.innerHTML='<h2>Metals</h2><p>Tom debe superar ocho grandes desafíos para convertirse en maestro de Crats.</p>'+Array.from({length:8},(_,i)=>'<div class="panel row"><div class="sprite">'+(i<save.metals?'🏅':'🔒')+'</div><div><b>Metal '+(i+1)+'</b><div class="muted">'+(i<save.metals?'Conseguida':'Desafío pendiente')+'</div></div></div>').join('');}
window.cartelMonUpdateResult=function(raw){
 try{
  if(!raw)return;const info=JSON.parse(raw);if(Number(info.versionCode)<=INSTALLED_VERSION_CODE)return;
  const banner=$('#update-banner');banner.hidden=false;$('#update-message').textContent=info.message||'Hay una nueva versión de Cartel Mon.';
  $('#update-download').onclick=()=>{if(window.CartelMonAndroid)window.CartelMonAndroid.openUpdatePage(String(info.downloadUrl||''));};
 }catch(e){}
};
$('#new').onclick=()=>{playMusic();start();};
$('#continue').onclick=()=>{playMusic();if(loadSave())show('world');else start();};
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>show(b.dataset.page));
$('#continue').style.display=localStorage.getItem(SAVE_KEY)?'block':'none';
if(window.CartelMonAndroid)window.CartelMonAndroid.checkForUpdates();
})();