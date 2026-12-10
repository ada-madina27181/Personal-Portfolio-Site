# Website Design Brief

**Personal Portfolio Website — Individual Project 04**  
**SITE 1101 — ADA University**

## 1. Purpose and status

This is the planning source of truth for the website's visual and interaction design. It is a design brief, not website copy or implementation code. Items marked approved have been confirmed by Madina; remaining proposals require her review.

The website's public-facing personal text, project descriptions, and image descriptions must come from Madina. Until she supplies and approves them, use the explicit placeholders in this brief. Do not write, paraphrase, polish, shorten, or expand personal copy.

## 2. Confirmed structure and project scope

The website has exactly four main navigation sections:

1. **HOME**
2. **ABOUT ME**
3. **PROJECTS**
4. **CONTACT**

- Skills are part of About Me; there is no separate Skills page.
- The interactive resume, **A LITTLE UNIVERSE OF ME**, is embedded in About Me; there is no separate Resume page.
- Projects contains exactly:
  1. **Logic Gates**
  2. **Hour of AI**
  3. **Robotics**
- The project names above are fixed as written. Do not rename or replace them.
- Public content and visual assets must be reviewed by Madina before publication.

## 3. Overall visual direction

### Confirmed feeling

Light, airy, elegant, warm, cheerful, alive, dreamy, and immersive without feeling childish or chaotic. Keep the result refined and professional, with open layouts and generous whitespace. Allow more creative freedom for animation, interaction, and visual effects while keeping them coherent and comfortable. Avoid a generic developer portfolio, dark coding aesthetic, or recognizable AI-generated template.

### Composition and visual language

- Use open layouts, generous spacing, soft rounded containers, and pill-shaped controls.
- Combine capsule or arch-shaped image framing with fine outlines and carefully controlled cropping.
- Use frosted-glass surfaces selectively for cards and the footer; keep text areas sufficiently opaque for legibility.
- Use soft blended lilac gradients and organic cloud-like shapes as background details.
- Use small four-pointed stars and sparkles in lilac, peach, and butter yellow to connect visually to the constellation resume.
- Keep decoration behind or outside content. Never let it obscure text, controls, or photographs.
- The inspiration qualities are references only. Do not reproduce an existing composition or its pink, mint, blue, black-text, or black-button palette.

## 4. Color system

### Confirmed light palette

The following hex values are supplied by Madina:

| Color | Hex | Intended role |
|---|---|---|
| Almost-white lavender | `#FBF9FF` | Main page background |
| Very light lilac | `#F1EAFC` | Alternate section backgrounds |
| Soft lavender | `#E4D8F7` | Cards, borders, and gradient stops |
| Pastel purple | `#CDB8EF` | Accents, hover fills, and accessible text-bearing button fills |
| Muted lilac | `#A88BD6` | Key visual accents, icons, and non-text emphasis |
| Dark lavender | `#554568` | Main text and high-contrast controls; never use pure black |
| Soft peach | `#F9DFD8` | Small complementary accents |
| Butter yellow | `#FFF0BD` | Sparkles and small highlights |

### Proposed usage rules

The target distribution is approximately **75% light backgrounds, 15% lilac details, and 10% complementary colors**. Treat this as a visual balance, not a requirement to fill exact measured areas.

- Use `#FBF9FF` for the default page canvas and large open areas.
- Alternate with `#F1EAFC` for section bands and broad background transitions.
- Use `#E4D8F7` for card surfaces, subtle outlines, dividers, and low-contrast gradient blends.
- Use `#554568` for all main and supporting text, navigation text, links, and readable icon labels. Never use pure black.
- Use `#CDB8EF` for filled text-bearing buttons with `#554568` text, selected states, and hover fills. Use `#554568` text on its pastel fill.
- Use `#A88BD6` for icons, illustration details, and other non-text accents. Do not use it as small text or as a text-bearing button fill with `#554568`; the contrast is insufficient.
- Use `#F9DFD8` and `#FFF0BD` sparingly for small decorative accents, sparkle fills, or clearly separated highlights. Put `#554568` text on these surfaces if text is necessary.
- Use low-opacity lilac blends for background mesh effects only. Keep text and controls on a sufficiently solid surface.
- Keep borders subtle for decoration, but give interactive controls a distinct outline or focus indicator.
- Use an underline or another non-color cue for links so link meaning does not depend on color alone.

