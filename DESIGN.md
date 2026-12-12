# Design System

The three portfolio versions share a vertical layout with a 3D portrait,
experience timeline, project gallery, and contact footer. Their paths are on
shared résumés and must stay stable.

| Route | Discipline | Palette |
|---|---|---|
| `/web` | Development | Deep olive and lime |
| `/video-editor` | Video editing | Warm charcoal and coral |
| `/art` | Art and design | Dark violet and lilac |

Syne is used for display text, Geist for body text, and Geist Mono for
metadata. Stage styles live in `components/stage/ref.css`. On wide screens,
the portrait stays beside the experience timeline and the camera follows
the entries. On phones the portrait sits in the page flow. Reduced motion
and unavailable WebGL use Ron’s portrait image.

Projects flow vertically in categories drawn from `lib/site.ts`. Open a
project to see its media, notes, and links. Escape closes the project and
returns focus to its trigger.

The character and its props are in `components/stage/world`. The shirt and
collar meshes are edited in `blender/ron-shirt.blend` and exported together
as `public/assets/3d/ron-shirt.glb`. Camera stops live in
`components/stage/config.ts`. The scene structure follows Sen Zheng’s
[3D résumé](https://github.com/dayinji/sen-3d-resume).

## Game and shared persona components

- `app/globals.css` holds every token. `:root` is the web persona (and the
  blog). `[data-persona="game|video|art"]` overrides the same names: `--paper`,
  `--surface`, `--surface-sunk`, `--ink`, `--ink-muted`, `--ink-faint`,
  `--line`, `--line-strong`, `--accent`, `--accent-ink`, `--accent-soft`,
  `--on-accent`, `--r-sm/md/lg`, `--font-display/body/meta`.
- `components/persona/PersonaRoot.tsx` sets the token scope and font
  variables. Modals, the video player, the lightbox and the live site preview
  portal into it, so they inherit the persona automatically.
- `components/persona/panels/*` are the shared detail views (about, works,
  career, skills, services, contact, blog, shop). Each persona names them in
  its own voice in `lib/personas.ts` (`panelNames`).
- `.pm`, `.pm-head`, `.pm-title`, `.pm-btn` are the modal frame; each persona
  skins them in `globals.css`.
- Which work each persona shows: `personaWorks` in `lib/personas.ts`. Game
  work is listed by title in `gameTitles`.

## Shapes

- web: 6 / 8 / 12px radii.
- game: 0 radius, 3-4px borders, hard offset shadow `6px 6px 0 #05030d`.
- video: 2-4px radii, thin tally bar on modals.
- art: square frames with 2px ink border; buttons and nav are pills.

## Rules

- Icons: Phosphor only (`@phosphor-icons/react`; `/dist/ssr` in server files).
- No em or en dashes anywhere in visible text. Use a hyphen, comma or period.
- No invented numbers. Stats come from `lib/site.ts` (counts, the Tambay
  signup figure from its description).
- Motion: transform and opacity only, ease-out entrances, faster ease-in exits.
  Entrances are staggered by `--i` (`.rise`, `.px-pop`, `.a-hang`). Hooks in
  `components/persona/motion.ts` (`useReducedMotion`, `useCountUp`); the video
  auto-roll and art pointer drift switch off for reduced motion,
  `.press` gives every control a 0.97 press. Reduced motion collapses all of it.
- Focus: 2px accent outline, 3px offset. Touch targets at least 44px.
