# RashtraLink AI Guide — Deployment Guide

This guide covers production deployment for **RashtraLink AI Guide** using:
- **Vercel** for the React frontend SPA
- **Render** for the Express Node.js backend
- **MongoDB Atlas** for hosted cloud database persistence

---

## 1. Prerequisites Checklist

1. A MongoDB Atlas cluster (free M0 tier or higher).
2. A GitHub repository containing the RashtraLink codebase.
3. A Vercel account linked to GitHub.
4. A Render account linked to GitHub.

---

## 2. Database Setup (MongoDB Atlas)

1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) or restrict to Render egress IPs.
3. Under **Database Access**, create a user with read/write privileges (e.g. `rashtralink_admin`).
4. Copy the connection string:
   `mongodb+srv://<username>:<password>@cluster0.mongodb.net/rashtralink?retryWrites=true&w=majority`

---

## 3. Backend Deployment (Render)

1. In Render, select **New > Web Service** and connect your GitHub repository.
2. Select **Root Directory** as blank (or repo root).
3. Configure build and start commands:
   - **Build Command**: `npm install && npm run build --workspace=server`
   - **Start Command**: `npm run start --workspace=server`
4. Set Environment Variables:
   | Key | Value | Description |
   |---|---|---|
   | `NODE_ENV` | `production` | Enables production optimizations |
   | `PORT` | `5000` | Port bound by server |
   | `MONGODB_URI` | `mongodb+srv://...` | Atlas connection URI |
   | `JWT_SECRET` | *(Random 32-char string)* | Signing secret for session tokens |
   | `JWT_EXPIRE` | `7d` | Token expiry duration |
   | `CLIENT_URL` | `https://your-app.vercel.app` | Allowed CORS origin |
   | `ADMIN_EMAIL` | `admin@rashtralink.edu.in` | Seeded admin email |
   | `ADMIN_PASSWORD` | *(Secure password)* | Seeded admin password |
   | `GEMINI_API_KEY` | *(Optional)* | Google AI Studio key |
5. Run Seed Script:
   Open the Render service **Shell** tab and run:
   ```bash
   npm run seed --workspace=server
   ```
   This seeds all 28 States and 8 Union Territories into Atlas.

---

## 4. Frontend Deployment (Vercel)

1. In Vercel, click **Add New > Project** and import the GitHub repository.
2. Configure settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `client` (or leave root with `vercel.json` included in repo)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Environment Variables:
   | Key | Value |
   |---|---|
   | `VITE_API_URL` | `https://your-render-service.onrender.com/api` |
4. Click **Deploy**. Vercel will build the SPA and route all requests through `vercel.json`.
