# Development Guidelines

**Personal Portfolio Website — Individual Project 04**  
**SITE 1101 — ADA University**

## 1. Purpose and status

This document is the technical rulebook for the static portfolio. The approved requirements from `PERSONAL_PROFILE.md` and `WEBSITE_DESIGN_BRIEF.md` are binding. Implement the complete A LITTLE UNIVERSE OF ME game in the existing About Me section and verify the full experience without changing unrelated pages.

The website is a static portfolio intended for GitHub Pages. This document does not authorize README changes, configuration changes, dependency installation, commits, or pushes.

## 2. Binding course and project requirements

Future work must support these course requirements:

- A Home page with Madina's approved profile photograph.
- About and Projects pages.
- Exactly three projects, with title, Madina-approved description, and a YouTube video supplied by Madina for each:
  1. **Project 1 — Logic Gates**
  2. **Project 2 — Hour of AI**
  3. **Project 3 — Robotics**
- A working navigation bar and footer, including an icon/link to the GitHub repository.
- Clean, modular code and an understandable repository structure.
- A `README.md` explaining the project.
- Multiple meaningful commits that show gradual development. Madina performs all commits and pushes herself.
- A complete, genuine AI development conversation exported to Markdown.
- The optional bonus: an original, interactive, gamified resume, **A LITTLE UNIVERSE OF ME**, embedded in About Me.

The four main navigation sections are **Home**, **About Me**, **Projects**, and **Contact**. Do not make separate Skills or Resume pages. Light mode, the approved dark palette, typography, sticky header, mobile menu, responsive breakpoints, photo naming convention, and five-world resume game are approved in the design brief.

## 3. Technology choices — approved

### Approved baseline

- Use plain semantic HTML, CSS, and browser JavaScript.
- Use no framework, backend, package manager, build step, or required runtime dependency.
- Serve the same static files from VS Code Live Server and GitHub Pages.
- Use native browser features and keep dependencies to a minimum.
- Use relative URLs for pages, stylesheets, scripts, images, and links so the site works at the approved user-site address and remains portable if it is ever hosted under a repository subpath.

In simple terms, a relative URL starts from the website files rather than hard-coding a domain. This makes the same files work when the repository or published address changes.

### Web fonts

The font families **DM Serif Display** and **Nunito**, and local font hosting, are approved.

Store licensed `.woff2` files under `assets/fonts/`. This means the browser gets the fonts from the website itself instead of contacting a font company. Check the font license and keep its license notice with the files.

Do not load fonts from an external font service.

Use system fallback fonts so text remains readable if a local font file fails to load.

## 4. Approved, simplified repository structure

Keep the four HTML pages at the repository root so GitHub Pages can find `index.html` without extra setup. Use descriptive, lowercase kebab-case names. To keep this beginner-friendly, use one flat images folder, a small set of CSS files, and create optional folders/files only when they are needed.

```text
/
  index.html
  about.html
  projects.html
  contact.html
  README.md
  PERSONAL_PROFILE.md
  WEBSITE_DESIGN_BRIEF.md
  DEVELOPMENT_GUIDELINES.md
  assets/
    css/
      base.css
      layout.css
      components.css
      themes.css
      pages.css
      about.css
      resume-game.css
      resume-game-resume.css
    js/
      shared-ui.js
      theme.js
      projects.js
      resume.js
      gallery.js
      resume-game/
        input.js
        save.js
        world.js
        engine.js
        quick-resume.js
        panels.js
        education-world.js
        experience-world.js
        volunteering-world.js
        project-world.js
        skills-world.js
        ui.js
    data/
      home.js
      about-story.js
      about-interests.js
      about-values.js
      about-future.js
      education.js
      experience.js
      volunteering.js
      skills.js
      vision.js
      resume-game.js
      resume-projects.js
    fonts/
    images/
    icons/
```

