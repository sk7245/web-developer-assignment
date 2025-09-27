# Web Developer Assignment 2025

This is my completed Next.js + Prisma blog project.

## Features
- Blog homepage with search + filter
- Dynamic post pages
- Admin panel to create new posts
- PostgreSQL database (via Docker + Prisma)

## How to run
1. Clone the repo
2. Run `npm install`
3. Start database with `docker-compose up -d`
4. Run migrations with `npx prisma migrate dev`
5. Seed posts: `npm run seed`
6. Start app: `npm run dev` → http://localhost:3000

## Screenshots

### Homepage
![Homepage](./public/screenshots/home.png)

### Single Post
![Post](./public/screenshots/post.png)

### Admin Panel
![Admin](./public/screenshots/admin.png)
