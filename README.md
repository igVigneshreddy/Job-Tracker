# TrackHire — Job Application Tracker

TrackHire is a clean, full-stack **MERN** web application that helps job seekers organize applications, interview stages, job posting links, and follow-up notes in one simple dashboard instead of scattered spreadsheets and bookmarks.

## Features

- **Full CRUD Management:** Create, view, edit, and delete job applications backed by MongoDB.
- **Status Tracking:** Track `Applied`, `Interview`, `Offer`, and `Rejected` stages with inline quick updates directly from the table.
- **Live Summary Counts:** Dashboard cards (`Total`, `Applied`, `Interview`, `Offer`, `Rejected`) powered by MongoDB aggregation.
- **Search & Filter:** Case-insensitive search by company or role combined with status filtering.
- **Validation & Error Handling:** Client- and server-side validation (including HTTP/HTTPS-only job URL validation) plus centralized Express error handling for invalid IDs (`CastError`) and validation failures (`ValidationError`).
- **Persistent Storage:** All records are saved in MongoDB and remain available after refreshing the browser.

## Tech Stack

- **Frontend:** React.js (Vite), Axios, plain CSS
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB with Mongoose
- **AI Development Tool:** CodeZero AI IDE (`frigga.code0` VS Code extension)

## Project Structure

