# Million Payroll System User Guide

An interactive, web-based user guide and documentation portal built with **React**, **TypeScript**, and **Tailwind CSS** for the **Million Payroll System** (Rockbell Software Pte Ltd). Designed to replace static PDF manuals with fast, searchable, step-by-step visual instructions and collapsible field references.

---

## Features

- **Six Complete Chapters:** Covers the entire payroll lifecycle from initial setup to year-end closing:
  1. **Get Started** — System installation, login, and initial company creation.
  2. **General Maintenance** — Company profile, work/payment/CPF tables, banks, statutory settings, allowances, deductions, overtime, leave tables, and employee profiles.
  3. **Process Payroll** — Monthly, fortnightly (1st & 2nd half), commission, and bonus payroll runs, payslip printing, and bank payment advice.
  4. **Company Reports** — Personnel, management, 12-month, and accounting department reports.
  5. **Government Reports** — CPF 91 Payment Advice, CPF E-Submission, Skills Development Levy (SDL), IR8A forms, and IRAS APEX / AIS annual income submissions.
  6. **Appendix** — Salary increments, employee leave records, staff loans, staff termination, database backups, and year-end closing.
- **Instant Global Search (`F` Shortcut):** Real-time search across chapters, topics, instructions, notes, and field definitions with direct section jump-to-scroll.
- **Collapsible Field & Column References:** Expandable spring-animated accordions (`BouncyAccordion`) highlighting key form fields, formulas, and statutory flags without cluttering step-by-step instructions.
- **Annotated Screenshots:** Step-by-step UI screenshots with callout badges and notes.

---

## Tech Stack

- **Framework:** React 18+ with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS (Warm Parchment custom theme)
- **Animations:** Framer Motion (`motion`)
- **Icons:** Lucide React
- **Hosting:** Netlify (Continuous Deployment via GitHub)

---

## Project Structure

```text
Million-Payroll-System-User-Guide/
├── public/
│   └── images/                  # Static guide screenshots organized by chapter
│       ├── 1_get_started/
│       ├── 2_general_maintenance/
│       ├── 3_process payroll/
│       ├── 4_company reports/
│       ├── 5_government reports/
│       └── 6_appendix/
├── src/
│   ├── assets/                  # Bundled branding assets (e.g., Rockbell logo)
│   ├── components/
│   │   ├── guide/               # TopicView, step cards, and callout components
│   │   ├── layout/              # Navbar, ChapterNavPicker, BounceSidebar, MorphingSearch
│   │   └── motion/              # BouncyAccordion and custom motion primitives
│   ├── data/
│   │   ├── 01-getStarted.ts
│   │   ├── 02-generalMaintenance.ts
│   │   ├── 03-processPayroll.ts
│   │   ├── 04-companyReports.ts
│   │   ├── 05-governmentReports.ts
│   │   ├── 06-appendix.ts
│   │   └── index.ts             # Master chapter export list
│   ├── types/
│   │   └── guide.ts             # TypeScript interfaces for chapters, topics, steps, and field hints
│   ├── index.css                # Global styles, theme variables, and LED border animations
│   └── main.tsx
├── netlify.toml                 # Netlify build and SPA redirect configuration
├── package.json
└── README.md
```

---

## Local Development

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm**

### Installation & Running Locally

1. **Clone the repository:**

   ```bash
   git clone https://github.com/tbx1314/Million-Payroll-System-User-Guide.git
   cd Million-Payroll-System-User-Guide
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open `http://localhost:5173` in your browser to preview the application.

4. **Build for production:**
   ```bash
   npm run build
   ```
   This compiles TypeScript and bundles the production site into the `dist/` folder. You can preview the production build locally with `npm run preview`.

---

## Content & Image Guidelines

- **Keep `public/images/` and `src/assets/` intact:** Vite copies everything in `public/images/` to the root of `dist/` during `npm run build`. Do not delete these source folders.
- **Image Paths:** Always reference screenshots starting with `/images/...` (not `/public/images/...`) so paths resolve properly in production builds.
- **Avoid Special Characters in Filenames:** Avoid colons (`:`) or duplicate extensions (`.png.png`) in image filenames to ensure compatibility across macOS, Windows, and Linux web servers.

---

## Deployment (Netlify)

This repository is configured for automatic deployment on **Netlify**:

- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- **SPA Routing:** Handled via `netlify.toml` (`/* -> /index.html` with status `200`).

### Updating the Live Website

Any changes pushed to the `main` branch automatically trigger a fresh build and deployment on Netlify:

```bash
git add .
git commit -m "Update user guide content"
git push origin main
```
