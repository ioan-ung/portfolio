# design.md — ioanungureanu.eu

Adapted from: AutomataCoin (Dribbble crypto UI) — deep-space gradient palette and
glowing-card language, translated from illustrated crypto-marketing into a
restrained, technical/terminal register fit for an engineering portfolio.

**What was kept:** near-black background, the magenta→violet glow as a single
accent, luminous card borders, generous dark negative space.
**What was dropped:** 3D coin/crystal illustrations, rounded friendly icon
badges, decorative gradient buttons everywhere, playful sans display type.
A recruiter reading a systems-engineering portfolio should feel "console,"
not "product launch" — just a console with more color in the accent range.

---

## Color

| Role | Hex | Use |
|---|---|---|
| Background | `#0b0710` | Page background — near-black, purple undertone |
| Surface | `#160f20` | Cards, code blocks, nav bar |
| Border | `#2b1f3a` | Hairline borders on cards/dividers (1px, never shadows) |
| Text primary | `#e6e9ef` | Headings, body |
| Text secondary | `#a294b3` | Meta text: dates, stack tags, captions |
| Accent — magenta | `#e63ee0` | Primary accent: links, active states, prompt cursor |
| Accent — violet | `#9d4dff` | Secondary accent: gradient partner, hover glow |
| Signal — green | `#4ade80` | "Live," build-passing, status-ok only — never decorative |

Accent gradient (signature element, used sparingly — one per page, not per card):
`linear-gradient(135deg, #e63ee0 0%, #9d4dff 100%)` — reserved for the hero
underline/cursor and the primary CTA border-glow. Not the button fill.

**Don't:** no pure white (`#ffffff`) — use `#e6e9ef`. No drop shadows anywhere;
depth comes from the 1px border + very subtle background-surface contrast.
No rounded pill buttons with gradient fill (that's the crypto-marketing tell) —
gradient lives in a thin border or glow only.

## Typography

- **Display / headings:** `IBM Plex Mono` — 600 weight for H1/H2. Monospace at
  display size reads as "written by an engineer," which is the point.
- **Body:** `Inter` — 400 weight, 16–18px, line-height 1.6. Monospace
  everywhere would fight readability for paragraph copy.
- **Code / meta / tags:** `IBM Plex Mono` 400, smaller size, `text secondary`
  color — stack tags, dates, repo metadata all render like a status line.

Type scale: H1 `40px/1.15`, H2 `28px/1.2`, H3 `20px/1.3`, body `17px/1.6`,
meta `13px/1.4`, all in the mono/Inter pairing above.

## Layout

- Max content width `760px` on text pages, `960px` on the projects grid —
  narrow measure, terminal-column feel, not a wide marketing hero.
- Card style: `1px solid #1f2530`, `border-radius: 6px` (small — not the
  crypto shot's heavily rounded 20px+), background `#12161d`, no shadow.
- Section rhythm: consistent `96px` vertical gap between sections, `24px`
  internal card padding — evenly spaced, no oversized hero-to-content jump.
- Hero signature: a single terminal-prompt line above the H1 (e.g.
  `ioan@tuiasi:~$ whoami`) with a blinking magenta cursor block — this is the
  "one accessory" borrowed from AutomataCoin's glow, kept to one instance.

## Components

- **Primary button:** transparent fill, `1px solid` border in accent-magenta,
  text in accent-magenta, background fades to a 10%-opacity magenta on hover.
  No gradient fill, no pill radius — `border-radius: 4px`.
- **Project card:** surface background, hairline border, mono meta line
  (`{{gh:language}} · updated {{gh:updated_at}}`) styled like a git status
  line, not a badge/pill.
- **Nav:** monospace wordmark, thin bottom border, no dropdown shadows.

## Motion

Minimal and functional only: cursor blink on the hero prompt, a 150ms
border-color transition on card/button hover. No scroll-triggered reveals,
no floating illustration parallax — that kind of ambient motion is exactly
what read as "product marketing" in the source image and works against a
technical portfolio.