```text
Job-Tracker/
├── client/
│   ├── src/
│   │   ├── api/
│   │   │   └── applicationsApi.js
│   │   ├── components/
│   │   │   ├── ApplicationForm.jsx
│   │   │   ├── ApplicationList.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   └── StatsBar.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── screenshots/
│   ├── Screenshot 2026-12-30 031415.png
│   ├── Screenshot 2026-12-30 031427.png
│   └── Screenshot 2026-12-30 031438.png
├── server/
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applications.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## API Endpoints

All application endpoints are mounted under `/api/applications`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check whether the API is running (`{ "ok": true }`) |
| `GET` | `/api/applications/stats` | Get total and status counts using MongoDB `$group` aggregation |
| `GET` | `/api/applications` | List applications (supports optional `?status=` and `?search=`) |
| `POST` | `/api/applications` | Create a new job application |
| `PUT` | `/api/applications/:id` | Update an existing job application |
| `DELETE` | `/api/applications/:id` | Delete a job application |

> Note: `GET /api/applications/stats` is registered above `/:id` so Express does not treat `"stats"` as a MongoDB ObjectId.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, **or** a free MongoDB Atlas connection string

## Installation & Setup

### 1. Clone the repository

```bash
git clone [https://github.com/igVigneshreddy/Job-Tracker.git](https://github.com/igVigneshreddy/Job-Tracker.git)
cd Job-Tracker
```

### 2. Configure and start the backend (`server/`)

```bash
npm --prefix server install
```

Copy `server/.env.example` to `server/.env` and set your MongoDB connection string:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/trackhire
```

*(If you use MongoDB Atlas instead of a local instance, replace `MONGO_URI` with your Atlas connection string.)*

Start the backend server from the repository root:

```bash
npm --prefix server run dev
```

The API will run at `http://localhost:5000`. Verify it by opening `http://localhost:5000/api/health` in your browser — it should return `{ "ok": true }`.

### 3. Configure and start the frontend (`client/`)

Open a **second terminal** at the repository root:

```bash
npm --prefix client install
```

Copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api/applications
```

Start the Vite development server:

```bash
npm --prefix client run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Optional: Seed Sample Data

While the backend is running, you can insert 6 sample records across all 4 statuses from a third **PowerShell** terminal:

```powershell
$samples = @(
  @{ company = "Frigga Cloud Labs"; role = "Software Developer Intern"; status = "Interview"; appliedDate = "2026-12-22"; jobUrl = "[https://frigga.cloud](https://frigga.cloud)"; notes = "Technical assessment: TrackHire MERN app using CodeZero." },
  @{ company = "Zoho Corporation"; role = "Software Developer"; status = "Applied"; appliedDate = "2026-12-24"; jobUrl = "[https://www.zoho.com/careers](https://www.zoho.com/careers)"; notes = "Applied through campus portal; waiting for online test link." },
  @{ company = "Razorpay"; role = "Frontend Intern"; status = "Interview"; appliedDate = "2026-12-20"; jobUrl = "[https://razorpay.com/jobs](https://razorpay.com/jobs)"; notes = "Round 1 React & JavaScript fundamentals completed." },
  @{ company = "Freshworks"; role = "Full Stack Intern"; status = "Offer"; appliedDate = "2026-12-10"; jobUrl = "[https://www.freshworks.com/company/careers](https://www.freshworks.com/company/careers)"; notes = "Offer letter received for 6-month internship." },
  @{ company = "Swiggy"; role = "Backend Engineer Intern"; status = "Applied"; appliedDate = "2026-12-27"; jobUrl = "[https://careers.swiggy.com](https://careers.swiggy.com)"; notes = "Submitted Node.js and MongoDB portfolio projects." },
  @{ company = "Atlassian"; role = "Junior Software Engineer"; status = "Rejected"; appliedDate = "2026-12-05"; jobUrl = "[https://www.atlassian.com/company/careers](https://www.atlassian.com/company/careers)"; notes = "Completed OA; follow up next hiring cycle." }
)

foreach ($item in $samples) {
  Invoke-RestMethod -Method Post -Uri "http://localhost:5000/api/applications" -ContentType "application/json" -Body ($item | ConvertTo-Json) | Out-Null
  Write-Host "Added: $($item.company) - $($item.role)"
}
```

## Screenshots

<img src="screenshots/Screenshot%202026-12-30%20031415.png" alt="TrackHire Dashboard" width="100%" />

<img src="screenshots/Screenshot%202026-12-30%20031427.png" alt="Add Application Form" width="100%" />

<img src="screenshots/Screenshot%202026-12-30%20031438.png" alt="Applications Table" width="100%" />

## Testing Checklist

- [x] API health endpoint (`GET /api/health`) returns `{ "ok": true }`.
- [x] Startup guard exits cleanly with a clear error message when `MONGO_URI` is missing from `server/.env`.
- [x] Seeded 6 sample applications via `POST /api/applications` across all 4 statuses and verified `/api/applications/stats` updates live.
- [x] Tested invalid application IDs (`CastError`) and missing fields (`ValidationError`) return clean `400` JSON responses.
- [x] Tested creating, editing, inline status updates, searching, status filtering, and deleting applications in the UI.
- [x] Refreshed the browser to verify MongoDB persistence.
- [x] Verified server syntax checks (`node --check`) and the Vite frontend production build (`npm --prefix client run build`).

## Known Limitations

- TrackHire is a single-user application with **no authentication**. Anyone who can reach the API can view or modify records, so keep it on a trusted local or private network — do not expose it publicly without adding authentication and restricting CORS.
- A running MongoDB instance (local or Atlas) is required for the backend to start.
- No CSV export or email reminder scheduling is included in this version.

## Code0 / CodeZero AI Usage

1. **Full MERN Architecture & Scaffold:** Used CodeZero in plan-first mode to design and generate the `server/` and `client/` folders, `.gitignore`, and `.env.example` files. *Independently verified:* Checked the directory structure, confirmed `.env` stayed untracked by Git, and confirmed the Vite production build passed.
2. **Schema & HTTP(S) URL Validation (Security Reviewer):** Ran CodeZero's Security Reviewer, which flagged missing URL validation on job links. Added HTTP(S)-only validation inside `server/models/Application.js`. *Independently verified:* Re-ran `node --check server/models/Application.js` and tested creating entries with and without job URLs.
3. **Stats Aggregation & Route Ordering:** Used CodeZero to implement `GET /api/applications/stats` with MongoDB `$group` aggregation placed above `/:id`. *Independently verified:* Seeded 6 records across `Applied`, `Interview`, `Offer`, and `Rejected` via `POST` and confirmed live dashboard counts matched.
4. **Centralized Error Handling & Startup Guard:** Implemented Express error middleware for `ValidationError` and `CastError`, plus a startup guard for `MONGO_URI`. *Independently verified:* Confirmed the backend printed a clear error message when `server/.env` was missing and connected cleanly once configured.
5. **UI Polish & Bug Fixes:** Reviewed the live dashboard in the browser and updated styling/spacing issues (required `*` alignment on form labels and inline status `<select>` dropdown readability in `client/src/App.css`). *Independently verified:* Tested the full CRUD flow, search/filter controls, and page refresh persistence.
