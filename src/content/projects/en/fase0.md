---
name: "Fase0"
description: "A real-time chat app with accounts, friends and profiles. I built it to understand how messages can arrive instantly, get confirmed and stay in order without ever duplicating."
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
  - "Messages appear instantly while the server confirms them, then swap into place with no duplicates."
  - "Code organised by feature — auth, chats, friends, messages — instead of one big folder of components."
  - "The whole flow works: sign up, confirm your email, add friends, chat. In English and Spanish, mostly designed for mobile."
---

## Overview

Fase0 is a chat app I built to learn how real-time messaging actually works
under the hood. You create an account, add friends by username, and chat with
them — messages arrive over a WebSocket, and you can edit, delete or reply to
them, with read receipts included.

## Technical decisions

I used React 19 with Vite and TypeScript, and split the code by feature:
`auth`, `chats`, `messages`, `friends`, `users` and `media`, each with its own
hooks, services and types. Sharing nothing between features got messy fast, so
common UI and utilities live in a `shared/` folder.

State sits in Zustand stores. Messages are kept per chat in a `Map`, which
makes it easier to merge paginated REST responses with live socket events.
Forms use React Hook Form with Zod, and the interface is translated with
i18next (English and Spanish, one namespace per feature).

## Challenges solved

The tricky part wasn't connecting the socket — it was keeping everything
consistent when messages come from two places at once. I merge by `_id` and
deduplicate on insert, and when you send a message it shows up immediately
with a temporary id; when the server echoes it back, that entry is replaced
by the real one.

Loading older messages at the top without the view jumping was another one.
I save the scroll position before fetching a page and put it back afterwards.
Read receipts were firing one request per message, so now they're debounced
and sent in batches, with a few retries if the request fails.

## What I learned

That in a chat app, the socket is the easy part. Staying consistent is the
work. I also learned how much little things matter: skeletons while loading,
empty states, keeping your scroll position. That's most of what you notice
when an app feels finished.

## Next steps

Tests. There aren't any yet, and the pieces I'd most want covered are the
optimistic-message logic and the auth flows.
