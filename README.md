# SEO Pulse — Website SEO Audit & Fix Prioritizer

[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688.svg?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18+-61DAFB.svg?logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6+-646CFF.svg?logo=vite&logoColor=white)](https://vitejs.dev)
[![Python](https://img.shields.io/badge/Python-3.12+-3776AB.svg?logo=python&logoColor=white)](https://python.org)
[![Tests](https://img.shields.io/badge/Tests-Pytest%20%2B%20Vitest-success.svg)](https://docs.pytest.org)

**SEO Pulse** is a full-stack web application created as a **Project for Semester 5 Capstone Project** by **Amandeep Singh Jadhav**. It crawls authorized public websites, detects technical and on-page SEO issues, categorizes them by severity, and generates an evidence-backed, prioritized list of fixes with actionable remediation guidance.

---

## 1. Project Overview & Architecture

**SEO Pulse** implements real, rule-based crawler and parser engines with transparent scoring models and security guardrails.

```
┌─────────────────────────────────────────────────────────────┐
│                      React 18 + Vite                        │
│  - Modern dashboard UI                                      │
│  - Health Score Dial & Severity Distribution Charts         │
│  - Searchable, Filterable, Sortable Prioritized Table       │
│  - Issue Detail Drawer (Evidence, Impact, Suggested Fixes)  │
│  - Live Crawl Progress & CSV / HTML Report Downloads        │
└──────────────────────────────▲──────────────────────────────┘
                               │ REST / JSON (FastAPI)
┌──────────────────────────────▼──────────────────────────────┐
│                    FastAPI Python Backend                   │
│                                                             │
│  ┌──────────────────────┐       ┌────────────────────────┐  │
│  │   SSRF Protection    │       │   Robots.txt Parser    │  │
│  │ - Rejects Localhost  │       │ - Obeys disallow rules │  │
│  │ - Blocks 10.x, 192.x │       │ - Detects XML Sitemaps │  │
│  │ - Blocks Cloud Meta  │       │ - Domain-scoped crawl  │  │
│  └──────────┬───────────┘       └───────────┬────────────┘  │
│             │                               │               │
│  ┌──────────▼───────────────────────────────▼────────────┐  │
│  │               Async Domain Crawler                    │  │
│  │  - Httpx async engine with redirect chain tracking    │  │
│  │  - BeautifulSoup4 DOM parsing & link extraction       │  │
│  │  - Rate limiting & request timeout protections        │  │
│  └──────────────────────────┬────────────────────────────┘  │
│                             │                               │
│  ┌──────────────────────────▼────────────────────────────┐  │
│  │        SEO Rules & Prioritization Engine              │  │
│  │  - 15+ On-page & cross-page technical SEO rules       │  │
│  │  - Critical, High, Medium, Low severity ranking       │  │
│  │  - Normalized Health Score Calculation (0-100)        │  │
│  └──────────────────────────┬────────────────────────────┘  │
│                             │                               │
│  ┌──────────────────────────▼────────────────────────────┐  │
│  │         RFC 4180 CSV & Standalone HTML Reports        │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Key Features

### A. Responsible Web Crawling & SSRF Safeguards
- **Anti-SSRF Protection:** Validates target domain and every redirect destination. Blocks `localhost`, `127.0.0.1`, private IP ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), link-local/cloud metadata (`169.254.169.254`), and non-HTTP protocols.
- **Robots.txt Compliance:** Fetches and parses `/robots.txt` before crawling; halts if bot user-agent is disallowed.
- **Domain-Bounded Crawling:** Confines crawling to the input hostname.
- **Controlled Page Limits & Timeouts:** Configurable scan depth (3–25 pages, default 12) with per-request 8s timeouts and rate limits.

### B. Rule-Based SEO Detection
Evaluates findings across key technical/on-page SEO categories including:
1. **Title Tags:** Missing, multiple, too short (< 20 chars), or too long (> 65 chars).
2. **Meta Descriptions:** Missing, too short (< 50 chars), or too long (> 165 chars).
3. **Headings Hierarchy:** Missing/multiple `<h1>` and skipped heading levels.
4. **Image Accessibility:** `<img>` elements missing `alt` attributes.
5. **Canonicalization:** Missing, multiple/conflicting, or relative canonicals.
6. **Robots & Indexability:** `noindex`/`nofollow` in meta or `X-Robots-Tag`.
7. **Security & Protocol:** Insecure HTTP and mixed content on HTTPS pages.
8. **Navigation & Links:** 4xx/5xx errors, broken internal/external links, redirect chains.
9. **Cross-Page Duplicates:** Duplicate titles and meta descriptions across pages.
10. **Sitemap & Robots Presence:** Discovery checks for `robots.txt` and `sitemap.xml`.

### C. Health Score & Prioritization Model
- **Health Score (0–100):** Normalized weighted penalty based on issue severity per scanned page.
  - **Critical:** -25 pts
  - **High:** -15 pts
  - **Medium:** -8 pts
  - **Low:** -3 pts
- **Priority Scores (1–100):** Each finding includes a priority score for sorting.
- **Disclaimer:** Findings reflect technical crawl hygiene, not guaranteed search ranking improvements.

### D. Reports & Persistence
- **SQLite Database Persistence:** Audits saved locally (`backend/seo_pulse.db`) and viewable across restarts.
- **Saved Reports UI:** Browse, load, export, or delete previously audited websites.
- **RFC 4180 CSV Export:** Spreadsheet-friendly findings export.
- **Standalone HTML Report:** Printable/self-contained executive report.
- **Sample Report:** Illustrative demo audit for quick exploration.

---

## 3. Technology Stack

- **Backend:** Python, FastAPI, Uvicorn, Pydantic, HTTPX, BeautifulSoup4, Jinja2
- **Frontend:** React 18, Vite, Lucide React
- **Testing:** Pytest, Vitest + React Testing Library

---

## 4. Getting Started

### Prerequisites
- **Python 3.10+**
- **Node.js 18+** and **npm**

### Backend Setup & Run

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment (recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```

### Frontend Setup & Run

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the app at the URL shown by Vite (typically `http://localhost:5173`).

### Tests & Build
- Frontend tests: `cd frontend && npm test`
- Frontend build: `cd frontend && npm run build`
- Backend tests: `cd backend && pytest` (in activated venv with deps installed)

---

## 5. Author

**Amandeep Singh Jadhav**  
Project created for **Semester 5 Capstone Project** — **SEO Pulse**
