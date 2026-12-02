# LeafCare

A mobile-first plant disease detection web application built as a monorepo with `client/` (React + Vite + Tailwind CSS) and `server/` (Node.js + Express).

## Project Structure

```text
LeafCare/
├── client/          # React + Vite + Tailwind CSS frontend
├── server/          # Node.js + Express backend
├── design/          # Google Stitch HTML exports, screenshots, and design tokens
├── .env.example     # Example environment variables
└── package.json     # Root monorepo scripts
```

## Prerequisites

- **Node.js** v20+ (tested on v24)
- **npm** v10+

## Setup

1. **Copy environment variables:**
   ```bash
   cp .env.example .env
   ```

2. **Install dependencies (root, client, and server):**
   ```bash
   npm run install:all
   ```

3. **Start both dev servers:**
   ```bash
   npm run dev
   ```
   - Client runs on `http://localhost:5173`
   - Server runs on `http://localhost:5000`

   You can also run them individually:
   ```bash
   npm run dev:client
   npm run dev:server
   ```
