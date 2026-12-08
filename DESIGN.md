# Design System: Personas

One portfolio, four personas. Each discipline page is a single screen on
tablet and desktop (no page scroll); every detail opens in a modal. Phones
scroll normally.

| Route | Persona | Feel | Type (max 3) | Color harmony |
|---|---|---|---|---|
| `/web` | web & app dev (web, mobile, desktop) | professional, quiet | Geist, Geist Mono | monochromatic cool neutrals + cobalt `#2340e0` (light/dark toggle) |
| `/web/game` | game dev | pixel level-select screen | Pixelify Sans, Press Start 2P | triadic: coin yellow `#ffcc33`, pink `#ff5e8a`, cyan `#46e0ff` on indigo `#120e24` |
| `/video-editor` | video | dark edit suite: auto-rolling program monitor + up next + timeline (j/k/l keys) | Bebas Neue, Archivo, Geist Mono | near-black + bone, tally red `#ff4a2b` |
| `/art` | art | gallery salon wall | Syne, DM Sans | triadic primaries: red `#df3b25`, blue `#2148c8`, yellow `#f2b91b` on neutral white |

The three discipline routes are on shared resumes. Never change them.

## How it is built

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
