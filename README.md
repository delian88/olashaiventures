# Ola Shai Global Services Ltd — Separated React (Vite) Frontend & PHP Backend

Cloned and redesigned from `https://olashaiventures.netlify.app/` with all original branding, logo, layout, content, and images, architected with a cleanly separated **React + Vite** frontend and **PHP 8** REST API backend.

## Project Structure

```text
olashaiventures/
├── frontend/                  # React + Vite SPA
│   ├── public/img/            # Cloned logo and website images
│   ├── src/
│   │   ├── components/        # Topbar, Navbar, Footer, Modals, Sections
│   │   ├── data/              # Fallback site data
│   │   ├── pages/             # HomePage, AboutPage, ServicesPage, ContactPage
│   │   ├── services/          # API client (api.js)
│   │   └── styles/            # theme.css (#FF5E14 / #02245B palette)
│   └── vite.config.js         # Proxies /api to http://localhost:8000
└── backend/                   # Standalone PHP 8 REST API
    ├── public/
    │   ├── index.php          # Front controller & API router
    │   └── .htaccess          # Apache rewrite rules
    ├── src/                   # Cors, Response, Validator, Storage, SiteData
    └── storage/               # JSON persistence for contacts, quotes, newsletter
```

## Running Locally

### 1. Start the PHP Backend (Port 8000)

```powershell
cd backend
php -S localhost:8000 -t public
```

Available endpoints:
- `GET /api/health`
- `GET /api/site-data`
- `GET /api/services`
- `GET /api/projects`
- `GET /api/team`
- `GET /api/testimonials`
- `POST /api/contact`
- `POST /api/quote`
- `POST /api/newsletter`

### 2. Start the React + Vite Frontend (Port 5173)

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Requests to `/api/*` are automatically proxied to `http://localhost:8000`.
When deploying frontend and backend to separate domains, set `VITE_API_BASE_URL` in `frontend/.env` and `ALLOWED_ORIGINS` in the PHP backend environment.