This is the approved plan, not a request to create these folders now. Empty folders need not be created in advance. Add optional files only when a real feature needs them. For example, `gallery.js` is only needed if the photo gallery/lightbox is implemented; form-specific JavaScript is not needed unless an approved service requires it.

| Location | Purpose |
|---|---|
| Root HTML files | One page per approved navigation section; `index.html` is Home. |
| `assets/css/` | A few clearly named files: base styles, layout, reusable components, theme colors, and any small page-only rules in `pages.css`. |
| `assets/js/` | Plain browser scripts divided by feature; the filenames describe what each script does. No bundling or build step. |
| `assets/data/` | Small, topic-organized plain JavaScript data files, loaded before the scripts that render them. |
| `assets/images/` | All genuine, approved photos and screenshots. The existing naming prefix indicates which page/star uses each image, so separate subfolders are not needed. |
| `assets/icons/` | Small local SVG icons, only if needed. Avoid external icon libraries. |
| `assets/fonts/` | Approved, licensed local font files. |
| Root Markdown files | Course documentation and the README. Keep the existing profile and design brief at their current locations. |

In simple terms: the page files stay easy to find at the top level, and the `assets` folder holds the files that make them look and behave as intended. The CSS files separate visual concerns, while the JavaScript files separate features. Do not create empty or unnecessary folders.

## 5. Modular code standards — approved

### HTML

- Use semantic landmarks such as `header`, `nav`, `main`, `section`, and `footer`.
- Give each page one clear `h1`; maintain a logical heading hierarchy.
- Keep page structure in HTML and avoid using JavaScript to create ordinary page content unnecessarily.
- Use relative links and asset paths. Do not use root-absolute paths such as `/assets/...` because they can fail on a GitHub Pages project site.
- Use the approved four-section navigation consistently on all pages.

### CSS

- Keep styles separated by responsibility: base, layout, reusable components, themes, and small page-specific rules. Put page-only exceptions in `pages.css`; do not create a separate stylesheet for every page unless a later need justifies it.
- Define the complete approved light and dark palettes as CSS custom properties in one theme location. Do not scatter hex values through component rules.
- Use an explicit theme attribute/class on the document root and theme variables for text, surfaces, borders, controls, focus, and decoration.
- Use the approved palette and contrast findings in the design brief. Never use pure black. Do not use muted lilac alone for text or clickable star visibility.
- Use the approved BEM-style kebab-case class convention, for example `project-card__title` and `project-card--featured`. In simple terms, this names a component, its part, and any variation consistently. Use descriptive names and avoid deeply nested selectors.
- Use mobile-first rules and the approved breakpoints from the design brief: below 640 px, 640–767 px, 768–1023 px, 1024–1279 px, and 1280 px or more.
- Keep transitions and decorative movement subtle; honor `prefers-reduced-motion`.
- Avoid repeated overrides and `!important`; fix the source rule instead.

### JavaScript

- Give each script one clear job: shared header/footer (`shared-ui.js`), theme (`theme.js`), Projects videos, and the resume-game modules for input, save state, world drawing, engine/loop, Quick Resume, and interface.
- Keep form delivery in ordinary HTML until a provider is separately approved; do not create a form-service script preemptively.
- Keep behavior progressively enhanced: essential navigation and content should remain available if a nonessential animation or interaction fails.
- Avoid inline event handlers and avoid putting content strings inside layout/interaction files.
- Use descriptive `camelCase` names for variables and functions, and `kebab-case` for filenames.
- Validate the existence of optional elements before binding behavior so a page without that feature does not produce console errors.
- Do not add dependencies or libraries without explaining the need and getting approval.

### Shared navigation and footer

Do not copy and maintain separate versions of the navigation and footer on every page if one small shared solution can serve all pages.

**Approved approach:** each HTML page contains header/footer placeholders, and one plain `shared-ui.js` script inserts the shared semantic markup and handles the mobile menu. Use regular deferred scripts and local files; do not load partial HTML using `fetch()`. This keeps shared markup in one place without a build step or a server-only include mechanism.

