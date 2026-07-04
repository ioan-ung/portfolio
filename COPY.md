# COPY.md — ioanungureanu.eu

Copy for every page. Written for people first; search terms worked into titles,
headings and opening lines. Fields marked `{{gh:...}}` are fetched live from the
GitHub API at build time (ISR) — never hardcoded.

---

## Global

**Site name:** Ioan Ungureanu
**Voice:** direct, concrete, first-person. No buzzwords, no "passionate about technology."
**Name strategy:** display name is "Ioan Ungureanu"; the reversed form "Ungureanu Ioan"
appears once naturally (About line) so both search orders match.

**GitHub integration spec (for the build, not visible copy):**
- Source: `https://api.github.com/users/ioan-ung/repos` + per-repo endpoints, fetched
  server-side in Next.js with `revalidate: 3600` and a `GITHUB_TOKEN` env var on Vercel.
- Curated projects (below) keep hand-written copy; only metadata is live:
  `{{gh:description}}`, `{{gh:language}}`, `{{gh:stars}}`, `{{gh:updated_at}}`, `{{gh:url}}`.
- A "More on GitHub" strip on /projects auto-lists any other public, non-fork repos —
  fully dynamic, zero maintenance.
- Repo → page mapping:
  - `ioan-ung/elab-o-rat` → O'Rat detail page
  - `ioan-ung/claude_api` → AI assistant detail page
  - `ioan-ung/RAG-core` → Projects card
  - RISC-V + NXP Cup → static cards (no public repo / no media)

---

## Page: Home — `/`

**Title tag:** Ioan Ungureanu — Computer Engineering Student | TUIASI, Iași
**Meta description:** Computer engineering student at TUIASI building across the
stack: a RISC-V processor in Verilog, a Java game built on design patterns, and an
AI assistant on the Claude API. See the projects, read the code.

### Hero

**H1:** Ioan Ungureanu

**Subhead:**
Computer engineering student at TUIASI, Iași — comfortable on both sides of the
stack. I've built a RISC-V processor in Verilog, a 2D game in Java, and an AI
assistant running on the Claude API.

**Primary CTA:** View projects → `/projects`
**Secondary CTA:** Download resume → `/Ioan_Ungureanu_CV.pdf`

### About (merged section)

**H2:** From logic gates to APIs

I'm Ioan (Ungureanu Ioan, if you're searching Romanian-style), a second-year
Computer Engineering student at the Faculty of Automatic Control and Computer
Engineering, TUIASI.

What connects my projects is the level I work at: I like understanding *why*
systems behave the way they do, not just which syntax makes them run. That's
taken me from writing a multicycle processor's control path in Verilog, to
implementing GoF design patterns in a Java game, to wiring an Express +
PostgreSQL backend to a large language model.

I'm looking for an internship or junior role where that range is useful —
embedded, backend, or anywhere in between.

### Skills

**H2:** Tech stack

- **Languages:** Java, C++, Python, Kotlin, SQL, Verilog
- **Backend:** Node.js, Express 5, PostgreSQL, JDBC
- **Embedded & hardware:** bare-metal C++, S32K144 MCU, PID control, Vivado
- **Web & tools:** Next.js, Vercel, Git, Claude API

### Featured projects (3 cards)

**H2:** Featured projects

Each card: hand-written one-liner + `{{gh:language}} · updated {{gh:updated_at}}` + repo link.

1. **Claudiu — AI Text Assistant**
   Full-stack AI assistant in Romanian: Express 5 + PostgreSQL backend, Claude API,
   saved conversations, model switching. → detail page
2. **O'Rat — Java 2D Puzzle Game**
   Three-level puzzle game built on GoF design patterns, with gameplay GIFs to
   prove it. → detail page
3. **Multicycle RISC-V Processor**
   A working processor in Verilog: FSM control path, datapath, custom instructions.
   → /projects#risc-v

**Section CTA:** All projects → `/projects`

---

## Page: Projects — `/projects`

**Title tag:** Projects — Ioan Ungureanu | Java, Verilog, Node.js, AI
**Meta description:** Hardware and software projects by Ioan Ungureanu: a Java 2D
game built on design patterns, an AI assistant on the Claude API, a RISC-V
processor in Verilog, and a from-scratch RAG implementation.

**H1:** Projects

**Opening line:**
Hardware and software, side by side: Java design patterns, a Verilog processor,
a Node.js + Claude API assistant, and a retrieval-augmented generation engine
built from scratch. Every project links to the code.

### Card: Claudiu — AI Text Assistant *(→ detail page)*