### Contrast check

Contrast ratios below were calculated using the WCAG relative-luminance formula. For normal text, target at least **4.5:1**; for large text, at least **3:1**. Important non-text controls and focus indicators should have at least **3:1** contrast against adjacent colors.

| Text / foreground | Background | Contrast | Result |
|---|---|---:|---|
| `#554568` | `#FBF9FF` | 8.24:1 | Pass |
| `#554568` | `#F1EAFC` | 7.35:1 | Pass |
| `#554568` | `#E4D8F7` | 6.34:1 | Pass |
| `#554568` | `#CDB8EF` | 4.80:1 | Pass |
| `#554568` | `#F9DFD8` | 6.80:1 | Pass |
| `#554568` | `#FFF0BD` | 7.57:1 | Pass |
| `#554568` | `#A88BD6` | 3.01:1 | Large text only; not normal text |
| `#A88BD6` | `#FBF9FF` | 2.74:1 | Fail for meaningful control boundaries; decorative use only |

The values are for the listed solid color pairs. Gradient overlays, transparency, image backgrounds, and additional states must be checked again against the actual rendered colors before implementation is approved.

### Dark palette — approved

Light mode is the default. Dark mode is an optional visitor-selected mode, and the selection should be remembered. Madina approved this soft, dusk-like palette:

| Color | Hex | Intended role |
|---|---|---|
| Dusk violet | `#241C30` | Main page background |
| Twilight violet | `#30263D` | Alternate sections and large surfaces |
| Soft indigo-lilac | `#3B304A` | Cards and raised surfaces |
| Cloud lavender | `#F3ECFC` | Main text |
| Mist lavender | `#DCD2EC` | Supporting text |
| Lilac accent | `#CDB8EF` | Links, focus rings, and visible controls |
| Soft accent | `#B9A6D4` | Secondary details and icons |
| Peach | `#F9DFD8` | Small warm highlights |
| Butter yellow | `#FFF0BD` | Small sparkle highlights |

Dark-mode contrast checks:

| Text / foreground | Background | Contrast | Result |
|---|---|---:|---|
| `#F3ECFC` | `#241C30` | 14.19:1 | Pass |
| `#F3ECFC` | `#30263D` | 12.39:1 | Pass |
| `#F3ECFC` | `#3B304A` | 10.67:1 | Pass |
| `#DCD2EC` | `#241C30` | 11.27:1 | Pass |
| `#DCD2EC` | `#30263D` | 9.84:1 | Pass |
| `#DCD2EC` | `#3B304A` | 8.48:1 | Pass |
| `#CDB8EF` | `#30263D` | 7.96:1 | Pass |
| `#3B304A` | `#CDB8EF` | 6.85:1 | Pass |

The palette is approved. Check actual component states and gradient surfaces during implementation.

## 5. Typography — approved

Use **DM Serif Display** for display headings and Madina's name, paired with **Nunito** for navigation, body text, labels, and controls.

The serif provides a graceful, distinctive focal point; the rounded sans-serif balances it with a friendly and readable interface. Madina approved this pairing and the type scale below.

### Approved type scale

Sizes are responsive targets and can scale smoothly between breakpoints:

| Use | Desktop | Mobile |
|---|---:|---:|
| Hero name / display heading | 64–80 px | 44–56 px |
| Page title | 48–56 px | 36–44 px |
| Section heading | 32–40 px | 28–34 px |
| Card heading | 22–26 px | 20–24 px |
| Body text | 16–18 px | 16–18 px |
| Supporting label | 14–16 px | 14–16 px |

Keep body text comfortably readable, avoid long lines, and do not reduce important information to small decorative text.

## 6. Shared navigation and footer

### Navigation

