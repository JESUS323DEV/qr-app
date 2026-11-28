# Plan: Enlaces (un linktree propio, con diseños separados y editable)

Apuntado el 20-11-2026. Es una idea acordada, no está construida. Nada de esto se hace sin que Jesús lo pida.

## Idea en una frase

Un tercer producto, **Enlaces**, junto a Miniweb y Menú y ofertas: una página de enlaces para profesionales y creadores (psicólogas, entrenadores, tatuadores, estilistas...) que viven de Instagram. Se hace igual que las miniwebs: **diseños separados**, todo **editable por Jesús** desde el Editor y, quizá más adelante, **por el usuario** desde un panel.

## De dónde sale

- La página de Vanessa (`/vanessa`, prima de Jesús, psicóloga) nació para sustituir su Beacons. Hoy está en la bio de su Instagram como `mostraq.es/vanessa` y a ella le gusta mucho: es el primer caso real.
- Es el hero **Ficha** (`src/heros/HeroFicha.jsx`), pensado a partir de ese Beacons: tres pestañas de carpeta (YouTube, Consulta, Sobre mí), cada una una tarjeta con foto y un botón a un enlace, y debajo la galería de vídeos.
- Otra amiga de Jesús tiene un linktree con muchos enlaces (unos 20, botones en píldora, con alguna miniatura y fondo de pegatinas dibujadas). Es el otro extremo: mucho contenido, todo son enlaces.
- El mercado de miniwebs y cartas digitales está complicado, y Jesús quiere una salida. Aquí ya hay una validación (Vanessa), aunque sea de una sola persona.

## El diseño de Vanessa es el primero: el diseño base

El diseño de Vanessa (pestañas de carpeta con tarjeta de foto y botón) es el **diseño 1** de Enlaces y el **base**. Es el que Jesús ha hecho y el que funciona, así que:

- Los demás diseños y opciones salen de él, no se parte de cero.
- Convertir su página a ese modelo es el primer paso, antes de crear ningún diseño nuevo.
- Lo que hoy está escrito a mano en `src/negocios/vanessa.js` pasa a ser datos editables.

## Un solo modelo: todo son enlaces

Cada elemento es un enlace con unos campos: título, dirección y, opcionalmente, foto o icono, texto corto y tipo.

- **Botón:** solo título.
- **Con miniatura:** foto o icono a la izquierda.
- **Destacado:** tarjeta con foto grande, texto y botón (las pestañas de Vanessa).
- **Vídeo de YouTube**, y una fila de **redes** con iconos.
- **Título de sección:** para agrupar si hay muchos.

La cabecera lleva nombre, profesión, foto o logo y redes. La galería de vídeos de Vanessa (hasta 5) es otro bloque.

## Los diseños (separados, como los heros)

Cada diseño es un archivo que recibe los mismos datos y los pinta a su manera:

1. **Pestañas** (el de Vanessa, el base): pocas tarjetas importantes en pestañas de carpeta.
2. **Lista:** botones uno debajo de otro, para muchos enlaces (como el de la amiga, sin las pegatinas). Primero se saca con un solo estilo de botón.
3. Después, los que salgan de las referencias que Jesús vaya pasando (foto de portada, mezcla de destacado arriba y lista debajo...).

Variedad sin diseñar cada vez, con pocas opciones: forma del botón (píldora con sombra, liso, con borde, redondeado), cabecera (avatar centrado, a la izquierda, con portada), fondo (liso, degradado suave o una imagen que suba el usuario con un velo), y las paletas y tipografías que ya existen.

## Lo que cambia respecto a las miniwebs

- Las miniwebs son de una sola pantalla, sin scroll. Una lista de enlaces **sí hace scroll**: es lo normal. Se cuida que la primera pantalla funcione sola: cabecera, redes y los primeros 4 o 5 enlaces.
- No hay pegatinas ni dibujos a mano: eso lo pone el usuario con una imagen de fondo.

## El editor

Un producto nuevo en el Nuevo perfil, con paneles como los de las miniwebs:

- **Cabecera:** nombre, profesión, foto, redes.
- **Enlaces:** la lista, con subir, bajar, quitar y añadir, igual que los grupos de la carta. Al pegar una dirección detecta la plataforma, con su icono y un título por defecto. Pegar el enlace de YouTube en vez de buscar el identificador. Tope de unos 20 enlaces.
- **Diseño:** elegir diseño y sus opciones.
- **Colores, tipografía y paletas:** se reutilizan los que ya hay.

## Qué se reutiliza

Paletas y tipografías, iconos de redes (`SocialIcons`), "Guardar como nueva", "Exportar para cliente" con su dirección corta, el QR, las copias en la tabla `ediciones` y, más adelante, el asistente (con un formato de datos fijo, como en las miniwebs: la IA solo rellena, no diseña).

## Orden de trabajo

1. El modelo de datos y el editor, con **el diseño de Vanessa como base**: su página pasa a ser datos editables.
2. El diseño **Lista** (el segundo).
3. Dos o tres diseños más, a partir de referencias de Jesús.
4. El editor de vídeos (pegar el enlace) y los tipos de enlace (miniatura, destacado, sección).
5. El asistente, que rellene la página a partir de los enlaces de la persona.
6. Más adelante, el panel para que el usuario lo edite (entra en el plan de datos por miniweb, `docs/plan-panel-miniweb.md`).

## Antes de invertir tiempo

La validación que hay es una sola persona (la prima de Jesús). Antes de dedicarle semanas, enseñar la página de Vanessa a cinco profesionales o creadores y ver si alguno quiere una. Cuesta una tarde.

Las miniwebs y las cartas siguen funcionando y son el escaparate: Enlaces crece al lado, no las sustituye.

## Riesgos

- Es el terreno de Linktree y Beacons, que son gratis y tienen equipos grandes. La ventaja de Jesús no son las funciones, sino que él lo diseña y lo monta a medida.
- El diseño es lo que más le cuesta a Jesús: por eso se parte de lo que ya hizo y de referencias suyas, y él valida en pantalla cada diseño.
- `Editor.jsx` conserva la parte de edición antigua que solo alcanza la página de Vanessa. Cuando Enlaces tenga su editor, decidir si esa parte se borra.

## Por decidir

- Si el usuario lo edita solo desde un panel, o lo hace siempre Jesús.
- El precio y el plan de Enlaces, y si va con el QR o sin él.
- Si los enlaces llevan estadísticas de clics (hoy no hay en ningún producto).
