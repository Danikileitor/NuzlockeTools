# NuzlockeTools

Una lista de herramientas para ayudarte en tu Nuzlocke, con opción a Randomlocke.

Es una web estática (HTML, CSS y JavaScript sin build) que vive en la carpeta `www/`. Los datos que apuntas se guardan en tu navegador (`localStorage`); la única excepción es el Save Manager, que no guarda nada. Todas las páginas están en castellano e inglés.

## Herramientas

| Página | Qué hace |
|---|---|
| [`nuzlocke.html`](www/nuzlocke.html) | **Nuzlocke** |
| [`pokemon-teamsheet.html`](www/pokemon-teamsheet.html) | **TeamSheet** |
| [`starter-randomizer.html`](www/starter-randomizer.html) | **Starter Randomizer** |
| [`damage-calculator.html`](www/damage-calculator.html) | **Damage Calculator** |
| [`save-manager.html`](www/save-manager.html) | **Save Manager** |

### Nuzlocke
Elige el juego de tu partida y apunta qué Pokémon has capturado en cada zona. Cada zona tiene un estado (pendiente, capturado, fallido o caído), avisa si el Pokémon está repetido y puedes añadir tus propios puntos de captura y reordenarlos. Con el **modo Randomlocke** puedes elegir cualquier Pokémon del juego, no solo los de la zona. Hay datos de zonas para varios juegos; en los que no los tienen añades tus propios puntos.

### TeamSheet
Ficha para preparar los combates, por generación y con tres equipos (1, 2 y 3) por pestaña:
- **Rival:** apunta los Pokémon del rival (especie, habilidad, objeto, naturaleza, movimientos y stats).
- **Propio:** lo mismo para tu equipo.
- **Comparar:** cruza ambos equipos en 1v1 o 2v2. Muestra una matriz de enfrentamientos con el mejor movimiento de cada lado, el daño en % y los golpes para derrotar, quién es más rápido, debilidades y coberturas, y las mejores parejas en 2v2. Al pulsar una celda se abre la calculadora de daño con esos dos Pokémon.
- Con el modo Randomlocke se permite cualquier habilidad y cualquier movimiento.

