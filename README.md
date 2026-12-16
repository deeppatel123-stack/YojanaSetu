# YojanaSetu (योजना सेतु)

**Bridge to Government Schemes** — A full-stack MERN platform that helps **Students** and **Farmers** discover government welfare schemes, scholarships, and agricultural subsidies they are eligible for, manage their profile and required documents, track step-by-step application action plans, and stay on top of important deadlines.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Models](#database-models)
- [API Endpoints](#api-endpoints)
- [Getting Started](#getting-started)
- [Default Seed Data & Admin Credentials](#default-seed-data--admin-credentials)
- [Frontend Routes](#frontend-routes)
- [Contributors](#contributors)
- [License](#license)

---

## Overview

Millions of eligible citizens miss out on government benefits due to scattered portals, complex eligibility rules, and lack of clear application guidance. **YojanaSetu** streamlines this into a single citizen-centric workflow:

1. **Register & Build Profile** — Citizens sign up as a **Student** or **Farmer** and complete a guided profile (demographics, location, income, education/landholding).
2. **Discover Matched Schemes** — View role-relevant central and state schemes with match scores, eligibility statuses, decision reasons, and required document checklists.
3. **Follow Action Plans** — Track ordered, priority-tagged application steps with estimated completion times.
4. **Track Reminders & Deadlines** — Monitor upcoming, overdue, and completed deadlines, follow-ups, and document tasks.
5. **Admin Governance Portal** — Administrators can manage citizen accounts, create/edit/delete schemes, or reset the scheme catalog to seeded defaults.

---

## Key Features

### Citizen Portal
- **Role-Based Onboarding**: Separate registration and personalized experience for **Students** and **Farmers**.
- **Guided Profile Builder**: Captures age, gender, state, annual family income, category, disability status, education/course (for students), and landholding/farming type (for farmers).
- **Scheme Discovery & Filtering**: Search schemes by name/description and filter by category (`Education`, `Agriculture`) and eligibility status (`eligible`, `conditional`, `rejected`).
- **Detailed Scheme Modal**: Displays scheme benefits, eligibility rationale, conditional notes, and a mandatory/optional required-documents checklist.
- **Application Action Plan**: Step-by-step task manager with progress percentage, priority levels (`high`, `medium`, `low`), and status toggling (auto-seeded per role on first load).
- **Reminders & Deadline Calendar**: Categorized reminders (`deadline`, `follow-up`, `document`) with upcoming/overdue counts and completion tracking.
- **Offline / Demo Fallback**: Frontend contexts include graceful fallback handling using local seed data and demo tokens if the backend is unavailable.

### Admin Portal
- **Platform Overview & Analytics**: Summary metrics for registered users, active schemes, student vs. farmer scheme counts, user role distribution, and recent schemes.
- **Scheme CRUD & Reset**: Add, update, delete schemes, or reset the catalog back to the 13 default seeded schemes.
- **User Management**: Search registered users, view profile completion status, and remove user accounts (with self-deletion protection).
- **Platform Settings**: Interface for managing portal configuration and viewing JWT/RBAC officer status.

### Accessibility & Localization
- **Bilingual UI**: Instant switching between **English (`en`)** and **Hindi (`hi`)**.
- **Font Size Controls**: Adjustable root typography (`small` 14px, `normal` 16px, `large` 18px, `xlarge` 20px).

---

## Tech Stack

### Frontend
- **Framework & Build Tool**: React 18, Vite 5 (`@vitejs/plugin-react-swc`)
- **Routing & State**: React Router DOM v6, TanStack React Query v5, React Context API (`AuthContext`, `ProfileContext`, `SchemeContext`, `LanguageContext`, `AccessibilityContext`)
- **UI & Styling**: Tailwind CSS 3, Radix UI primitives (shadcn/ui components), Lucide React icons, Framer Motion, Sonner & Radix Toast
- **Forms & Visualization**: React Hook Form, Zod, Recharts

### Backend
- **Runtime & Framework**: Node.js (ES Modules), Express.js 4
- **Database & ODM**: MongoDB, Mongoose 8
- **Authentication & Security**: JSON Web Tokens (`jsonwebtoken` with 30-day expiry), `bcryptjs` password hashing, Role-Based Access Control (`protect` and `adminOnly` middleware), `cors`, `dotenv`

---

## Project Structure

```text
YojanaSetu/
├── backend/
│   ├── config/
│   │   └── db.js                   # MongoDB connection setup
│   ├── controllers/
│   │   ├── actionStepController.js # Action steps CRUD & role auto-seeding
│   │   ├── authController.js       # Register, login, session, admin user management
│   │   ├── profileController.js    # Citizen profile get/update
│   │   ├── reminderController.js   # Reminders CRUD & default auto-seeding
│   │   └── schemeController.js     # Schemes CRUD & catalog reset
│   ├── middleware/
│   │   └── authMiddleware.js       # JWT verification (protect) & adminOnly guard
│   ├── models/
│   │   ├── ActionStep.js
│   │   ├── Profile.js
│   │   ├── Reminder.js
│   │   ├── Scheme.js
│   │   └── User.js
│   ├── routes/
│   │   ├── actionStepRoutes.js
│   │   ├── authRoutes.js
│   │   ├── profileRoutes.js
│   │   ├── reminderRoutes.js
│   │   └── schemeRoutes.js
│   ├── seed.js                     # Standalone database seeding script
│   ├── seedData.js                 # Default schemes, action steps & reminders
│   ├── server.js                   # Express app entry point & startup auto-seed
│   └── package.json
├── frontend/
│   ├── public/                     # Static assets (favicon.svg, placeholder.svg, robots.txt)
│   ├── src/
│   │   ├── components/
│   │   │   ├── action-plan/        # ActionStepCard
│   │   │   ├── layout/             # Header, Footer, Layout, DashboardLayout, AdminLayout
│   │   │   ├── profile/            # ProfileForm, ProfileSummary
│   │   │   ├── reminders/          # ReminderCard
│   │   │   ├── schemes/            # SchemeCard, SchemeDetailModal
│   │   │   ├── ui/                 # Radix/shadcn UI primitives
│   │   │   ├── ErrorBoundary.jsx
│   │   │   ├── Logo.jsx
│   │   │   └── NavLink.jsx
│   │   ├── contexts/               # Auth, Profile, Scheme, Language, Accessibility
│   │   ├── hooks/                  # use-mobile, use-toast
│   │   ├── lib/                    # api.js, mockData.js, utils.js
│   │   ├── pages/
│   │   │   ├── admin/              # AdminDashboard, AdminUsers, AdminSchemes, AdminSettings, AdminLogin, AdminRegister
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DashboardActionPlan.jsx
│   │   │   ├── DashboardProfile.jsx
│   │   │   ├── DashboardReminders.jsx
│   │   │   ├── DashboardSchemes.jsx
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── NotFound.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js              # Dev server on port 8080 with /api proxy to :5000
│   ├── tailwind.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## Database Models

| Model | Key Fields | Notes |
| --- | --- | --- |
| **User** | `name`, `email` (unique), `password` (bcrypt hashed), `role` (`student` \| `farmer` \| `admin`) | Pre-save password hashing & `matchPassword` method |
| **Profile** | `userId` (ref `User`), `age`, `gender`, `state`, `incomeRange`, `occupation`, `category`, `disability`, `education`, `familyStatus`, `currentCourse`, `landHolding`, `farmingType` | Created automatically upon user registration |
| **Scheme** | `schemeId` (unique), `name`, `category`, `targetGroup` (`student` \| `farmer` \| `all`), `description`, `benefits`, `relevanceScore`, `status` (`eligible` \| `conditional` \| `not_eligible`), `reason`, `conditionalNote`, `requiredDocuments[]` | Embedded document checklist (`id`, `name`, `available`, `mandatory`) |
| **ActionStep** | `userId` (ref `User`), `schemeId`, `schemeName`, `step`, `title`, `description`, `priority` (`high` \| `medium` \| `low`), `estimatedTime`, `status` (`pending` \| `completed`) | Per-user roadmap items |
| **Reminder** | `userId` (ref `User`), `title`, `description`, `date`, `type` (`deadline` \| `follow-up` \| `document`), `status` (`pending` \| `completed`) | Per-user deadline tracking |

---

## API Endpoints

Base URL in local development: `http://localhost:5000/api` (proxied automatically via Vite from `/api`).

### Health
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Service health check |

### Authentication & Users (`/api/auth`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user (`student`, `farmer`, or `admin`) & return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT |
| `GET` | `/api/auth/me` | Private | Get currently authenticated user |
| `GET` | `/api/auth/users` | Admin | List all users with profile completion status |
| `DELETE` | `/api/auth/users/:id` | Admin | Delete a user and their profile |

### Profile (`/api/profile`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/profile` | Private | Fetch (or initialize) the logged-in user's profile |
| `PUT` | `/api/profile` | Private | Update or complete the logged-in user's profile |

### Schemes (`/api/schemes`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/schemes` | Public | Get all schemes (supports optional `?role=student` or `?role=farmer`) |
| `POST` | `/api/schemes` | Admin | Create a new scheme |
| `PUT` | `/api/schemes/:id` | Admin | Update a scheme by Mongo `_id` or `schemeId` |
| `DELETE` | `/api/schemes/:id` | Admin | Delete a scheme by Mongo `_id` or `schemeId` |
| `POST` | `/api/schemes/reset` | Admin | Reset schemes collection to default seed data |

### Action Steps (`/api/action-steps`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/action-steps` | Private | Get user action steps (auto-seeds role defaults if empty) |
| `POST` | `/api/action-steps` | Private | Create a new action step |
| `PATCH` | `/api/action-steps/:id` | Private | Update an action step (e.g., toggle status) |

### Reminders (`/api/reminders`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/reminders` | Private | Get user reminders (auto-seeds defaults if empty) |
| `POST` | `/api/reminders` | Private | Create a new reminder |
| `PATCH` | `/api/reminders/:id` | Private | Update a reminder (e.g., mark completed) |
| `DELETE` | `/api/reminders/:id` | Private | Delete a reminder |

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **MongoDB** running locally (default: `mongodb://127.0.0.1:27017/YojanaSetu`) or a MongoDB Atlas connection string

### 1. Clone the Repository
```bash
git clone https://github.com/deeppatel123-stack/YojanaSetu.git
cd YojanaSetu
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create or verify `backend/.env` with your environment configuration:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/YojanaSetu
JWT_SECRET=your_jwt_secret_key
```

Run the backend server (automatically seeds initial schemes and the default admin account if empty):
```bash
# Development mode (with nodemon)
npm run dev

# Or production mode
npm start
```

Optional standalone seed command:
```bash
npm run seed
```

### 3. Frontend Setup
Open a new terminal in the repository root:
```bash
cd frontend
npm install
npm run dev
```

The frontend runs on **`http://localhost:8080`** and proxies `/api/*` requests to **`http://localhost:5000`**.

#### Additional Frontend Scripts
```bash
npm run build      # Create production build in frontend/dist
npm run build:dev  # Create development mode build
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

---

## Default Seed Data & Admin Credentials

On first startup (or via `npm run seed`), the backend automatically populates:
- **6 Student Schemes** (e.g., *National Scholarship Portal (NSP)*, *PM Vidyalakshmi Education Loan*, *Post Matric Scholarship (SC/ST/OBC)*, *INSPIRE Scholarship*, *Central Sector Scholarship*, *Pragati Scholarship for Girls*)
- **7 Farmer Schemes** (e.g., *PM Kisan Samman Nidhi*, *PM Fasal Bima Yojana*, *Kisan Credit Card (KCC)*, *PM Kisan Maandhan Yojana*, *Soil Health Card Scheme*, *PM Krishi Sinchai Yojana*, *Paramparagat Krishi Vikas Yojana*)
- **Default Admin Account**:
  - **Email**: `admin@yojanasetu.gov.in`
  - **Password**: `admin123`

> **Note**: Change the default admin password and `JWT_SECRET` before deploying to production.

---

## Frontend Routes

| Path | Access | Description |
| --- | --- | --- |
| `/` | Public | Landing page |
| `/login`, `/register` | Public | Citizen sign-in and registration |
| `/admin/login`, `/admin/register` | Public | Administrator sign-in and registration |
| `/dashboard` | Citizen (`student` / `farmer`) | Citizen overview dashboard |
| `/dashboard/profile` | Citizen | Multi-step profile builder & summary |
| `/dashboard/schemes` | Citizen | Matched schemes catalog & detail modal |
| `/dashboard/action-plan` | Citizen | Step-by-step application tracker |
| `/dashboard/reminders` | Citizen | Deadlines & follow-up reminders |
| `/admin`, `/admin/dashboard` | Admin | Admin overview & analytics |
| `/admin/users` | Admin | User directory & deletion |
| `/admin/schemes` | Admin | Scheme management (CRUD & reset) |
| `/admin/settings` | Admin | Portal configuration & security status |

*(Legacy paths `/profile`, `/schemes`, `/action-plan`, and `/reminders` redirect automatically to their `/dashboard/*` counterparts.)*

---

## Contributors

- **Deep Patel**

---

## License

This project is developed for educational purposes.
