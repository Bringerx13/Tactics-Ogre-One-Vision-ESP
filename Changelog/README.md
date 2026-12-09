# Reglas para elaborar las notas del parche

Este documento establece cómo preparar y actualizar las notas de cada versión de la traducción española de **Tactics Ogre: Let Us Cling Together – One Vision**. Estas reglas deben seguirse en todas las futuras revisiones del archivo `changelog.md`.

## 1. Identificar correctamente la versión

- Usar el nombre de versión indicado por el usuario al subir el CSV actualizado.
- Comparar siempre el CSV nuevo con el CSV de la versión española inmediatamente anterior.
- El encabezado de las notas debe corresponder a la versión que se está documentando. No reutilizar el encabezado de una versión anterior por error.
- Conservar las notas de las versiones anteriores. Añadir la nueva versión al principio del historial, sin borrar ni reescribir cambios antiguos salvo que el usuario lo pida o se detecte un error en las notas.

## 2. Comparar únicamente las traducciones españolas

- La referencia de cada cambio es el **texto español anterior** frente al **texto español nuevo**.
- No usar el texto original en inglés como texto anterior en las notas del parche.
- No presentar una traducción nueva como si fuera una corrección respecto al inglés. Las notas documentan cómo evolucionó la traducción española entre versiones.
- Si solo cambian las mayúsculas o minúsculas, registrar igualmente el cambio exacto.
- Registrar también los cambios de tildes, puntuación, espacios, abreviaturas, concordancia o redacción cuando modifiquen el texto español.
- Si la traducción anterior estaba vacía y la nueva contiene texto, indicar que se añade esa traducción en español. No rellenar el texto anterior con el inglés.
- No inventar cambios ni atribuir a una versión modificaciones que no aparecen en la comparación.

**Ejemplos correctos:**

- «Guía de herramientas mágicas» → «Guía Mágica».
- «El puño» → «El Puño».
- «Hachas, lanzas y martillos» → «Hachas, Lanzas y Martillos».
- «Guía de espadas de dos manos» → «Guía de Espadas 2M».

El primer elemento de cada ejemplo es la traducción española anterior; el segundo, la traducción española nueva.

## 3. Enumerar cada cambio individualmente

- Cada modificación debe tener su propia viñeta, incluso cuando haya muchas modificaciones relacionadas.
- No resumir una lista de cambios con frases como «Se actualizan numerosas guías» o «Se uniforman los títulos de varias armas».
- No juntar distintos títulos en una sola entrada mediante barras, comas o rangos. Por ejemplo, escribir por separado «Cuerpo a cuerpo I» y «Cuerpo a cuerpo II».
- Mantener cada cambio dentro de su categoría correspondiente. Que varias entradas pertenezcan a «Recetas» no significa que deban agruparse.
- Cuando el cambio sea una corrección de mayúsculas, mostrar igualmente la forma anterior y la nueva, sin sustituirla por una descripción genérica.

## 4. Categorías y organización

Organizar las entradas por el tipo de contenido que verá el jugador. Usar las categorías que correspondan a los cambios reales de cada versión, por ejemplo:

- Menús e interfaz.
- Recetas.
- Armas y artes de armas.
- Habilidades, hechizos y efectos.
- Clases y marcas de clase.
- Objetos y materiales.
- Mensajes de combate.
- Conversaciones y escenas.
- Warren Report.
- Textos narrativos.

No es obligatorio incluir una categoría sin cambios. No crear categorías artificiales para rellenar la nota.

## 5. Cómo documentar conversaciones y escenas

Los cambios de diálogo necesitan contexto. No basta con escribir la frase modificada ni decir únicamente que se revisaron diálogos de una ruta.

Para cada cambio de conversación, indicar, siempre que pueda verificarse:

1. **Capítulo:** número y nombre del capítulo o acto correspondiente.
2. **Escena o situación:** identificar brevemente el encuentro o momento de la historia.
3. **Personajes:** especificar quién habla con quién o qué personajes participan en la conversación.
4. **Cambio de texto:** mostrar la traducción española anterior y la nueva.

**Formato recomendado:**

- **Capítulo [número y nombre] — [escena o situación], conversación entre [personaje A] y [personaje B]:** «Texto anterior» → «Texto nuevo».

Si participan más personajes, nombrarlos también cuando sea relevante para identificar la escena. Si el diálogo es una intervención dirigida a un personaje y no una conversación entre dos interlocutores, indicar quién habla y a quién se dirige.

No adivinar el capítulo, la escena ni los participantes. Consultar el contexto del registro y las líneas cercanas para identificar la conversación. Si aun así no se puede confirmar algún dato, no inventarlo: indicar únicamente el contexto que esté comprobado y dejar constancia de que el dato restante no se pudo identificar.

**Ejemplo de nivel de detalle esperado:**

- **Capítulo [número y nombre confirmados] — [escena confirmada], conversación entre el duque Ronway y Lanselot, el Caballero Sagrado:** «Como te plazca» → «Como desee».

El capítulo y la escena de este ejemplo deben comprobarse antes de completar los campos. No asignarles un capítulo por suposición.

## 6. No incluir detalles técnicos

Las notas están dirigidas a quienes juegan, no a quienes editan los datos del proyecto.

- No mencionar nombres de archivos, extensiones, rutas, recursos, identificadores de filas, columnas, hashes ni estructuras internas.
- No explicar dónde se aplicó técnicamente cada cambio.
- No incluir estadísticas de registros o recursos como sustituto de la lista de cambios.
- Describir el contenido afectado: menú, receta, arma, habilidad, objeto, conversación, noticia del Warren Report, etc.

## 7. Comprobación antes de publicar

Antes de actualizar el changelog:

- Comprobar que se compararon las dos versiones españolas correctas.
- Revisar que cada entrada muestra la traducción anterior y la nueva, salvo las traducciones añadidas desde un campo vacío.
- Verificar que no se omitió ningún cambio de la categoría revisada.
- Comprobar que los cambios pequeños —incluidos mayúsculas, tildes y puntuación— también están registrados.
- En conversaciones, comprobar capítulo, escena y personajes con el contexto disponible.
- Eliminar resúmenes genéricos cuando sea posible enumerar los cambios concretos.
- Mantener el formato y el historial de las versiones anteriores.

## 8. Principio general

**Las notas del parche deben reflejar fielmente, de forma individual y en español, cada cambio entre una versión traducida y la siguiente.** No deben reinterpretar, resumir ni inventar modificaciones. Cuando haya dudas sobre el contexto de un cambio, se debe investigar antes de escribirlo o señalar claramente qué dato no se ha podido confirmar.
