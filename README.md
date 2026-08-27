# Front Desk — Visitor Management System

A frontend-only visitor management system built with React + Vite. All data
is stored in the browser's `localStorage` — there is no backend, so it works
completely offline once dependencies are installed.

## Features

- **Dashboard** — today's visitor count, currently inside, exited, quick search
- **Visitor Registration** — full intake form (name, mobile, email, company,
  purpose, person to meet, department, ID proof, vehicle number, photo upload,
  remarks) with auto-stamped check-in time
- **Visitor List** — sortable table with View / Edit / Check Out / Delete
- **Check-Out** — one click stamps check-out time, computes duration
  (e.g. "2 Hours 15 Minutes"), and marks the visit Completed
- **Search & Filter** — by name, mobile, company, or person to meet; filter by
  Today / Inside / Completed
- **Visitor Details** — full read-only record in a modal
- **Statistics** — today's visitors, currently inside, completed visits
- **Export** — CSV and PDF (via jsPDF + jspdf-autotable)

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173).

To build a static production bundle:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/       Reusable UI: Navbar, Sidebar, VisitorForm, VisitorTable,
│                      SearchBar, DashboardCards, VisitorDetails, Modal
├── pages/            Dashboard, Visitors, AddVisitor, Reports
├── context/           VisitorContext.jsx — global visitor state + CRUD, backed
│                      by localStorage
├── services/          localStorage.js — safe read/write wrapper
├── utils/             calculateDuration.js, exportCSV.js, exportPDF.js
├── App.jsx            Routing + layout shell
└── main.jsx           Entry point
```

## Notes

- All visitor records (including uploaded photos, stored as base64) persist in
  `localStorage` under the key `vms_visitors`. Clearing site data will erase
  all records.
- Because photos are stored as base64 strings, avoid uploading very large
  images repeatedly — `localStorage` typically caps out around 5–10MB per
  origin.
- No authentication or multi-user support is included; this is a single
  front-desk workstation tool.
