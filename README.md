# 🎯 CareerGuru Pakistan

> **Your Career, Your Future** — AI-powered career guidance platform for Pakistani students and professionals.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Prisma](https://img.shields.io/badge/Prisma-6-blue)
![Tailwind](https://img.shields.io/badge/TailwindCSS-4-06B6D4)

## ✨ Features

- **🧠 AI Career Quiz** — 15 questions with weighted scoring algorithm
- **📊 Career Paths** — 15+ careers with Pakistan-specific roadmaps & salaries
- **💼 Job Board** — Search & filter jobs from top Pakistani companies
- **🎓 Mentorship** — Connect with industry experts via WhatsApp/Email
- **📈 Dashboard** — Track quiz results and career recommendations
- **🔐 Authentication** — JWT-based auth with bcrypt password hashing
- **🎨 Modern UI** — Glassmorphism design with framer-motion animations

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Community Server installed and running locally
- MongoDB Compass (optional, for visualization)

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Ensure MongoDB is running on localhost:27017

# 3. Generate Prisma client
npx prisma generate

# 4. Push schema to MongoDB
npx prisma db push

# 5. Seed the database
node prisma/seed.mjs

# 6. Start development server
npm run dev
```

## 📁 Project Structure

```
careerguru-pakistan/
├── app/
│   ├── api/
│   │   ├── auth/     (login, register, logout)
│   │   ├── careers/  (CRUD)
│   │   ├── jobs/     (CRUD)
│   │   ├── mentors/  (CRUD)
│   │   ├── quiz/     (GET questions, POST results)
│   │   └── dashboard/
│   ├── auth/         (login, register pages)
│   ├── careers/      (list + [id] detail)
│   ├── dashboard/
│   ├── jobs/
│   ├── mentors/
│   ├── quiz/
│   ├── layout.js
│   └── page.js       (home)
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── CareerCard.js
│   ├── JobCard.js
│   └── MentorCard.js
├── lib/
│   ├── AuthContext.js
│   ├── auth.js
│   └── db.js
├── prisma/
│   ├── schema.prisma
│   └── seed.mjs
├── styles/
│   └── globals.css
└── .env.local
```

## 🗃️ Database Models

| Model | Description |
|-------|-------------|
| User | Students, mentors, admins |
| Career | 15 career paths with roadmaps |
| Job | Job listings with search/filter |
| Mentor | Industry experts |
| Assessment | Quiz results & recommendations |
| QuizQuestion | 15 weighted career questions |

## 🎨 Design

- **Primary**: Blue (#2563eb)
- **Accent**: Green (#10b981)
- **Dark Mode**: Slate (#0f172a)
- **Typography**: Inter + Outfit (Google Fonts)
- **UI**: Glassmorphism + gradient cards

## 📦 Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19
- **Styling**: Tailwind CSS 4
- **Database**: PostgreSQL (Neon)
- **ORM**: Prisma 6
- **Auth**: JWT + bcrypt
- **Icons**: lucide-react
- **Animations**: framer-motion + CSS keyframes

## 🌐 Deployment

Deploy to Vercel:
1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy!

---

Built with ❤️ for Pakistan
