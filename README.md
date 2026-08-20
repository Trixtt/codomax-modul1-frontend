# BlogApp

A full-stack blogging platform built with React 19, Express 5, and MongoDB Atlas. Write, edit, and share blog posts with a clean, Apple-inspired minimalist design.

## Features

- **Authentication** - Register/login with JWT tokens and bcrypt password hashing
- **Block Editor** - Create rich posts with text and image blocks, reorder with drag controls
- **Image Upload** - Client-side compression (Canvas API), drag & drop, 5 MB limit
- **Blog Feed** - Category filtering, keyword search, featured post highlight
- **Blog Detail** - Cover image display, block content rendering, like/unlike, threaded comments
- **Dashboard** - Card/list view toggle, edit/delete own posts with confirmation
- **Responsive Design** - Mobile-first layout with hamburger menu and slide-out panel
- **Skeleton Loading** - Shimmer placeholders on all data-fetching pages
- **Toast Notifications** - Non-intrusive success/error/info alerts
- **Security** - Helmet headers, CORS config, JWT auth middleware, input validation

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

1. Push code to GitHub
2. Create a new **Web Service** on [Render](https://render.com)
3. Connect your GitHub repo
4. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
5. Add environment variables in Render dashboard:
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - A strong random string
   - `NODE_ENV` - `production`
   - `CORS_ORIGIN` - Your Render service URL (e.g., `https://your-app.onrender.com`)
6. Deploy

## License

MIT