- Use a light, airy header with a translucent or softly tinted surface that remains readable over page backgrounds.
- Provide exactly the four confirmed destinations: **Home**, **About Me**, **Projects**, and **Contact**.
- Include a clearly labelled light/dark mode toggle. Start in light mode and remember the visitor's explicit selection.
- On small screens, collapse navigation behind a clearly named menu button. The menu should open and close predictably, be keyboard operable, and expose its expanded/collapsed state to assistive technology.
- Keep focus visible and maintain a usable tap target (at least 44 by 44 CSS pixels is the design target).
- Approved behavior: a compact sticky header on scroll, without covering anchored headings.

### Footer

- Fade from page content into the footer with a gentle cloud-like or wave-like edge rather than a hard divider.
- Use a frosted-glass feel, soft lilac tint, and a few small sparkles; preserve legibility and avoid excessive blur.
- Include the four navigation links, a GitHub repository icon/link, and optional social links once Madina supplies and approves them.
- Give icon-only links accessible names and visible focus states.
- Do not display unconfirmed account URLs or contact details.

## 7. Page-by-page design

### Home

- Create a distinctive hero with Madina's own portrait in a fine-outlined capsule or arch frame.
- Set **Madina Babayeva** as the visual name heading in the proposed display serif.
- Reserve a clear introduction area and use `[TEXT TO BE PROVIDED BY MADINA]` until her approved introduction is supplied.
- Provide clear links to About Me, Projects, and Contact.
- Optionally show a small number of confirmed skill highlights; do not imply proficiency not confirmed.
- Use a soft lilac gradient or organic background form, restrained sparkles, and a subtle entrance or floating effect.
- Keep the photograph and text visually balanced on wide screens; stack the image and content on mobile.

### About Me

- Organize space for personal background, education, experiences, volunteering, interests, and skills.
- Use calm section groupings, readable timelines or cards where appropriate, and genuine photographs where available.
- Keep skills within this page; no separate Skills navigation or page.
- Embed **A LITTLE UNIVERSE OF ME** within this page as a distinct interactive section.
- Use placeholders for all public personal text that Madina has not provided.

### Projects

- Show exactly three cards, one each for **Logic Gates**, **Hour of AI**, and **Robotics**.
- Each card includes the confirmed project title, Madina-provided project description, and its YouTube video supplied by Madina. Do not add project photos or screenshots.
- Approved course-label mapping:
  - **Project 1:** Logic Gates
  - **Project 2:** Hour of AI
  - **Project 3:** Robotics
- Use a consistent card system with a 16:9 video player, a clear title hierarchy, and an accessible video title.
- Do not invent project methods, technologies, outcomes, or descriptions.

### Contact

- Reserve areas for approved contact information, relevant social links, and a contact form.
- Use neutral functional labels such as **Name**, **Email**, **Message**, and **Send**.
- Use placeholders such as `[CONTACT INFORMATION TO BE PROVIDED BY MADINA]` and `[SOCIAL LINKS TO BE PROVIDED BY MADINA]` until those details are approved.
- Design the form with clear labels, helpful focus states, and visible validation/error/success message areas. Actual delivery behavior is outside this design brief and will be decided in the technical document.
- A portrait on this page is optional; do not add one unless Madina approves a genuine photo for this use.

## 8. Interactive resume: “A LITTLE UNIVERSE OF ME”

The earlier six-zone constellation plan is superseded by this five-world game. The game stays inside the existing About Me section; it does not create a Resume page or navigation item. The four main navigation items remain **Home**, **About Me**, **Projects**, and **Contact**. Only the universe section and its temporary placeholder are changed.

### Five worlds and challenges

All five worlds are visible and reachable from the central hub in any order:

1. **Education Kingdom** — order the three education milestones.
2. **Experience World** — coordinate responsibilities with their program or arrange a simple schedule.
3. **Helping Hands Island** — complete a short volunteer or event setup mission.
4. **Innovation Lab** — complete separate **Logic Gates**, **Hour of AI**, and **Robotics** activities.
5. **Skills Galaxy** — match skills to neutral situations.

Each world has its own landscape, a playable challenge, a discovery panel with approved data, collectibles, and a completion badge. Challenges are short, non-timed, non-punishing, and include a hint. There is no failure state. XP, quest progress, explored-world progress, NPC prompts, animation feedback, and a final five-world constellation join the exploration flow. When all five worlds are explored, show the exact text: **You've explored my journey. But this is only the beginning.**

### Engine, controls, and accessibility

