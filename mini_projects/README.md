# Mini-projects

Small applied apps. Each one synthesizes a few chapters' worth of material into something you ship.

The skeleton density tapers as you progress: project 01 hands you a half-finished app to flesh out, the later ones ship just a spec.

| # | Project | Synthesizes | When to do it |
|---|---|---|---|
| 01 | `01_todo_api/` (in-memory CRUD) | ch 01–04 | After ch 02 |
| 02 | `02_url_shortener/` (Prisma) | ch 01–05 | After ch 05 |
| 03 | `03_notes_api_with_auth/` | ch 01–06 | After ch 06 |
| 04 | `04_file_upload_service/` | ch 05, 07, 08 | After ch 08 |
| 05 | `05_realtime_notifications/` | ch 05, 11 | After ch 11 |

## How to work on one

1. `cd` into the project folder, read the top-level `README.md` (it's the spec).
2. If there's a `starter/`, `cd starter && npm install && code .`. Fill the TODOs.
3. When the acceptance criteria pass: `cd ../reference` and diff your version against it.
4. If there's no `reference/`, that's deliberate — write your own, get it working, you own the design.
