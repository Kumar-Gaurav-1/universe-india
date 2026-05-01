<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite 7">
  <img src="https://img.shields.io/badge/PWA-Ready-5A0FC8?style=flat" alt="PWA">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat" alt="MIT">
</p>

# UniVerse India

Find your university. Compare 35+ Indian institutions — IITs, NITs, IIITs — with verified data, true costs, and real placement numbers.

---

<p align="center">
  <img src="screenshots/home.png" alt="Homepage" width="720">
</p>

<p align="center">
  <img src="screenshots/universities.png" alt="University Explorer" width="720">
</p>

---

## What you can do

**Explore** — Browse every institution with detailed profiles: fees, placements, rankings, campus life, faculty ratios.

**Compare** — Side-by-side comparison. See exactly where each university excels.

**Decide** — Guided questionnaire that matches your priorities to the right institution.

**Calculate** — Total cost of attendance — tuition, living, travel, hidden costs. No surprises.

**Discover** — Scholarship database. Filter by eligibility, amount, and deadline.

**Learn** — Student stories from people who've been there. Unfiltered.

---

## Stack

| | |
|:--|:--|
| Framework | React 19 · Vite 7 |
| Routing | React Router v7 |
| Styling | Vanilla CSS — custom design system |
| Data | 97 KB of verified university data |
| PWA | Service Worker · installable · offline-capable |
| SEO | JSON-LD · Open Graph · Twitter Cards |

---

## Setup

```bash
git clone https://github.com/Kumar-Gaurav-1/universe-india.git
cd universe-india
npm install
npm run dev    # → http://localhost:5173
```

No API keys. No backend. No configuration. Just run it.

---

## Architecture

```
src/
├── pages/              14 route-level views
│   ├── Universities    Browse & filter
│   ├── Compare         Side-by-side analysis
│   ├── DecisionHelper  Guided matching
│   ├── CostCalculator  Total cost estimator
│   ├── Scholarships    Scholarship database
│   ├── Dashboard       Saved lists & recommendations
│   └── ...             Stories, Profile, About, Legal
├── components/         Navbar, Search, Cards, Onboarding, Auth
├── context/            AuthContext
├── data/               Complete university dataset
└── hooks/              Shortlist, deadlines
```

---

## Limitations

- University data is bundled statically — no live API
- Authentication is client-side only
- Data may need manual refresh for newer academic years

---

<p align="center">
  <sub>MIT License</sub>
</p>
