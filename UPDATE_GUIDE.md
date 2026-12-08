# Update Guide

Always start with `git switch -c my-change`, test in the browser, then commit.

## Add a project (file: `content/projects.js`)
1. Save a screenshot as `assets/img/my-project.webp` (1280x800 capture; under 200 KB via squoosh.app).
   Chrome tip: F12 -> Ctrl+Shift+M -> set 1280x800 -> Ctrl+Shift+P -> "Capture screenshot".
2. Copy one whole `{ ... }` block, add a comma after the previous block, paste, edit.
3. `title` and `summary` are required. Leave out `image`, `live` or `code` if you don't have them.
4. Set `category: "web"`, `"qa"` or `"security"`. Once projects use two or more categories, filter buttons appear by themselves.
5. Save and refresh. With more than 6 projects a "Show all projects" button appears (change the number in `content/profile.js`).
Undo: `git restore content/projects.js`

## Update what you're learning
Edit `content/learning.js`: change the status to "Completed" when you finish, or add a new block.

## Add a skill (file: `content/skills.js`)
Add `"New Skill"` inside an existing `items: [...]` list (comma-separated), or add a new `{ group: "...", items: [...] }` block.

Set `tracks: ["it"]`, `["ops"]` or `["it","ops"]` so the group shows under the right filter tab.

## Update a resume
Replace the PDF in `assets/doc/` (same file name), or edit `resumes` in `content/profile.js`.

## Add a job / certification (file: `content/experience.js`)
Copy an experience block to the top of the list. For a certification add `{ name: "...", url: "..." }` (url optional).

## Change a color
`css/tokens.css`: change `--color-accent` in the light block AND in both dark blocks. Check both themes.

## Hide / reorder a section
`content/profile.js` -> `sections`: set `enabled: false` or move the line.

## Update the resume
Replace `assets/doc/Resume.pdf` with the new file (same name).

## Do not edit
`js/render.js` and `css/styles.css` unless you want to change layout.
