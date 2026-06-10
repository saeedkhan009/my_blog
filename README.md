# BlogDRF — Full-Stack Blog with Django + React + Tailwind

A complete blog platform with JWT auth, CRUD posts, comments, likes, and a dashboard.

---

## Tech Stack

**Backend:** Django 4 · DRF · SimpleJWT · CORS Headers · SQLite
**Frontend:** React 18 · Vite · Tailwind CSS v3 · Axios · React Router v6

---

## Features

- JWT Authentication (register / login / auto-refresh)
- Create, edit, delete blog posts
- Post status: Draft / Published
- Categories & Tags filtering
- Like / Unlike posts
- Comment on posts
- Author dashboard with stats
- Seeded demo data

---

## Setup

### Backend

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py seed          # Creates demo users + posts
python manage.py runserver     # http://localhost:8000
```

**Demo accounts:**
- `alice@example.com` / `password123`
- `bob@example.com` / `password123`

### Frontend

```bash
cd frontend
npm install
npm run dev    # http://localhost:5173
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register/ | Register |
| POST | /api/auth/login/ | Login (JWT) |
| POST | /api/auth/token/refresh/ | Refresh token |
| GET  | /api/auth/profile/ | My profile |
| GET  | /api/posts/ | List posts |
| POST | /api/posts/ | Create post |
| GET  | /api/posts/{slug}/ | Post detail |
| PATCH | /api/posts/{slug}/ | Edit post |
| DELETE | /api/posts/{slug}/ | Delete post |
| GET  | /api/posts/my/ | My posts |
| POST | /api/posts/{slug}/like/ | Toggle like |
| GET/POST | /api/posts/{slug}/comments/ | Comments |
| GET  | /api/categories/ | Categories |
| GET  | /api/tags/ | Tags |

---

## Project Structure

```
blog_project/
├── backend/
│   ├── blog/              # Posts, Comments, Likes, Categories, Tags
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── management/commands/seed.py
│   ├── users/             # Custom User model + JWT auth
│   └── backend/           # Django settings & urls
└── frontend/
    └── src/
        ├── context/AuthContext.jsx
        ├── lib/axios.js
        ├── pages/
        │   ├── HomePage.jsx
        │   ├── PostDetailPage.jsx
        │   ├── PostFormPage.jsx      (create + edit)
        │   ├── DashboardPage.jsx
        │   ├── LoginPage.jsx
        │   └── RegisterPage.jsx
        └── components/
            ├── layout/  (Navbar, Footer, Layout)
            └── blog/    (PostCard, Pagination)
```
