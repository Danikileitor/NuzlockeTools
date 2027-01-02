/* Save Manager: lee y edita partidas guardadas de cualquier generación con PKHeX (WebAssembly, ejecutado en el navegador). */
import {loadPKHeX} from './vendor/pkhex/loader.js';

const {gens: GENS, es: ES} = DATA;
const $ = id => document.getElementById(id);
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === false || v == null) continue;
    if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v;
    else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'selected') e[k] = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  kids.flat().forEach(c => { if (c != null && c !== false) e.append(c); });
  return e;
};
const norm = s => String(s).replace('♀', 'f').replace('♂', 'm').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

/* ---------- Idioma ---------- */
let lang = 'es';
try { lang = JSON.parse(localStorage.getItem('pm-lang')) || 'es'; } catch (e) {}
const I = {
  es: {
    drop:'Suelta aquí tu partida o pulsa para elegirla', dropHint:'Cualquier juego de la 1.ª a la 9.ª generación (.sav, .srm, .dsv, .dat…). Todo se procesa en tu navegador: el archivo no se sube a ningún sitio.',
    loadEngine:'Cargando el motor PKHeX (unos 23 MB sin comprimir, solo la primera vez)…', reading:'Leyendo la partida…',
    errEngine:'No se pudo cargar el motor PKHeX: ', errFormat:'No se reconoce el formato del archivo. Prueba con el archivo de guardado de la partida (.sav, .srm, .dsv, .dat…), no con la ROM ni con un estado de guardado del emulador.', errRead:'No se pudo leer la partida: ',
    tabs:{trainer:'Entrenador', team:'Equipo', map:'Mapa', pc:'PC', bag:'Mochila', dex:'Pokédex'},
    mapNote:'Mapa de la región con una marca por cada zona. Las zonas donde has capturado Pokémon se marcan en azul; púlsalas para ver cuáles. El lugar sale del dato «lugar de captura» de cada Pokémon en la partida.', mapNoRegion:'Este juego no tiene mapa en la web todavía (Gen 1 y 2, salvo Cristal, no guardan el lugar de captura). Aquí tienes los lugares de captura agrupados.', mapNoMeta:'Este juego no guarda el lugar de captura de los Pokémon (en Gen 2 solo Cristal).', mapZones:'zonas con capturas', mapPick:'Pulsa una marca azul para ver los Pokémon capturados allí.', mapOther:'Otros lugares (sin marca en el mapa)', mapLoading:'Leyendo los lugares de captura…', mapEmpty:'No hay Pokémon con lugar de captura.',
    download:'Descargar guardado', another:'Cargar otra partida', unsaved:'Cambios sin descargar', saved:'Sin cambios',
    played:'Tiempo de juego', money:'Dinero', id:'ID', badges:'Medallas', pokemon:'Pokémon', shinies:'Shiny', dexSeen:'Vistos', dexCaught:'Capturados', eggs:'Huevos',
    lv:'Nv.', ability:'Habilidad', nature:'Naturaleza', item:'Objeto', noItem:'Sin objeto', stats:['PS', 'Ataque', 'Defensa', 'At. Esp.', 'Def. Esp.', 'Velocidad'], statsS:['PS','Atq','Def','AtE','DfE','Vel'], total:'Total',
    egg:'Huevo', shiny:'Shiny', male:'Macho', female:'Hembra', genderless:'Sin género', none:'—',
    teamNote:'El equipo se muestra en modo lectura: el motor PKHeX solo permite editar los Pokémon guardados en las cajas del PC. Para editar uno del equipo, déjalo en una caja desde el juego.', teamEmpty:'No hay Pokémon en el equipo.',
    copySd:'Copiar Showdown', copied:'Copiado al portapapeles', edit:'Editar', box:'Caja', empty:'Hueco vacío', addMon:'Añadir Pokémon', boxClear:'Vaciar caja', boxSort:'Ordenar', sortOpts:{species:'Por especie', level:'Por nivel', pid:'Por PID', ot:'Por entrenador'}, compact:'Compactar',
    confirmClear:'¿Vaciar la caja completa? Esta acción no se puede deshacer (salvo que no descargues el guardado).', confirmDel:'¿Eliminar este Pokémon?', done:'Hecho',
    trainerT:'Entrenador', ot:'Nombre', gender:'Género', language:'Idioma del juego', tid:'ID de entrenador (TID)', sid:'ID secreto (SID)', rival:'Rival', bp:'Puntos de combate', coins:'Fichas', hours:'h', minutes:'min', seconds:'s', apply:'Aplicar', roHint:'El motor no permite modificar el TID/SID.',
    boys:'♂ Chico', girls:'♀ Chica', file:'Archivo', fileSize:'Tamaño', gameT:'Juego', revision:'Revisión',
    editor:'Editar Pokémon', species:'Especie', nickname:'Mote', level:'Nivel', gender2:'Género', ball:'Poké Ball', friendship:'Felicidad', otName:'Entrenador original', moves:'Movimientos', move:'Movimiento', ivs:'IVs', evs:'EVs', ivsGB:'DVs', evsGB:'Exp. de stats', save:'Guardar', cancel:'Cerrar', del:'Eliminar', check:'Comprobar legalidad', legal:'Legal', illegal:'Ilegal', showdown:'Showdown', importSd:'Importar desde Showdown', importHelp:'Pega un set en formato Showdown / PokePaste:', import:'Importar', exportSd:'Copiar como Showdown', moveTo:'Mover a', applyFail:'Algunos cambios no se pudieron aplicar: ',
    bagEmpty:'Esta bolsa está vacía.', slots:'huecos', qty:'Cantidad', add:'Añadir', addItem:'Añadir objeto', itemPh:'Buscar objeto…', noFit:'Ese objeto no cabe en ninguna bolsa de esta generación.', dexHint:'La Pokédex se muestra en modo lectura: el motor PKHeX no guarda los cambios que se le hacen.', bagNote:'La mochila se muestra en modo lectura: el motor PKHeX no guarda los cambios en los objetos.', notSupported:'Esta partida no admite esta sección en el motor PKHeX.',
    foot:'Motor: PKHeX (GPL-3.0) compilado a WebAssembly con el paquete npm pkhex · Sprites de play.pokemonshowdown.com · Tu partida no sale de tu navegador. Haz siempre una copia de seguridad antes de editar.',
    leave:'Hay cambios sin descargar.', speciesPh:'Buscar Pokémon…', anyBall:'Ball'
  },
  en: {
    drop:'Drop your save file here or click to choose it', dropHint:'Any game from Gen 1 to Gen 9 (.sav, .srm, .dsv, .dat…). Everything is processed in your browser: the file is never uploaded.',
    loadEngine:'Loading the PKHeX engine (about 23 MB uncompressed, first time only)…', reading:'Reading the save…',
    errEngine:'Could not load the PKHeX engine: ', errFormat:'File format not recognised. Use the game’s save file (.sav, .srm, .dsv, .dat…), not the ROM or an emulator save state.', errRead:'Could not read the save: ',
    tabs:{trainer:'Trainer', team:'Team', map:'Map', pc:'PC', bag:'Bag', dex:'Pokédex'},
    mapNote:'Region map with a marker per zone. Zones where you caught Pokémon are blue; click them to see which. The place comes from each Pokémon\'s "met location" in the save.', mapNoRegion:'This game has no map on the site yet (Gen 1 and 2, except Crystal, do not store the capture location). Here are the capture locations grouped.', mapNoMeta:'This game does not store where Pokémon were caught (in Gen 2 only Crystal).', mapZones:'zones with captures', mapPick:'Click a blue marker to see the Pokémon caught there.', mapOther:'Other places (not on the map)', mapLoading:'Reading capture locations…', mapEmpty:'No Pokémon with a capture location.',
    download:'Download save', another:'Load another save', unsaved:'Unsaved changes', saved:'No changes',
    played:'Play time', money:'Money', id:'ID', badges:'Badges', pokemon:'Pokémon', shinies:'Shiny', dexSeen:'Seen', dexCaught:'Caught', eggs:'Eggs',
    lv:'Lv.', ability:'Ability', nature:'Nature', item:'Item', noItem:'No item', stats:['HP', 'Attack', 'Defense', 'Sp. Atk', 'Sp. Def', 'Speed'], statsS:['HP','Atk','Def','SpA','SpD','Spe'], total:'Total',
    egg:'Egg', shiny:'Shiny', male:'Male', female:'Female', genderless:'Genderless', none:'—',
    teamNote:'The team is read-only: the PKHeX engine can only edit Pokémon stored in the PC boxes. To edit a team member, leave it in a box from the game.', teamEmpty:'There are no Pokémon in the team.',
    copySd:'Copy Showdown', copied:'Copied to clipboard', edit:'Edit', box:'Box', empty:'Empty slot', addMon:'Add Pokémon', boxClear:'Empty box', boxSort:'Sort', sortOpts:{species:'By species', level:'By level', pid:'By PID', ot:'By trainer'}, compact:'Compact',
    confirmClear:'Empty the whole box? This cannot be undone (unless you don’t download the save).', confirmDel:'Delete this Pokémon?', done:'Done',
    trainerT:'Trainer', ot:'Name', gender:'Gender', language:'Game language', tid:'Trainer ID (TID)', sid:'Secret ID (SID)', rival:'Rival', bp:'Battle Points', coins:'Coins', hours:'h', minutes:'min', seconds:'s', apply:'Apply', roHint:'The engine does not allow changing the TID/SID.',
    boys:'♂ Boy', girls:'♀ Girl', file:'File', fileSize:'Size', gameT:'Game', revision:'Revision',
    editor:'Edit Pokémon', species:'Species', nickname:'Nickname', level:'Level', gender2:'Gender', ball:'Poké Ball', friendship:'Friendship', otName:'Original trainer', moves:'Moves', move:'Move', ivs:'IVs', evs:'EVs', ivsGB:'DVs', evsGB:'Stat Exp', save:'Save', cancel:'Close', del:'Delete', check:'Check legality', legal:'Legal', illegal:'Illegal', showdown:'Showdown', importSd:'Import from Showdown', importHelp:'Paste a set in Showdown / PokePaste format:', import:'Import', exportSd:'Copy as Showdown', moveTo:'Move to', applyFail:'Some changes could not be applied: ',
    bagEmpty:'This pouch is empty.', slots:'slots', qty:'Quantity', add:'Add', addItem:'Add item', itemPh:'Search item…', noFit:'That item does not fit in any pouch of this generation.', dexHint:'The Pokédex is read-only: the PKHeX engine does not persist changes to it.', bagNote:'The bag is read-only: the PKHeX engine does not persist item changes.', notSupported:'This save does not support this section in the PKHeX engine.',
    foot:'Engine: PKHeX (GPL-3.0) compiled to WebAssembly via the pkhex npm package · Sprites from play.pokemonshowdown.com · Your save never leaves your browser. Always back it up before editing.',
    leave:'You have unsaved changes.', speciesPh:'Search Pokémon…', anyBall:'Ball'
  }
};
const t = k => I[lang][k];
const gameName = c => lang === 'es' && GAMES_ES[c] ? GAMES_ES[c] : (GAMES[c] || [c])[0];