Load local scripts with ordinary `<script defer src="...">` tags. Load each topic data file before the script that renders its data. Relative file paths and regular scripts work with Live Server and GitHub Pages without compiling or bundling anything. Test both environments; direct `file://` opening is an extra smoke test, not a replacement for Live Server.

### Comments and file length

- Add comments only when they explain a non-obvious decision, constraint, or interaction.
- Do not add comments that simply repeat the code.
- Prefer a focused file over a very long mixed-responsibility file. As a review trigger, reconsider a CSS or JavaScript file approaching roughly 250–300 lines; split only when the responsibilities are meaningfully separable.
- These line counts are guidance, not a requirement to fragment short or coherent code.

## 6. Updatable content system — approved approach

### Choice and browser compatibility

Keep content in small, plain JavaScript files under `assets/data/`, grouped by topic. Each file adds its data to the shared `window.portfolioContent` object; load the relevant topic files with normal deferred script tags before their page renderer.

In simple terms, each topic has a small JavaScript file containing editable data. The browser reads it like any other local script. Do not use `fetch()` to load JSON or HTML fragments, and do not require JavaScript ES-module imports. Those approaches can be restricted when a page is opened directly using a `file://` URL. Regular local scripts avoid that common limitation and work on Live Server and GitHub Pages. Use relative paths throughout.

Live Server is the recommended development environment. Confirm the same content and scripts work on GitHub Pages. Direct browser opening is an extra smoke test; do not add a backend or build step to support it.

Data files contain content and references only. Page layout and interaction scripts read the data and render it into reusable templates. Adding an item should not require editing layout code. Every game/reusable content entry has a stable `id` and a `zone` set to exactly one of `education`, `experience`, `volunteering`, `skills`, `projects`, or `dreams`. About-only narrative, interest, and values copy lives in separate `about-*.js` data files and is not game/reusable entry data, so it does not receive a zone. The About portrait and interest-card photo paths are also stored in those About data files as relative paths; they remain page-only media. The game and Quick Resume use the zone-tagged education, experience, volunteering, skills, and project data; do not duplicate personal facts in game logic. The Home introduction is a top-level string, not a zone entry, because `home` is not an allowed zone. Keep only the three approved projects in project data; the Projects page itself is outside the current About Me update.

### Approved content record fields

These are field descriptions, not real entries. Descriptions, dates, alt text, and personal details remain Madina-provided content.

| Record | Suggested fields |
|---|---|
| Education | Stable `id`; `zone: "education"`; approved institution, school, program, and period. |
| Experience | Stable `id`; `zone: "experience"`; approved title; organization/role if approved; approved period and description. |
| Volunteering | Stable `id`; `zone: "volunteering"`; approved title, role, status, and description. |
| Skills | Stable `id`; `zone: "skills"`; approved category label and item list. |
| Vision | Stable `id`; `zone: "dreams"`; approved text. |
| Photo | Stable `id`; `zone` from the approved list; relative file path using the design-brief naming convention; Madina-approved alt text or decorative flag; optional approved caption; optional gallery/group ID. |
| Project | Stable `id`; `zone: "projects"`; exact approved title; approved course label; approved description; YouTube video URL; optional ordering value. Only Logic Gates, Hour of AI, and Robotics are allowed. |
| World | Stable `id`; exact world title; one `zone` from the approved list; referenced discovery and challenge IDs; display order. |
| Discovery | Stable `id`; `zone`; a reference to its topic record; optional photo-slot IDs; no duplicate personal copy. |
| Challenge | Stable `id`; world ID; challenge type and task data; completion badge ID; neutral UI instructions only. |
| Photo slot | Stable `id`; `zone`; planned relative `src`; `[ALT TEXT TO BE PROVIDED BY MADINA]`; availability state; optional gallery ID. |

Use stable IDs so photos, discoveries, challenges, badges, and topic records can be linked even if their display order changes. Keep discovery state separate from content data. Save only explored-world IDs, completed-challenge IDs, collected-item IDs, XP, and badge IDs in `localStorage`; never store personal content.

