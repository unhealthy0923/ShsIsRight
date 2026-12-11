# Project Structure

## Overview

`LILLY` is a static website built from HTML, CSS, and browser JavaScript. It has no package manager, application build step, or server-side runtime. The repository is published as a GitHub Pages project site.

```text
LILLY/
  index.html              PC-communications-inspired title / signup page
  login/
    index.html            ID/password screen before the main menu
    login.js              Client-side password check and main-menu redirect
  main.html               Main menu: stories, drawing, and other
  main.css                Imports the shared retro theme
  drawing/
    main.html             Drawing section
    main.css              Imports the shared retro theme
  fanfiction/
    main.html             Fanfiction section
    main.css              Imports the shared retro theme
  other/
    main.html             Other section
    main.css              Imports the shared retro theme
  src/
    retro.css             Shared visual system
    strings.js            Loads XML strings and adds back buttons
    strings.xml           Shared Korean and English interface strings
  images/
    1a315a6d498d2fac165af98d1408e08d.jpg  Landing-page CRT monitor frame
  .agent/
    README.md
    project-structure.md
    design-concept.md
    conversation-log.md
  AGENTS.md               Instructions for future project conversations
```

## Navigation and Runtime

- `index.html` is the GitHub Pages entry point. Its signup link opens the external Google Form in a new tab.
- `index.html` currently displays only the signup form link. `login/index.html` remains implemented but is intentionally not linked from the title page until requested.
- `main.html` is the site's main menu; section links lead to `fanfiction/main.html`, `drawing/main.html`, and `other/main.html`.
- Each section stylesheet imports `src/retro.css` using a relative path from its own directory.
- Pages load `src/strings.js`. It reads `src/strings.xml`, replaces elements marked with `data-string`, and prepends a browser-back button to `.main` pages. If browser history has no previous page, the button returns to the root `main.html`.
- `login/login.js` ignores the entered ID and checks the password in the browser. This static client-side gate is not security: the password is visible in the shipped JavaScript and `main.html` remains directly accessible. Use server-side authentication before protecting private content.
- Serve the site over HTTP so the browser can fetch the XML resource. For example, from the parent directory run `python -m http.server 8000 --directory LILLY`, then open `http://localhost:8000/`.
- `drawing.html` was removed because it had no project references; the active drawing route is `drawing/main.html`.

## Editing Guidance

- The active work branch is `1998_login`. Never modify the `main` branch; verify the active branch before editing.
- Keep shared labels in `src/strings.xml` and use `data-string` keys in HTML.
- Keep common visual rules in `src/retro.css`; avoid reintroducing duplicated section-specific themes.
- Preserve existing user-authored page content and verify relative paths after moving or adding pages.