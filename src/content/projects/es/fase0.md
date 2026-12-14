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
  - vite
  - zustand
  - tailwindcss
  - react-router
highlights:
  - "Los mensajes aparecen al instante mientras el servidor los confirma, y luego ocupan su sitio sin duplicados."
  - "El flujo completo funciona: registro, confirmación del correo, amigos y chat. En español e inglés, pensado sobre todo para móvil."
---

## Resumen

Fase0 es una app de chat que hice para entender cómo funciona de verdad la
mensajería en tiempo real. Creas una cuenta, añades amigos por su nombre de
usuario y chateas con ellos: los mensajes llegan por WebSocket, se pueden
editar, borrar o responder, y hay confirmación de lectura.

## Decisiones técnicas

### La sesión no es un booleano

El token guardado en `localStorage` solo demuestra que alguna vez hubo una
sesión, no que siga viva. Por eso el arranque entra en `pending` y espera a
que el servidor decida antes de pintar nada.

```ts
async function checkSession(session: string) {
  const result = await authVerifySession();

  if (result.success) {
    dispatch({ type: 'SET_AS_VALID', payload: { ...result.data, session } });
    return;
  }

  if (!result.error || result.error.status === 401) {
    localStorage.removeItem(SESSION_KEY);
    dispatch({ type: 'SET_AS_INVALID' });
    return;
  }

  if (result.error.status === 403) {
    dispatch({ type: 'SET_AS_PRE_VALID', payload: { session } });
  }
}
```

El 403 es el caso interesante: la cuenta existe, pero el correo aún no está
confirmado. Ese estado no entra en la app, solo puede completar la
confirmación.

### Cómo manejo el auth

Login, registro, confirmación de correo y arranque en frío pasan por la
misma verificación. Ninguno da la sesión por válida por su cuenta: todos
guardan el token recibido y vuelven a `pending`, para que el verificador de
arriba sea el único que decide. Cerrar sesión deshace el camino y también
pasa por `pending`.

El flujo de entrada evita preguntar si el usuario quiere iniciar sesión o
registrarse. Pide solo el email y deriva según exista o no en el servidor.

```tsx
async function onSubmit({ email }: ReceiveEmailFormValues) {
  setLoading(true);

  const result = await isEmailAvailable({ email });
  setEmail(email);
  setLoading(false);

  if (!result.success) {
    setError('email', { message: result.error.message });
    return;
  }

  if (!result.isAvailable) goToStep('login');
  else goToStep('register');
}
```

El email queda guardado en el flujo, así precarga el registro y sobrevive al
botón de volver. La recuperación de contraseña reutiliza un único componente
para sus tres pantallas —email, código y contraseña nueva—, y los errores se
presentan según el código HTTP: un 400 es formato inválido, un 422 es código
incorrecto.

### REST y el socket escriben lo mismo

Un mismo mensaje puede llegar por la paginación HTTP, por un evento en vivo
del socket o por el eco de tu propio envío. Sin una regla común, eso son
duplicados y pisadas constantes. La regla es fusionar por identidad, con la
última versión ganando:

```ts
function mergeMessages(
  existing: StoreMessage[],
  incoming: VisibleMessage[],
): StoreMessage[] {
  const byId = new Map(existing.map(message => [message._id, message]));

  for (const message of incoming) {
    byId.set(message._id, message);
  }

  return [...byId.values()];
}

function applyPage(chatId: string, page: VisibleMessage[]) {
  const chat = chats.get(chatId);
  if (!chat) return;

  chats.set(chatId, {
    ...chat,
    state: 'success',
    messages: mergeMessages(chat.messages, page),
  });
}
```

El orden lo lleva el propio array: el store guarda lo más reciente primero y
la vista lo invierte al renderizar. Da igual la vía por la que llegue un
cambio, siempre aterriza en el mismo sitio y una sola vez.

### Envío optimista con temp_id

Un chat que espera al servidor antes de pintar lo que escribiste se siente
roto. El mensaje aparece al instante con un id temporal y estado `SENDING`:
la burbuja muestra que aún no es real y no ofrece editarlo ni borrarlo para
todos.

Ese id temporal viaja al servidor como `temp_id`, y la confirmación puede
volver por la respuesta HTTP o por el evento del socket, en cualquier orden.

```ts
const optimistic = createOptimisticMessage({
  chatId: body.chatId,
  senderId: user._id,
  content: body.content,
  replyTo: body.replyTo,
});

addOptimisticMessage(body.chatId, optimistic);

const result = await createMessage({
  ...body,
  temp_id: optimistic._id,
});

if (result.success) {
  replaceOptimisticMessage(body.chatId, optimistic._id, result.data.message);
} else {
  removeMessage(body.chatId, optimistic._id);
}
```

Ambas rutas llaman a la misma acción: sustituye el temporal en su sitio, sin
mover el mensaje, y deduplica si la otra vía ya lo reemplazó. Si el envío
falla, el optimista se retira. Se pierde el mensaje, pero nunca queda en
pantalla un fantasma que el servidor jamás recibió.
