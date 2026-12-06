# Contributions

## Alex Mumina (alex-ships): solo developer

Built the whole project alone:
- Backend (NestJS, Prisma, PostgreSQL): auth with JWT and bcrypt, book and genre CRUD with validation, search and pagination, borrow request lifecycle with librarian approval and overdue fines, space booking with conflict checking, role-protected admin routes, and book reviews and ratings (advanced feature).
- Frontend (React, Vite): catalog with live search and genre filter, book detail, reading list saved in localStorage, login and register, protected booking route.
- Testing: Jest unit tests for the fine calculator and borrow request service, and an e2e test setup.
- Deployment: backend on Render, frontend on Vercel, with a rewrite rule for client-side routes.