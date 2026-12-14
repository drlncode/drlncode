---
name: "Fase0"
description: "A chat app with live messaging, accounts, friends and profiles. I built it to understand how messages can arrive instantly, get confirmed and stay in order without ever duplicating."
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
  - "Messages appear instantly while the server confirms them, then swap into place with no duplicates."
  - "The whole flow works: sign up, confirm your email, add friends, chat. In English and Spanish, mostly designed for mobile."
---

## Overview

Fase0 is a chat app I built to learn how messaging in real time actually works
under the hood. You create an account, add friends by username, and chat with
them. Messages arrive over a WebSocket, and you can edit, delete or reply to
them, with read receipts included.

## Technical decisions

### A session is not a boolean

A stored token only proves a session existed once, not that it is still
alive. So startup enters `pending` and waits for the server to decide before
rendering anything.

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

The 403 is the interesting case: the account exists, but the email is not
confirmed yet. That state never enters the app, it can only complete the
confirmation.

### How I handle auth

Login, registration, email confirmation and cold start all go through the same
verification. None of them marks the session as valid on its own: they all
store the received token and go back to `pending`, so the check above is the
only one that decides. Signing out undoes that path and also goes through
`pending`.

The entry flow avoids asking whether the user wants to sign in or sign up.
It asks for the email only and branches based on whether it exists on the
server.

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

The email stays in the flow state, so it prefills the registration form and survives going
back. Password recovery reuses a single component for its three screens:
email, code and new password. And errors are shown by HTTP status: a 400 is
an invalid format, a 422 is an invalid code.

### REST and the socket write the same thing

The same message can arrive through HTTP pagination, a live socket event or
the echo of your own send. Without a common rule, that means duplicates and
constant overwrites. The rule is to merge by identity, latest version wins:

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

The array itself carries the order: the store keeps the newest first and the
view reverses it when rendering. No matter which path a change arrives
through, it always lands in the same place, exactly once.

### Optimistic sending with temp_id

A chat that waits for the server before showing what you typed feels broken.
The message appears instantly with a temporary id and a `SENDING` status:
the bubble shows it is not real yet and offers neither editing nor deleting
it for everyone.

That temporary id travels to the server as `temp_id`, and the confirmation
can come back through the HTTP response or through the socket event, in
either order.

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

Both paths call the same action: it replaces the temporary message in place,
without moving it, and deduplicates if the other path already replaced it.
If the send fails, the optimistic message is removed. The message is lost,
but a ghost message the server never received never stays on screen.
