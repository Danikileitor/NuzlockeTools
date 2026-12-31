const I={
 es:{lead:'Herramientas para gestionar tus partidas de Pokémon.',t1:'Nuzlocke',d1:'Elige un juego y apunta el Pokémon capturado en cada zona. Incluye modo Randomlocke.',t2:'TeamSheet',d2:'Apunta los Pokémon, habilidades, movimientos y stats del equipo de tus rivales.',t3:'Starter Randomizer',d3:'Genera 3 Pokémon iniciales en una escena 3D y elige el que más te guste.',t4:'Damage Calculator',d4:'Calcula el daño de cualquier movimiento según la generación. Incluye modo Randomlocke.',t5:'Save Manager',d5:'Sube tu partida de cualquier juego (1.ª a 9.ª gen.) y consulta o edita entrenador, equipo y cajas.',go:'Abrir →',foot:'Los datos se guardan en tu navegador.'},
 en:{lead:'Tools to manage your Pokémon playthroughs.',t1:'Nuzlocke',d1:'Pick a game and log the Pokémon caught in each area. Randomlocke mode included.',t2:'TeamSheet',d2:'Log your rivals\' Pokémon, abilities, moves and stats.',t3:'Starter Randomizer',d3:'Generate 3 starter Pokémon in a 3D scene and pick your favourite.',t4:'Damage Calculator',d4:'Calculate the damage of any move for the chosen generation. Randomlocke mode included.',t5:'Save Manager',d5:'Load a save from any game (Gen 1 to 9) and view or edit trainer, team and boxes.',go:'Open →',foot:'Data is saved in your browser.'}};
let lang='es';
try{lang=JSON.parse(localStorage.getItem('pm-lang'))||'es'}catch(e){}
const $=id=>document.getElementById(id);
function paint(){const t=I[lang];document.documentElement.lang=lang;$('lang').value=lang;
 ['lead','t1','d1','t2','d2','t3','d3','t4','d4','t5','d5','foot'].forEach(k=>$(k).textContent=t[k]);$('g1').textContent=$('g2').textContent=$('g3').textContent=$('g4').textContent=$('g5').textContent=t.go;}
$('lang').onchange=e=>{lang=e.target.value;try{localStorage.setItem('pm-lang',JSON.stringify(lang))}catch(_){}paint()};
paint();
