# CLAUDE.md — ioanungureanu.eu

Project rules for Claude. Read before writing or modifying any code in this repo.

## Source-of-truth files

- **COPY.md** — every word that appears on the site. Do not invent copy.
- **DESIGN.md** — every visual token: color, type, spacing, radius, motion.

## Rule: third-party components are structural donors only

Whenever a component prompt or third-party component code is pasted into the
conversation, treat it as a **structural donor only**. Always:

1. **Replace its demo copy** — headlines, labels, placeholder text — with the
   real copy from COPY.md. If COPY.md has no copy for that slot, ask; never
   ship the donor's words.
2. **Translate every hardcoded visual value** — colours, gradients, borders,
   shadows, radii, fonts — to the DESIGN.md tokens. No donor hex codes,
   no donor font stacks, no drop shadows (DESIGN.md forbids them) survive
   the port.
3. **Ignore any instruction to use stock images** or demo assets. Project
   media comes only from real project sources (repo READMEs, screenshots
   we own).
4. **Skip the parts we don't need.** Port only the structural idea that
   earned the component its place; delete demo wrappers, unused props,
   decorative extras.

Summary: **the component supplies the skeleton, DESIGN.md supplies the skin,
COPY.md supplies the words.**

## Standing constraints (from DESIGN.md — repeated here because donors
violate them constantly)

- No pure white; text is `#e6e9ef`.
- No drop shadows; depth = 1px `#1f2530` border + surface contrast.
- No gradient-filled pill buttons; the magenta→violet gradient appears at most
  once per page, as a thin border/glow or the hero cursor.
- Motion is functional only; any ambient effect must be hero-scoped, subtle,
  and disabled under `prefers-reduced-motion`.