### How to add a new experience

1. Confirm that Madina has supplied and approved the experience title, description, category, dates, and any organization or role details to be shown publicly.
2. If any detail is missing, leave its placeholder or ask Madina. Never fill gaps by guessing.
3. Add one new experience record to `assets/data/experience.js` using the agreed fields, `zone: "experience"`, and a unique stable ID.
4. Link only photo IDs that exist in the photo records and point to real, approved image files.
5. Check that the experience appears in the intended About Me or constellation panel without changing layout code.
6. Test the related page, links, keyboard access, and any images before asking Madina to review it.

Illustrative-only field values must be unmistakably fake, for example: `[FAKE PLACEHOLDER EXPERIENCE TITLE]`, `[TEXT TO BE PROVIDED BY MADINA]`, and `[FAKE PLACEHOLDER DATE]`. Do not publish these as real entries.

### How to add new photos

1. Use a genuine photo supplied and approved by Madina. Do not use stock or generated images.
2. Choose the correct page/star folder and follow the naming convention in `WEBSITE_DESIGN_BRIEF.md`.
3. Resize and optimize a copy of the image while keeping the original safe outside the deployed site if desired.
4. Add a photo record with its relative path and Madina-approved alt text. Use a decorative flag only when the image conveys no information.
5. Link the photo record to its experience, project, or constellation star in the content data.
6. Preview the image at mobile and desktop sizes and check that the correct subject remains visible.
7. Check the browser console and page for missing-image errors before requesting review.

If a sample is needed before real content exists, use only a clearly marked fake placeholder path/name such as `[FAKE PLACEHOLDER IMAGE — NOT A REAL PHOTO]`; do not create or publish an image pretending to depict Madina.

## 7. Interactive resume: technical approach

Keep **A LITTLE UNIVERSE OF ME** within About Me. Implement the complete five-world game only in the existing universe section; leave the rest of About Me and all other pages unchanged.

- Use plain deferred scripts under `assets/js/resume-game/`, each with one responsibility: input, save state, hub/world drawing, engine and animation loop, Quick Resume rendering, and interface controls. Share data through `window.portfolioContent`; do not use modules, `fetch()`, frameworks, or a build step.
- Keep five world definitions, discovery references, challenge definitions, collectible item IDs, and photo slots in data files. World/discovery records use stable IDs and an approved `zone`; personal text remains in the existing topic data. Quick Resume reads those same data records and remains available from the start screen and game UI.
- Build the shell with a code-drawn canvas, a player, central hub, five gates, responsive input, camera/collision, proximity interactions, pause controls, and a quest/progress display. Use only the approved palette and theme variables.
- Save explored-world IDs, completed-challenge IDs, collected-item IDs, XP, and badge IDs to a key separate from the theme. Do not save names, photos, experience details, or any other personal content.
- If browser storage is unavailable or fails, continue in memory and announce that progress will not be remembered. Reset progress clears only the game save.
- Support WASD/arrow movement, Space/E interaction, Escape pause, and a labeled touch joystick or drag control plus an interact button. Prevent page scrolling only while the game canvas has keyboard focus.
- Make controls keyboard-operable with visible focus. Use semantic dialogs/panels; restore focus to the opening control; announce world changes, collected items, hints, and opened panels. Keep Quick Resume usable without play.
- Render missing photo slots as neutral placeholders without requesting unavailable files. Keep the approved alt-text placeholder until Madina supplies exact alt text.
- Pause the `requestAnimationFrame` loop when the tab is hidden. Handle canvas resize and high-DPI rendering. Respect `prefers-reduced-motion` with reduced animation and discrete movement.
- Keep challenges short, intuitive, non-timed, and non-punishing; never add a fail state or lock personal information behind progress. Include all five playable worlds, three Innovation Lab challenges, collectibles, badges, Quick Resume, and the final scene in the complete implementation.

## 8. Theme system — implementation rules

