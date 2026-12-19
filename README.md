# EmeraldFlow Kanban

Multi-project, multi-row Kanban board built with the **Dr. Doom Emerald** productivity aesthetic (`System → Dark → Light` theme engine), per-project participant & role permissions, email status reporting, and Google Drive sync.

## Key Features
- **Multi-Project Tabs**: Organize multiple initiatives with optional custom tab names.
- **Multi-Row Kanban Boards**: Add named Kanban rows (e.g., `Week 1`, `Dependency XYZ`) per project, each with `To Do`, `In Progress`, `Review`, and `Done` columns.
- **Dynamic Row-Priority Budget**: Enforces a 24-row workspace budget, dynamically scaling the maximum allowed projects (8 down to 1) as rows are added to keep focus and performance sharp.
- **Participants & Role-Based Permissions**:
  - **Project Owner** (minimum 1 per project): Add/edit/delete tasks, add/rename/delete Kanban rows, manage participants, and sync to Drive.
  - **Project Collaborator**: Move existing tasks between columns and rows, and add timestamped notes.
  - **Cross-Project Reuse**: Quick-add participants from other tabs to avoid rework.
  - **Per-Tab Visibility**: Signing in with an email filters visible tabs to projects where that user is an Owner or Collaborator.
- **Email Status Reports**: Pre-populates recipients from project roles and opens directly in **Gmail Web**, **Outlook Web**, or **Native Email Client** (`mailto:`).
- **Storage & Security**: Defaults to `localStorage` with zero hardcoded API keys or secrets. Supports native Google Apps Script `DriveApp` sync and optional user-provided OAuth 2.0 Client ID for static hosting.

## Links & Documentation
- **Live App:** https://haroldjpcastro.github.io/emerald-kanban/
- **Canonical Guide & Synthetic Example:** https://haroldjpcastro.github.io/tools/emerald-kanban/
- **Portfolio:** https://haroldjpcastro.github.io/
- **Custom / White-Label Inquiries:** https://calendar.app.google/KG8VgEm2BWaaafAU6

## Limitations & Scope
- Defaults to browser-local `localStorage`. Optional Google Drive sync uses user-provided OAuth credentials or native Apps Script `DriveApp`.
- User-facing Owner/Collaborator roles govern UI behavior inside the board rather than enterprise SSO or server-enforced ACLs.
- Not designed as a real-time multiplayer workspace or full Asana replacement (no Gantt/timeline dependencies or native Asana import).