### Starter Randomizer
Genera 3 Pokémon iniciales en una escena 3D (Three.js, con modelos GLB de [Pokemon-3D-api](https://github.com/Pokemon-3D-api/assets)) y eliges uno. Puedes generarlos completamente aleatorios, con un parámetro como "básico con 2 evoluciones", o elegir tú los 3. El elegido se puede guardar como inicial en la página del Nuzlocke.

### Damage Calculator
Calcula el daño de cualquier movimiento para la generación elegida (Gen 1 a 9), con el motor de [@smogon/calc](https://github.com/smogon/damage-calc). Incluye clima, terreno, pantallas, estados, niveles de estadística, mecánicas por generación (Teracristalización, Dinamax, etc.), presets de EVs y naturaleza, guardado de presets propios, intercambio de lado, línea de velocidad y un **simulador de combate 3D** con las tiradas de la calculadora. El modo Randomlocke permite cualquier habilidad y movimiento.

### Save Manager
Sube un archivo de guardado de cualquier juego (1.ª a 9.ª generación) y consulta entrenador, equipo, cajas del PC, mochila y Pokédex. Puedes editar el entrenador (nombre, dinero, tiempo, medallas...) y los Pokémon de las cajas (incluida la importación desde formato Showdown), y descargar el guardado modificado. Todo se procesa en tu navegador: el archivo no se sube a ningún sitio. Haz siempre una copia de seguridad antes de editar.

**Mapa:** muestra el mapa de la región con una marca por zona; las zonas donde has capturado Pokémon se marcan en azul (con el número de capturas) y al pulsarlas ves esos Pokémon. El lugar sale del dato «lugar de captura» de cada Pokémon en la partida (Gen 3 en adelante, y Cristal en Gen 2). Hay mapa para Hoenn (RSE y ROZA), Kanto (RFVH y ¡Vamos!), Johto y Kanto (Cristal, HGSS), Sinnoh (DPPt y BDSP), Teselia, Kalos, Alola, Galar, Hisui y Paldea; en el resto de juegos se listan los lugares agrupados. Las imágenes de Hoenn, Kanto y Johto (`www/img/maps/`) se renderizaron a partir de los gráficos del Mapa del Pueblo de los proyectos de decompilación de [pret](https://github.com/pret) y son material con derechos de Nintendo. Los mapas de Sinnoh, Teselia, Kalos, Alola, Galar y Hisui, y las posiciones de sus zonas, proceden de [PokéClicker](https://github.com/pokeclicker/pokeclicker) (GPL-3.0), un mapa hecho por fans. Las posiciones de cada zona están en `www/js/map-data.js`. El mapa de Paldea es la ilustración oficial de [TheSunphis/paldea-assets](https://github.com/TheSunphis/paldea-assets) (sin licencia, arte de Nintendo) y sus marcas están colocadas de forma **aproximada** (solo incluye pueblos y algunas áreas del oeste, el sur y el centro). Cuevas y otros lugares sin marca en el mapa aparecen en una lista bajo él.

**Enlaces con el resto de la web:** en la pestaña Mapa, «Importar a Nuzlocke» vuelca las capturas de la partida en las zonas de la página Nuzlocke (juego asignado automáticamente con confirmación; un Pokémon por zona, los lugares sin zona pasan a puntos personales y se omiten eventos e intercambios). En la pestaña Equipo, «Enviar a TeamSheet» guarda el equipo en la pestaña «Propio» de la generación del save, en el equipo 1, 2 o 3 que elijas. Ambos preguntan por el modo Randomlocke, que se comparte entre las páginas. En TeamSheet solo se conserva el objeto si está en su lista de la generación.

Usa [PKHeX](https://github.com/kwsch/PKHeX) compilado a WebAssembly (paquete npm [`pkhex`](https://www.npmjs.com/package/pkhex) 26.1.22, GPL-3.0), incluido en `www/js/vendor/pkhex/` (ver su `README.txt`). Con esta versión del paquete **no** se guardan los cambios en la mochila ni en la Pokédex, y no se pueden editar los Pokémon del equipo (solo los de las cajas), por eso esas secciones son de solo lectura.

## Estructura
```
www/
  index.html                 Inicio con las herramientas
  *.html                     Una página por herramienta
  css/                       shared.css + un CSS por página
  js/                        shared.js + un JS por página
  js/map-data.js             Zonas y posiciones por región para el mapa del Save Manager
  img/maps/                  Imágenes de mapa (Hoenn, Kanto, Johto)
  js/teamsheet-data.js       Datos por generación (especies, movimientos, objetos, naturalezas) y traducciones
  js/nuzlocke-data.js        Datos de zonas y capturas por juego
  js/sets/                   Sets de ejemplo por generación para la calculadora
  js/calc-engine.js, calc-bridge.js, battle-sim.js   Motor y simulador de la calculadora
  js/starter-model.js        Carga y ajustes de los modelos 3D
  js/vendor/                 Librerías de terceros (Three.js, smogon-calc, PKHeX WASM...)
```

## Desarrollo
No hay paso de compilación: sirve la carpeta `www/` con cualquier servidor estático, por ejemplo `cd www && python3 -m http.server`.

## Créditos
[PKHeX](https://github.com/kwsch/PKHeX), [PokéClicker](https://github.com/pokeclicker/pokeclicker) (mapas de Teselia, Kalos, Alola, Galar, Hisui y Sinnoh), [PokéAPI](https://github.com/PokeAPI) (iconos de medallas, nombres de objetos y datos de MT/MO), [pret](https://github.com/pret) (mapas de Hoenn, Kanto y Johto), [@smogon/calc](https://github.com/smogon/damage-calc), [Three.js](https://threejs.org), [Pokemon-3D-api](https://github.com/Pokemon-3D-api/assets), [PokeAPI](https://pokeapi.co) y los sprites de [Pokémon Showdown](https://play.pokemonshowdown.com). Pokémon es una marca de Nintendo, Creatures Inc. y GAME FREAK inc.; este es un proyecto de fans sin ánimo de lucro.

## Licencia
GPL-3.0 (ver `LICENSE`).