- Light mode is the default for first-time visitors, regardless of operating-system preference.
- Dark mode is optional and enabled by the visitor using the visible toggle.
- Remember an explicit theme choice using browser storage, separately from the discovered-star IDs. If storage is unavailable, retain a usable light-mode default and explain any limitation during review.
- Prevent a flash of the wrong theme: set the theme attribute before the main stylesheet paints, using a small, guarded early initializer that reads only a valid saved light/dark value and otherwise selects light.
- If the saved value is missing or invalid, use light mode.
- Define both approved palettes as CSS custom properties from the design brief. Do not create a second conflicting palette or hard-code theme colors throughout component files.
- Check text, controls, outlines, focus indicators, gradients, and translucent surfaces in both themes against WCAG AA before approval.
- Do not use pure black. Ensure all links and star states remain visibly identifiable in both themes.

## 9. Images and icons — implementation rules

### File naming and formats

- Follow the approved naming convention and examples in `WEBSITE_DESIGN_BRIEF.md`; keep filenames lowercase and descriptive.
- Prefer **WebP** for photographs and project screenshots. Use **AVIF** only if it can be provided with a WebP fallback and tested on target browsers.
- Use **SVG** for simple local icons and crisp interface illustrations; use **PNG** only when transparency or lossless detail requires it.
- Do not add third-party icon packages. Prefer a small local icon or a simple text label where appropriate.

In simple terms, WebP keeps photos smaller, SVG keeps simple icons sharp at any size, and PNG is reserved for cases that need transparent backgrounds or exact pixels.

### Approved size budgets

These approved targets limit download time. Retained images must remain readable and must not be compressed beyond usefulness:

| Image use | Suggested maximum per file |
|---|---:|
| Home/center portrait | 350 KB |
| About/resume photo | 250 KB |
| Small local SVG icon | 50 KB |

Prepare appropriately sized images instead of relying on the browser to download a very large original and shrink it. Use responsive image sources when helpful. Include intrinsic width and height to reduce layout shift.
The Projects page uses Madina-provided YouTube embeds instead of project photos or screenshots. Load the embeds lazily and provide a direct YouTube link as a fallback; do not download or store separate project video files.

### Loading, alt text, and missing images

- Do not lazy-load the above-the-fold hero portrait. Use lazy loading for below-the-fold photos and galleries where appropriate.
- Every informative image needs accurate alt text approved by Madina. Until supplied, retain `[ALT TEXT TO BE PROVIDED BY MADINA]`; do not invent a description.
- Decorative images may use empty alt text only when they add no information and do not act as controls.
- If an image is missing, show a neutral styled placeholder with a clear non-public development marker. Never leave a broken-image icon or silently substitute an unrelated photo.
- Check all image paths and the browser console on every page before a commit.

## 10. Accessibility and responsive rules

- Use semantic HTML, one meaningful `h1` per page, a logical heading order, landmarks, and descriptive link/control names.
- Ensure all functionality works by keyboard, with a logical tab order and a clearly visible focus indicator in both themes.
- Meet the contrast requirements and verify rendered colors, including gradients and translucent surfaces.
- Do not use color as the only way to show links, selection, progress, errors, or star discovery.
- Provide approved alt text for informative photos; no invented personal descriptions.
- Respect reduced-motion settings and avoid flashing or forced animation.
- Check text zoom, wrapping, touch target size, and narrow-screen overflow.
- Use exactly the approved responsive ranges: below 640 px; 640–767 px; 768–1023 px; 1024–1279 px; and 1280 px or more.
- At narrow widths, stack content, use the approved compact menu, keep cards readable, and make constellation controls and panels touch-friendly.

## 11. Contact form — options and recommendation

GitHub Pages serves static files and does not process or securely deliver form submissions by itself. A browser-only form cannot safely send or store messages without an external receiver.

