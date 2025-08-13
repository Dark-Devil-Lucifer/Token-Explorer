# Token UI — Rust (Axum 0.7) + React (Vite)

A simple, working token demo:

- Rust backend exposes REST API: mint, transfer, balances, stats
- React frontend calls the API
- CORS enabled for local dev
- No DFX / ICP required

## Prerequisites
- Rust + Cargo: https://rustup.rs
- Node.js 18+ and npm

## Run (local dev)

### Backend
```bash
cd backend
cargo run
# ➜ http://127.0.0.1:4000
```

(Optionally) set an admin key:
```bash
# in another terminal before running cargo:
export ADMIN_KEY=mysecret
# then provide this 'mysecret' in the frontend Mint form
```

### Frontend
```bash
cd frontend
npm install
# copy .env.example to .env if you want to override API base
cp .env.example .env
npm run dev
# ➜ visit the printed Vite URL (usually http://127.0.0.1:5173)
```

## API quick test
```bash
curl http://127.0.0.1:4000/api/health
curl http://127.0.0.1:4000/api/stats
curl http://127.0.0.1:4000/api/balance/alice
curl -X POST http://127.0.0.1:4000/api/mint -H "content-type: application/json" -d '{"to":"alice","amount":10}'
curl -X POST http://127.0.0.1:4000/api/transfer -H "content-type: application/json" -d '{"from":"alice","to":"bob","amount":5}'
```

## Build for production
Frontend:
```bash
cd frontend
npm run build
# outputs dist/
```

Backend: build release binary
```bash
cd backend
cargo build --release
```

## Deploy ideas
- **Backend**: Railway, Render, Fly.io, or any VPS (open port 4000)
- **Frontend**: GitHub Pages / Netlify / Vercel (set VITE_API_BASE to your backend URL)

## Project structure
```
token-ui-rust-react/
  backend/       # Rust (Axum 0.7) API
  frontend/      # React (Vite) client
```
