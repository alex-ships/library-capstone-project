# Library Capstone Project

A library management system for patrons and librarians, built with NestJS, Prisma, PostgreSQL and React.

## Features
- Catalog with live search and a genre filter
- Book detail pages
- Reading list, saved across reloads
- Registration and login with JWT
- Borrow request tracking with librarian approval and overdue fines
- Study space booking with conflict checking
- Admin routes protected by role
- Advanced feature: book reviews and ratings (1 to 5 stars, with average)

## Tech Stack
- **Backend:** NestJS, Prisma, PostgreSQL (Neon), JWT, bcrypt
- **Frontend:** React, Vite, React Router, Axios
- **Testing:** Jest

## Live URLs
- Frontend: https://library-capstone-project.vercel.app
- Backend API: https://library-capstone-api.onrender.com

## Setup
### Backend (`api/`)
```bash
cd api
npm install
cp .env.example .env   # then fill in DATABASE_URL and JWT_SECRET
npx prisma migrate dev
npm run start:dev
```

### Frontend (`client/`)
```bash
cd client
npm install
echo "VITE_API_URL=http://localhost:3000" > .env
npm run dev
```

## Screenshots

![Catalog](docs/catalog.png)

![Book detail](docs/book-detail.png)

![Reading list](docs/reading-list.png)