A Romanian-language AI assistant built on the Claude API. Express 5 +
PostgreSQL backend that persists conversations; switch between Claude models
mid-chat. Live demo available.
*Stack:* Node.js · Express 5 · PostgreSQL · Claude API · Vercel
*Meta:* `{{gh:language}} · {{gh:updated_at}}` · [Code]({{gh:url}}) · [Live demo](https://claudiu.vercel.app)

### Card: O'Rat — Java 2D Puzzle Game *(→ detail page)*

A three-level 2D puzzle game (AWT/Swing) built as a study in GoF design
patterns — Singleton, Flyweight, Abstract Factory — with MariaDB persistence.
Built with a teammate; gameplay GIFs on the project page.
*Stack:* Java · AWT/Swing · MariaDB · GoF patterns
*Meta:* `{{gh:language}} · {{gh:updated_at}}` · [Code]({{gh:url}})

### Card: Multicycle RISC-V Processor *(anchor: #risc-v)*

A multicycle RISC-V processor implemented in Verilog: FSM-based control path,
full datapath (ALU, register file, unified memory), and custom instructions
added end-to-end — from opcode decoding to new FSM states. Simulated and
verified in Vivado.
*Stack:* Verilog · Vivado · RISC-V ISA

### Card: RAG-core — Retrieval-Augmented Generation from scratch

A from-scratch RAG implementation in Python — no framework shortcuts:
document chunking, embeddings, retrieval, and generation wired together by
hand to understand how the pieces actually fit.
*Stack:* Python
*Meta:* `{{gh:language}} · {{gh:updated_at}}` · [Code]({{gh:url}})

### Card: NXP Cup — Autonomous Line-Following Car

Competition entry: an autonomous car on an S32K144 MCU, programmed in
bare-metal C++ with PID control and a Pixy camera for line detection. Built
with a teammate for the NXP Cup.
*Stack:* C++ (bare-metal) · S32K144 · PID · Pixy camera

### Auto section: More on GitHub

**H2:** More on GitHub
*(auto-populated: all other public non-fork repos from `ioan-ung`, name +
`{{gh:description}}` + link — nothing hand-written here)*

---

## Page: O'Rat detail — `/projects/o-rat`

**Title tag:** O'Rat — Java 2D Game Built on Design Patterns | Ioan Ungureanu
**Meta description:** A three-level Java 2D puzzle game built to apply GoF design
patterns in practice: Singleton, Flyweight and Abstract Factory, with MariaDB
persistence. Gameplay GIFs and full source code.

**H1:** O'Rat — a Java 2D game built on design patterns

**Opening:**
O'Rat is a three-level 2D puzzle game written in Java (AWT/Swing) — and an
exercise in using GoF design patterns for real, not just on a whiteboard.

**H2: The game**
You guide a lab rat through three levels — Tutorial, Labyrinth, Laboratory —
each introducing new mechanics. Game state persists to MariaDB, so progress
survives restarts.

*(Media: menu screenshot + the three gameplay GIFs from the repo README, one per level.)*

**H2: The engineering**
The point of the project was structure. Three patterns carry the codebase:

- **Singleton** — one game engine, one database connection, one asset manager.
- **Flyweight** — tile sprites shared across the map instead of duplicated per cell,
  keeping memory flat as levels grow.
- **Abstract Factory** — level construction behind a factory interface, so adding a
  fourth level means implementing a factory, not touching the engine.

**H2: Team**
Built with a teammate for the PAOO (OOP) course at TUIASI; credits and the
exact split are in the README.

**CTA:** View the code on GitHub → `{{gh:url}}`
**Next:** More projects → `/projects`

---

## Page: AI Assistant detail — `/projects/ai-assistant`

**Title tag:** Claudiu — AI Assistant on the Claude API (Node.js + PostgreSQL) | Ioan Ungureanu
**Meta description:** A full-stack, Romanian-language AI text assistant: Express 5
and PostgreSQL backend, Claude API integration, persistent conversations and
model switching. Live demo with password access.

**H1:** Claudiu — a full-stack AI assistant on the Claude API

**Opening:**
Claudiu is a Romanian-language AI text assistant I built end-to-end: a Node.js
backend that talks to the Claude API, a PostgreSQL database that remembers
your conversations, and a clean chat interface deployed on Vercel.

**H2: What it does**
- Chat with Claude in Romanian, with conversations saved and restorable
- Switch between Claude models (Sonnet, Opus, Haiku) mid-session
- Password-gated access to keep API usage under control

**H2: How it's built**
The backend is an Express 5 REST API over PostgreSQL: conversations and
messages as relational data, full CRUD, with the Claude API called
server-side so keys never reach the browser. The same API design works for
any resource — the AI assistant is the proof it holds up in production.

**H2: Try it**
Live demo: [claudiu.vercel.app](https://claudiu.vercel.app) — password: `demo_password`
*(gated so the API budget survives the internet)*

**CTA:** View the code on GitHub → `{{gh:url}}`
**Next:** More projects → `/projects`

---

## Page: Contact — `/contact`

**Title tag:** Contact — Ioan Ungureanu
**Meta description:** Get in touch with Ioan Ungureanu — computer engineering
student at TUIASI, Iași. Email, GitHub, LinkedIn and downloadable resume.

**H1:** Get in touch

**Opening:**
Recruiting, collaborating, or just curious about a project — email works best.

- **Email:** [ioan.ungureanu.pro@gmail.com](mailto:ioan.ungureanu.pro@gmail.com)
- **GitHub:** [github.com/ioan-ung](https://github.com/ioan-ung)
- **LinkedIn:** ⚠️ URL NEEDED
- **Resume:** Download PDF → `/Ioan_Ungureanu_CV.pdf`

*(Optional: simple form — name, email, message — posting to a serverless
function that emails you. Copy for the button: "Send message". Success state:
"Thanks — I'll reply within a day or two.")*

---

## Footer (all pages)

Ioan Ungureanu · Computer Engineering @ TUIASI, Iași
[GitHub](https://github.com/ioan-ung) · [LinkedIn](⚠️) · [ioan.ungureanu.pro@gmail.com](mailto:ioan.ungureanu.pro@gmail.com)
