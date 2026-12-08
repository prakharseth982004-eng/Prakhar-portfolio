# Personal Portfolio Website (Full Stack)

Thiranex Task 1: a full-stack personal portfolio to showcase projects and skills.

## Tech stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)
- Deployment: Render / Heroku-style host + MongoDB Atlas

## Features
- Responsive design (web + mobile)
- Projects loaded dynamically from MongoDB through `GET /api/projects`
- Contact form saved to MongoDB through `POST /api/contact`
- Typing animation, smooth scroll, mobile menu

## Run locally
1. Install Node.js and MongoDB (or use a free MongoDB Atlas cluster).
2. In this folder:
   ```
   npm install
   copy .env.example .env      (Windows)   |   cp .env.example .env   (Mac/Linux)
   npm start
   ```
3. Open http://localhost:3000

Projects are seeded automatically on first run (see `seed.js`). Add your GitHub / live links there, or directly in MongoDB.

## Deploy (Render, free)
1. Create a free MongoDB Atlas cluster, add a database user, allow access from anywhere (0.0.0.0/0), and copy the connection string.
2. Push this folder to a GitHub repo.
3. On render.com: New > Web Service > connect the repo.
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment variable: `MONGO_URI` = your Atlas connection string
4. Deploy, then submit the live URL and GitHub link on the Thiranex portal.

## API
| Method | Route | Description |
|---|---|---|
| GET | /api/projects | List projects |
| POST | /api/contact | Save a contact message |
| GET | /api/health | Health check |
