# ioanungureanu.eu

Personal portfolio. Next.js 15 (App Router), no CSS framework — all tokens in
`app/globals.css`, sourced from `DESIGN.md`. Copy sourced from `COPY.md`.
Component rules in `CLAUDE.md`.

## Deploy checklist

1. `npm install && npm run dev` — check it locally
2. **Replace `public/Ioan_Ungureanu_CV.pdf.README`** with the real
   `Ioan_Ungureanu_CV.pdf`
3. **Fix the LinkedIn URL** in `lib/site.ts` (marked TODO)
4. **Change the demo password** on claudiu.vercel.app to `demo_password`
   (the site prints it)
5. Push to GitHub → import in Vercel → set env var **`GITHUB_TOKEN`**
   (fine-grained, read-only, public repos) so repo metadata never
   rate-limits
6. Point `ioanungureanu.eu` at the Vercel project (Domains tab)

## How GitHub data flows

`lib/github.ts` fetches repo metadata server-side with
`next: { revalidate: 3600 }` — pages are static, refreshed hourly. Curated
projects (`elab-o-rat`, `claude_api`, `RAG-core`) keep hand-written copy with
live meta lines; every other public non-fork repo auto-appears under
"More on GitHub" on `/projects`. Add a repo on GitHub → it shows up on the
site within an hour, no code change.

If GitHub is unreachable, pages still render — meta lines just disappear.