- Use plain HTML, CSS, and JavaScript with Canvas or SVG and `requestAnimationFrame`. Do not add frameworks, engines, libraries, build steps, generated art, or downloaded game imagery. Draw scenery and the animated character with code.
- The start screen shows **A Little Universe of Me**, **Every star tells a part of my journey.**, **Start Journey**, **Quick Resume**, and neutral instructions. When progress exists, also show **Continue** and **New Journey**. Keep **Quick Resume** available from the start screen and while playing.
- Support WASD/arrow movement, Space/E interaction, Escape pause, and a touch joystick or drag control with an interact button. Prevent page scrolling while the game canvas has keyboard focus.
- Include collision and boundaries, a following camera for larger maps, proximity prompts, resize/high-DPI handling, quest tracker, collectible/progress display, pause/restart, and working controls.
- Keep panels keyboard-operable and restore focus to the control that opened them. Announce zone changes, collected items, hints, and panels to screen readers. Use visible focus, readable text, and contrast in both themes.
- Respect `prefers-reduced-motion` with reduced animation and discrete movement while keeping controls and information usable.
- Pause the animation loop when the document is hidden. Use the approved light and dark theme variables and the site fonts.

### Data, photos, and persistence

- Keep all personal facts in the existing topic data files where applicable. Use stable IDs and `zone` values `education`, `experience`, `volunteering`, `skills`, `projects`, or `dreams`. Keep world definitions, discovery references, challenge definitions, collectible item IDs, and photo slots in small topic-organized data files loaded with plain script tags.
- Quick Resume reads the same data as the game and shows all five worlds' approved information without requiring play or progress. A missing photo is a neutral placeholder, not a broken image. Each reserved photo slot has a planned `src` and `[ALT TEXT TO BE PROVIDED BY MADINA]`; do not create image files until Madina supplies them.
- Reserved image names: `resume-education-01.jpg`; `resume-experience-ssc-01.jpg`, `resume-experience-speak-up-01.jpg`, `resume-experience-tutoring-01.jpg`; `resume-volunteering-olympiad-01.jpg`, `resume-volunteering-marathon-01.jpg`, `resume-volunteering-riib-01.jpg`, `resume-volunteering-birge-addim-01.jpg`; `resume-projects-logic-gates-01.jpg`, `resume-projects-hour-of-ai-01.jpg`, and `resume-projects-robotics-01.jpg`.
- Save only explored-world IDs, completed-challenge IDs, collected-item IDs, XP, and badge IDs in `localStorage`; never save personal content. If storage is unavailable, the game remains usable in memory. Provide **Continue**, **New Journey**, and **Reset Progress** when applicable.
- Project videos and any future project photos remain in the game data as media references/slots. Do not change the Projects page as part of this game.
- Do not write, invent, rephrase, or polish public-facing personal text. Use only Madina's provided facts and approved data; alt text remains a placeholder until she supplies it.

### Approved implementation milestones

1. **Engine and shell:** start screen; canvas loop; keyboard/touch input; animated player; collision and camera; pause menu; save-system and quest-tracker skeletons; empty hub with five gates; complete data-driven Quick Resume; zone/discovery/challenge/photo-slot data structure. Update this brief and `DEVELOPMENT_GUIDELINES.md`.
2. **Hub visual identity and World 1:** complete Education Kingdom and its milestone-order challenge.
3. **World 2:** complete Experience World.
4. **World 3:** complete Helping Hands Island, volunteering gallery, and lightbox.
5. **World 4:** complete Innovation Lab and the three project challenges.
6. **World 5 and finish:** complete Skills Galaxy, XP, badges, final scene, progress saving, mobile and accessibility/reduced-motion passes, and full-flow tests.

After each milestone, stop for Madina's review and wait for **continue** before starting the next one. Do not commit or push.

## 9. Motion, responsive behavior, and accessibility

### Motion

- Allow creative, immersive motion and interactive effects while keeping the experience elegant, professional, and coherent rather than chaotic or distracting.
- Keep the character's movement, collectible feedback, and final five-world constellation gentle and brief. Avoid flashing or effects that obscure content.
- Follow `prefers-reduced-motion`; reduce animation, use discrete movement, and preserve game interaction.
- Use hover effects as an enhancement only. Touch and keyboard states must remain clear.

