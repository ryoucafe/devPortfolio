uhh portfolio uggghhhujisdfkaskudfgujkls

## TODO

### 1. Skeleton + base styles
- [x] HTML skeleton (`#grid`, header/nav, h1)
- [x] Google Fonts link: Instrument Serif (regular + italic), Inter 500
- [x] `<style>` with `:root` color variables (`--bg`, `--text`, `--muted`, `--accent`, `--l0`…`--l4`)
- [x] Body background `#0f0f13`, text `#e8e6ef`, remove default margin

### 2. Nav + headline
- [x] Header: flex, `space-between`, 96px side padding, top 20px
- [x] "Cailloce": Instrument Serif 28px
- [x] Nav pill: 56px tall, padding 0 24px, gap 32px, radius 28px, `rgba(15,15,19,0.7)` + `backdrop-filter: blur()`
- [x] Nav links: Inter 500 16px, muted color, hover goes to text color
- [x] Headline: Instrument Serif ~96px (`clamp()`), line-height ~1, around y≈420
- [x] *commits*: italic, accent `#e08cff`

### 3. Grid with fake data
- [x] `#grid`: CSS grid, 7 rows, `grid-auto-flow: column`, behind content (`position:absolute; z-index:0`)
- [x] JS loop makes squares with random levels 0–4 (`.l0`…`.l4`)
- [x] Squares 56×56, gap 20px, radius ~8px

### 4. Fade
- [x] Gradient overlay over grid: transparent → `#0f0f13`

### 5. Fit to screen
- [x] `cols = floor((width - gap) / (size + gap))`, stretch so edge gaps = inner gaps
- [x] Recompute on resize (debounced)

### 6. Real data (no backend)
- [ ] Open `https://github-contributions-api.jogruber.de/v4/ryoucafe?y=last` in browser, check JSON shape
- [ ] `fetch()` it from JS, map each day's level (0–4) to `.l0`…`.l4`, show last `cols` weeks
- [ ] Tooltip: `title="N contributions on YYYY-MM-DD"`
- [ ] Fallback: empty `.l0` grid if fetch fails
- [ ] Never put a GitHub token in frontend JS

### 7. Mobile
- [ ] 16px side gutter instead of 96px
- [ ] Smaller squares on small screens
- [ ] Collapse nav pill if needed

### Later
- [ ] Projects / About / Contact sections (no design yet)
- [ ] Maybe: squares fade in on load, glow on hover
- [ ] Optional: GitHub Action (daily cron, token as repo secret) saves `weeks.json` to repo, so the site stops depending on the community API
- [ ] Deploy as static site (GitHub Pages)