/* ---------- Datos del sitio (nombres en castellano, tipos, movimientos) ---------- */
const TYPE_ES = {Normal:'Normal',Fire:'Fuego',Water:'Agua',Electric:'Eléctrico',Grass:'Planta',Ice:'Hielo',Fighting:'Lucha',Poison:'Veneno',Ground:'Tierra',Flying:'Volador',Psychic:'Psíquico',Bug:'Bicho',Rock:'Roca',Ghost:'Fantasma',Dragon:'Dragón',Dark:'Siniestro',Steel:'Acero',Fairy:'Hada'};
const TYPE_COLORS = {Normal:'#9fa19f',Fire:'#e8622c',Water:'#3a8de0',Electric:'#e8b90c',Grass:'#4fae3d',Ice:'#4cc7c0',Fighting:'#d0364e',Poison:'#a350cc',Ground:'#b9743a',Flying:'#7d9fe0',Psychic:'#f0577b',Bug:'#90a516',Rock:'#b5a76a',Ghost:'#5a6bb5',Dragon:'#0d6ac0',Dark:'#5a5266',Steel:'#4f8aa2',Fairy:'#ee7ccf'};
const NAT_ES = {Adamant:'Firme',Bashful:'Tímida',Bold:'Osada',Brave:'Audaz',Calm:'Serena',Careful:'Cauta',Docile:'Dócil',Gentle:'Amable',Hardy:'Fuerte',Hasty:'Activa',Impish:'Agitada',Jolly:'Alegre',Lax:'Floja',Lonely:'Huraña',Mild:'Afable',Modest:'Modesta',Naive:'Ingenua',Naughty:'Pícara',Quiet:'Mansa',Quirky:'Rara',Rash:'Alocada',Relaxed:'Plácida',Sassy:'Grosera',Serious:'Seria',Timid:'Miedosa'};
const STAT_KEYS = ['HP', 'Atk', 'Def', 'SpA', 'SpD', 'Spe'];
const NATURES = Object.fromEntries(GENS[9].natures.map(n => [n[0], n]));   // [nombre, +stat, -stat]
const trType = x => lang === 'es' ? (TYPE_ES[x] || x) : x;
const trNat = x => lang === 'es' ? (NAT_ES[x] || x) : x;
const trM = x => lang === 'es' ? (ES.m[x] || x) : x;
const VG = {RD:1, BU:1, YW:2, GN:28, GD:3, SI:3, C:4, R:5, S:5, E:6, FR:7, LG:7, D:8, P:8, Pt:9, HG:10, SS:10, B:11, W:11, CXD:12, B2:14, W2:14, X:15, Y:15, OR:16, AS:16, SN:17, MN:17, US:18, UM:18, GP:19, GE:19, SW:20, SH:20, BD:23, SP:23, PLA:24, SL:25, VL:25};
const machineName = x => {   // «MT09 - Semilla Bomba» según el juego (MT/MO/DT en castellano; TM/HM/TR en inglés)
  const m = String(x).match(/^(TM|HM|TR)\s*(\d+)/i);
  if (!m) return null;
  const kind = m[1].toLowerCase(), pre = lang === 'es' ? {tm:'MT', hm:'MO', tr:'DT'}[kind] : kind.toUpperCase();
  const mv = ((window.TM_MOVES || {})[VG[code]] || {})[kind + parseInt(m[2], 10)];
  return pre + m[2] + (mv ? ' - ' + trM(mv) : '');
};
const trI = x => {
  const mach = machineName(x); if (mach) return mach;
  if (lang !== 'es') return x;
  if (ES.i[x]) return ES.i[x];
  const D = window.ITEMS_ES || {}, hit = D[norm(x)];
  if (hit) return hit;
  const m = String(x).match(/^(.*?)\s*([(\[][^)\]]*[)\]])$/);   // sufijos de PKHeX como «(HG/SS)» o «[Z]»
  return m && D[norm(m[1])] ? D[norm(m[1])] + (/^\[/.test(m[2]) ? '' : ' ' + m[2]) : x;
};
const trA = x => lang === 'es' ? (ES.a[x] || x) : x;

let gen = 0;
const lookups = {};
const lookup = (kind) => {   // norm(nombre) -> entrada, para la generación de la partida con respaldo en la 9
  const key = kind + gen; if (lookups[key]) return lookups[key];
  const m = new Map();
  [GENS[9], GENS[gen]].forEach(g => g && g[kind].forEach(x => m.set(norm(typeof x === 'string' ? x : Array.isArray(x) ? x[0] : x.n), x)));
  return (lookups[key] = m);
};
const spData = name => lookup('species').get(norm(name));
const mvData = name => lookup('moves').get(norm(name));
const typesOf = name => { const s = spData(name); return s ? s.t : []; };
const typeChip = x => el('span', {class:'type', text:trType(x), style:`background:${TYPE_COLORS[x] || '#666'}`});

/* ---------- Juegos ---------- */
const GAMES_ES = {RD:'Rojo',GN:'Verde',BU:'Azul',YW:'Amarillo',GD:'Oro',SI:'Plata',C:'Cristal',R:'Rubí',S:'Zafiro',E:'Esmeralda',FR:'Rojo Fuego',LG:'Verde Hoja',CXD:'Colosseum / XD',D:'Diamante',P:'Perla',Pt:'Platino',HG:'Oro HeartGold',SS:'Plata SoulSilver',W:'Blanco',B:'Negro',W2:'Blanco 2',B2:'Negro 2',X:'X',Y:'Y',AS:'Zafiro Alfa',OR:'Rubí Omega',SN:'Sol',MN:'Luna',US:'Ultrasol',UM:'Ultraluna',GP:'¡Vamos, Pikachu!',GE:'¡Vamos, Eevee!',SW:'Espada',SH:'Escudo',BD:'Diamante Brillante',SP:'Perla Reluciente',PLA:'Leyendas Pokémon: Arceus',SL:'Escarlata',VL:'Púrpura'};
const GAMES = {RD:['Red','#e8392d'],GN:['Green','#3fae49'],BU:['Blue','#3a78d8'],YW:['Yellow','#d9b72e'],GD:['Gold','#c9a227'],SI:['Silver','#8f9bb0'],C:['Crystal','#4fb3d6'],R:['Ruby','#c0332c'],S:['Sapphire','#2b5fb8'],E:['Emerald','#2e9a5b'],FR:['FireRed','#e4572e'],LG:['LeafGreen','#4aa54a'],CXD:['Colosseum / XD','#7a5ac4'],D:['Diamond','#6f8fd8'],P:['Pearl','#d98ab8'],Pt:['Platinum','#8d8f98'],HG:['HeartGold','#c9a23a'],SS:['SoulSilver','#9fb0c4'],W:['White','#bdbdbd'],B:['Black','#4a4a52'],W2:['White 2','#a9b4d0'],B2:['Black 2','#3d3f4d'],X:['X','#3b6fc0'],Y:['Y','#c3405a'],AS:['Alpha Sapphire','#2b5fb8'],OR:['Omega Ruby','#c0332c'],SN:['Sun','#f0a02a'],MN:['Moon','#4a5fc0'],US:['Ultra Sun','#e8832a'],UM:['Ultra Moon','#3a4fa8'],GP:["Let's Go, Pikachu!",'#d9b72e'],GE:["Let's Go, Eevee!",'#b9783a'],SW:['Sword','#4f9bd8'],SH:['Shield','#d85a7a'],BD:['Brilliant Diamond','#6f8fd8'],SP:['Shining Pearl','#d98ab8'],PLA:['Legends: Arceus','#6a7f9a'],SL:['Scarlet','#d8532a'],VL:['Violet','#8a4fc0']};
const BADGES = {
  kanto:{es:['Roca','Cascada','Trueno','Arcoíris','Alma','Pantano','Volcán','Tierra'], en:['Boulder','Cascade','Thunder','Rainbow','Soul','Marsh','Volcano','Earth']},
  johto:{es:['Céfiro','Colmena','Llanura','Niebla','Tormenta','Mineral','Glaciar','Dragón'], en:['Zephyr','Hive','Plain','Fog','Storm','Mineral','Glacier','Rising']},
  hoenn:{es:['Piedra','Puño','Dinamo','Calor','Equilibrio','Pluma','Mente','Lluvia'], en:['Stone','Knuckle','Dynamo','Heat','Balance','Feather','Mind','Rain']},
  sinnoh:{es:['Lignito','Bosque','Adoquín','Ciénaga','Reliquia','Mina','Carámbano','Faro'], en:['Coal','Forest','Cobble','Fen','Relic','Mine','Icicle','Beacon']},
  unova:{es:['Trío','Básica','Insecto','Voltio','Temblor','Jet','Helada','Leyenda'], en:['Trio','Basic','Insect','Bolt','Quake','Jet','Freeze','Legend']},
  kalos:{es:['Bicho','Risco','Retumbo','Planta','Voltio','Hada','Psique','Iceberg'], en:['Bug','Cliff','Rumble','Plant','Voltage','Fairy','Psychic','Iceberg']},
  galar:{es:['Planta','Agua','Fuego','Lucha','Fantasma','Hada','Roca','Hielo','Siniestro','Dragón'], en:['Grass','Water','Fire','Fighting','Ghost','Fairy','Rock','Ice','Dark','Dragon']}
};
BADGES.b2w2 = {es:['Básica','Tóxica','Insecto','Voltio','Temblor','Jet','Leyenda','Ola'], en:['Basic','Toxic','Insect','Bolt','Quake','Jet','Legend','Wave']};
BADGES.paldea = {es:['Bicho','Planta','Eléctrico','Agua','Normal','Fantasma','Psíquico','Hielo'], en:['Bug','Grass','Electric','Water','Normal','Ghost','Psychic','Ice']};
const BADGE_IMG = {kanto:[1, 2, 3, 4, 5, 6, 7, 8], johto:[9, 10, 11, 12, 13, 14, 15, 16], hoenn:[17, 18, 19, 20, 21, 22, 23, 24], sinnoh:[25, 26, 27, 28, 29, 30, 31, 32],
  unova:[33, 34, 36, 37, 38, 39, 40, 41], b2w2:[34, 35, 36, 37, 38, 39, 41, 42], kalos:[43, 44, 45, 46, 47, 48, 49, 50], galar:[51, 52, 53, 54, 55, 56, 57, 58, 59, 60], paldea:[70, 71, 72, 73, 74, 75, 76, 77]};   // ids de img/badges/ (PokeAPI/sprites)   // primer icono de cada familia en img/badges/
