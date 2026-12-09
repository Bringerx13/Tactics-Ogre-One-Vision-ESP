# Historial de cambios de la traducción

Esta carpeta conserva las versiones de referencia del CSV de traducción y del archivo PRELOAD, además de las notas del parche en PDF.

## Archivos y nombres

- `Tactics_Ogre_espanol_neutral_BASE.csv`: CSV inicial de referencia. **No se sobrescribe ni se modifica.**
- `Tactics_Ogre_espanol_neutral_vX.Y.Z.csv`: copia exacta del CSV correspondiente a cada versión publicada. La versión más alta es el CSV actual.
- `preload_xlc_emes_traducido_BASE.tsv`: PRELOAD inicial de referencia. **No se sobrescribe ni se modifica.**
- `preload_xlc_emes_traducido_vX.Y.Z.tsv`: copia exacta del PRELOAD correspondiente a cada versión publicada.
- `Notas_del_parche.pdf`: historial acumulado, organizado por encabezados de versión.

El número `X.Y.Z` debe coincidir con la versión del parche publicada en GitHub Releases. Por ejemplo: `v0.9.8`.

## Cómo se prepara cada actualización

1. Se recibe el nuevo CSV y el nuevo PRELOAD que se usarán para el parche.
2. Se comparan con los archivos de la **última versión publicada**, no solo con los archivos BASE. Así, cada sección del PDF recoge únicamente los cambios nuevos y no repite los de versiones anteriores.
3. Se revisan las filas añadidas, eliminadas y modificadas, distinguiendo cambios de traducción de cambios técnicos o de estructura.
4. Se redacta una nueva sección en el PDF con el encabezado de la versión, la fecha y los cambios del CSV y del PRELOAD.
5. Se guardan copias versionadas del CSV y del PRELOAD. Las versiones anteriores se conservan para poder reconstruir y auditar cada publicación.

## Criterios de comparación

- En el CSV se identifica cada entrada mediante su ruta de recurso, tipo, fila, columna e identificadores disponibles. No se considera un cambio que una fila simplemente cambie de posición en el archivo.
- En el PRELOAD se comparan la ubicación del recurso, sus identificadores, el desplazamiento y el texto español. También se anotan diferencias técnicas relevantes aunque el texto visible no cambie.
- Se respetan los marcadores, códigos de formato, saltos de línea y variables del juego. El informe explica los cambios sin alterar el contenido de los archivos fuente.

## Contenido de cada sección del PDF

Cada versión incluirá:
- **Resumen:** descripción breve de la actualización.
- **CSV:** traducciones nuevas, correcciones, revisiones de términos y otros cambios relevantes.
- **PRELOAD:** textos añadidos o corregidos y ajustes específicos del contenido precargado.
- **Notas técnicas:** cambios de estructura, compatibilidad o correcciones que convenga conocer.

Las notas de cada versión también se condensarán en un texto de publicación para acompañar el parche correspondiente en GitHub Releases.
