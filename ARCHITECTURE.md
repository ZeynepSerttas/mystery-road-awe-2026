# React folder structure

```
src/react/
  main.tsx, App.tsx     entry point and all routes
  api/client.ts         the only file that calls fetch
  hooks/                useFetch and one data hook per page
  storage.ts            everything that reads or writes localStorage
  lookups.ts            small helpers to find things in the case data
  shell/                frame of the app: header, nav, not found
  components/           shared: Panel, Badge, Spinner, ErrorBanner, ...
  bookmarks/            owns the bookmarks (Context)
  dashboard/            one folder per view (feature)
  people-locations/
  timeline/
  evidence/
  workspace/
  key-demo/             throwaway pages for the exercises
  effect-demo/
  race-demo/

server/                 read-only backend, only for local development
  caseData.js           loads the JSON files, checks evidence ids
  app.js                the REST endpoints (Express)
  index.js              starts the HTTP server
```

**Rule for shared vs. feature-local:** a component starts in the folder of the
view that uses it. It only moves to `components/` when a second feature uses it
and it knows nothing about either of them.

- Shared: `Badge`, used by the dashboard and the timeline. It only knows colours.
- Feature-local: `TimelineFilters`, only the timeline needs it.

# Presentational vs. feature components

**Rule:** if it loads data, works with the URL, or decides what is
shown, it is a feature component. If it only draws what it gets as props, it is
presentational.

| Feature | Presentational |
|---|---|
| `App` (routes, owns notes and evidence changes), `BookmarksProvider` (owns the bookmarks) | `Panel`, `Badge`, `Spinner`, `ErrorBanner`, `EmptyState` |
| `DashboardPage` (counts the reviewed evidence) | `StatCard`, `CaseSummaryCard`, `ReviewProgress` |
| `PeoplePage`, `PersonDetailPage`, `LocationsPage` (load data, pick the person, find their evidence) | `PersonCard`, `LocationCard` |
| `TimelinePage` (picks the events, builds the filter options) | `TimelineFilters`, `TimelineEventItem` |
| `TeamLayout`, `MainNav` (the active link depends on the URL) | `AppHeader`, `NotFoundPage` |
| `EvidencePage` (owns the filters, works out the visible list) | `EvidenceCard`, `EvidenceFilters`, `EvidenceDetail` |
| `WorkspacePage` (picks the bookmarked evidence), `HypothesisForm` (owns and saves the draft) | `BookmarkList`, `NotesList` |
| `BookmarkButton` (reads and changes the bookmarks) | `NoteEditor` (only owns the text being typed) |

Borderline: `RecentEvidenceList` and `RecentTimelineList` mostly draw, but they
also pick the last 5 items themselves.

# Bookmarks: Context or props?

The bookmarks are in a Context (`bookmarks/BookmarksContext.tsx`).

Honest answer: at the current size, props would have been good enough. The
callback only went through three components (`App`, `EvidencePage`,
`EvidenceCard`) to the bookmark button. Notes and review status still use props
for that reason.

Context is still worth it for the bookmarks: they are used on three pages, and
in Exercise 7 they come from a server. Pages only call `useBookmarks()` and get
`bookmarkIds` and `toggleBookmark(id)`. They do not know where the data comes
from, so only `BookmarksContext.tsx` has to change.

For Exercise 7, in `BookmarksContext.tsx`:

- `toggleBookmark` sends "add" or "remove" to the server instead of saving to
  localStorage.
- A message from the server goes through the same functions, e.g.
  `setBookmarkIds((ids) => addBookmark(ids, message.id))`.
- `addBookmark` and `removeBookmark` are safe to run twice, so a message that
  arrives twice does no harm.

# Render, event handler or effect?

- **Render:** everything I can calculate from props and state. Rendering twice
  must give the same result and change nothing outside, e.g. filtering the
  evidence list.
- **Event handler:** things that happen because the user did something, e.g.
  saving a bookmark on click.
- **Effect:** keeping something outside of React in sync with what is on
  screen, e.g. the document title, a key listener or loading data.

# Layers: components, hooks, API

| Layer | Files | Knows |
|---|---|---|
| Components | pages and everything below | how it looks, no `fetch` |
| Hooks | `hooks/` | loading, error, cancelling, try again |
| API | `api/client.ts` | URLs and `fetch`, nothing about React |
| Backend | `server/` | where the data is stored |

# Data flow from file to screen: the evidence list

```
public/data/evidence.json         the file
        |   read once when the server starts
        v
server/caseData.js                in memory
        |
        v
GET /api/evidence                 server/app.js (Express, port 3001)
        |   JSON over HTTP, passed on by the Vite proxy
        v
getEvidence()                     api/client.ts, calls fetch
        |   Promise<Evidence[]>
        v
useEvidenceData() -> useFetch()   hooks/, status loading / error / ready
        |   state.data.evidence
        v
EvidencePage                      adds review changes, filters, sorts
        |   one item per card as props
        v
EvidenceCard                      on screen
```

If one step silently stops, e.g. `useFetch` no longer calls `setState` in
`.catch`: everything looks fine as long as the server works, but when it is
down the spinner never goes away.

# UX decision: every page loads for itself

While data is loading, the header and the page title stay visible and only the
content is replaced by a spinner. An error appears in the same place, with a
"Try again" button. So the rest of the app can still be used: if only the
evidence fails, locations and timeline still work.

The error texts are short and say whether the server could not be reached or
answered with an error, because the first one usually just means that the
backend was not started.

**What I would do differently with more time:** remember data that is already
loaded. Now every page loads again on each visit, so with a slow server you see
the spinner every time.

# Prepared for Exercise 7 (WebSockets)

- `server/index.js` creates the HTTP server itself, so a WebSocket server can
  use the same port.
- `server/caseData.js` does not depend on Express. The WebSocket server can
  import `isKnownEvidenceId(id)` to check the ids in messages.
- `vite.config.js` already passes on `/ws` to the backend (`ws: true`).

# fetch() or WebSocket?

| | `fetch()`, e.g. `GET /api/evidence` | WebSocket, e.g. the shared bookmarks |
|---|---|---|
| Who can send data? | The browser asks, the server only answers. | Both sides, at any time. |
| How long does the connection live? | One request and one answer, then it is over. | Open until one side closes it (tab closed, server stopped, network gone). |
| How does the client learn about a change on the server? | Not at all, until it asks again. | The server sends a message as soon as it happens. |
| What happens after an error? | Ask again ("Try again" button). | Connect again and ask for the current state. |

We use both. The case data never changes while the app runs, so asking once with
`fetch()` is enough. The bookmarks can change at any moment in another tab, so the
server must be able to tell us without being asked.
