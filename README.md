# BlogApp

A full-stack blogging platform built with React 19, Express 5, and MongoDB Atlas. Write, edit, and share blog posts with a clean, Apple-inspired minimalist design.

## Features

- **Authentication** - Register/login with JWT tokens and bcrypt password hashing
- **Block Editor** - Create rich posts with text and image blocks, reorder with move controls
- **Rich Text Formatting** - Per-block WYSIWYG toolbar: bold/italic/underline/strikethrough, H2/H3 headings, font family & size, 4 text alignments, ordered/unordered lists, clear formatting — sanitized on input and render (XSS-safe, zero dependencies)
- **Image Upload** - Client-side compression (Canvas API), drag & drop, 5 MB limit
- **Blog Feed** - Category filtering, keyword search, featured post highlight (most-liked of the latest), "See All" inline expansion
- **Blog Detail** - Cover image display, block content rendering, like/unlike, threaded comments
- **Dashboard** - Card/list view toggle, edit/delete own posts with confirmation
- **Responsive Design** - Mobile-first layout with hamburger menu and slide-out panel
- **Skeleton Loading** - Shimmer placeholders on all data-fetching pages
- **Toast Notifications** - Non-intrusive success/error/info alerts
- **Security** - Helmet headers, CORS config, JWT auth middleware, HTML whitelist sanitizer, input validation

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, React Router v7, Tailwind CSS v4, Vite 8 |
| Backend | Express 5, Mongoose 9, Multer 2 |
| Database | MongoDB Atlas |
| Auth | JWT (7-day expiry), bcryptjs |
| Hosting | Render (single service) |

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### Installation

```bash
git clone <repo-url>
cd blog-app
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/blogapp?retryWrites=true&w=majority
JWT_SECRET=<generate_a_strong_random_string>
```

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Yes | MongoDB connection string (Atlas SRV or local) |
| `JWT_SECRET` | Yes | Secret used to sign auth tokens |
| `PORT` | No | Server port (default `3001`) |
| `NODE_ENV` | No | Set to `production` to serve the built frontend |
| `CORS_ORIGIN` | No | Allowed origin for cross-origin API calls |
| `DNS_SERVERS` | No | Comma-separated DNS servers (e.g. `1.1.1.1,8.8.8.8`) — useful on networks where SRV lookups fail |

### Seed Database

```bash
npm run seed
```

This creates 6 sample blog posts across 5 categories with comments and likes.

### Development

```bash
npm run dev        # Start Vite dev server (port 5173)
npm run server     # Start Express API (port 3001)
```

The Vite dev server proxies `/api` and `/uploads` to the Express server automatically.

### Production Build

```bash
npm run build      # Build React frontend
npm start          # Start Express server (serves frontend + API)
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Sign in |
| GET | `/api/blogs` | No | List all blogs |
| GET | `/api/blogs/:id` | No | Get blog detail |
| POST | `/api/blogs` | Yes | Create blog |
| PUT | `/api/blogs/:id` | Yes | Update blog (owner only) |
| DELETE | `/api/blogs/:id` | Yes | Delete blog (owner only) |
| POST | `/api/blogs/:id/like` | Yes | Toggle like |
| GET | `/api/blogs/:id/comments` | No | List comments |
| POST | `/api/blogs/:id/comments` | Yes | Add comment |
| DELETE | `/api/blogs/:id/comments/:commentId` | Yes | Delete comment (owner only) |
| POST | `/api/upload` | Yes | Upload image (JPEG/PNG/GIF/WebP, max 5 MB) |
| GET | `/api/health` | No | Health check |

## Project Structure

```
blog-app/
├── public/              Static assets (favicon, uploads, sitemap, manifest)
├── server/
│   ├── config/db.cjs    MongoDB connection
│   ├── middleware/       JWT auth middleware
│   ├── models/          Mongoose schemas (User, Blog, Comment)
│   ├── routes/          Express route handlers
│   ├── seed.cjs         Database seeder
│   └── index.cjs        Express app entry point
├── src/
│   ├── components/      Reusable UI components
│   ├── context/         Auth context provider
│   ├── data/            Static category list
│   ├── hooks/           Custom hooks
│   ├── lib/             Toast pub-sub utility
│   ├── pages/           Route-level page components
│   └── index.css        Global styles + design tokens
├── index.html           HTML entry point
├── vite.config.js       Vite configuration
└── package.json
```

## Deployment (Render)

The repo ships with a [`render.yaml`](render.yaml) Blueprint, so deploying takes a few clicks.

### Prerequisite: MongoDB Atlas Network Access

Render's free tier uses dynamic outbound IPs, so Atlas must accept connections from anywhere:

1. Open your cluster in MongoDB Atlas → **Network Access**
2. **Add IP Address** → **Allow access from anywhere** (`0.0.0.0/0`)

### Option A — Blueprint (recommended)

1. Push this repo to GitHub
2. On [Render](https://dashboard.render.com): **New +** → **Blueprint** → select the repo
3. Render reads `render.yaml` automatically (build & start commands included)
4. Fill in `MONGODB_URI` when prompted (`JWT_SECRET` is auto-generated)
5. Click **Apply** and wait for the build (~3–5 minutes)

### Option B — Manual Web Service

1. **New +** → **Web Service** → connect the repo
2. **Build Command:** `npm install --include=dev && npm run build`
3. **Start Command:** `npm start`
4. Environment variables:
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - A strong random string
   - `NODE_ENV` - `production`
   - `CORS_ORIGIN` - Your Render service URL, e.g. `https://your-app.onrender.com` (only needed for cross-origin setups; same-origin serving works without it)
5. Deploy

### Free tier notes

- The service sleeps after ~15 minutes idle; the first request afterwards takes 30–60s (cold start)
- Disk is ephemeral: uploaded images are lost on redeploy/restart. For persistent media, integrate a CDN storage such as Cloudinary

## License

MIT
