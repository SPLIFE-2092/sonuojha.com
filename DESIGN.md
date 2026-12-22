# sonuojha.com — Color Palette Guidelines

## Core palette (light theme, default)

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#FAF7F2` | Page background (warm off-white, never pure #FFFFFF) |
| `--paper-raised` | `#FFFFFF` | Cards only, sparingly, with border |
| `--paper-muted` | `#F1EAE0` | Section bands, code blocks, pull-quotes |
| `--ink` | `#1A1A18` | Body text, headings (never pure #000000) |
| `--ink-soft` | `#3D3A35` | Secondary headings |
| `--muted` | `#6B6660` | Dates, captions, meta, footer text |
| `--border` | `#E3DACA` | Hairlines, card borders, dividers |
| `--maroon` | `#7B2D26` | PRIMARY accent: links, buttons, category tags (Economic), active nav |
| `--maroon-hover` | `#5E211B` | Link/button hover |
| `--gold` | `#C9A227` | SECONDARY accent, sparingly: rules under headings, Mission 2047 line, Ideas category tag, small labels |
| `--gold-soft` | `#E8D9A8` | Highlights, selection background |

## Dark theme

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#16140F` | Page background |
| `--paper-raised` | `#1F1C16` | Cards |
| `--paper-muted` | `#26221A` | Bands, code, pull-quotes |
| `--ink` | `#EDE6DA` | Body text, headings |
| `--muted` | `#A89F91` | Meta, captions |
| `--border` | `#373126` | Hairlines |
| `--maroon` | `#C96F5A` | Links, buttons (brightened maroon for contrast) |
| `--gold` | `#D4AF37` | Accent rules, labels |

Dark mode: respect `prefers-color-scheme`, plus a manual toggle. Blog articles must work in both.

## Category colours (blog tags only, small text/pill, never card backgrounds)

- Economic / Tech, SEO & Tax: maroon `#7B2D26`
- Ideas / Education / Politics & Religion: gold-dark `#9A7B1A` (gold #C9A227 is too light for small text on paper)
- Markets & Mutual Funds: deep green `#2E5E3F`
- Cricket, Cinema & Culture: muted teal `#2F6B6B`
Keep pills as outline + coloured text on paper, not filled rainbow blocks.

## Rules (non-negotiable)

1. Max 2 accent colours per page: maroon + gold. Category colours only inside tags.
2. No gradients anywhere. No blue/purple/indigo/teal as brand colour.
3. Background is warm paper `#FAF7F2`, never pure white page, never pure black text.
4. Buttons: maroon fill, paper text. Secondary button: ink outline, transparent fill.
5. Links in articles: maroon, underlined on hover (underline always is fine for readability).
6. Gold is decoration only — never body text, never buttons (contrast too low).
7. Contrast: body text must pass WCAG AA (ink on paper = ~15:1 ✓, maroon on paper = ~9:1 ✓, muted on paper = ~5:1 ✓).
8. Images/photos: no colour overlays or filters. Proof screenshots shown as-is.
9. Selection colour: `#E8D9A8`. Focus rings: maroon, 2px.
10. Footer / hero dark band (optional, Home only): ink `#141311` bg, paper text, gold rule.

## Typography pairing (recommended with this palette)

- Headings + article body: serif (e.g. Source Serif 4, Newsreader, or Georgia fallback)
- UI, nav, meta, buttons, tags: sans (Inter)
- Article column: max-width 680px, font-size 18-19px, line-height 1.75
- Headings ink, tight letter-spacing; small caps labels in maroon/gold-dark with letter-spacing

## Do / Don't

DO: generous whitespace, hairline borders, small gold rule under H1, quiet cards.
DON'T: colourful blog cards, drop shadows heavier than 0 1px 3px rgba(26,26,24,.06),
rounded-everything bubbly UI, emoji as design, stock-photo hero banners.

---

# sonuojha.com — Full Design Brief (locked 23 Dec 2026)

> Paste this whole file to the coding agent. Save as DESIGN.md in project root.
> Add to AGENTS.md: "Read DESIGN.md before any UI work; follow it exactly."
> Reference sites: davidguba.com (Home showcase + About statement),
> 6g-studio.com (3D cylinder, playful cursor), gsap.com/showcase (techniques).
> Do NOT copy beudyami.com's scroll-zoom-through-text. Different identity.

## Structure: TWO navigations only

Nav = HOME | ABOUT (+ WhatsApp corner link). No Work/Ideas/Writing pills.
Pages behind: /economic, /ideas, /writing exist but are reached THROUGH
the experience (click a work on Home, click an idea card on About).

## HOME ( / ) — infinite work showcase

- Full-screen dark cinematic (#141210), corner chrome:
  top-left "SO SONU OJHA / FOUNDER, BEUDYAMI", nav top-centre, WhatsApp top-right.
- Giant ghost title behind strip (current work name, ~11vw, 7% opacity).
- Strip of ALL 15 works (real screenshots): AUTO-MOVING INFINITELY, loop
  seamless, fairly fast. Velocity warp/skew while moving, relaxes on stop.
- Hover (desktop) or tap (mobile) PAUSES the strip.
- Cursor over a card expands to gold disc labelled EXPAND (cursor reveals
  itself; NO "EXPAND" pill/label printed on the card).
- Click card = great expansion animation opening the ACTUAL live website
  inside (iframe where allowed, else full-screen open), fully usable/clickable.
  Close button returns, strip resumes.
- NO arrows, NO counter pill, NO case pill. NO About text on Home.
- BOOK ME button bottom-centre: maroon, gold border, MAGNETIC (pulls toward
  cursor, grows), click opens booking panel with spring expansion
  (WhatsApp + DM 'TRIAL' options).
- Rotating badge bottom-right, always spinning: circular text
  "SONU OJHA • MISSION 2047 • BOOK ME •" around SO seal.

## ABOUT ( /about ) — statement + ideas cylinder

Statement (EXACT text, do not edit):
"I'm Sonu, founder of BeUdyami. I believe every freelancer should become
an entrepreneur — so I build their websites, and I take care of their GST
and income tax. Tech and taxation, that's my world. In my free time you'll
usually find me exploring ideas — and writing about them."

- Warm paper background, huge serif statement (David Guba rhythm).
- "exploring ideas" is the trigger: hover/tap reveals 6G-studio-style scene:
  Sonu's image centre, idea/writing cards floating on a TRUE 3D CYLINDER
  orbiting him (WebGL/Three.js or GSAP 3D transforms): depth, edge blur,
  chromatic fringing, fisheye grid warp if feasible, scroll/drag rotates,
  auto-rotation slow. Cards: Dewey, Gramsci, Sanatana Dharma, Cricket,
  Cinema & Joker, Markets, Mission 2047, Writers, AI & Python, GST & Tax.
  Click a card opens its writing (/writing category or essay).
- Photo stack bottom-left (real photos, location labels, fan on hover).
- Socials bottom-right: Instagram, Threads, LinkedIn.
- Social links: personal profiles on sonuojha.com; brand profiles on
  beudyami.com. Footer icons + /about links. Facebook only if posted on.

## Cursor (playful, GSAP-best inspired)

- Desktop only; touch devices normal. Maroon ink dot follows instantly,
  gold ring trails with spring lag (GSAP quickTo).
- Hover interactive: ring expands to gold disc with label
  (EXPAND on works, BOOK on Book Me, EXPLORE on "exploring ideas",
  READ on idea cards, TALK on WhatsApp).
- Click: stamp pop. Article pages: ring shrinks to dot (calm reading).
- prefers-reduced-motion: cursor + heavy animations off.

## Animation identity

- GSAP + ScrollTrigger (+ Draggable/Inertia, SplitText, ScrambleText,
  Flip, DrawSVG as needed). Bouncy/spring easing
  cubic-bezier(0.34,1.56,0.64,1), 400-700ms. In India motion = dynamic =
  premium (lesson: a doctor called a booking system "static" because it
  did not move; beudyami.com is called dynamic because everything moves).
- Selling surfaces (Home, Economic): showroom motion — infinite strip,
  magnetic buttons, counters, marquee, tilt cards, scramble nav hover.
- Reading surfaces (essays): calm — progress bar, gold highlighter sweep,
  no animation inside paragraphs.
- transform/opacity only. No gradients (except subtle card shading),
  no startup blue. Palette above is law; CSS variables in ONE file.

## Pages behind the two doors

- /economic: Web/SEO/GEO, GST & income tax, markets (educational only),
  proof cards. /ideas: Dewey, Gramsci, Dharma traditions, culture.
- /writing: Markdown blog, clean URLs, categories grow with posts;
  launch with 3-4 real essays, not 5 empty filters.
- /tools later (Click SP calculators) — not now.

## Profile links

- Instagram https://www.instagram.com/sonuojha.bu/ · BeUdyami https://www.instagram.com/beudyami/
- Threads https://www.threads.net/@sonuojha.bu · BeUdyami https://www.threads.net/@beudyami
- LinkedIn https://www.linkedin.com/in/sonuojha1402/
- Websites https://sonuojha.com · https://beudyami.com

## Live Portfolio Websites (14)

1. https://rajumakeover.vercel.app
2. https://parichaybera.beudyami.com
3. https://tripletree.beudyami.com
4. https://travelpedia.clickspschool.workers.dev
5. https://beudyami.com
6. https://clickcareer.in
7. https://click-n-ride.vercel.app
8. https://rajat-dubey.vercel.app
9. https://shamim-hair-wig-expert.vercel.app
10. https://makeup-artist-website-z76k.vercel.app
11. https://sanjay-kumar-ojha-advocate.vercel.app
12. https://radha-krishna-mobile.vercel.app
13. https://click-sp.vercel.app
14. https://clicksp.clickcareernow.workers.dev
