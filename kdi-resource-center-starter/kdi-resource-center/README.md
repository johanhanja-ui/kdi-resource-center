# KDI Resource Center — UI/UX Starter

A responsive bilingual (Indonesian / English) Next.js front-end prototype for KDI Resource Center, Bidang Kajian Dakwah Islam · IPM LAMPUNG.

## Run locally
1. Install Node.js 20 or newer.
2. Extract this project.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Included in this prototype
- Responsive landing page with creative youth visual direction.
- Indonesian / English language toggle.
- Navigation to core public sections.
- Login modal (visual prototype only).
- Mock management dashboard.
- PDPM collective-entry table with add-row, remove-row, organization-level selector (PR IPM → PC IPM → PD IPM), and PDPM 1/2/3 multi-select.
- Mock submission feedback.

## Important implementation status
This is a **front-end prototype**, not a production-ready platform. Login is simulated; the dashboard and cadre table do not persist data. There is no database, server-side authorization, file storage, or verification workflow connected yet.

## Recommended next implementation
Connect Supabase:
- Supabase Auth for login and account management.
- PostgreSQL tables for profiles, organizations, cadres, training programs, cadre_training_records, and audit_logs.
- Row Level Security (RLS) for server-enforced access.
- Private storage for restricted documents.
- A review workflow for pending / approved / rejected submissions.

Never expose service-role keys in browser code. Obtain appropriate consent before collecting personal data, especially data relating to minors.
