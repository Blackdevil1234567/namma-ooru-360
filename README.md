# 🏙️ NAMMA OORU 360 (நம்ம ஊரு 360)

> **One App. Every Service. One Connected Community.** — Bilingual Civic-Tech & Community Super-App

[![React](https://img.shields.io/badge/React-v18.3-61dafb.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-v5.7-3178c6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-v6.0-646cff.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-v4.21-000000.svg)](https://expressjs.com/)
[![Leaflet](https://img.shields.io/badge/Leaflet-v1.9-199900.svg)](https://leafletjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 🌟 Overview

**NAMMA OORU 360** is a full-stack, bilingual (**English & தமிழ்**) civic-tech and community coordination platform designed to connect residents, local service workers, and municipal ward administrators within a single unified ecosystem (modeled around **Semmancherry, Perumbakkam & Sholinganallur — Ward 197, Chennai**).

The platform brings together **11 color-coded neighborhood services**, a live **Leaflet / OpenStreetMap community issue map**, **press-and-hold Panic SOS broadcasting**, a **bilingual AI Community Assistant**, and instant **multi-role switching** (**Resident**, **Worker**, and **Admin Control Room**). It is structured as an `npm` workspaces monorepo pairing a **React + Vite + Tailwind CSS** frontend with shared TypeScript packages and a **Node.js + Express** REST API server.

---

## ✨ Features

- 🌐 **Bilingual English & Tamil (`தமிழ்`) Experience**: Instant language toggling across all screens, service cards, alerts, and AI responses using shared `en.json` and `ta.json` localization dictionaries (`Inter` + `Mukta Malar` fonts), along with a guided onboarding flow (`Splash` → `Language` → `Role Selection`).
- 👥 **3-Role Unified Ecosystem**:
  - **Resident App**: Home dashboard with quick search, heavy-rain alert banner, 11 color-coded service tiles, live water & waste status cards, complaint filing, and personal activity history.
  - **Worker Dashboard**: Online/offline availability toggle, verified technician profile & ratings, active job counters (`New`, `Ongoing`, `Completed`), earnings & payouts overview, and live job request accept/decline controls.
  - **Admin Control Room**: Live Ward KPI cards (`Residents`, `Workers`, `Complaints`, `Emergencies`), issue category distribution bars, and a real-time complaint dispatch queue.
- 🚨 **24×7 SOS & Women/Child Safety**: Press-and-hold (2-second) Panic SOS button with animated progress feedback, silent alert broadcast for Women & Child Safety, quick-dial links for **108 Ambulance**, **100 Police**, and **1091 Women Helpline**, plus nearby hospital distances.
- 🗺️ **Interactive Community Map (`Leaflet` + OpenStreetMap)**: Live ward map centered on Semmancherry (`12.8711, 80.2223`) with color-coded custom pins and category filters (`All`, `Issues`, `Workers`, `Facilities`).
- 🏛️ **11 Purpose-Built Service Modules**:
  - **Civic Services**: Categorized reporting modal (`Garbage`, `Drainage`, `Road`, `Streetlight`, `Water Leak`, `Others`) and live status tracking (`PENDING`, `IN_PROGRESS`, `RESOLVED`).
  - **Healthcare Connect**: Nearest Primary Health Centre (`Perumbakkam PHC`) details, appointment booking actions, and upcoming medical camps.
  - **Employment Hub**: Local job board and verified neighborhood service provider directory.
  - **Waste, Water & Flood Management**: Doorstep pickup timings, waste segregation guide, piped water supply schedule, flood risk status, and relief shelter capacity info.
  - **Local Business Hub & Community Connect**: Neighborhood shop discovery and Grama Sabha / community announcements.
- 🤖 **Bilingual AI Community Assistant**: Interactive chat interface with quick-prompt chips and English/Tamil guidance for waste collection, flood alerts, water supply schedules, and local job openings.
- 📱 **Reviewer & Demo Control Bar**: Built-in top toolbar to switch roles (`Resident` / `Worker` / `Admin`), swap languages (`EN` / `தமிழ்`), restart the onboarding flow, or toggle between **Phone Frame** and **Expanded** views.

---

## 🎨 Color Psychology System

Every service module uses a distinct color token defined in `packages/design-tokens` and `docs/architecture.md` while maintaining a cohesive blue-and-white core interface:

| Service | Color Code | Visual Meaning |
|---|---|---|
| **SOS & Emergency** | `#DC2626` (Red) | Urgency, immediate crisis action |
| **Women & Child Safety** | `#EA7B24` (Orange) | Alertness, protection & discreet safety |
| **Healthcare Connect** | `#0D9488` (Teal) | Care, calmness & wellbeing |
| **Employment Hub** | `#7C3AED` (Purple) | Ambition, opportunity & livelihood |
| **Waste Management** | `#16A34A` (Green) | Cleanliness & sustainability |
| **Water Management** | `#0284C7` (Sky Blue) | Water clarity & resource transparency |
| **Flood Management** | `#D97706` (Amber) | Weather caution & disaster preparedness |
| **Civic Services** | `#2563EB` (Civic Blue) | Civic responsibility & infrastructure |
| **Local Business Hub** | `#9333EA` (Violet) | Enterprise & neighborhood commerce |
| **Community Connect** | `#4F46E5` (Indigo) | Social cohesion & civic unity |
| **AI Community Assistant** | `#475569` (Dark Slate) | Neutrality & intelligent assistance |

---

## 🛠️ Architecture & Tech Stack

### **Monorepo Structure**
```text
NAMMA OORU 360/
├── apps/
│   └── resident-mobile/      # React + Vite + Tailwind + Leaflet multi-role frontend
├── packages/
│   ├── design-tokens/        # Shared platform & 11-service color/theme tokens
│   ├── shared-types/         # Unified TypeScript contracts & domain models
│   └── translations/         # English (en.json) & Tamil (ta.json) dictionaries
├── server/                   # Node.js + Express + TypeScript REST API server
├── docs/
│   └── architecture.md       # Architecture & color psychology specification
├── start.bat                 # Windows one-click launcher (Backend :5000 + Frontend :3000)
├── stop.bat                  # Windows shutdown utility for ports 3000 & 5000
└── package.json              # Root npm workspaces configuration
```

### **Backend (`server/`)**
- **Runtime & Language**: Node.js + TypeScript (`tsx`)
- **Framework & Middleware**: Express `4.21`, CORS, `dotenv`
- **Data Store**: Seeded in-memory community store (`users`, `complaints`, `emergencyReports`, `jobs`) in `server/src/app.ts`
- **REST API Endpoints**:
  - `GET /api/v1/health` — API health & version check
  - `POST /api/v1/auth/login` & `GET /api/v1/auth/me` — Role-based auth simulation
  - `GET /api/v1/complaints` & `POST /api/v1/complaints` — List and file civic complaints
  - `POST /api/v1/emergency/activate` & `GET /api/v1/emergency/active` — Trigger & fetch active SOS alerts
  - `GET /api/v1/jobs` — Local community job listings
  - `GET /api/v1/stats` — Ward metrics (residents, workers, complaints, emergencies, flood risk, water schedule)
  - `POST /api/v1/assistant/chat` — Bilingual (`en` / `ta`) AI assistant responses

### **Frontend (`apps/resident-mobile/`)**
- **Framework**: React `18.3` + Vite `6.0` + TypeScript `5.7`
- **Styling & Icons**: Tailwind CSS `3.4`, Lucide React
- **Maps**: Leaflet `1.9` with OpenStreetMap tiles
- **Key Modules**:
  - `src/context/AppContext.tsx`: Global language, role, navigation, complaints, emergency, and worker online state
  - `src/components/MobileFrame.tsx` & `BottomNav.tsx`: Device preview shell, role/language switcher, and floating SOS bottom bar
  - `src/screens/`: `SplashScreen`, `LanguageSelectScreen`, `RoleSelectScreen`, `ResidentHomeScreen`, `ServicesHubScreen`, `CommunityMapScreen`, `ServiceDetailScreen`, `ActivityScreen`, `WorkerView`, and `AdminView`

### **Shared Packages (`packages/`)**
- `@namma-ooru/design-tokens` (`packages/design-tokens/index.ts`): `PLATFORM_THEME` and `SERVICE_THEMES`
- `@namma-ooru/translations` (`packages/translations/index.ts`): `en.json`, `ta.json`, and `getTranslation()` with English fallback
- `@namma-ooru/shared-types` (`packages/shared-types/index.ts`): `UserProfile`, `WorkerProfile`, `CivicComplaint`, `EmergencyReport`, `CommunityJob`, `CommunityStats`

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18 or higher (verified on Node.js v24.12.0)
- **npm**: v9 or higher (included with Node.js)

### 1. Clone the Repository
```bash
git clone https://github.com/Blackdevil1234567/namma-ooru-360.git
cd namma-ooru-360
```

### 2. Start Backend & Frontend (One-Click Startup)
On Windows, simply run:
```cmd
start.bat
```
*(It automatically installs dependencies on first run, starts the Backend API on port `5000`, starts the Frontend on port `3000`, and opens your browser.)*

To stop both running services cleanly on Windows:
```cmd
stop.bat
```

Or install and start components individually from the root directory:

#### **Install All Workspace Dependencies**
```bash
npm install
```

#### **Backend Setup (`server/`)**
```bash
npm run dev:server
```
*(Or run `npm --workspace=server run start` without watch mode.)*

#### **Frontend Setup (`apps/resident-mobile/`)**
```bash
npm run dev:resident
```
*(Or simply `npm run dev`.)*

- **Frontend App**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **API Health Check**: [http://localhost:5000/api/v1/health](http://localhost:5000/api/v1/health)

---

## 📜 License

MIT License — see [LICENSE](LICENSE) for details.
