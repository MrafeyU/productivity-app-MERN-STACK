# Productivity Web App (MERN)

Pixel-accurate dashboard + full CRUD for tasks, calendar view, messaging, and profile.

## Quickstart

### 1) Server
```bash
cd server
cp .env.example .env
npm i
npm run dev
```

### 2) Client
```bash
cd client
npm i
npm run dev
```

Set `VITE_API_URL=http://localhost:5000/api` and `VITE_SOCKET_URL=http://localhost:5000` (optional) in a `.env` at `/client` if needed.

Login/Signup uses JWT. Tasks + Messages + Profile require auth.

## Pages
- Login / Signup
- Dashboard (stats, chart, goals donut, calendar, task list, reminders, meetings)
- Tasks (filters, add/edit/delete)
- Calendar (interactive, tasks by day)
- Messages (basic chat, optional realtime via socket.io)
- Settings/Profile (update profile + change password)

## Notes
- TailwindCSS for styling
- Vite + React Router
- MongoDB + Express REST API




