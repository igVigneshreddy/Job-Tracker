# TrackHire — Job Application Tracker

TrackHire helps job seekers keep applications, interview stages, links, and follow-up notes in one simple dashboard instead of scattered spreadsheets and bookmarks.

## Core features

- Create, edit, and delete job applications.
- Track Applied, Interview, Offer, and Rejected statuses.
- Search by company or role and filter by status.
- View live totals by application status.
- Store applications in MongoDB so they remain available after refresh.

## Tech stack

MongoDB with Mongoose, Express.js, React.js (Vite), and Node.js. The frontend uses Axios and plain CSS; the backend uses CORS and dotenv.

## Project structure

```text
trackhire/
├── client/
│   ├── src/
│   │   ├── api/applicationsApi.js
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
├── server/
│   ├── models/Application.js
│   ├── routes/applications.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## API

All application endpoints are mounted under `/api/applications`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check whether the API is ready |
| GET | `/api/applications/stats` | Get total and current-stage counts; `Applied` is cumulative and stays counted after a status change |
| GET | `/api/applications` | List applications; optional `status` and `search` query parameters |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Setup and run

Install Node.js and run MongoDB locally, or use a MongoDB connection string you control.

### Backend

```bash
cd server
npm install
```

Copy `server/.env.example` to `server/.env` and set your MongoDB connection string:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/trackhire
```

Start the API from the repository root:

```bash
npm --prefix server run dev
```

The API listens on `http://localhost:5000`.

### Frontend

Open another terminal at the repository root:

```bash
npm --prefix client install
```

Copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api/applications
```

Run the Vite development server:

```bash
npm --prefix client run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Screenshots / Demo

> **Dashboard screenshot:** Add a screenshot of the TrackHire dashboard here.
>
> **Demo:** Add a link to a hosted demo here.

## Testing checklist

- [ ] API health endpoint returns `{ "ok": true }`.
- [ ] Stats show correct counts, including zeroes for empty statuses.
- [ ] Invalid application IDs return a clear `400` response.
- [ ] Add, edit, search/filter, quick-update status, and delete applications.
- [ ] Refresh the page and confirm saved applications are still present.

## Known limitations

TrackHire is a single-user application with no authentication. Anyone who can reach the API can view or modify its application records, so keep the backend on a trusted local or private network; do not expose it publicly without adding authentication and restricting CORS. The API requires a running MongoDB instance.

## Code0 / CodeZero AI Usage

Use these prompts as a verification log; fill in the result after reviewing each item:

1. **Schema & validation:** I verified the required company/role fields, allowed statuses, and field limits by: `[fill in]`
2. **Stats aggregation & route ordering:** I verified grouping by status, zero-count defaults, and that `/stats` is matched before `/:id` by: `[fill in]`
3. **Centralized error handling:** I verified validation, invalid-ID, unknown-route, and fallback errors by: `[fill in]`
4. **React form/filter/API layer:** I verified create/edit validation, filters, API calls, and refresh behavior by: `[fill in]`
5. **Edge-case testing & polish:** I checked empty states, invalid URLs, mobile layout, and mutation errors by: `[fill in]`