const badgeNames = (code, n) => {
  const fam = ['RD','GN','BU','YW','GP','GE'].includes(code) ? ['kanto'] : ['GD','SI','C','HG','SS'].includes(code) ? ['johto', 'kanto'] : ['R','S','E','FR','LG','AS','OR'].includes(code) ? ['hoenn'] : ['D','P','Pt','BD','SP'].includes(code) ? ['sinnoh'] : ['B','W'].includes(code) ? ['unova'] : ['B2','W2'].includes(code) ? ['b2w2'] : ['SL','VL'].includes(code) ? ['paldea'] : ['X','Y'].includes(code) ? ['kalos'] : ['SW','SH'].includes(code) ? ['galar'] : null;
  const list = fam ? fam.flatMap(f => BADGES[f][lang]) : [], img = fam ? fam.flatMap(f => BADGE_IMG[f]) : [];
  return Array.from({length:n}, (_, i) => ({name:list[i] || (lang === 'es' ? 'Medalla ' : 'Badge ') + (i + 1), img:img[i]}));
};
const MAX_SPECIES = {1:151, 2:251, 3:386, 4:493, 5:649, 6:721, 7:809, 8:905, 9:1025};
const LANGS = {1:'日本語', 2:'English', 3:'Français', 4:'Italiano', 5:'Deutsch', 7:'Español', 8:'한국어', 9:'简体中文', 10:'繁體中文'};

/* ---------- Estado ---------- */
let api = null, h = null, info = null, code = '', boxCount = 0, fileName = '', fileSize = 0, dirty = false;
let tab = 'trainer', curBox = 0, bagTab = 0, mons = [], boxNames = [], boxSlots = 30, names = null;

const ok = r => r && !r.error;
/* PKHeX devuelve ivs/evs/stats en orden interno (PS, Atq, Def, Vel, AtE, DfE); la interfaz usa PS, Atq, Def, AtE, DfE, Vel */
const toDisp = a => Array.isArray(a) && a.length === 6 ? [a[0], a[1], a[2], a[4], a[5], a[3]] : a;
const toApi = a => [a[0], a[1], a[2], a[5], a[3], a[4]];
const fixMon = d => ok(d) ? {...d, ivs:toDisp(d.ivs), evs:toDisp(d.evs), stats:toDisp(d.stats)} : d;
const toast = (msg, bad) => { const b = $('toast'); b.textContent = msg; b.className = 'toast' + (bad ? ' bad' : ''); b.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { b.hidden = true; }, bad ? 6000 : 2200); };
const fail = r => { toast((r && (r.error || r.message)) ? String(r.error || r.message) : 'Error', true); return false; };
const touch = () => { dirty = true; paintBanner(); };
const run = (r, quiet) => { if (ok(r)) { touch(); if (!quiet) toast(t('done')); return true; } return fail(r); };

/* Nombres (id <-> texto) que ofrece el motor, limitados a lo que existe en la generación de la partida */
function buildNames() {
  const G = GENS[gen] || GENS[9], inGen = (kind, n) => !!(lookup(kind).get(norm(n)));
  const list = (res, key, filter) => (ok(res) ? res[key] : []).filter(x => x.id > 0 && x.name && filter(x.name));
  const maxSp = MAX_SPECIES[gen] || 1025;
  const sp = list(api.getAllSpecies(), 'species', () => true).filter(x => x.id <= maxSp);
  const mv = list(api.getAllMoves(), 'moves', n => inGen('moves', n));
  const it = list(api.getAllItems(), 'items', n => inGen('items', n));
  const abSet = new Set(G.species.flatMap(s => s.a || []));
  const ab = list(api.getAllAbilities(), 'abilities', n => abSet.has(n));
  const mk = (arr, tr) => { const byId = new Map(arr.map(x => [x.id, x.name])), byName = new Map(); arr.forEach(x => { byName.set(norm(x.name), x.id); byName.set(norm(tr(x.name)), x.id); }); return {arr, byId, byName, tr}; };
  names = {sp: mk(sp, x => x), mv: mk(mv, trM), it: mk(it, trI), ab: mk(ab, trA)};
  const nat = ok(api.getAllNatures()) ? api.getAllNatures().natures : [];
  names.nat = nat;
  const ball = it.filter(x => /ball$/i.test(x.name));
  names.ball = ball;
}
const dataList = (id, kind) => el('datalist', {id}, ...names[kind].arr.map(x => el('option', {value:names[kind].tr(x.name)})));
const idOf = (kind, text) => names[kind].byName.get(norm(text));
const nameOf = (kind, id) => { const n = names[kind].byId.get(id); return n ? names[kind].tr(n) : ''; };

/* ---------- Sprites ---------- */
function sprite(name, o = {}) {
  const id = norm(name), s = o.shiny ? '-shiny' : '';
  const urls = o.anim ? [`https://play.pokemonshowdown.com/sprites/ani${s}/${id}.gif`] : [];
  urls.push(`https://play.pokemonshowdown.com/sprites/gen5${s}/${id}.png`, `https://play.pokemonshowdown.com/sprites/dex${s}/${id}.png`);
  const img = el('img', {class:'spr ' + (o.cls || ''), alt:name, loading:'lazy'}); let k = 0;
  img.onerror = () => { if (++k < urls.length) img.src = urls[k]; else img.replaceWith(el('span', {class:'nospr ' + (o.cls || ''), text:'?'})); };
  img.src = urls[0];
  return img;
}

/* ---------- Estadísticas calculadas ---------- */
const calcStats = d => {
  const sp = spData(d.speciesName); if (!sp) return d.stats;
  const nat = NATURES[d.natureName], L = d.level, out = [];
  for (let i = 0; i < 6; i++) {
    const b = sp.s[i], iv = d.ivs[i] || 0, ev = d.evs[i] || 0;
    let v;
    if (gen <= 2) {
      const bonus = Math.floor(Math.min(255, Math.ceil(Math.sqrt(ev))) / 4);
      v = Math.floor((((i === 4 && gen === 1 ? sp.s[3] : b) + iv) * 2 + bonus) * L / 100) + (i === 0 ? L + 10 : 5);
    } else if (i === 0) v = b === 1 ? 1 : Math.floor((2 * b + iv + Math.floor(ev / 4)) * L / 100) + L + 10;
    else {
      v = Math.floor((2 * b + iv + Math.floor(ev / 4)) * L / 100) + 5;
      if (nat && nat[1] !== nat[2]) v = Math.floor(v * (nat[1] === STAT_KEYS[i] ? 1.1 : nat[2] === STAT_KEYS[i] ? 0.9 : 1));
    }
    out.push(v);
  }
  return out;
};
const statsOf = d => (d.stats && d.stats.some(x => x > 0)) ? d.stats : calcStats(d);
const baseOf = d => { const s = spData(d.speciesName); return s ? s.s : [0, 0, 0, 0, 0, 0]; };
const genderTxt = g => g === 0 ? '♂' : g === 1 ? '♀' : '';

/* Texto en formato Showdown generado a partir de los datos (para el equipo, que el motor no exporta) */
const showdownOf = d => {
  const gl = genderTxt(d.gender).replace('♂', ' (M)').replace('♀', ' (F)');
  const head = (d.nickname && d.nickname.toUpperCase() !== d.speciesName.toUpperCase() ? `${d.nickname} (${d.speciesName})` : d.speciesName) + gl + (d.heldItem > 0 ? ` @ ${d.heldItemName}` : '');
  const L = [head];
  if (gen >= 3 && d.abilityName && d.ability > 0) L.push(`Ability: ${d.abilityName}`);
  L.push(`Level: ${d.level}`); if (d.isShiny) L.push('Shiny: Yes');
  if (gen >= 3) L.push(`${d.natureName} Nature`);
  const evs = d.evs.map((v, i) => v ? `${v} ${STAT_KEYS[i]}` : '').filter(Boolean); if (evs.length) L.push('EVs: ' + evs.join(' / '));
  if (d.ivs.some(v => v !== (gen <= 2 ? 15 : 31))) L.push('IVs: ' + d.ivs.map((v, i) => `${v} ${STAT_KEYS[i]}`).join(' / '));
  d.moveNames.forEach(m => { if (m && m !== '(None)') L.push('- ' + m); });
  return L.join('\n');
};
const copyText = async txt => { try { await navigator.clipboard.writeText(txt); toast(t('copied')); } catch (e) { const ta = el('textarea', {value:txt}); document.body.append(ta); ta.select(); try { document.execCommand('copy'); toast(t('copied')); } catch (_) { fail({error:'No se pudo copiar'}); } ta.remove(); } };

/* ---------- Tarjeta de Pokémon (como en el equipo del juego) ---------- */
function monCard(d, extra = {}) {
  const ty = typesOf(d.speciesName), c1 = TYPE_COLORS[ty[0]] || '#666', c2 = TYPE_COLORS[ty[1] || ty[0]] || '#666';
  const card = el('article', {class:'mon' + (extra.onclick ? ' click' : ''), style:`--c1:${c1};--c2:${c2}`, onclick:extra.onclick});
  const nick = d.nickname || d.speciesName;
  const nat = NATURES[d.natureName];
  const head = el('div', {class:'mhead'},
    d.isEgg ? el('span', {class:'egg', text:'🥚'}) : sprite(d.speciesName, {shiny:d.isShiny, anim:true, cls:'big'}),
    el('div', {class:'mid'},
      el('div', {class:'nick', text:(d.isEgg ? t('egg') : nick) + (d.isShiny ? ' ★' : '')}),
      el('div', {class:'spn', text:d.isEgg ? '' : d.speciesName + ' ' + genderTxt(d.gender)}),
      el('div', {class:'types'}, ty.map(typeChip))),
    el('div', {class:'lv'}, el('small', {text:t('lv')}), el('b', {text:d.level})));
  card.append(head);
  const rows = el('div', {class:'info'});
  if (gen >= 3) rows.append(el('div', {}, el('small', {text:t('ability')}), el('b', {text:trA(d.abilityName)})),
    el('div', {}, el('small', {text:t('nature')}), el('b', {text:trNat(d.natureName)}),
      nat && nat[1] !== nat[2] ? el('span', {class:'nat'}, el('i', {class:'up', text:'▲ ' + t('statsS')[STAT_KEYS.indexOf(nat[1])]}), el('i', {class:'dn', text:'▼ ' + t('statsS')[STAT_KEYS.indexOf(nat[2])]})) : null));
  if (gen >= 2) rows.append(el('div', {class:'wide'}, el('small', {text:t('item')}), el('b', {text:d.heldItem > 0 ? trI(d.heldItemName) : t('noItem')})));
  card.append(rows);
  const mv = el('div', {class:'moves'});
  d.moveNames.forEach(n => {
    if (!n || n === '(None)') { mv.append(el('div', {class:'mv none', text:'—'})); return; }
    const m = mvData(n), ty2 = m ? m[1] : '';
    mv.append(el('div', {class:'mv', style:`--mc:${TYPE_COLORS[ty2] || '#666'}`}, el('b', {text:trM(n)}), el('small', {text:ty2 ? trType(ty2) : ''})));
  });
  card.append(mv);
  const st = statsOf(d), base = baseOf(d);
  const bars = el('div', {class:'bars'});
  st.forEach((v, i) => {
    const up = nat && nat[1] !== nat[2] && nat[1] === STAT_KEYS[i], dn = nat && nat[1] !== nat[2] && nat[2] === STAT_KEYS[i];
    bars.append(el('div', {class:'bar' + (up ? ' up' : dn ? ' dn' : '')}, el('span', {text:t('stats')[i]}), el('b', {text:v || '—'}), el('div', {class:'track'}, el('i', {style:`width:${Math.min(100, Math.round((base[i] || 0) / 255 * 100))}%`}))));
  });
  card.append(bars);
  if (extra.actions) card.append(extra.actions);
  return card;
}

