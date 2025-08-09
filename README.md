# Job Board App (Full Stack) - Sample Project

This repository contains a simple full-stack Job Board application built with:
- Frontend: React.js + Bootstrap
- Backend: Node.js + Express + MongoDB (Mongoose)
- Structure: `client/` and `server/`

## Features
- List jobs (title, company, location, short description)
- Search/filter by keyword or location
- Apply form (name, email, resume URL)
- REST API for jobs and applications
- Admin-only routes to add/edit/delete jobs (simple header secret check)

## Quick Setup (local)
1. Clone or unzip the project.
2. Start MongoDB locally (or use a connection string) and copy `.env.example` to `.env` in `server/` and update `MONGO_URI` and `ADMIN_SECRET`.
3. Install server dependencies:
   ```
   cd server
   npm install
   npm run dev   # requires nodemon (dev)
   ```
4. Install client dependencies and start:
   ```
   cd client
   npm install
   npm start
   ```
5. Open http://localhost:3000 (React) — API expects http://localhost:5000

## API Endpoints
- GET /jobs - list jobs (supports query params `q` and `location`)
- POST /jobs - create a job (admin-only; send header `x-admin-secret: <ADMIN_SECRET>`)
- PUT /jobs/:id - update job (admin-only)
- DELETE /jobs/:id - delete job (admin-only)
- POST /apply/:jobId - submit application (body: `{ name, email, resumeUrl }`)

## Notes & Next Steps
- Authentication is minimal (admin secret header). For production use JWT-based auth.
- File upload for resume not implemented — currently accepts resume URL.
- You can seed jobs via POST /jobs or via MongoDB GUI.

