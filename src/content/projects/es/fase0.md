---
name: "Fase0"
description: "Una app de chat en tiempo real con cuentas, amigos y perfiles. La hice para entender cómo los mensajes llegan al instante, se confirman y se mantienen en orden sin duplicarse."
status: completed
featured: true
links:
  repo: https://github.com/drlncode/Fase0
  url: https://fase0.drlncode.dev
technologies:
  - react
  - socket.io
  - typescript
  - tailwindcss
highlights:
  - "Los mensajes aparecen al instante mientras el servidor los confirma, y luego ocupan su sitio sin duplicados."
  - "El código está organizado por funcionalidad —auth, chats, amigos, mensajes— en vez de una carpeta enorme de componentes."
  - "El flujo completo funciona: registro, confirmación del correo, amigos y chat. En español e inglés, pensado sobre todo para móvil."
---

## Resumen

Fase0 es una app de chat que hice para entender cómo funciona de verdad la
mensajería en tiempo real. Creas una cuenta, añades amigos por su nombre de
usuario y chateas con ellos: los mensajes llegan por WebSocket, se pueden
editar, borrar o responder, y hay confirmación de lectura.

## Decisiones técnicas

Usé React 19 con Vite y TypeScript, y repartí el código por funcionalidad:
`auth`, `chats`, `messages`, `friends`, `users` y `media`, cada una con sus
hooks, servicios y tipos. Compartir todo entre features se volvió un lío
enseguida, así que lo común quedó en una carpeta `shared/`.

El estado va en stores de Zustand. Los mensajes se guardan por chat en un
`Map`, lo que facilita mezclar las respuestas paginadas de la API con los
eventos del socket. Los formularios usan React Hook Form con Zod, y la
interfaz está traducida con i18next (español e inglés, un namespace por
funcionalidad).

## Problemas resueltos

Lo difícil no fue conectar el socket, sino que todo cuadre cuando los mensajes
llegan por dos sitios a la vez. Uno por `_id` y sin duplicar al insertar, y
cuando envías un mensaje se muestra al momento con un id temporal; al llegar
su versión confirmada, ocupa ese sitio.

Cargar mensajes antiguos arriba sin que la vista saltara fue otro. Guardo la
posición del scroll antes de pedir la página y la restauro después. Y las
confirmaciones de lectura hacían una petición por mensaje, así que ahora se
agrupan en lotes con una pequeña espera, y se reintentan si fallan.

## Qué aprendí

Que en un chat el socket es la parte fácil. Lo que cuesta es que todo se
mantenga consistente. Y que se nota mucho lo pequeño: los skeletons al cargar,
los estados vacíos, no perder el sitio cuando haces scroll. Eso es gran parte
de que una app se sienta terminada.

## Siguientes pasos

Tests. Todavía no hay ninguno, y lo que más me gustaría cubrir es la lógica de
los mensajes optimistas y los flujos de autenticación.
