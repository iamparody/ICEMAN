# ICEMAN Countdown — Build Progress

## Spec reference
`ICEMAN Countdown — Claude Code Spec.md` (root of ICEMAN folder)

---

## Completed steps

| Step | What | Status |
|------|------|--------|
| 1 | Scaffold + config — Next.js 16 / Tailwind v4 / `output: export` / Space Grotesk font / color tokens | ✅ Done |
| 2 | `lib/thaw.ts` — START_TIME Apr 21 (Kishka reveal), TARGET_TIME May 15, `getThawProgress` / `isDropped` / `getBlur` / `getOpacity` | ✅ Done |
| 3 | `Countdown.tsx` — DD:HH:MM:SS live timer, mobile hides days (<375 px), "OUT NOW" fade on drop | ✅ Done |
| 4 | `IceBlock.tsx` (static layers) — vinyl-inside-ice concept, SVG album cover + record, ice rim highlights | ✅ Done |
| 5 | `IceBlock.tsx` (live animation) — Framer Motion blur/opacity/glow/cracks; SVG native `<animate>` drips on all 4 sides | ✅ Done |
| 5b | IceBlock visual pass — frozen zone (top) blurred via SVG `clipPath`, thawed zone (bottom) crystal clear; melt boundary line rises with progress | ✅ Done |
| 6 | `Navbar.tsx` — sticky, animated progress bar, live % THAWED, NOTIFY ME anchor | ✅ Done |
| 7 | `AcrosticReveal.tsx` — 6 letters, progress-gated unlock (I·C·E·M today, A·N still frozen), hover glassmorphism reveals decoded line | ✅ Done |

---

## ⬅️ NEXT — AcrosticReveal: 3 cryptic posts as tabs

**Issue:** The spec describes **3 Instagram posts** (Apr 22, 2026) whose first lines collectively spell ICEMAN. Currently all 6 letters are shown in one flat list — the 3-post structure is lost.

**Intended structure (from spec):**
- Post 1 → lines starting **I**, **C** (known text in spec)
- Post 2 → lines starting **E**, **M**
- Post 3 → lines starting **A**, **N** (content unknown → "— — —")

**Plan:**
- Add a tab strip (3 tabs: `POST 1 · POST 2 · POST 3`) above the letter rows
- Each tab shows its 2 letters only
- Tab selection persists via React state
- The freeze/unlock and hover-glassmorphism behaviour stays the same per letter
- Style tabs: inactive = `text-frost-blue/40`, active = `text-tiffany border-b border-tiffany`

---

## Remaining spec steps (after cryptic tabs)

| Step | What |
|------|------|
| 8 | `data/timeline.ts` + `Timeline.tsx` — "THE COLD FRONT" rollout lore feed |
| 9 | `FrostParticles.tsx` — 40 ambient SVG particles (20 on mobile) |
| 10 | `NotifyForm.tsx` — Web3Forms email waitlist, data policy, hidden after May 15 |
| 11 | `OutNowBanner.tsx` — May 15 drop state, shatter animation, streaming links |
| 12 | `app/page.tsx` — assemble all sections, single scroll page |
| 13 | Share mechanic — Web Share API + clipboard fallback, "Copied!" toast |
| 14 | Metadata + OG image — `<head>` tags, abstract ice social card |
| 15 | Final build + Vercel deploy |

---

## Key decisions / deviations from spec

| Topic | Decision |
|-------|----------|
| Next.js version | 16.2.4 (latest) instead of spec's 14 — fully compatible |
| Tailwind version | v4 (no `tailwind.config.ts`, config via `@theme` in CSS) |
| Thaw start date | Apr 21, 2026 (Kishka reveal) not May 5 as originally in spec |
| IceBlock silhouette | Replaced humanoid SVG with vinyl-inside-ice concept matching user's reference image |
| Drip animation | SVG native `<animate>` (not Framer Motion) — operates in SVG coordinate space, scales correctly at all viewport sizes |
| Acrostic header | Simplified to date only ("Apr 22, 2026") — hover glassmorphism reveals line |

---

## Build status
`npm run build` → **zero errors** as of last step.