/* ---------- Carga del archivo ---------- */
const b64Of = buf => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
const status = (msg, bad) => { const s = $('status'); s.hidden = !msg; s.textContent = msg || ''; s.className = 'status' + (bad ? ' bad' : ''); };

async function openFile(file) {
  if (!file) return;
  if (dirty && !confirm(t('leave') + ' ' + (lang === 'es' ? '¿Cargar otra partida igualmente?' : 'Load another save anyway?'))) return;
  status(t('loadEngine'));
  try { api = await loadPKHeX(); } catch (e) { console.error(e); status(t('errEngine') + (e.message || e), true); return; }
  status(t('reading'));
  let res;
  try { res = api.save.load(b64Of(await file.arrayBuffer())); } catch (e) { console.error(e); status(t('errRead') + (e.message || e), true); return; }
  if (!res.success) { status(res.code === 'INVALID_SAVE_FORMAT' ? t('errFormat') : t('errRead') + (res.error || ''), true); return; }
  if (h != null) try { api.save.dispose(h); } catch (e) {}
  h = res.handle; fileName = file.name; fileSize = file.size; dirty = false;
  info = api.save.getInfo(h); code = info.gameVersion; gen = +(String(info.generation).match(/\d+/) || [9])[0]; boxCount = info.boxCount || 0;
  buildNames();
  tab = 'trainer'; curBox = 0; bagTab = 0;
  const bn = api.save.boxes.getNames(h); boxNames = Array.isArray(bn) ? bn : [];
  const bs = api.save.boxes.getBoxStats(h, 0); boxSlots = ok(bs) && bs.totalSlots ? bs.totalSlots : 30;
  reloadMons();
  status('');
  $('app').hidden = false; $('drop').classList.add('mini');
  paintBanner(); paintTabs(); paintPanel();
}
let metCache = null;
const reloadMons = () => { metCache = null; const r = api.save.pokemon.getAll(h); mons = Array.isArray(r) ? r : []; };
const party = () => { const r = api.save.pokemon.getParty(h); return Array.isArray(r) ? r.map(p => ({p, d:fixMon(api.save.pokemon.getPartySlot(h, p.slot))})).filter(x => ok(x.d)) : []; };

function download() {
  const r = api.save.export(h); if (!ok(r)) return fail(r);
  const bin = atob(r.base64Data), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  const a = el('a', {href:URL.createObjectURL(new Blob([u], {type:'application/octet-stream'})), download:fileName}); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  dirty = false; paintBanner();
}
window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

/* ---------- Cabecera de la partida ---------- */
function paintBanner() {
  if (h == null) return;
  const tr_ = api.save.trainer.getInfo(h), g = GAMES[code] || [code, '#6a7f9a'];
  const secs = api.save.time.getSecondsPlayed(h), hrs = ok(secs) ? Math.floor(secs.secondsPlayed / 3600) : tr_.playedHours, mins = ok(secs) ? Math.floor(secs.secondsPlayed % 3600 / 60) : tr_.playedMinutes;
  const bd = api.save.trainer.getBadges(h), bdTxt = ok(bd) ? `${bd.badgeCount}/${bd.badges.length}` : '';
  const shinies = mons.filter(m => m.isShiny).length;
  const b = $('banner'); b.style.setProperty('--gc', g[1]); b.replaceChildren(
    el('div', {class:'bg'}, el('h2', {text:gameName(code)}), el('div', {class:'sub'}, el('b', {text:tr_.ot}), ` · ${hrs} h ${String(mins).padStart(2, '0')} min`), el('div', {class:'gen', text:`Gen ${gen}`})),
    el('div', {class:'bparty'}, party().map(x => x.d.isEgg ? el('span', {class:'egg', text:'🥚'}) : sprite(x.d.speciesName, {shiny:x.d.isShiny, anim:true, cls:'sm'}))),
    el('div', {class:'bstats'},
      el('div', {}, el('small', {text:t('money')}), el('b', {text:'₽ ' + (tr_.money ?? 0).toLocaleString()})),
      bdTxt ? el('div', {}, el('small', {text:t('badges')}), el('b', {text:bdTxt})) : null,
      el('div', {}, el('small', {text:t('pokemon')}), el('b', {text:party().length + mons.length})),
      el('div', {}, el('small', {text:t('shinies')}), el('b', {text:shinies}))),
    el('div', {class:'bact'},
      el('span', {class:'dirty' + (dirty ? ' on' : ''), text:dirty ? '● ' + t('unsaved') : t('saved')}),
      el('button', {class:'btn primary', type:'button', onclick:download, text:'⬇ ' + t('download')})));
}
const TAB_ICONS = {
  trainer:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  team:'<circle cx="12" cy="12" r="9"/><path d="M3 12h6.2M14.8 12H21"/><circle cx="12" cy="12" r="2.8"/>',
  map:'<path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  pc:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M7 8h4M7 11h7"/>',
  bag:'<path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7"/><rect x="5" y="7" width="14" height="14" rx="3"/><path d="M9 13h6"/>',
  dex:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 8h6M9 11h4"/>'
};
const tabIcon = k => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ic'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = TAB_ICONS[k] || ''; return s; };
function paintTabs() {
  $('tabs').replaceChildren(...Object.keys(t('tabs')).map(k => el('button', {class:'tabbtn' + (tab === k ? ' on' : ''), type:'button', role:'tab', 'aria-selected':tab === k, onclick:() => { tab = k; paintTabs(); paintPanel(); }}, tabIcon(k), el('span', {text:t('tabs')[k]}))));
}
function paintPanel() {
  const p = $('panel'); p.replaceChildren();
  try { ({trainer:tabTrainer, team:tabTeam, map:tabMap, pc:tabPC, bag:tabBag, dex:tabDex})[tab](p); }
  catch (e) { console.error(e); p.append(el('p', {class:'note bad', text:String(e.message || e)})); }
}
const note = txt => el('p', {class:'note', text:txt});

/* ---------- Entrenador ---------- */
function tabTrainer(p) {
  const ti = api.save.trainer.getInfo(h); if (!ok(ti)) { p.append(note(t('notSupported'))); return; }
  const secs = api.save.time.getSecondsPlayed(h), tot = ok(secs) ? secs.secondsPlayed : ti.playedHours * 3600 + ti.playedMinutes * 60 + ti.playedSeconds;
  const f = {}, field = (key, label, input, hint) => { f[key] = input; return el('div', {class:'fld'}, el('label', {text:label}), input, hint ? el('small', {class:'hint', text:hint}) : null); };
  const num = (v, max) => el('input', {type:'number', min:0, max, value:v});
  const card = el('div', {class:'card'}, el('h3', {text:t('trainerT')}));
  const grid = el('div', {class:'form'});
  grid.append(field('ot', t('ot'), el('input', {type:'text', maxlength:12, value:ti.ot})));
  if (gen >= 2) grid.append(field('gender', t('gender'), el('select', {}, [0, 1].map(v => el('option', {value:v, selected:ti.gender === v, text:v ? t('girls') : t('boys')})))));
  if (gen >= 3) grid.append(field('language', t('language'), el('select', {}, Object.entries(LANGS).map(([v, n]) => el('option', {value:v, selected:ti.language === +v, text:n})))));
  grid.append(field('money', t('money'), num(ti.money, gen >= 6 ? 9999999 : 999999)));
  grid.append(el('div', {class:'fld'}, el('label', {text:t('tid')}), el('input', {value:ti.tid, disabled:true})));
  if (gen >= 3) grid.append(el('div', {class:'fld'}, el('label', {text:t('sid')}), el('input', {value:ti.sid, disabled:true})));
  const rv = api.save.trainer.getRivalName(h); if (ok(rv)) grid.append(field('rival', t('rival'), el('input', {type:'text', maxlength:12, value:rv.rivalName})));
  const bpv = api.save.progress.getBattlePoints(h); if (ok(bpv)) grid.append(field('bp', t('bp'), num(bpv.battlePoints, 9999)));
  const cv = api.save.progress.getCoins(h); if (ok(cv) && gen <= 4) grid.append(field('coins', t('coins'), num(cv.coins, 50000)));
  const timeBox = el('div', {class:'time'}, ...[['hh', Math.floor(tot / 3600), 9999, t('hours')], ['mm', Math.floor(tot % 3600 / 60), 59, t('minutes')], ['ss', tot % 60, 59, t('seconds')]].map(([k, v, m, u]) => { f[k] = num(v, m); return el('span', {}, f[k], el('em', {text:u})); }));
  grid.append(el('div', {class:'fld'}, el('label', {text:t('played')}), timeBox));
  card.append(grid, el('p', {class:'hint', text:t('roHint')}),
    el('button', {class:'btn primary', type:'button', text:t('apply'), onclick:() => {
      const v = k => f[k] ? f[k].value : '';
      const body = {ot:v('ot'), tid:ti.tid, sid:ti.sid, gender:+(v('gender') || ti.gender), language:+(v('language') || ti.language), money:+v('money') || 0, playedHours:ti.playedHours, playedMinutes:ti.playedMinutes, playedSeconds:ti.playedSeconds};
      let good = run(api.save.trainer.setInfo(h, body), true);
      good = run(api.save.time.setGameTime(h, +v('hh') || 0, Math.min(59, +v('mm') || 0), Math.min(59, +v('ss') || 0)), true) && good;
      if (f.rival) good = run(api.save.trainer.setRivalName(h, v('rival')), true) && good;
      if (f.bp) good = run(api.save.progress.setBattlePoints(h, +v('bp') || 0), true) && good;
      if (f.coins) good = run(api.save.progress.setCoins(h, +v('coins') || 0), true) && good;
      if (good) toast(t('done')); paintBanner();
    }}));
  p.append(card);

  const bd = api.save.trainer.getBadges(h);
  if (ok(bd) && bd.badges.length) {
    const nm = badgeNames(code, bd.badges.length), bc = el('div', {class:'card'}, el('h3', {text:t('badges')}));
    const row = el('div', {class:'badges'});
    bd.badges.forEach((on, i) => row.append(el('button', {class:'badge' + (on ? ' on' : ''), type:'button', title:nm[i].name, onclick:ev => { if (run(api.save.trainer.setBadge(h, i, !ev.currentTarget.classList.contains('on')), true)) { paintPanel(); paintBanner(); } }}, nm[i].img ? el('img', {src:`img/badges/${nm[i].img}.png`, alt:'', width:40, height:40, loading:'lazy'}) : '', el('span', {text:nm[i].name}))));
    bc.append(row); p.append(bc);
  }
  const rev = api.save.getSaveRevision(h);
  p.append(el('div', {class:'card'}, el('h3', {text:t('file')}), el('dl', {class:'dl'},
    el('dt', {text:t('file')}), el('dd', {text:fileName}), el('dt', {text:t('fileSize')}), el('dd', {text:(fileSize / 1024).toFixed(0) + ' KB'}),
    el('dt', {text:t('gameT')}), el('dd', {text:`${gameName(code)} (Gen ${gen})`}), ok(rev) ? [el('dt', {text:t('revision')}), el('dd', {text:JSON.stringify(Object.fromEntries(Object.entries(rev).filter(([k]) => k !== 'success')))})] : null)));
}

