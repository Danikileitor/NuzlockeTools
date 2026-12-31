# NuzlockeTools
Una lista de herramientas para ayudarte en tu Nuzlocke con opción a Randomlocke.


## Herramientas
- **Nuzlocke**, **TeamSheet**, **Starter Randomizer**, **Damage Calculator**.
- **Save Manager** (`www/save-manager.html`): sube un archivo de guardado de cualquier juego (1.ª a 9.ª gen.) y consulta entrenador, equipo, cajas, mochila y Pokédex; edita entrenador, medallas y los Pokémon de las cajas, y descarga el guardado modificado. Todo se procesa en el navegador.

### Save Manager: motor y límites
Usa [PKHeX](https://github.com/kwsch/PKHeX) compilado a WebAssembly (paquete npm [`pkhex`](https://www.npmjs.com/package/pkhex) 26.1.22, GPL-3.0) incluido en `www/js/vendor/pkhex/` (ver su `README.txt`).
Con esta versión del paquete **no** se guardan los cambios en la mochila ni en la Pokédex, y no se pueden editar los Pokémon del equipo (solo los de las cajas); por eso esas secciones son de solo lectura.
