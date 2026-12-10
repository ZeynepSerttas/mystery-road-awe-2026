# Project ReMotion – Investigation Portal

Investigate the failure of an AI-assisted rehabilitation robot.

## About

Project ReMotion is a browser-based investigation platform built around a fictional incident.
During a pre-demonstration calibration test, the AI-assisted rehabilitation robot **ReMotion**
loaded the wrong calibration profile and triggered its emergency stop. This application lets an
investigator review the evidence, people, locations, and timeline surrounding the incident, and
build up a working hypothesis about what happened.

This repository contains an existing vanilla-JavaScript (no frameworks used) investigation application. The system is
functional but has accumulated technical debt and inconsistent implementation decisions. Your task
during the course will be to analyse, maintain, refactor, migrate, and extend it.

## Running the application

You need Node.js 22.22 or newer. The app has two parts that run at the same time, each in its own
terminal: the **backend** (port 3001, serves the case data and shares the bookmarks) and the **frontend** (port 5173).

**1. Install everything** (only the first time, or after pulling changes):

```bash
npm install
```

**2. Start the backend** in the first terminal, and leave it running:

```bash
npm run server
```

It prints `Backend running on http://localhost:3001`.

**3. Start the frontend** in a second terminal:

```bash
npm run dev
```

**4. Open the app:** <http://localhost:5173/react/>

The old vanilla version is still at <http://localhost:5173/>. To stop a terminal, press `Ctrl + C`.

### Backend (development only)

The backend is a small Express server in `server/`. Its REST API is read-only. It runs **only locally** and is not
part of the GitHub Pages deployment. There, the app reads the same data from static JSON files.

| URL | Data |
|---|---|
| `/api/case` | case summary |
| `/api/evidence` | all evidence items |
| `/api/people` | people |
| `/api/locations` | locations |
| `/api/timeline` | timeline events |

To test slow or broken connections, every URL understands:

- `?delay=2000` answers 2 seconds later
- `?fail=1` answers with error 500
- `?empty=1` answers with an empty list

For example <http://localhost:3001/api/evidence?delay=2000>. The same works for the whole app, by
adding the option to the page address:

- <http://localhost:5173/react/?delay=2000> everything takes 2 seconds
- <http://localhost:5173/react/?fail=evidence> loading the evidence fails
- <http://localhost:5173/react/?empty=evidence> there is no evidence

The Vite dev server passes all `/api`
requests on to the backend, so the browser only talks to one address and CORS is not needed.

### Live bookmarks (WebSocket)

The same backend also runs a WebSocket server at `/ws`. Open the app in two browser tabs: a
bookmark set in one tab appears in the other one without reloading, and the Workspace shows who is
connected. The bookmarks are only kept in memory, so they are gone after a restart of the backend.

On GitHub Pages there is no backend, so bookmarks are saved in the browser there and not shared.

## Features

- **Dashboard** — case summary and key statistics calculated from the loaded case data.
- **Evidence catalogue** — search, filter (by type, person, location, status, relevance), sort,
  bookmark, and open detailed evidence records.
- **People & Locations** — profile cards for the investigation team and the six key locations.
- **Timeline** — chronological view of case events with filtering and links to related evidence.
- **Investigator workspace** — bookmarked evidence, personal notes, and a hypothesis draft form.
  Notes and the hypothesis are saved to your browser's local storage and will still be there when
  you reload the page. Bookmarks are shared live between all open tabs.

## Browser requirements

A recent version of any evergreen desktop browser (Chrome, Firefox, Edge, Safari). JavaScript must
be enabled. The layout targets common desktop and tablet widths.

## Project status

This is an existing brownfield application, not a fresh scaffold. It works for everyday use, but
you should expect to find rough edges, inconsistent patterns, and a handful of bugs as you work
with it — that discovery process is part of the course.