/* ---------- Equipo (solo lectura) ---------- */
function tabTeam(p) {
  const list = party();
  p.append(note(t('teamNote')));
  if (!list.length) { p.append(note(t('teamEmpty'))); return; }
  p.append(el('div', {class:'lkbar'}, el('button', {class:'btn primary', type:'button', text:'→ ' + lk('toTs'), onclick:openTeamSheetImport})));
  p.append(el('div', {class:'cards'}, list.map(({d}) => monCard(d, {actions:el('div', {class:'macts'}, el('button', {class:'btn', type:'button', text:t('copySd'), onclick:() => copyText(showdownOf(d))}))}))));
}

/* ---------- Mapa (lugares de captura) ---------- */
const MAP_OF = {R:['hoenn'], S:['hoenn'], E:['hoenn'], OR:['hoenn'], AS:['hoenn'], FR:['kanto'], LG:['kanto'], GP:['kanto'], GE:['kanto'], C:['johto', 'kantoc'], HG:['johto', 'kantoc'], SS:['johto', 'kantoc'],
  D:['sinnoh'], P:['sinnoh'], Pt:['sinnoh'], BD:['sinnoh'], SP:['sinnoh'], B:['unova'], W:['unova'], B2:['unova'], W2:['unova'], X:['kalos'], Y:['kalos'],
  SN:['alola-melemele', 'alola-akala', 'alola-ulaula', 'alola-poni'], MN:['alola-melemele', 'alola-akala', 'alola-ulaula', 'alola-poni'], US:['alola-melemele', 'alola-akala', 'alola-ulaula', 'alola-poni'], UM:['alola-melemele', 'alola-akala', 'alola-ulaula', 'alola-poni'],
  SW:['galar-south', 'galar-north', 'galar-isle-of-armor', 'galar-crown-tundra'], SH:['galar-south', 'galar-north', 'galar-isle-of-armor', 'galar-crown-tundra'], SL:['paldea'], VL:['paldea'], PLA:['hisui']};
const MAP_TITLE = {hoenn:['Hoenn', 'Hoenn'], kanto:['Kanto', 'Kanto'], johto:['Johto', 'Johto'], kantoc:['Kanto', 'Kanto'], sinnoh:['Sinnoh', 'Sinnoh'], unova:['Teselia', 'Unova'], kalos:['Kalos', 'Kalos'], hisui:['Hisui', 'Hisui'], paldea:['Paldea (posiciones aproximadas)', 'Paldea (approximate positions)'],
  'alola-melemele':['Melemele', 'Melemele'], 'alola-akala':['Akala', 'Akala'], 'alola-ulaula':['Ula-Ula', 'Ula\'ula'], 'alola-poni':['Poni', 'Poni'],
  'galar-south':['Galar sur', 'South Galar'], 'galar-north':['Galar norte', 'North Galar'], 'galar-isle-of-armor':['Isla de la Armadura', 'Isle of Armor'], 'galar-crown-tundra':['Nevada de la Corona', 'Crown Tundra']};
const locKey = n => String(n || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const locDisp = n => lang === 'es' ? ((window.LOC_ES || {})[locKey(n)] || String(n).replace(/^Route (\d+)/, 'Ruta $1').replace(/^Pok[eé]mon Event$/i, 'Evento Pokémon').replace(/^Pok[eé]mon Center$/i, 'Centro Pokémon')) : n;
function metMons() {
  if (metCache) return metCache;
  const out = [];
  party().forEach(({d}) => out.push({d, where:t('tabs').team}));
  mons.forEach(m => { const d = fixMon(api.save.pokemon.get(h, m.box, m.slot)); if (ok(d)) out.push({d, where:`${t('box')} ${m.box + 1}`}); });
  return (metCache = out.filter(x => !x.d.isEgg && x.d.metLocationName && !/^\(?(none|0)\)?$/i.test(x.d.metLocationName)));
}
function tabMap(p) {
  if (gen < 2 || (gen === 2 && code !== 'C')) { p.append(note(t('mapNoMeta'))); return; }
  p.append(note(t('mapNote')));
  p.append(el('div', {class:'lkbar'}, el('button', {class:'btn primary', type:'button', text:'→ ' + lk('toNz'), onclick:openNuzlockeImport})));
  const all = metMons(), byLoc = new Map();
  all.forEach(x => { const k = locKey(x.d.metLocationName); if (!byLoc.has(k)) byLoc.set(k, {name:x.d.metLocationName, list:[]}); byLoc.get(k).list.push(x); });
  const regs = (MAP_OF[code] || []).map(k => [k, (window.REGION_MAPS || {})[k]]).filter(r => r[1]);
  const detail = el('div', {class:'mapdetail'});
  const showList = (title, list) => { detail.replaceChildren(el('h3', {text:`${title} (${list.length})`}), el('div', {class:'cards'}, list.map(x => monCard(x.d, {actions:el('div', {class:'macts'}, el('small', {text:`${x.where} · ${t('lv')} ${x.d.metLevel || '?'}`}))})))); };
  if (!all.length) { p.append(note(t('mapEmpty'))); return; }
  const used = new Set(), ns = 'http://www.w3.org/2000/svg';
  const S = (tag, a) => { const e = document.createElementNS(ns, tag); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const bar = el('div', {class:'mapbar'}), wraps = [];
  regs.forEach(([key, reg]) => {
    const C = reg.cs; let vb = [0, 0, reg.iw, reg.ih];
    if (!reg.img) { let x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0; reg.z.forEach(([, , pts]) => { for (let i = 0; i < pts.length; i += 2) { x0 = Math.min(x0, pts[i]); x1 = Math.max(x1, pts[i] + 1); y0 = Math.min(y0, pts[i + 1]); y1 = Math.max(y1, pts[i + 1] + 1); } }); vb = [Math.max(0, x0 - 1) * C, Math.max(0, y0 - 1) * C, (Math.min(reg.w, x1 + 1) - Math.max(0, x0 - 1)) * C, (Math.min(reg.h, y1 + 1) - Math.max(0, y0 - 1)) * C]; }
    const svg = S('svg', {viewBox:vb.join(' '), class:'regmap', role:'img'});
    if (reg.img) { const im = S('image', {href:reg.img, x:0, y:0, width:reg.iw, height:reg.ih}); im.style.imageRendering = 'pixelated'; svg.append(im); }
    else { svg.append(S('rect', {x:vb[0], y:vb[1], width:vb[2], height:vb[3], class:'sea'})); reg.z.forEach(([, kind, pts]) => { for (let i = 0; i < pts.length; i += 2) svg.append(S('rect', {x:pts[i] * C, y:pts[i + 1] * C, width:C, height:C, class:'z z' + kind})); }); }
    const marks = [], R = Math.max(2.5, reg.iw / 110);
    reg.z.forEach(([name, kind, pts]) => {
      const k = locKey(name), hit = byLoc.get(k);
      if (hit) used.add(k);
      let cx = 0, cy = 0, n = pts.length / 2; for (let i = 0; i < pts.length; i += 2) { cx += pts[i]; cy += pts[i + 1]; } cx /= n; cy /= n;
      let bx = pts[0], by = pts[1], bd = 1e9; for (let i = 0; i < pts.length; i += 2) { const dd = (pts[i] - cx) ** 2 + (pts[i + 1] - cy) ** 2; if (dd < bd) { bd = dd; bx = pts[i]; by = pts[i + 1]; } }
      const g = S('g', {class:'mk' + (hit ? ' got' : ''), transform:`translate(${reg.ox + bx * C + C / 2},${reg.oy + by * C + C / 2})`, tabindex:hit ? 0 : -1});
      const ti = S('title', {}); ti.textContent = locDisp(name) + (hit ? ` (${hit.list.length})` : ''); g.append(ti, S('circle', {r:hit ? R * 1.7 : R * .8}));
      if (hit) { const tx = S('text', {y:R * .6, 'text-anchor':'middle'}); tx.style.fontSize = R * 1.7 + 'px'; tx.textContent = hit.list.length; g.append(tx); const go = () => { wraps.forEach(w => w.querySelectorAll('.mk.sel').forEach(e => e.classList.remove('sel'))); g.classList.add('sel'); showList(locDisp(name), hit.list); }; g.addEventListener('click', go); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); }
      marks.push(g);
    });
    marks.sort((a, b) => a.classList.contains('got') - b.classList.contains('got')).forEach(g => svg.append(g));
    const w = el('div', {class:'mapwrap'}, (regs.length > 1 || key === 'paldea') ? el('h3', {class:'maptitle', text:MAP_TITLE[key][lang === 'es' ? 0 : 1]}) : '', svg); wraps.push(w);
  });
  if (regs.length) { bar.append(el('b', {text:`${used.size}`}), ' ' + t('mapZones')); p.append(bar, ...wraps); } else p.append(note(t('mapNoRegion')));
  const rest = [...byLoc.entries()].filter(([k]) => !used.has(k)).map(([, v]) => v).sort((a, b) => a.name.localeCompare(b.name));
  p.append(detail);
  if (regs.length) detail.append(note(t('mapPick')));
  if (rest.length) p.append(el('h3', {class:'maprest', text:t('mapOther')}), el('div', {class:'locs'}, rest.map(v => el('button', {class:'btn', type:'button', text:`${locDisp(v.name)} (${v.list.length})`, onclick:() => showList(locDisp(v.name), v.list)}))));
}

/* ---------- Enlaces con Nuzlocke y TeamSheet ---------- */
const LK = {
  es: {toNz:'Importar a Nuzlocke', toTs:'Enviar a TeamSheet', nzTitle:'Importar capturas a Nuzlocke', tsTitle:'Enviar equipo a TeamSheet',
    game:'Juego de la partida', gameAuto:'Asignado automáticamente según tu save; cámbialo si no es correcto.', rnd:'Modo Randomlocke', rndHint:'Se comparte entre Nuzlocke, TeamSheet y la calculadora.',
    overwrite:'Sobrescribir zonas que ya tienen un Pokémon', custom:'Crear puntos personales para lugares sin zona (cuevas, edificios…)',
    sumZones:n => `${n} Pokémon se guardarán en zonas del juego`, sumCustom:n => `${n} en puntos personales nuevos`, sumOver:n => `${n} reemplazarán un Pokémon ya guardado`,
    sumKeep:n => `${n} zonas ya tenían Pokémon y se conservan`, sumDup:n => `${n} omitidos por haber varios en la misma zona (se guarda uno por zona)`, sumSkip:n => `${n} omitidos (eventos, intercambios o sin lugar)`,
    nothing:'No hay nada que importar con estos ajustes.', confirm:'Confirmar', cancel:'Cancelar', done:'Hecho', openNz:'Abrir Nuzlocke', openTs:'Abrir TeamSheet',
    nzOk:n => `${n} capturas guardadas en Nuzlocke.`, gen:'Generación', team:'Equipo de destino', teamN:n => `Equipo ${n}`, tsInfo:'Los 6 huecos de ese equipo se sustituirán por los Pokémon de tu equipo (se guarda en la pestaña «Propio»).',
    tsOk:n => `${n} Pokémon enviados a TeamSheet.`, tsReplace:'Ese equipo ya tiene Pokémon: se reemplazarán.', noGame:'Este juego no existe en Nuzlocke todavía.', tsBlank:n => `${n} no se pudo convertir y quedó vacío.`, noParty:'No hay Pokémon en el equipo.'},
  en: {toNz:'Import to Nuzlocke', toTs:'Send to TeamSheet', nzTitle:'Import captures to Nuzlocke', tsTitle:'Send team to TeamSheet',
    game:'Game of the run', gameAuto:'Auto-assigned from your save; change it if it is wrong.', rnd:'Randomlocke mode', rndHint:'Shared across Nuzlocke, TeamSheet and the damage calculator.',
    overwrite:'Overwrite zones that already have a Pokémon', custom:'Create custom points for places without a zone (caves, buildings…)',
    sumZones:n => `${n} Pokémon will be saved to game zones`, sumCustom:n => `${n} into new custom points`, sumOver:n => `${n} will replace an already saved Pokémon`,
    sumKeep:n => `${n} zones already had a Pokémon and are kept`, sumDup:n => `${n} skipped because several share a zone (one per zone is kept)`, sumSkip:n => `${n} skipped (events, trades or no location)`,
    nothing:'Nothing to import with these settings.', confirm:'Confirm', cancel:'Cancel', done:'Done', openNz:'Open Nuzlocke', openTs:'Open TeamSheet',
    nzOk:n => `${n} captures saved to Nuzlocke.`, gen:'Generation', team:'Target team', teamN:n => `Team ${n}`, tsInfo:'The 6 slots of that team will be replaced with your party (saved in the “Own” tab).',
    tsOk:n => `${n} Pokémon sent to TeamSheet.`, tsReplace:'That team already has Pokémon: they will be replaced.', noGame:'This game does not exist in Nuzlocke yet.', tsBlank:n => `${n} could not be converted and was left empty.`, noParty:'There are no Pokémon in the party.'}
};
const lk = k => LK[lang][k];
const NZ_ID = {RD:'red', BU:'blue', YW:'yellow', GD:'gold', SI:'silver', C:'crystal', R:'ruby', S:'sapphire', E:'emerald', FR:'firered', LG:'leafgreen', D:'diamond', P:'pearl', Pt:'platinum', HG:'heartgold', SS:'soulsilver', B:'black', W:'white', B2:'black2', W2:'white2', X:'x', Y:'y', OR:'omegaruby', AS:'alphasapphire', SN:'sun', MN:'moon', US:'ultrasun', UM:'ultramoon', GP:'letsgopikachu', GE:'letsgoeevee', SW:'sword', SH:'shield', BD:'bdiamond', SP:'spearl', SL:'scarlet', VL:'violet'};
const loadScript = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.append(s); });
const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const SKIP_LOC = /event|trade|transfer|link|gift|egg|fateful|^-?\d+$/i;
const chk = (label, checked, on, hint) => { const i = el('input', {type:'checkbox'}); i.checked = checked; i.onchange = () => on(i.checked); return el('label', {class:'lkchk'}, i, el('span', {text:label}), hint ? el('small', {text:hint}) : ''); };
const sel = (opts, val, on) => { const s = el('select', {}, opts.map(([v, l]) => el('option', {value:v, text:l}))); s.value = val; s.onchange = () => on(s.value); return s; };
const fld = (label, node, hint) => el('div', {class:'fld lkf'}, el('label', {text:label}), node, hint ? el('small', {text:hint}) : '');

