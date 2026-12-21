# Spark workshop deck — how slides are written

A 1600×900 web deck (scaled to fit), self-contained, no network. `shell.html` holds all CSS + the `Deck` engine.
Each section lives in `slides/NN-name.html` (sections of `<section>`s + optional `<style>`/`<script>`).
`node build.mjs` → `index.html`. `./shot.sh <slide#> [step|99]` → headless screenshot in `shots/` + console errors.
Hash `#12-3` opens slide 12 at step 3; `#12-99` = all steps shown. Projector mode is ON by default (high contrast, bigger small text); `P` toggles it, `?mode=screen` starts without it.

**Teaching approach:** no code is taught. Students learn by prompting Antigravity: Ask → Review the plan → Build → Check in the browser → describe what's wrong. Every prompt slide has a "✅ Check it" and a "🔧 If not, say:" box.

## The workshop story (keep consistent)
- We build **Spark**, a Tinder-style app, in **Google Antigravity** (agent-first IDE: Editor, Agent Manager, Browser agent,
  Artifacts like Task list / Implementation plan / Walkthrough / screenshots / recordings, Planning vs Fast mode).
- Stack: **React + Vite + Tailwind** in `/client` (port 5173) · **Node + Express** in `/server` (port 5001) ·
  **MongoDB Atlas (free) + Mongoose**.
- API: `GET /api/profiles?userId=` (not yet swiped) · `POST /api/swipes {fromId,toId,liked}` → `{match, matchedUser}` ·
  `GET /api/matches/:userId`.
- Models: `User {name, age, city, bio, photo, interests}`, `Swipe {from, to, liked, createdAt}`, `Match {users:[a,b], createdAt}`.
  Match = both liked each other.
- Seven prompts: P1 scaffold frontend · P2 swipe gesture · P3 router + matches page + fake match popup ·
  P4 Express API (in-memory) · P5 MongoDB + seed · P6 connect frontend↔API · P7 polish. Exact texts: `PROMPTS.md`.
- Fake people (in `Deck.people`): Priya (Bengaluru), Aarav (Mumbai), Ananya (Delhi), Kabir (Pune), Meera (Hyderabad), Rohan (Chennai). `Deck.me` = You 🙂.
- Audience: beginners (college students). Plain words, everyday analogies, Indian context welcome (Swiggy, UPI, IRCTC, chai…).

## Look & tone rules
- **Animation, not PowerPoint.** Words on the slide are headlines, labels and short phrases. Explanations go in
  `<aside class="notes">` (speaker notes, press N). Each slide should have something that MOVES or that you can DO
  (click, drag, quiz, step through with →).
- Semantic colours, same meaning everywhere: `fe` cyan = Frontend, `be` violet = Backend/API, `db` amber = Database,
  `ag` blue = Antigravity/AI agent, `pk`/grad pink→orange = Spark brand, `good` green, `bad` red.
  Use CSS vars `var(--fe)` etc. Never hard-code dark-only colours for text/surfaces (light theme exists: press T).
  `color-mix(in srgb, var(--fe) 15%, transparent)` for washes.
- Content area: padding is 118px top / 110px sides / 78px bottom → usable ≈ 1380×700. Don't overflow. Text ≥ 16px.
- Don't redraw the chrome (phase rail at top, counter, step dots) — it's automatic from `data-phase`.
- No `alert/confirm`, no external images/fonts/CDNs. Emoji are fine as icons/illustrations.

