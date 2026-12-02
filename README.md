# CampusPulse ✳

**A student-powered campus issue tracker.** CampusPulse gives students a simple way to report everyday campus problems, show which issues matter to the community, and make status visible.

## The problem

Campus issues such as unreliable Wi-Fi, broken classroom equipment, overflowing bins, and poorly lit walkways are often reported informally. Reports get scattered across chats, students cannot easily show how widespread a problem is, and there may be no visible status.

## The idea

CampusPulse turns reports into a shared, searchable community board.

### MVP features
- Create reports with a title, details, category, priority, and optional location
- Support an issue once per browser to show community interest
- Filter by category and search report text
- Sort by popularity, recency, or urgency
- Track Open, In progress, and Resolved states in sample issues
- Responsive layout for desktop and mobile
- Browser-local persistence using `localStorage`
- Basic input escaping and form validation

## Run it

1. Clone or download this repository.
2. Open `index.html` in a browser, or use the **Live Server** extension in VS Code.
3. Try searching, filtering, supporting an issue, and submitting a report.

No build step or package installation is required.

## Important: demo, not a live campus service

This version is a front-end prototype. Reports and votes are stored only in the current browser; other students cannot see them. The sample issues are illustrative, not verified reports from a real campus. There is no authentication, shared database, moderation, or official campus integration yet. Do not submit sensitive or identifying information.

## Next upgrades

1. **Shared backend:** Supabase or Firebase database with server-side validation.
2. **Trust & safety:** spam reporting, moderator review, rate limits, and clear community rules.
3. **Real status updates:** authorized campus staff or moderators can change issue status with an audit trail.
4. **Duplicate detection:** suggest similar existing reports before creating a new one.
5. **Impact dashboard:** show median time to resolution and issue categories with the most reports.
6. **Privacy-first deployment:** collect minimal personal data and document retention and access policies.

## Suggested stack for version 2

- Frontend: vanilla JavaScript first; React when the core workflow is proven
- Backend: Supabase Postgres or Firebase
- Auth: campus email verification if the institution supports it
- Hosting: GitHub Pages for the static demo; a backend host for the connected version

## Roadmap

- [x] Clickable MVP
- [x] Search, category filters, sorting, local votes, report form
- [x] Responsive styling and setup notes
- [ ] Shared database and authentication
- [ ] Moderator dashboard and real status workflow
- [ ] Deploy and test with a small student group

## License

MIT — see [LICENSE](LICENSE).
