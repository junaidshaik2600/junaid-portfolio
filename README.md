# Junaid's Portfolio

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Run it
Double-click `index.html`, or use VS Code's Live Server. Nothing to install.

## Where things live
| To change | Edit |
|---|---|
| Name, headline, intro, about, the two audience cards, email, links, resume downloads, hero card, contact | `content/profile.js` |
| Show/hide/reorder sections, "show all projects" limit | `content/profile.js` (`sections`, `settings`) |
| Jobs, education, certifications | `content/experience.js` |
| Skills and the filter tabs (IT / Quality & Ops) | `content/skills.js` (`tracks` on each group) |
| Projects and project categories (web / qa / security) | `content/projects.js` |
| What you're learning / where you're heading | `content/learning.js` |
| Colors, fonts, spacing (light + dark) | `css/tokens.css` |
| Layout and component styling | `css/styles.css` |
| Page title / description / social preview / icons | top of `index.html` |
| How sections are built | `js/render.js` (rarely needed) |

## Deploy (GitHub Pages)
Repo -> Settings -> Pages -> Deploy from branch -> `main` / root. Merging into `main` goes live in about a minute.

## Troubleshooting
- **Page is blank:** F12 -> Console. A red error is usually a missing comma or quote in the content file named in the error.
- **A project/skill is missing:** the console shows `[content] ... skipped. Missing: ...`. Add that field.
- **Image not showing:** check the path and upper/lower-case spelling; GitHub Pages is case-sensitive.
- **Icon not showing in the tab:** hard refresh (Ctrl+Shift+R); browsers cache tab icons for a long time.
- **Changes not visible online:** wait a minute, then hard refresh.

Light/dark theme, mobile menu, scroll reveal and the hero checklist animation respect reduced-motion settings. No libraries.
See `UPDATE_GUIDE.md` for step-by-step edits.