## Slide markup
```html
<section class="slide" id="s-unique-id" data-title="Short title for list" data-phase="frontend" data-steps="0">
  <div class="kicker fe">Phase 1 · Frontend</div>
  <h2>Headline with <span class="grad">gradient</span></h2>
  <p class="lead">One short line.</p>
  <div class="f">appears on 1st →</div>
  <div class="f zoom">appears on 2nd → (variants: zoom left right up blur fade)</div>
  <div class="f" data-f="1">explicit group number: shows together with other fragments numbered 1</div>
  <!-- Unnumbered .f get 0,1,2,… in document order (counter ignores numbered ones). Numbered ones join that group. -->
  <aside class="notes">Speaker notes: what to SAY, demo tips, timings. <b>bold</b> ok.</aside>
</section>
```
- `data-phase`: intro | setup | frontend | backend | database | connect | wrap.
- `data-steps="N"`: extra → presses handled by your script (total steps = max(#fragment groups, N)).
- Enter animations (replay every time slide is shown): class `a` (+ `pop`, `slidel`, `slider`, `fadein`), delay `style="--d:.3s"`.
- Loops: `.floaty`, `.pulse`.

## Components (CSS classes in shell)
- Type: `.title` (96px), `h2` (62px), `h3`, `h4`, `.lead`, `.small`, `.tiny`, `.muted`, `.grad`, `.t-fe/.t-be/.t-db/.t-ag/.t-good/.t-bad/.t-pk`, `mark`, `kbd`.
- Layout: `.row`, `.col`/`.stack`, `.grid2/3/4`, `.center`, `.fill`, `.mt .mt2 .mb`.
- `.kicker [fe|be|db|ag|pk]`, `.chip [fe|be|db|ag|pk|good|bad] [sm]`, `.card [fe|be|db|ag|pk|good|bad]`, `.icon` (set `--t`), `.btn`, `.btn.ghost`.
- `ul.clean > li > span.n` numbered list (set `--t` for colour).
- **Prompt block** (gets a header + Copy button automatically, text wipes in on show):
  `<div class="prompt" data-label="Prompt 1 · Scaffold the frontend" data-mode="Planning"><pre>text…</pre></div>`
  `data-mode` = Planning | Fast. `.prompt.sm` = smaller text. Inside pre you may use `<span class="hl|hb|hd|hp|hg">` (cyan/violet/amber/pink/green highlight) and `<b>`.
  Don't indent the text inside `<pre>`.
- Code: `<pre class="code">` with spans `.k` keyword `.s` string `.c` comment `.n` number `.fn` function `.p` property `.t` type. (NOT `.f` — that's a fragment!)
- Terminal: `<pre class="term">` with `.pr` prompt `$`, `.o` output, `.e` error. Window: `<div class="win"><div class="bar"><i></i><i></i><i></i><span>title</span></div>…</div>`.
- Quiz: `<div class="quiz"><div class="q">Question?</div><div class="opts"><button class="opt">A</button><button class="opt" data-ok>B</button>…</div><div class="why">Explanation</div></div>` (auto-handled, resets on enter, confetti on right).
- Phone with live Spark app: `<div class="phone"><div class="screen" data-app></div></div>` (`data-app="auto"` = auto-swipes until touched; `data-match-every="3"`).
- Divider (start of each phase): `<section class="slide divider fe" …><div class="bignum">1</div><div class="dk">Phase 1</div><h1>Frontend</h1><p class="lead">…</p><div class="getbox">🎁 <span>By the end: <b>…</b></span></div></section>`
- Flow nodes: `.node.fe|be|db|ag` (absolute-positioned boxes with `.em` emoji, `.nm` name, `.sb` sub; add `.lit` to glow), SVG `path.wire` (dashed animated; `.lit` + `style="--t:var(--fe)"`).

## Scripting a slide
```html
<script>
Deck.register('s-unique-id', {
  enter(el, ctx) { /* slide shown. ctx.alive() false once you leave. await ctx.sleep(ms) → false if left */ },
  step(el, n, ctx) { /* step changed to n. ctx.jump=true when jumping/going back → render state n instantly, no anim */ },
  leave(el) { /* cleanup */ }
});
</script>
```
Helpers: `Deck.travel(svgPath, {color:'var(--fe)', label:'POST /api/swipes', dur:1200, reverse, ctx})` → Promise (glowing
packet along a path) · `Deck.confetti(el)` · `Deck.match(containerEl, person)` (It's a Match overlay) ·
`Deck.swipeDeck(el, {people, onSwipe})` · `Deck.mountApp(screenEl)` · `Deck.cardHTML(p)` · `Deck.people` · `Deck.sleep` · `Deck.next()`.
Scope your `<style>` with the slide id (`#s-x .foo{}`); prefix ids/classes to avoid clashes. Buttons inside slides:
call `e.stopPropagation()` and put `data-no-swipe` on drag areas. Scripts must be idempotent (enter may run many times).
