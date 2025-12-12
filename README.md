# PrimeTrade - Scalable Web App

A modern, scalable web application built with Next.js 14, TailwindCSS (v4), and SQLite (via Prisma), featuring robust authentication and a dashboard for managing trade notes.

## Live Demo
Check out the live application here: [https://prime-trade-phi.vercel.app/](https://prime-trade-phi.vercel.app/)

## Features

- **Authentication**: Secure Register/Login with JWT (HTTP-Only cookies) and Password Hashing (bcrypt).
- **Dashboard**: Protected route with Overview, Notes Management, and Profile Settings.
- **CRUD Operations**: Create, Read, Update, Delete "Trade Notes" with status (Draft, Published, Archived).
- **Search & Filter**: Server-side search and filtering for notes.
- **Responsive UI**: Premium dark-mode ready design using Tailwind CSS.
- **Backend**: API Routes in Next.js handling database operations and validation (Zod).

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS (v4).
- **Backend**: Next.js API Routes, Prisma ORM, SQLite.
- **Auth**: `jsonwebtoken`, `bcryptjs`, `jose` (Middleware).
- **Validation**: `zod`, `react-hook-form`.

## Getting Started

1.  **Clone the repository** (or download source).
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Setup Database**:
    ```bash
    npx prisma generate
    npx prisma db push
    ```
4.  **Run Development Server**:
    ```bash
    npm run dev
    ```
5.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/app/api`: Backend API routes (Auth, Notes, Profile).
- `src/app/(auth)`: Login/Register pages.
- `src/app/(dashboard)`: Protected dashboard pages.
- `src/components/ui`: Reusable UI components.
- `src/lib`: Utilities (Prisma, Auth, Helpers).
- `prisma/schema.prisma`: Database schema.

## Scalability Notes

- **Database**: Currently using SQLite for local development ease. To scale, update `provider` in `schema.prisma` to `postgresql` or `mysql` and provide a connection string.
- **Auth**: JWT is stateless. Session management can be moved to Redis for immediate revocation control if needed.
- **Deployment**: Ready for Vercel or any Node.js container host.