async function openNuzlockeImport() {
  if (!window.NZ) { try { await loadScript('js/nuzlocke-data.js'); } catch (e) { return toast('Error'); } }
  const games = NZ.G.filter(g => !g.nodata || true);
  let gid = NZ_ID[code] || games.find(g => g.gen === gen).id, over = false, cust = true, rnd = PMRandom.get();
  const out = el('div', {class:'lksum'});
  const plan = () => {
    const G = NZ.G.find(g => g.id === gid), db = lsGet('nuzlocke-v1', {}), st = db[gid] || {c:{}, custom:[]};
    const byName = new Map(G.loc.filter(l => l.k !== 'starter').map(l => [locKey(l.en), l]));
    const taken = new Set(), todo = [], cs = {zones:0, custom:0, over:0, keep:0, dup:0, skip:0}, used = new Set();
    const sorted = [...metMons()].sort((a, b) => (a.where === t('tabs').team ? 0 : 1) - (b.where === t('tabs').team ? 0 : 1));
    for (const x of sorted) {
      const name = x.d.metLocationName, key = locKey(name);
      if (!key || SKIP_LOC.test(name) || !x.d.species) { cs.skip++; continue; }
      const zone = byName.get(key), rec = {p:x.d.species, n:x.d.nickname && x.d.nickname.toUpperCase() !== String(x.d.speciesName).toUpperCase() ? x.d.nickname : '', s:'caught'};
      const id = zone ? zone.k : 'n:' + key;
      if (taken.has(id)) { cs.dup++; continue; }
      if (zone) {
        const ex = st.c[zone.k];
        if (ex && ex.p) { if (!over) { cs.keep++; continue; } cs.over++; }
        taken.add(id); todo.push({k:zone.k, rec}); cs.zones++;
      } else {
        if (!cust) { cs.skip++; continue; }
        const old = (st.custom || []).find(c => locKey(c.n) === key);
        if (old) { const ex = st.c[old.k]; if (ex && ex.p && !over) { cs.keep++; continue; } taken.add(id); todo.push({k:old.k, rec}); cs.zones++; continue; }
        taken.add(id); todo.push({custom:name, rec}); cs.custom++;
      }
    }
    return {todo, cs};
  };
  const paint = () => {
    const {todo, cs} = plan(), lines = [];
    if (cs.zones) lines.push(lk('sumZones')(cs.zones)); if (cs.custom) lines.push(lk('sumCustom')(cs.custom)); if (cs.over) lines.push(lk('sumOver')(cs.over));
    if (cs.keep) lines.push(lk('sumKeep')(cs.keep)); if (cs.dup) lines.push(lk('sumDup')(cs.dup)); if (cs.skip) lines.push(lk('sumSkip')(cs.skip));
    out.replaceChildren(el('ul', {}, (lines.length ? lines : [lk('nothing')]).map(l => el('li', {text:l}))));
    go.disabled = !todo.length;
  };
  const go = el('button', {class:'btn primary', type:'button', text:lk('confirm'), onclick:() => {
    const {todo} = plan(), db = lsGet('nuzlocke-v1', {}), G = db[gid] || (db[gid] = {c:{}, custom:[], random:false});
    G.c = G.c || {}; G.custom = G.custom || [];
    todo.forEach((x, i) => { let k = x.k; if (x.custom) { k = 'c' + Date.now() + '_' + i; G.custom.push({k, n:x.custom}); } G.c[k] = x.rec; });
    PMRandom.set(rnd);
    if (!lsSet('nuzlocke-v1', db)) return toast('Error');
    openModal(el('h3', {text:lk('nzTitle')}), el('p', {text:lk('nzOk')(todo.length)}), el('div', {class:'row end'}, el('button', {class:'btn', type:'button', text:lk('done'), onclick:closeModal}), el('a', {class:'btn primary', href:'nuzlocke.html#' + gid, text:lk('openNz')})));
  }});
  const gameSel = sel(games.map(g => [g.id, (lang === 'es' ? g.es : g.en) + ' (' + g.gen + ')']), gid, v => { gid = v; paint(); });
  openModal(el('h3', {text:lk('nzTitle')}), fld(lk('game'), gameSel, lk('gameAuto')),
    chk(lk('overwrite'), over, v => { over = v; paint(); }), chk(lk('custom'), cust, v => { cust = v; paint(); }), chk(lk('rnd'), rnd, v => { rnd = v; }, lk('rndHint')),
    out, el('div', {class:'row end'}, el('button', {class:'btn', type:'button', text:lk('cancel'), onclick:closeModal}), go));
  paint();
}

