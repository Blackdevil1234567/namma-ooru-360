# NAMMA OORU 360 — Architecture & Design System

## "One App. Every Service. One Connected Community."

### 1. Color Psychology System
Every service adopts a purpose-built color identity while maintaining a coherent blue-and-white core platform:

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
| **AI Assistant** | `#475569` (Dark Slate) | Neutrality & intelligent assistance |

### 2. Multi-Role Ecosystem
- **Resident App**: Seamless access to civic issues, SOS panic broadcasts, healthcare PHC booking, and community map.
- **Worker App**: Live job feed, service dispatch requests, online/offline availability switch, customer communication, earnings ledger.
- **Admin Control Room**: Real-time community overview KPIs, complaint triage, emergency dispatch monitoring, and ward issue distribution analytics.

### 3. Monorepo Organization
- `packages/design-tokens`: Shared color tokens, typography, and theme definitions.
- `packages/translations`: High-fidelity Tamil (`ta.json`) and English (`en.json`) localization dictionaries.
- `packages/shared-types`: Unified TypeScript data contracts.
- `server`: Node.js Express REST API baseline with seeded community mock store.
- `apps/resident-mobile`: React + Vite + Tailwind + Leaflet frontend supporting both mobile frame view and expanded layout.