| Option | Advantages | Disadvantages and privacy implications |
|---|---|---|
| Third-party hosted form service | Can receive submissions without displaying Madina's email address; may provide spam filtering and submission handling. | Requires an external provider/account, provider endpoint and privacy review; submitted messages and possibly metadata/IP information may be processed or stored by that provider. Free plans may have limits. |
| Plain email link (`mailto:`) | Simple, no form backend or service account. | Requires publishing an email address in a link/page source, contrary to the current privacy preference; depends on the visitor having a configured email app and does not provide a normal on-site form. |
| No form for now; show approved social/contact links | No form processor and minimal integration. | Does not satisfy the desired form experience unless another approved contact route is provided. |

**Recommendation for approval:** use a reputable hosted form service only after Madina reviews its privacy policy, data retention, spam controls, and terms. Do not select, register for, configure, or connect any service until Madina explicitly approves a provider and approach. Minimize fields and do not request sensitive information. Keep the current form as visual-only until its delivery method is approved.

## 12. Pre-commit testing checklist

Before requesting review or making a commit, check the changed pages and report the results of this checklist:

- [ ] Each page opens without a blank screen or obvious layout break.
- [ ] No JavaScript errors appear in the browser console.
- [ ] Shared navigation and footer work on every page.
- [ ] All page links, project links, repository links, and approved social links work.
- [ ] Light mode is the first-visit default; the dark toggle works and a selected theme is remembered.
- [ ] Resume progress saves only world, challenge, collectible, XP, and badge state; reset clears only the game save.
- [ ] If browser storage is unavailable, the theme and game still work without saving.
- [ ] The chosen font loads or a readable fallback appears.
- [ ] Mobile-width layout works at the approved breakpoints without horizontal overflow.
- [ ] Keyboard navigation reaches every link, button, star, panel, lightbox, and form control; focus is visible.
- [ ] Reduced-motion preference is respected.
- [ ] No missing or broken images; placeholders are intentional and clearly neutral.
- [ ] All informative photos have approved alt text.
- [ ] Project titles are exactly Logic Gates, Hour of AI, and Robotics, with approved Project 1–3 mapping.
- [ ] Form behavior is not presented as working delivery until an approved receiver has been configured.
- [ ] Test with VS Code Live Server. Smoke-test direct browser opening if it is part of the chosen workflow.

Record which items were tested and any known limitations; do not report an unrun check as passing.

## 13. Git and GitHub workflow

### Commit rules

- Make small, meaningful commits after coherent changes rather than one large final commit.
- Suggested format: `type: short description` (for example, `docs: add development guidelines` or `feat: add responsive navigation`).
- Before each commit, review changed files and run the testing checklist.
- **The AI agent must never commit or push.** The agent should tell Madina when the requested work is ready, suggest a commit message only if useful, and leave all Git commands to Madina.
- Do not stage unrelated files. Do not commit credentials, tokens, private data, unapproved photos, or unfinished fake content.

Beginner command pattern (Madina runs commands herself, from the repository folder):

1. `git status` — see which files changed.
2. `git add <file-or-folder>` — stage only the intended files.
3. `git status` — confirm the staged list.
4. `git commit -m "type: short description"` — save the changes locally.
5. `git push origin <branch-name>` — send the commit to GitHub after reviewing it.

Do not run these commands for Madina. The branch and remote name must be checked rather than assumed.

### Suggested project sequence

1. Confirm the approved repository name, public visibility, and documentation.
2. Create the basic static page shells and shared navigation/footer.
3. Add the approved theme variables, toggle, and typography.
4. Complete the responsive Home page with approved text and portrait.
5. Implement and test the complete A LITTLE UNIVERSE OF ME game in the existing About section.
6. Add the three approved project cards and genuine supplied images.
7. Add the approved Contact layout and, only after approval, form delivery service.
8. Complete accessibility, responsive, image, and browser testing.
9. Finalize the README, deployment check, and complete AI chat export.

Treat each as a possible commit point. Madina performs all Git commands herself.

### GitHub Pages deployment (beginner overview)

