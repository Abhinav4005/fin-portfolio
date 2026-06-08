# Financial Portfolio Dashboard

A secure, high-performance financial web application built with **Next.js** and styled using **Tailwind CSS**. This application demonstrates proper alignment of rendering strategies (SSR, CSR, ISR) alongside robust auth handling, middleware-based route protection, and observability logs.

---

## Key Features

1. **Secure Session Authentication**: Dual-layer input validation (client + server), HTTP-only cookies, and session expiry check.
2. **Server-Side Rendered (SSR) Dashboard**: Fetches current holdings dynamically on every page load from `/api/portfolio`.
3. **Client-Side Rendered (CSR) Live Ticker via WebSocket**: Receives server-pushed price ticks over Socket.IO, dynamically recalculating total returns, value, and logging price actions. Falls back to polling if WebSocket is unavailable.
4. **Incremental Static Regeneration (ISR) News Feed**: Fetches market updates statically and regenerates in the background at most once every 30 seconds (`revalidate: 30`).
5. **Interactive UI Accents**: Dark mode/glassmorphism theme, green/red flash indicators on ticking assets, and log feeds.

---

## Instructions to Run Locally

### 1. Prerequisites
Ensure you have Node.js (v18.x or v20.x+) and npm installed on your machine.

### 2. Install Dependencies
In the root directory, install the project dependencies:
```bash
npm install
```

### 3. Setup Environment Variables
Copy `.env.example` to `.env.local` and verify the values:
```bash
cp .env.example .env.local
```

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | Base URL for server-side API fetch (dashboard SSR) | `http://localhost:3000` |
| `AUTH_EMAIL` | Demo login email | `test@finapp.com` |
| `AUTH_PASSWORD` | Demo login password | `123456` |
| `TOKEN_EXPIRY_HOURS` | Session token lifetime in hours | `1` |

### 4. Start Development Server
Run the local Next.js dev server (with Socket.IO):
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build & Start
To test the production build, static generation, and optimized routes:
```bash
npm run build
npm start
```

### 6. Demo Credentials
Use these credentials on the `/login` screen:
- **Email**: `test@finapp.com`
- **Password**: `123456`

---

## Architectural Decisions

### Project Directory Structure
```text
src/
├── app/
│   ├── (auth)/
│   │   └── login/               # Public login page
│   ├── (protected)/
│   │   ├── dashboard/           # SSR dashboard page + skeleton loader
│   │   ├── news/                # ISR news page + skeleton loader
│   │   └── layout.tsx           # Server layout — reads cookie, passes email to Navbar
│   ├── api/
│   │   ├── login/               # Server-side credential validation & cookie set
│   │   ├── logout/              # Clears HTTP-only cookie, 302 redirect to /login
│   │   ├── news/                # Auth-guarded news JSON feed
│   │   ├── portfolio/           # Auth-guarded portfolio JSON feed
│   │   └── user/                # Returns email from cookie for Navbar fallback
│   ├── globals.css              # Tailwind configuration, skeleton & animation styles
│   ├── layout.tsx               # Root layout & Geist typography
│   └── page.tsx                 # Root redirect to /dashboard
├── components/
│   ├── DashboardContainer.tsx   # CSR real-time state coordinator
│   ├── IsrTimestamp.tsx         # Client component — formats server-stamped ISR time
│   ├── LivePriceWidget.tsx      # Live stock tick scrolling feed
│   ├── LoginForm.tsx            # Stateful auth form with client validation
│   ├── Navbar.tsx               # Session-aware nav — email from SSR prop, API fallback
│   ├── NewsFilter.tsx           # Client search, category filter & pagination
│   ├── NewsList.tsx             # Pure news article card grid
│   └── PortfolioTable.tsx       # Holdings table with live price flash cues
├── lib/
│   ├── auth.ts                  # Credential validation (env-configurable)
│   ├── logger.ts                # Structured [INFO]/[ERROR] console logger
│   ├── priceEngine.ts           # Shared random-walk price tick logic (server + fallback)
│   └── token.ts                 # Base64 token encode/decode + expiry check
├── middleware.ts                # Edge-compatible auth route guard
server.ts                        # Custom Node.js HTTP server with Socket.IO
├── services/
│   ├── news.service.ts          # News data layer + category extractor
│   └── portfolio.services.ts   # Portfolio data layer + summary calculator
└── types/
    ├── auth.ts                  # LoginRequest, TokenPayload, LoginResponse
    ├── news.ts                  # NewsArticle
    └── portfolio.ts             # PortfolioItem, PortfolioSummary
```

## Deployment Note

The application uses Socket.IO through a custom Node.js server (`server.ts`) for real-time portfolio updates during local development.

When deployed to serverless platforms such as Vercel, persistent WebSocket servers are not supported in the same way as traditional Node.js environments. Therefore, the application automatically falls back to client-side polling when a socket connection cannot be established.

For a production-grade deployment, the Socket.IO server can be hosted separately (e.g., Railway, Render, EC2) while the Next.js application remains deployed on Vercel.