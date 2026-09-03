---
title: 'How I Structure Full-Stack Projects in 2024'
description: 'A practical monorepo setup with Next.js, tRPC, and Prisma.'
pubDate: 2024-04-22
category: 'DEVELOPER EXPERIENCE'
---

A practical monorepo setup with Next.js, tRPC, and Prisma. This is the structure I keep coming back to for product work: apps, packages, and a shared database layer.

Keep the app thin. Put domain logic in packages. Let Prisma own the schema, and let tRPC carry types from the server to the client.