The course requires a public repository and a working published link. The approved setup is the main user-site address. After Madina approves the deployment step:

1. Rename the existing repository to `ada-madina27181.github.io` as Madina has planned; confirm it is public and contains `index.html` at its root. The resulting site address should be `https://ada-madina27181.github.io/`.
2. Push the reviewed site files to GitHub using Madina's own Git commands.
3. In the repository's **Settings → Pages**, choose deployment from the `main` branch and the repository root folder (`/`); do not add a build system.
4. Wait for the Pages deployment to finish and open the published URL in a private/incognito window.
5. Test navigation, images, fonts, theme selection, and all links on the published site.
6. Share the working published link only after verifying it.

Relative asset and page links are still required; they prevent the pages from depending on a particular URL layout.

The GitHub username, user-site repository name, hosting style, deployment branch, and publishing folder have been confirmed. Do not rename the repository, change its visibility, deploy, or push on Madina's behalf.

## 14. README.md plan — do not write it in this task

The future README should explain, in clear beginner-friendly language:

- Project purpose and a concise project overview using Madina-approved wording.
- The verified live website link (expected address: `https://ada-madina27181.github.io/` after deployment is complete).
- Features and the four main sections, including the interactive resume if approved and implemented.
- Repository structure and the purpose of the important folders.
- How to run the site locally with Live Server and any direct-open limitations.
- How to update approved content and add photos using the data/content guide.
- Technologies used (plain HTML, CSS, JavaScript, GitHub Pages, and approved local fonts or service).
- An honest AI-usage section explaining how assistance was used while making clear Madina supplies and approves all personal text.
- Credits/licenses for fonts or other approved dependencies, if any.

Do not modify `README.md` as part of this planning task.

## 15. AI development and chat-export rules

- Work in small, reviewable stages. Before each implementation stage, explain the proposed changes and ask Madina for approval.
- After approval, implement only that stage; do not expand scope or make large unrequested changes.
- Explain what changed and how it was checked in simple language.
- Stop after each stage and wait for Madina's review and explicit approval before starting the next stage.
- When requested work is ready, report what changed and how it was tested. Never commit or push.
- Keep a complete export of the actual AI development conversation in Markdown at regular milestones and at project completion, as required by the course.
- The export must contain the real development conversation. Never invent, reconstruct, fabricate, or present a summary as the full transcript.
- Before saving or publishing an export, check for passwords, tokens, or other sensitive material. If the real conversation contains private or sensitive information that conflicts with the full-export requirement, stop and ask Madina how to handle it; do not silently alter it or publish it.

## 16. Content authenticity and publication rules

These rules repeat the binding requirements in the personal profile and design brief:

- **The AI agent must not write, invent, rephrase, polish, improve, shorten, or expand any public-facing text about Madina, her background, experiences, personality, achievements, projects, interests, or goals.**
- Use only public text Madina personally provides and approves. Preserve it exactly, word for word. Do not correct style or grammar; if a possible error is noticed, point it out and ask Madina.
- Until Madina supplies approved wording, use only the explicit placeholders from the design brief, including `[TEXT TO BE PROVIDED BY MADINA]`, `[PROJECT DESCRIPTION TO BE PROVIDED BY MADINA]`, `[PHOTO TO BE PROVIDED BY MADINA]`, `[ALT TEXT TO BE PROVIDED BY MADINA]`, `[CONTACT INFORMATION TO BE PROVIDED BY MADINA]`, and `[SOCIAL LINKS TO BE PROVIDED BY MADINA]`.
- The AI may write only neutral functional interface labels, such as **Home**, **About Me**, **Projects**, **Contact**, **Name**, **Email**, **Message**, **Send**, **Open menu**, and **Close**.
- Do not invent personal stories, facts, responsibilities, qualifications, achievements, dates, statistics, testimonials, project details, skill levels, images, or future goals. Ask Madina when information is missing.
- Do not write generic AI biography sentences. Every public claim must be supported by confirmed information and expressed in Madina's own approved wording. Do not automatically publish everything in the internal profile; obtain approval for each item intended for the website.
- Any published personal description must be concise and evidence-based as supplied and approved by Madina; the AI must not edit it to make it concise.
- Keep the personal profile as internal reference, not automatic public copy. Distinguish private context from information approved for publication.
- Do not exaggerate student or beginner experience into professional expertise.
- Preserve an authentic, professional voice by using Madina's own approved words; do not simulate that voice.
- Get Madina's review and explicit approval before publishing any personal description or visual asset.
- Projects must remain exactly **Logic Gates**, **Hour of AI**, and **Robotics**. Do not add other coursework or activities to the Projects section.
- Explicitly exclude all Formula 1-related information, interests, experiences, applications, and references.
- Explicitly exclude Sinus Academy completely.
- Do not present completed volunteering, including Birgə Addım, as current activity.
- Do not invent academic achievements, technical abilities, or proficiency levels.
- Use only genuine photographs/screenshots supplied and approved by Madina. Never use stock photos or AI-generated images.