### Responsive layout

Approved responsive breakpoints for design planning:

| Range | Layout behavior |
|---|---|
| Below 640 px | Single-column layouts, compact menu, stacked hero, full-width or near-full-width cards, game panels and touch controls optimized for touch |
| 640–767 px | Flexible two-column layouts where content allows; keep navigation compact and cards comfortably sized |
| 768–1023 px | Tablet layouts with balanced two-column sections and reduced outer spacing |
| 1024–1279 px | Desktop compositions, multi-column cards where appropriate, wider game canvas and panels |
| 1280 px and above | Constrain text and content widths; use added space for breathing room, not oversized text or stretched paragraphs |

Prevent horizontal scrolling, preserve image subjects when cropping, and test the game controls and panels at narrow widths.

### Accessibility

- Meet WCAG AA contrast requirements for text, interactive controls, and visible focus indicators. Recheck final rendered colors, including translucent and gradient backgrounds.
- Provide a clear visible keyboard focus style in both themes; use a high-contrast outline, not only a color change or glow.
- Use semantic headings and controls, logical focus order, keyboard access, and descriptive accessible names.
- Give every informative photograph Madina-approved alt text using a placeholder template until provided: `[ALT TEXT TO BE PROVIDED BY MADINA]`. Use empty alt text only for purely decorative images.
- Keep text readable at browser zoom and avoid conveying status through color alone.
- Ensure menus, lightboxes, expandable cards, form controls, game controls, and discovery panels can be used without a pointer.

## 10. Photography and image organization

Use only genuine photographs or screenshots supplied and approved by Madina. Do not use stock photography, generate images, or invent an image's content. Until real images are provided, use clearly marked placeholders such as `[PHOTO TO BE PROVIDED BY MADINA]`.

### Preparation guidance

- **Hero / central portrait:** portrait orientation; target at least 1600 pixels on the longest edge.
- **About and star panels:** portrait or landscape according to the real subject; target at least 1200 pixels on the longest edge.
- **Project cards and project galleries:** landscape screenshots or photographs where suitable; target at least 1200 pixels on the longest edge so details remain legible.
- **Contact:** no photograph is required; any portrait is optional and requires approval.
- Supply originals with the subject in focus and sufficient resolution for responsive crops. Do not crop out meaningful context without approval.
- These are design preparation targets, not a requirement to retouch or stage photographs.

### Photo checklist by page

| Page / component | Genuine image to prepare | Orientation and quality target |
|---|---|---|
| Home hero | Approved personal portrait | Portrait; 1600 px or more on longest edge |
| About Me | Optional personal, study, or activity photos selected by Madina | Portrait or landscape; 1200 px or more on longest edge |
| Contact | Optional approved portrait; not required | Portrait; 1200 px or more on longest edge |

### Project video checklist

- Embed the YouTube videos supplied by Madina for **Logic Gates**, **Hour of AI**, and **Robotics**, with a direct YouTube link as a fallback.
- Use privacy-enhanced YouTube embeds and lazy loading on Projects. The game may reference those videos and reserve project-photo slots without changing the Projects page.

### Five-world game photo slots

Reserve these names for Madina-supplied photos. Until a photo and approved alt text are supplied, show `[PHOTO TO BE PROVIDED BY MADINA]` in a neutral placeholder and retain `[ALT TEXT TO BE PROVIDED BY MADINA]` in the data. A supplied photo may be opened in a keyboard-operable lightbox; several photos for one entry form a gallery.

- `resume-education-01.jpg`
- `resume-experience-ssc-01.jpg`
- `resume-experience-speak-up-01.jpg`
- `resume-experience-tutoring-01.jpg`
- `resume-volunteering-olympiad-01.jpg`
- `resume-volunteering-marathon-01.jpg`
- `resume-volunteering-riib-01.jpg`
- `resume-volunteering-birge-addim-01.jpg`
- `resume-projects-logic-gates-01.jpg`
- `resume-projects-hour-of-ai-01.jpg`
- `resume-projects-robotics-01.jpg`

### Legacy photo checklist (superseded by the five-world plan)

