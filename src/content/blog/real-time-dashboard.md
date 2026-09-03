---
title: 'Building a Real-time Dashboard with Next.js, Socket.IO, and Prisma'
description: 'A deep dive into building a real-time analytics dashboard. We cover Next.js App Router, Socket.IO for live updates, and Prisma for type-safe database access.'
pubDate: 2024-05-18
category: 'WEB DEVELOPMENT'
featured: true
---

Real-time collaboration has become a core feature in modern web applications. Whether it's a document editor, a whiteboard, or a code editor, users expect to see changes from other users instantly. In this post, I'll walk you through how I built a real-time collaborative editor using Next.js, Socket.IO, and Yjs — a CRDT-based library that handles conflict resolution automatically.

## Why These Tools?

Choosing the right stack for real-time collaboration is critical. After evaluating several options, I settled on this combination because each tool solves a specific problem elegantly:

- **Next.js** — Full-stack React framework with App Router, server components, and built-in API routes. It handles both the frontend and the backend in one codebase.
- **Socket.IO** — Battle-tested WebSocket library with automatic reconnection, room support, and fallback to long-polling. It abstracts away the complexity of raw WebSockets.
- **Yjs** — A CRDT (Conflict-free Replicated Data Type) library that handles concurrent edits without conflicts. It's the same technology used by Notion and Figma under the hood.

## The Real-time Sync Flow

The sync flow works like this: when a user makes an edit, Yjs encodes the change as a binary update. This update is sent to the Socket.IO server, which broadcasts it to all other clients in the same document room. Each client applies the update to their local Yjs document, which automatically merges it with any concurrent changes. The result is a consistent document state across all clients, even in the presence of network delays or concurrent edits.

The beauty of CRDTs is that you don't need a central authority to resolve conflicts. Each client can apply updates in any order and still arrive at the same final state. This makes the system highly resilient to network partitions and offline scenarios.

## Setting Up the Server

The server is a simple Node.js application that uses Socket.IO to handle WebSocket connections. Here's the core of the server setup:

```js
import { Server } from "socket.io";
const io = new Server(server);
io.on("connection", (socket) => {
  socket.on("doc:update", (update) => {
    socket.broadcast.emit("doc:update", update);
  });
});
```