All examples in these guidelines are explicitly fake placeholders and must never be treated as real website content.

## 17. Privacy and security

- Do not publish Madina's email address, phone number, private contact details, or sensitive personal information without her explicit approval.
- Do not store passwords, access tokens, API keys, private messages, or unnecessary personal data in the repository.
- Do not put credentials in HTML, JavaScript, CSS, Markdown, Git history, or a public contact form.
- Do not add analytics, trackers, external services, font requests, or form providers without explaining their data handling and getting approval.
- Collect only the minimum contact-form information needed. Do not request sensitive data.
- Review photos, alt text, public profile content, links, and AI chat exports for unintended private details before publication.
- If uncertain whether information is private or approved for publication, do not publish it; ask Madina.

## 18. Approved decisions and deferred items

### Approved decisions

- **Repository layout:** four HTML files at the root with a simplified `assets/` structure. Keep the image folder flat and create optional folders/files only when needed.
- **Technologies:** plain HTML, CSS, and JavaScript; no framework, backend, package manager, or build step.
- **Data and scripts:** small topic data files under `assets/data/`, loaded with regular deferred scripts before their renderers. Avoid `fetch()` and required ES-module imports so the same setup works in VS Code Live Server and GitHub Pages.
- **Shared elements:** one `shared-ui.js` for the navigation, mobile menu, and footer rather than repeating them on each page.
- **CSS:** the approved CSS file split and CSS custom properties, BEM-style class names, and approximate 250–300-line review trigger. Keep page-specific styles in one `pages.css` until separate files become genuinely useful.
- **Fonts:** self-host licensed DM Serif Display and Nunito `.woff2` files.
- **Images:** approved naming convention, formats, and per-file size budgets in Section 9.
- **Resume-game progress:** save only explored-world IDs, completed-challenge IDs, collected-item IDs, XP, and badge IDs in `localStorage`, separately from the theme preference. Provide **Continue**, **New Journey**, and **Reset Progress** when applicable. If storage is unavailable, keep the game working in memory without storing personal data.
- **Form:** it is acceptable to consider a hosted form provider after a privacy review. Do not select or set up a service now, and do not publish Madina's email address.
- **GitHub Pages:** username `ada-madina27181`; main user-site URL `https://ada-madina27181.github.io/`; repository to be renamed by Madina to `ada-madina27181.github.io`; publish the `main` branch from the repository root.

### Deferred items

- Do not rename the repository, configure or publish GitHub Pages, commit, or push on Madina's behalf.
- Do not choose or configure a form provider until a later privacy review and Madina's explicit approval.
- Keep personal text, project descriptions, photos, alt text, contact details, and social links as placeholders until Madina supplies and approves them.

The technical choices above are approved subject to the compatibility requirement: verify that the data and script approach works with both VS Code Live Server and GitHub Pages and requires no build step. Explain each future implementation step to Madina in simple language and pause for her review before proceeding to the next stage.
