# 🏠 Real Estate Management System — EstateElite

A full-stack real estate platform built with React, Node.js/Express, and MySQL.

## ✨ Features

- 🏠 **Property Listings** — Browse, search, and filter properties for sale or rent
- 🔍 **Advanced Search** — Filter by type, city, price range, bedrooms
- 🗺️ **Interactive Maps** — GPS-based property locations using OpenStreetMap
- 🎯 **Virtual Tours** — Embedded 3D virtual tours for each property
- 🔐 **User Authentication** — Register, login, save favorite properties
- 👨‍💼 **Admin Dashboard** — Manage listings, view stats, add/delete properties
- 🏦 **Loan Comparison** — Compare mortgage rates from top banks
- 📊 **Mortgage Calculator** — Estimate monthly payments in real time
- 🌆 **Cost of Living** — Compare living costs across NC cities

## 🗂️ Project Structure

```
real-estate/
├── backend/          # Node.js + Express API
│   ├── config/       # Database connection
│   ├── routes/       # API routes
│   ├── middleware/   # Auth middleware
│   ├── seed.sql      # Database schema + dummy data
│   └── server.js     # Entry point
└── frontend/         # React app
    └── src/
        ├── components/   # Reusable components
        ├── pages/        # Page components
        └── context/      # Auth context
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16+)
- MySQL (v8+)
- npm or yarn

---

### Step 1 — Set up the Database

1. Open MySQL Workbench or MySQL CLI
2. Run the seed file:
```sql
source /path/to/real-estate/backend/seed.sql
```

---

### Step 2 — Set up the Backend

```bash
cd backend
npm install
```

Create a `.env` file (copy from `.env.example`):
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=real_estate_db
JWT_SECRET=your_secret_key_here
PORT=5000
```

Start the server:
```bash
npm run dev
```

Backend runs at: `http://localhost:5000`

---

### Step 3 — Set up the Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🔑 Demo Login Credentials

| Role  | Email | Password |
|-------|-------|----------|
| Admin | admin@realestate.com | password |
| User  | john@example.com | password |

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MySQL 8 |
| Auth | JWT + bcryptjs |
| Maps | OpenStreetMap (embedded iframe) |
| Virtual Tours | Matterport (iframe embed) |
| Styling | Custom CSS with CSS Variables |

## 📡 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/properties | Get all properties (with filters) |
| GET | /api/properties/:id | Get single property |
| POST | /api/properties/:id/save | Save/unsave property |
| POST | /api/properties | Add property (admin) |
| DELETE | /api/properties/:id | Delete property (admin) |
| GET | /api/banks | Get all banks/loan info |
| GET | /api/cost-of-living | Get cost of living data |
| GET | /api/admin/stats | Get admin statistics |

## 🎯 GitHub Repository
[https://github.com/chakrichigurupati/LangQ](https://github.com/chakrichigurupati/real-estate-management)
