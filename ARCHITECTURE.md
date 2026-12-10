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