function openTeamSheetImport() {
  const list = party();
  if (!list.length) return toast(lk('noParty'));
  const KEY = 'pokemon-teamsheet-own-v1', PREF = 'rival-team-gen9-prefs';
  const own = lsGet(KEY, {}), gd = own[gen], hasTeam = n => { const x = gd && Array.isArray(gd.t) ? gd.t[n] : null; return !!(x && x.some(s => s && s.sp)); };
  let slot = 0; while (slot < 2 && hasTeam(slot)) slot++;
  let rnd = PMRandom.get();
  const warn = el('small', {class:'lkwarn'}), upd = () => { warn.textContent = hasTeam(slot) ? lk('tsReplace') : ''; };
  const teamSel = sel([0, 1, 2].map(n => [String(n), lk('teamN')(n + 1) + (hasTeam(n) ? ' •' : '')]), String(slot), v => { slot = +v; upd(); });
  const canon = (kind, name) => { const x = lookup(kind).get(norm(name || '')); return x ? (typeof x === 'string' ? x : Array.isArray(x) ? x[0] : x.n) : ''; };
  const conv = d => {
    const sp = canon('species', d.speciesName); if (!sp) return null;
    const nick = d.nickname && norm(d.nickname) !== norm(d.speciesName) ? d.nickname : '';
    return {sp, ab:gen >= 3 && d.ability > 0 ? d.abilityName || '' : '', item:gen >= 2 && d.heldItem > 0 ? canon('items', d.heldItemName) : '', nat:gen >= 3 ? d.natureName || '' : '', nick, mv:[0, 1, 2, 3].map(j => { const m = (d.moveNames || [])[j]; return m && m !== '(None)' ? canon('moves', m) : ''; })};
  };
  const go = el('button', {class:'btn primary', type:'button', text:lk('confirm'), onclick:() => {
    const res = list.slice(0, 6).map(x => conv(x.d)), blank = () => ({sp:'', ab:'', item:'', nat:'', nick:'', mv:['', '', '', '']});
    const team = Array.from({length:6}, (_, i) => res[i] || blank()), bad = res.filter(r => !r).length;
    const all = lsGet(KEY, {}); let g = all[gen]; if (Array.isArray(g)) g = {a:0, t:[g]}; if (!g || !Array.isArray(g.t)) g = {a:0, t:[]}; while (g.t.length < 3) g.t.push(null);
    g.t[slot] = team; g.a = slot; all[gen] = g;
    const pr = lsGet(PREF, {}); Object.assign(pr, {gen, view:'own', side:'own', random:rnd});
    PMRandom.set(rnd);
    if (!lsSet(KEY, all) || !lsSet(PREF, pr)) return toast('Error');
    openModal(el('h3', {text:lk('tsTitle')}), el('p', {text:lk('tsOk')(res.filter(Boolean).length)}), bad ? el('p', {class:'lkwarn', text:lk('tsBlank')(bad)}) : '',
      el('div', {class:'row end'}, el('button', {class:'btn', type:'button', text:lk('done'), onclick:closeModal}), el('a', {class:'btn primary', href:'pokemon-teamsheet.html', text:lk('openTs')})));
  }});
  openModal(el('h3', {text:lk('tsTitle')}), el('p', {class:'lkinfo', text:lk('tsInfo')}),
    fld(lk('gen'), el('b', {text:`${gen} · ${gameName(code)}`})), fld(lk('team'), teamSel), warn, chk(lk('rnd'), rnd, v => { rnd = v; }, lk('rndHint')),
    el('div', {class:'row end'}, el('button', {class:'btn', type:'button', text:lk('cancel'), onclick:closeModal}), go));
  upd();
}

/* ---------- PC ---------- */
const boxMons = b => { const m = new Map(); mons.filter(x => x.box === b).forEach(x => m.set(x.slot, x)); return m; };
function tabPC(p) {
  if (!boxCount) { p.append(note(t('notSupported'))); return; }
  const tabsRow = el('div', {class:'boxtabs'});
  for (let b = 0; b < boxCount; b++) { const n = mons.filter(x => x.box === b).length; tabsRow.append(el('button', {class:'boxbtn' + (b === curBox ? ' on' : ''), type:'button', onclick:() => { curBox = b; paintPanel(); }}, (boxNames[b] && !/^box\s*\d+$/i.test(boxNames[b]) ? boxNames[b] : `${t('box')} ${b + 1}`), el('small', {text:n}))); }
  const bm = boxMons(curBox);
  const tools = el('div', {class:'boxtools'},
    el('select', {onchange:e => { const v = e.target.value; if (!v) return; if (run(api.save.boxes.sortBox(h, curBox, v), true)) { reloadMons(); paintPanel(); } }}, el('option', {value:'', text:t('boxSort') + '…'}), ...Object.entries(t('sortOpts')).map(([k, v]) => el('option', {value:k, text:v}))),
    el('button', {class:'btn', type:'button', text:t('compact'), onclick:() => { if (run(api.save.boxes.compactBox(h, curBox), true)) { reloadMons(); paintPanel(); } }}),
    el('button', {class:'btn danger', type:'button', text:t('boxClear'), onclick:() => { if (confirm(t('confirmClear')) && run(api.save.boxes.clearBox(h, curBox), true)) { reloadMons(); paintPanel(); paintBanner(); } }}));
  const grid = el('div', {class:'boxgrid'});
  for (let s = 0; s < boxSlots; s++) {
    const m = bm.get(s);
    grid.append(m
      ? el('button', {class:'slot', type:'button', onclick:() => openEditor(curBox, s), title:`${m.speciesName} ${t('lv')}${m.level}`},
          m.isEgg ? el('span', {class:'egg', text:'🥚'}) : sprite(m.speciesName, {shiny:m.isShiny, cls:'sm'}),
          el('b', {text:m.isEgg ? t('egg') : m.speciesName + (m.isShiny ? ' ★' : '')}), el('small', {text:`${t('lv')}${m.level}`}),
          el('div', {class:'dots'}, typesOf(m.speciesName).map(x => el('i', {style:`background:${TYPE_COLORS[x]}`}))))
      : el('button', {class:'slot empty', type:'button', title:t('addMon'), onclick:() => openImport(curBox, s)}, el('span', {text:'+'})));
  }
  p.append(tabsRow, tools, grid);
}

/* ---------- Ventanas ---------- */
const closeModal = () => { $('modal').hidden = true; $('dlg').replaceChildren(); document.body.classList.remove('lock'); };
const openModal = (...kids) => { $('dlg').replaceChildren(...kids); $('modal').hidden = false; document.body.classList.add('lock'); };
$('modal').addEventListener('mousedown', e => { if (e.target === $('modal')) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('modal').hidden) closeModal(); });

function openImport(b, s) {
  const ta = el('textarea', {rows:12, placeholder:'Pikachu @ Light Ball\nAbility: Static\nLevel: 50\nTimid Nature\nEVs: 252 SpA / 252 Spe\n- Thunderbolt'});
  openModal(el('h3', {text:t('importSd')}), el('p', {class:'hint', text:t('importHelp')}), ta,
    el('div', {class:'dact'}, el('button', {class:'btn', type:'button', text:t('cancel'), onclick:closeModal}),
      el('button', {class:'btn primary', type:'button', text:t('import'), onclick:() => {
        const txt = ta.value.trim(); if (!txt) return;
        if (!run(api.save.pokemon.importShowdown(h, b, s, txt), true)) return;
        // El importador deja al Pokémon sin entrenador original, shiny (PID 0) y sin naturaleza: se corrige
        const ti = api.save.trainer.getInfo(h), nm = txt.match(/(\w+)\s+Nature/i), nat = nm && names.nat.find(n => n.name.toLowerCase() === nm[1].toLowerCase()), wantShiny = /shiny:\s*yes/i.test(txt);
        if (ok(ti)) api.save.pokemon.modify(h, b, s, {ot_Name:ti.ot, ot_Gender:ti.gender});
        const d = api.save.pokemon.get(h, b, s);
        const gm = txt.match(/\((M|F)\)/i), wg = gm ? (gm[1].toUpperCase() === 'F' ? 1 : 0) : null;
        if (ok(d) && gen >= 3 && gen <= 5) rollPID(b, s, d, nat ? nat.id : d.nature, wantShiny, wg);
        else if (ok(d)) { if (d.isShiny && !wantShiny) api.save.pokemon.setShiny(h, b, s, 1); if (nat) api.save.pokemon.modify(h, b, s, {nature:nat.id}); }
        if (gen >= 3) api.save.pokemon.modify(h, b, s, {ball:4});
        reloadMons(); closeModal(); paintPanel(); paintBanner(); toast(t('done'));
      }})));
}

/* ---------- Editor de Pokémon (cajas) ---------- */
function openEditor(b, s) {
  const d = fixMon(api.save.pokemon.get(h, b, s)); if (!ok(d)) { fail(d); return; }
  const f = {}, GB = gen <= 2, ivMax = GB ? 15 : 31, evMax = GB ? 65535 : 255;
  const fld = (label, input, cls) => el('div', {class:'fld ' + (cls || '')}, el('label', {text:label}), input);
  const txt = (k, v, kind, ph) => { f[k] = el('input', {type:'text', list:'dl-' + kind, value:v, placeholder:ph || '', autocomplete:'off'}); return f[k]; };
  const dls = el('div', {hidden:true}, dataList('dl-sp', 'sp'), dataList('dl-mv', 'mv'), dataList('dl-it', 'it'), dataList('dl-ab', 'ab'));
  const top = el('div', {class:'form'});
  top.append(fld(t('species'), txt('species', nameOf('sp', d.species), 'sp', t('speciesPh'))));
  top.append(fld(t('nickname'), f.nick = el('input', {type:'text', maxlength:12, value:d.nickname})));
  top.append(fld(t('level'), f.level = el('input', {type:'number', min:1, max:100, value:d.level})));
  if (gen >= 2) top.append(fld(t('gender2'), f.gender = el('select', {}, [[0, t('male')], [1, t('female')], [2, t('genderless')]].map(([v, n]) => el('option', {value:v, selected:d.gender === v, text:n})))));
  if (gen >= 3) top.append(fld(t('nature'), f.nature = el('select', {}, names.nat.map(n => el('option', {value:n.id, selected:n.id === d.nature, text:trNat(n.name)})))));
  if (gen >= 3) top.append(fld(t('ability'), txt('ability', nameOf('ab', d.ability), 'ab')));
  if (gen >= 2) top.append(fld(t('item'), txt('item', d.heldItem > 0 ? nameOf('it', d.heldItem) : '', 'it', t('noItem'))));
  if (gen >= 3) top.append(fld(t('ball'), f.ball = el('select', {}, [names.ball.some(x => x.id === d.ball) ? null : el('option', {value:d.ball, selected:true, text:'#' + d.ball}), ...names.ball.map(x => el('option', {value:x.id, selected:x.id === d.ball, text:trI(x.name)}))])));
  top.append(fld(t('otName'), f.ot = el('input', {type:'text', maxlength:12, value:d.ot_Name})));
  top.append(el('div', {class:'fld'}, el('label', {text:t('shiny')}), el('label', {class:'chk'}, f.shiny = el('input', {type:'checkbox', checked:d.isShiny}), el('span', {text:'★ ' + t('shiny')}))));
  const mvBox = el('div', {class:'form four'}, [0, 1, 2, 3].map(i => fld(`${t('move')} ${i + 1}`, txt('m' + i, d.moves[i] > 0 ? nameOf('mv', d.moves[i]) : '', 'mv', '—'))));
  const grid = (key, vals, max, label) => el('div', {class:'six'}, vals.map((v, i) => el('div', {class:'fld'}, el('label', {text:t('statsS')[i]}), f[key + i] = el('input', {type:'number', min:0, max, value:v}))), el('div', {class:'sumtag', text:label}));
  const legal = el('div', {class:'legal'});
  const acts = el('div', {class:'dact'},
    el('button', {class:'btn danger', type:'button', text:t('del'), onclick:() => { if (confirm(t('confirmDel')) && run(api.save.pokemon.delete(h, b, s), true)) { reloadMons(); closeModal(); paintPanel(); paintBanner(); } }}),
    el('button', {class:'btn', type:'button', text:t('exportSd'), onclick:() => { const r = api.save.pokemon.exportShowdown(h, b, s); copyText(ok(r) && r.showdownText ? r.showdownText : showdownOf(d)); }}),
    el('button', {class:'btn', type:'button', text:t('check'), onclick:() => { const r = api.save.pokemon.checkLegality(h, b, s); legal.className = 'legal ' + (ok(r) && r.valid ? 'good' : 'bad'); legal.replaceChildren(el('b', {text:ok(r) && r.valid ? '✔ ' + t('legal') : '✖ ' + t('illegal')}), ok(r) ? el('pre', {text:[...(r.errors || []), r.parsed || ''].filter(Boolean).join('\n')}) : el('pre', {text:r.error})); }}),
    el('span', {class:'sp'}),
    el('button', {class:'btn', type:'button', text:t('cancel'), onclick:closeModal}),
    el('button', {class:'btn primary', type:'button', text:t('save'), onclick:() => applyEdit(b, s, d, f, ivMax, evMax)}));
  openModal(el('h3', {text:`${t('editor')} · ${t('box')} ${b + 1} #${s + 1}`}), dls, top, el('h4', {text:t('moves')}), mvBox,
    el('h4', {text:GB ? t('ivsGB') : t('ivs')}), grid('iv', d.ivs, ivMax, ''), el('h4', {text:GB ? t('evsGB') : t('evs')}), grid('ev', d.evs, evMax, ''), legal, acts);
}
/* Gen 3-5: la naturaleza, el género, la habilidad y el shiny salen del PID. El motor no genera un PID con una naturaleza fija de forma fiable,
   así que se busca uno (el shiny se construye a partir de TID/SID) y se comprueba leyendo el Pokémon. Devuelve el nivel de coincidencia. */