| Star | Photo(s) to prepare if available and approved | Notes |
|---|---|---|
| Education | Genuine study, campus, or education-related photo | Do not imply an award or event not confirmed by Madina. |
| Achievements | Genuine photo of a confirmed achievement or its context | No achievement details or visuals until Madina confirms them. |
| Experiences | Genuine activity photos; consider separate approved images for Student Success Community and Speak Up | Keep the two experiences identifiable in their own content. |
| Volunteering Journey | Genuine photo(s) from confirmed volunteering, if available | Birgə Addım is completed; do not present it as current activity. |
| Skills | Genuine photo of Madina working, studying, or using a tool, if she wants one | A photo is illustrative, not proof of proficiency. |
| Dreams and Aspirations | Optional genuine photo chosen by Madina | Do not use stock or generated imagery or imply unconfirmed plans. |

If a suitable photo does not exist or Madina does not want one displayed, retain the layout with a neutral, clearly marked placeholder or non-photographic decoration.

### Legacy proposed image names (superseded by the five-world plan)

Use predictable, descriptive filenames based on page or star, subject, and sequence. Keep filenames neutral and do not include sensitive personal information.

Examples:

- `home-hero-portrait-01.jpg`
- `about-activity-01.jpg`
- `project-logic-gates-01.jpg`
- `project-hour-of-ai-01.jpg`
- `project-robotics-01.jpg`
- `resume-education-01.jpg`
- `resume-achievements-01.jpg`
- `resume-experiences-ssc-01.jpg`
- `resume-experiences-speak-up-01.jpg`
- `resume-volunteering-01.jpg`
- `resume-skills-01.jpg`
- `resume-dreams-01.jpg`

The six-zone names above are legacy examples only. Use the reserved five-world filenames listed earlier. Do not create image files until Madina supplies the photos.

## 11. Public content and placeholder rules

- Do not draft, rewrite, paraphrase, polish, shorten, or expand public-facing personal text.
- Use Madina's approved wording exactly as provided.
- Until approved wording exists, use explicit markers:
  - `[TEXT TO BE PROVIDED BY MADINA]`
  - `[TITLE TO BE PROVIDED BY MADINA]`
  - `[DESCRIPTION TO BE PROVIDED BY MADINA]`
  - `[CAPTION TO BE PROVIDED BY MADINA]`
  - `[PROJECT DESCRIPTION TO BE PROVIDED BY MADINA]`
  - `[PHOTO TO BE PROVIDED BY MADINA]`
  - `[ALT TEXT TO BE PROVIDED BY MADINA]`
  - `[HIDDEN STAR MESSAGE TO BE PROVIDED BY MADINA]`
  - `[CONTACT INFORMATION TO BE PROVIDED BY MADINA]`
  - `[SOCIAL LINKS TO BE PROVIDED BY MADINA]`
- Do not invent personal stories, achievements, dates, skill levels, project details, testimonials, statistics, or goals.
- Functional labels may be written plainly, such as **Home**, **About Me**, **Projects**, **Contact**, **Name**, **Email**, **Message**, **Send**, **Open menu**, and **Close**.

## 12. Decisions and information for Madina's review

### Approved decisions

- Typography: DM Serif Display with Nunito and the proposed type scale.
- Dark mode: the dusk-violet palette and its application to backgrounds, text, controls, and accents.
- Navigation: compact sticky header and mobile menu behavior.
- Shared-shell refinements: a same-tab internal page transition using a lilac veil and staggered content entrance, with normal-link fallback and no animation for visitors who prefer reduced motion; a frosted, wave-edged footer with small lilac, butter-yellow, and peach four-pointed sparkles; a Home-linked monogram and **Back to Home** links on About Me, Projects, and Contact.
- Updated global visual direction: translucent navigation pill with an active-page dot, italic **M** monogram, moon/sun theme toggle, and a layered lilac atmosphere with soft glows and stars. Keep the approved light palette as default and reserve the deeper mood for dark mode.
- Interactive resume game: five named worlds, a central hub, playable challenges, collectibles, discovery panels, an always-available Quick Resume, and a data-driven content model.
- Game progress: explored-world IDs, completed-challenge IDs, collected-item IDs, XP, and badge IDs in `localStorage` only; work in memory when storage is unavailable.
- Game accessibility: keyboard and touch movement, labeled controls, restored focus, screen-reader announcements, visible hints, theme contrast, and a reduced-motion mode.
- Game visual direction: code-drawn lilac universe with a glowing animated character, soft paths, clouds, flowers, trees, and world-specific scenes; no stock, downloaded, or generated game imagery.
- Game delivery: six user-reviewed milestones; do not proceed to a later milestone until Madina says **continue**.
- Responsive breakpoints, photo preparation targets, and image naming convention.
- Project labels: **Project 1 = Logic Gates**, **Project 2 = Hour of AI**, **Project 3 = Robotics**.

