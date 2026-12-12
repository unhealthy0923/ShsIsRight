# Project Structure

## Overview

`LILLY` is a static website built from HTML, CSS, and browser JavaScript. It has no package manager, application build step, or server-side runtime. The repository is published as a GitHub Pages project site.

```text
LILLY/
  index.html              PC-communications-inspired title / signup page
  login/
    index.html            ID/password screen before the main menu
    login.js              Client-side password check and menu-page redirect
  1979/
    inbox/
      main.html           Main menu: stories, drawing, and other
      main.css            Imports the shared retro theme
      drawing/
        main.html         Drawing section
        main.css          Imports the shared retro theme
      fanfiction/
        main.html         Fanfiction section
        main.css          Imports the shared retro theme
      other/
        main.html         Other section
        main.css          Imports the shared retro theme
    menu/
      index.html          Numbered service menu after successful login
    sent/
      main.html           Sent-mail list
  2027/                   Same inbox, menu, and sent structure as 1979/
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

- `index.html` is the GitHub Pages entry point. Its primary action links to `login/index.html`.
- The title page currently exposes login rather than the signup form. The previous Google Form URL is not shown on the title page.
- `1979/inbox/main.html` is the site's main menu; section links lead to `fanfiction/main.html`, `drawing/main.html`, and `other/main.html` (displayed as `3. 영상`).
- The drawing, fanfiction, and other section lists share four columns: number, prefix, title, and sender.
- Each section stylesheet imports `src/retro.css` using a relative path from its own directory.
- Pages load `src/strings.js`. It reads `src/strings.xml`, replaces elements marked with `data-string`, and prepends a browser-back button to `.main` pages. If browser history has no previous page, the button returns to the root `main.html`.
- After a successful login, `login/login.js` routes the `19791127` password to `1979/menu/index.html` and the `2027` password to `2027/menu/index.html`. Each menu links to its own inbox and sent pages. The ID is ignored; the password check is client-side and is not security. The shared back button returns to the matching inbox.
- `src/strings.js` appends the shared `접속 정보 / 접속자 : 해숭이` line to each HTML page that loads it.
- Serve the site over HTTP so the browser can fetch the XML resource. For example, from the parent directory run `python -m http.server 8000 --directory LILLY`, then open `http://localhost:8000/`.
- `drawing.html` was removed because it had no project references; the active drawing route is `drawing/main.html`.

## Editing Guidance

- The active work branch is `1998_login`. Never modify the `main` branch; verify the active branch before editing.
- Keep shared labels in `src/strings.xml` and use `data-string` keys in HTML.
- Keep common visual rules in `src/retro.css`; avoid reintroducing duplicated section-specific themes.
- Preserve existing user-authored page content and verify relative paths after moving or adding pages.