# SMM Panel Pro — Full-Stack Social Media Marketing Platform

This is a premium, modern, glassmorphism-styled Social Media Marketing (SMM) Panel website. It allows resellers to sell promotional services (followers, views, likes) for platforms like Facebook, TikTok, YouTube, and Instagram.

## Tech Stack
- **Frontend:** Next.js (React) + Tailwind CSS (Lucide Icons, Glassmorphic Panels)
- **Backend:** FastAPI (Python 3.10) + SQLAlchemy ORM (pydantic validations, JWT auth)
- **Database:** PostgreSQL 15 Database container
- **Reverse Proxy:** Nginx proxy configuration for production routing

---

## Folder Structure
```text
smm-panel-fullstack/
├── docker-compose.yml
├── nginx.conf
├── README.md
│
├── backend/
│   ├── Dockerfile
│   ├── main.py
│   ├── config.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── auth.py
│   └── routes/ (users, orders, services, payments, tickets)
│
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── tailwind.config.js
    ├── src/
        ├── app/ (layout, landing page, login, register, dashboards)
        └── components/ (Sidebar, stats cards, custom tables)
```

---

## Local Development & Setup Instructions

### Prerequisites
1. Install [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/).
2. Alternatively, ensure Python 3.10+ and Node.js 18+ are installed for manual setups.

### Running with Docker Compose (Recommended)
From this directory, run:
```bash
docker compose up --build
```
This builds and starts all containerized services:
- **PostgreSQL Database:** Running on port `5432`
- **FastAPI REST Server:** Running on port `8000` (Docs available at `http://localhost:8000/docs`)
- **Next.js Frontend Client:** Running on port `3000` (Interface available at `http://localhost:3000`)

---

## Main Admin Initialization
1. Register a new user account through the Register portal (`http://localhost:3000/register`).
2. The **very first** registered user is automatically assigned the `admin` role with a pre-configured wallet balance of `$100.00` to allow catalog management and wholesale sync tests.
3. Use the **Sync Wholesale API** button on the Services Admin panel to import/seed mock services from `smmlarge.com`.