### Content still needed

1. Which genuine photos do you plan to provide for the home hero, About Me, each project, and each constellation star?
2. Which public contact details and social links should appear, if any?
3. Please provide approved public-facing text, project descriptions, photo alt text, and any confirmed dates when ready. Keep the existing placeholders until then.
4. Supply photos and approved alt text for the reserved game photo slots when ready. Keep missing images and alt text as clearly marked placeholders.

## 13. Scope boundary

The six game milestones are approved as a staged implementation in the existing About Me universe section. Implement only the current milestone, then stop for Madina's review and wait for **continue**. Do not modify Home, Projects, or Contact for the game. Do not create generated or stock images, and do not commit or push.

## 14. Approved updated visual direction: dreamy lavender global look

The attached mockup is inspiration only and must not be copied pixel by pixel. The main page background is a layered lilac atmosphere, not a flat near-white color. Keep the approved light lilac palette as the default, with a clearly visible but airy lavender base and soft pastel glows. Use the existing approved dusky violet palette for dark mode only.

### Global shell to implement

- Use a soft translucent pill for the four-link navigation, with a small glowing dot under the current page and a visible keyboard focus indicator.
- Replace the text wordmark in the shared header with a small italic serif **M** monogram and a four-pointed sparkle. The monogram links to Home.
- Use a moon/sun icon in the theme toggle, retaining an accessible functional label and the existing saved light/dark choice.
- Build the background from a lilac-to-lavender gradient base, large soft lilac, violet, peach, and butter-yellow glows, and a few small four-pointed stars. Use CSS only, with very slow glow drift disabled for reduced-motion preferences. Keep color-strength, blur, and drift-duration controls in clearly named CSS variables. Keep text and controls on readable surfaces; do not use generated or stock imagery.
- Keep the existing frosted, wave-edged footer and its restrained four-pointed lilac, butter-yellow, and peach sparkles, navigation links, and GitHub repository icon.
- For ordinary same-tab internal page links, show a lilac gradient veil with a small sparkle, then fade and raise page content in a short stagger. Modified clicks, new-tab links, and reduced-motion preferences must not be delayed or animated. Back/Forward navigation and browser cache restoration must remain usable. If the script or required browser storage is unavailable, normal links continue to work.
- Do not add social icons or social links until Madina approves them. If a mail/contact icon is approved later, it must link to the Contact page and must not expose an email address.

### Home hero reserved for Stage 2

When Madina supplies her genuine portrait and approved text, the Home hero may use a very large display-serif name with a small sparkle, a tall arch-shaped portrait window, a thin elliptical orbit with tiny sparkles, and a small frosted-glass badge. The image remains a clearly marked placeholder until the real portrait is provided. A neutral scroll cue may be considered then. Do not copy any wording, image, layout, or exact visual arrangement from the reference.

The full Home hero, orbit, badge, and scroll cue are not part of this global-shell update.

### Unchanged requirements

- Preserve the four sections: Home, About Me, Projects, and Contact. Keep **A LITTLE UNIVERSE OF ME** embedded in About Me.
- Preserve exactly these projects and labels: **Project 1 = Logic Gates**, **Project 2 = Hour of AI**, and **Project 3 = Robotics**.
- Keep public personal text, project descriptions, dates, alt text, photographs, contact details, and social links as Madina-provided and approved content or the existing explicit placeholders.
- Continue to exclude Formula 1-related information and Sinus Academy completely. Never use pure black text, stock photography, or generated imagery.