function rollPID(b, s, d, wantNat, wantShiny, wantGender) {
  const P = api.save.pokemon, ti = api.save.trainer.getInfo(h), tid = ti.tid, sid = ti.sid;
  for (const [useGender, useAbility] of [[true, true], [false, true], [false, false]]) {
    for (let i = 0; i < 60000; i++) {
      const lo = Math.random() * 65536 >>> 0; let hi = Math.random() * 32768 >>> 0;
      if (wantShiny) { hi = (lo ^ tid ^ sid ^ (Math.random() * 8 | 0)) & 0xFFFF; if (hi >= 0x8000) continue; }
      const pid = ((hi << 16) | lo) >>> 0; if (pid % 25 !== wantNat) continue;
      if (!ok(P.setPID(h, b, s, pid))) continue;
      const x = P.get(h, b, s);
      if (x.isShiny === wantShiny && x.nature === wantNat && (!useGender || wantGender == null || x.gender === wantGender) && (!useAbility || x.ability === d.ability)) return useGender ? 2 : useAbility ? 1 : 0;
    }
  }
  return -1;
}
function applyEdit(b, s, d, f, ivMax, evMax) {
  const P = api.save.pokemon, errs = [], clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+v) || 0));
  const step = (label, mod) => { const r = P.modify(h, b, s, mod); if (!ok(r)) errs.push(`${label}: ${r.error}`); };
  const spId = idOf('sp', f.species.value); if (!spId) errs.push(`${t('species')}: «${f.species.value}»`);
  else if (spId !== d.species) step(t('species'), {species:spId});
  const wantNat = f.nature ? +f.nature.value : d.nature, wantGender = f.gender ? +f.gender.value : d.gender, pidBased = gen >= 3 && gen <= 5;
  if (pidBased && (f.shiny.checked !== d.isShiny || wantNat !== d.nature || wantGender !== d.gender)) {
    const lvl = rollPID(b, s, d, wantNat, f.shiny.checked, wantGender);
    if (lvl < 0) errs.push(`${t('nature')}/${t('shiny')}: PID`); else if (lvl < 2 && wantGender !== d.gender) errs.push(t('gender2'));
  } else if (!pidBased) {
    if (f.shiny.checked !== d.isShiny) { const r = f.shiny.checked ? P.modify(h, b, s, {isShiny:true}) : P.setShiny(h, b, s, 1); if (!ok(r)) errs.push(`${t('shiny')}: ${r.error}`); }
    if (f.nature && wantNat !== d.nature) step(t('nature'), {nature:wantNat});
    if (f.gender && wantGender !== d.gender) step(t('gender2'), {gender:wantGender});
  }
  if (+f.level.value !== d.level) step(t('level'), {level:clamp(f.level.value, 1, 100)});
  if (f.ability) { const id = idOf('ab', f.ability.value); if (id != null && id !== d.ability) step(t('ability'), {ability:id}); else if (id == null && f.ability.value.trim()) errs.push(`${t('ability')}: «${f.ability.value}»`); }
  if (f.item) { const v = f.item.value.trim(), id = v ? idOf('it', v) : 0; if (id == null) errs.push(`${t('item')}: «${v}»`); else if (id !== Math.max(0, d.heldItem)) step(t('item'), {heldItem:id}); }
  const mv = [0, 1, 2, 3].map(i => { const v = f['m' + i].value.trim(); if (!v) return 0; const id = idOf('mv', v); if (id == null) errs.push(`${t('move')} ${i + 1}: «${v}»`); return id ?? d.moves[i]; });
  if (mv.some((x, i) => x !== d.moves[i])) step(t('moves'), {moves:mv});
  const iv = [0, 1, 2, 3, 4, 5].map(i => clamp(f['iv' + i].value, 0, ivMax)), ev = [0, 1, 2, 3, 4, 5].map(i => clamp(f['ev' + i].value, 0, evMax));
  if (iv.some((x, i) => x !== d.ivs[i])) step(t('ivs'), {ivs:toApi(iv)});
  if (ev.some((x, i) => x !== d.evs[i])) step(t('evs'), {evs:toApi(ev)});
  if (f.ball && +f.ball.value !== d.ball) step(t('ball'), {ball:+f.ball.value});
  if (f.nick.value !== d.nickname) step(t('nickname'), {nickname:f.nick.value});
  if (f.ot.value !== d.ot_Name) step(t('otName'), {ot_Name:f.ot.value});
  touch(); reloadMons();
  if (errs.length) { fail({error:t('applyFail') + errs.join(' · ')}); openEditor(b, s); } else { closeModal(); toast(t('done')); }
  paintPanel(); paintBanner();
}

/* ---------- Mochila ---------- */
const POUCH_ES = {Items:'Objetos', KeyItems:'Objetos clave', TMHMs:'MT/MO', MailItems:'Cartas', Medicine:'Medicinas', Berries:'Bayas', Balls:'Poké Balls', BattleItems:'Objetos de combate', FreeSpace:'Espacio libre', Treasure:'Tesoros', Ingredients:'Ingredientes', Candy:'Caramelos', Other:'Otros'};
function tabBag(p) {
  const r = api.save.items.getPouches(h); if (!Array.isArray(r) || !r.length) { p.append(note(t('notSupported'))); return; }
  if (bagTab >= r.length) bagTab = 0;
  const pouch = r[bagTab], tabsRow = el('div', {class:'boxtabs'});
  r.forEach((x, i) => tabsRow.append(el('button', {class:'boxbtn' + (i === bagTab ? ' on' : ''), type:'button', onclick:() => { bagTab = i; paintPanel(); }}, lang === 'es' ? (POUCH_ES[x.pouchType] || x.pouchType) : x.pouchType, el('small', {text:x.items.length}))));
  p.append(tabsRow, el('p', {class:'hint', text:`${pouch.items.length} / ${pouch.totalSlots} ${t('slots')}`}));
  const list = el('div', {class:'bag'});
  if (!pouch.items.length) list.append(note(t('bagEmpty')));
  pouch.items.forEach(it => list.append(el('div', {class:'row'}, el('b', {text:trI(it.itemName)}), el('span', {class:'qty', text:'× ' + it.count}))));
  p.append(note(t('bagNote')), list);
}

/* ---------- Pokédex ---------- */
function tabDex(p) {
  const r = api.save.pokedex.get(h); if (!Array.isArray(r)) { p.append(note(t('notSupported'))); return; }
  const st = new Map(r.map(x => [x.species, x])), max = MAX_SPECIES[gen] || 1025, caught = [...st.values()].filter(x => x.caught).length, seen = [...st.values()].filter(x => x.seen).length;
  p.append(el('div', {class:'dexhead'}, el('div', {class:'cnt'}, el('b', {text:seen}), el('small', {text:t('dexSeen')})), el('div', {class:'cnt'}, el('b', {text:caught}), el('small', {text:t('dexCaught')}))), note(t('dexHint')));
  const grid = el('div', {class:'dex'});
  (names.sp.arr).forEach(sp => {
    const e = st.get(sp.id) || {}, cls = e.caught ? 'caught' : e.seen ? 'seen' : '';
    grid.append(el('div', {class:'dx ' + cls, title:`#${sp.id} ${sp.name}`}, sprite(sp.name, {cls:'xs'}), el('small', {text:'#' + sp.id}), el('b', {text:sp.name})));
  });
  p.append(grid);
}

/* ---------- Arranque ---------- */
function paintStatic() {
  document.documentElement.lang = lang; $('lang').value = lang; document.title = 'Save Manager';
  $('dropText').textContent = t('drop'); $('dropHint').textContent = t('dropHint'); $('foot').textContent = t('foot');
  if (h != null) { paintBanner(); paintTabs(); paintPanel(); }
}
$('lang').onchange = e => { lang = e.target.value; try { localStorage.setItem('pm-lang', JSON.stringify(lang)); } catch (_) {} Object.keys(lookups).forEach(k => delete lookups[k]); if (names) buildNames(); paintStatic(); };
$('file').onchange = e => { const f = e.target.files[0]; e.target.value = ''; openFile(f); };
const drop = $('drop');
['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
drop.addEventListener('drop', e => openFile(e.dataTransfer.files[0]));
drop.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('file').click(); } });
paintStatic();
