# Tactics Ogre: Let Us Cling Together – One Vision (Español)
## Historial de cambios

Este documento reúne las modificaciones de la traducción española por versión. Las entradas más recientes se añaden al principio para facilitar la consulta.

---

## v0.9.8

### Resumen de la revisión

Comparación del CSV base con la revisión utilizada para v0.9.8:

| Indicador | Resultado |
|---|---:|
| Registros con cambios | **747** |
| Recursos modificados | **90** |
| Traducciones añadidas en campos que estaban vacíos | **340** |
| Traducciones existentes revisadas | **407** |
| Registros XLC modificados | **656** |
| Registros EMES modificados | **91** |

Los registros conservan su ubicación dentro del CSV: no se añadieron ni se eliminaron filas durante esta comparación.

### Combate, habilidades y descripciones

Se revisaron **451 registros** de `battle/battle_data_release/battle_text.xlc`: se completaron 185 campos que estaban vacíos y se corrigieron o reformularon otros 266.

Entre los ajustes de terminología y redacción se encuentran:

- **Nombres de habilidades y técnicas:** «Teletransporte» → «Portal»; «Últimos Ritos» → «Extremaunción»; «Disparo Doble» → «Tiro Doble»; «Disparo Tremendo» → «Tiro Tremendo».
- **Nombres y términos de combate:** «Frenesi» → «Frenesí»; «Arte de guerra» → «Arte de Guerra».
- **Clases y marcas:** «Nacido del Dragón» → «Dracónida»; «Señor» → «Monarca»; «Espadachín mágico» → «Hoja Mágica».
- **Descripciones:** correcciones de tildes y acentuación en términos como «PRECISIÓN» y «ÁREA», además de ajustes de redacción en descripciones de hechizos, artes y efectos.
- **Entradas marcadas como retiradas:** se unificó «ELIMINADO» como «REMOVIDO» en los textos correspondientes.

También se completaron entradas de nombres aleatorios en `random_character_names.xlc` (**87 registros**) y nombres de personajes en `character_names.xlc` (**31 registros**).

### Menús y textos de interfaz

Se completaron 35 campos que estaban vacíos en `menu/menu_data/25.xlc`, además de otras correcciones repartidas por los recursos de menú.

Se revisaron también textos de ayuda y descripciones de juego para mantener una terminología más coherente.

### Conversaciones y escenas

Se actualizaron **91 registros EMES** repartidos entre escenas de la historia principal y del contenido descargable.

Los cambios incluyen:

- Ajustes de puntuación, mayúsculas y separación entre frases.
- Reformulación de expresiones para conseguir un español más natural.
- Correcciones de concordancia y de tratamiento, incluyendo género y número cuando el contexto lo requiere.
- Corrección de la posición de marcadores de párrafo como `{np}`, sin alterar la secuencia de códigos de control de las traducciones revisadas.
- Revisión de términos del mundo del juego; por ejemplo, «Caballero Santo» → «Caballero Sagrado» en los diálogos afectados.

### Warren Report

Se revisaron **24 registros** del Warren Report:

- 11 entradas de `WarrenReport/WarrenReport/people.xlc`.
- 9 entradas de `WarrenReport/WarrenReportText/3.xlc`.
- 2 entradas de `WarrenReport/WarrenReportText/2.xlc`.
- 1 entrada de `WarrenReport/WarrenReport/music_text.xlc`.
- 1 entrada de `WarrenReport/WarrenReport/play_guide_tactics_text.xlc`.

Estas modificaciones se centran en mejorar la redacción y mantener la coherencia terminológica.

### Ajustes de nombres anotados para esta versión

Se conservan también los cambios de interfaz que ya figuraban en las notas anteriores:

**Recetas**
- «Combate cuerpo a cuerpo I» → «Cuerpo a cuerpo I», para ajustarse al espacio disponible.
- «Combate cuerpo a cuerpo II» → «Cuerpo a cuerpo II», por el mismo motivo.
- «Guía de Espadas a dos manos» → «Guía de Espadas 2M».
- «Guía de Katanas a dos manos» → «Guía de Katanas 2M».

**Habilidades**
- «Armas Auxiliares» → «Armas Cortas», por considerarse una denominación más adecuada.

**Clases**
- «Cazador» y «Cazadora» → «Cazacabezas».

**Conversaciones**
- «Como te plazca» → «Como desee».

### Integridad de los textos

En las **407 traducciones que ya contenían texto**, se mantuvo la misma secuencia de marcadores entre llaves antes y después de la revisión. Esto incluye códigos de control y variables del juego, como `{np}`, `{pp}`, `{w}`, `{hero}` y otros marcadores presentes en cada línea.

### Base de comparación y alcance

La comparación se realizó con estas copias completas:

- **Base:** `Tactics_Ogre_espanol_neutral_desde_hash.csv` (30 de noviembre de 2026).
- **Revisión:** `Tactics_Ogre_espanol_neutral_desde_hash_LEAL.csv` (6 de diciembre de 2026).

**Nota de trazabilidad:** los archivos llamados `Tactics_Ogre_espanol_neutral_BASE.csv` y `Tactics_Ogre_espanol_neutral_v0.9.8.csv` que ya estaban en la carpeta `Changelog` de GitHub se encontraban vacíos al preparar estas notas. Por eso, las cifras anteriores proceden de las dos copias completas indicadas arriba y no de esos dos archivos del repositorio. Conviene sustituir esos archivos vacíos por sus respectivas versiones completas para que la comparación pueda reproducirse directamente desde GitHub.

Esta entrada documenta los cambios del **CSV**. No incluye una comparación del archivo PRELOAD.

---

*Para las próximas versiones, añade una nueva sección con el número de versión al principio de este documento y conserva las entradas anteriores como historial.* 
