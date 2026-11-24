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
- [ ] Nav pill: 56px tall, padding 0 24px, gap 32px, radius 28px, `rgba(15,15,19,0.7)` + `backdrop-filter: blur()`
- [ ] Nav links: Inter 500 16px, muted color, hover goes to text color
- [ ] Headline: Instrument Serif ~96px (`clamp()`), line-height ~1, around y≈420
- [ ] *commits*: italic, accent `#e08cff`

### 3. Grid with fake data
- [ ] `#grid`: CSS grid, 7 rows, `grid-auto-flow: column`, behind content (`position:absolute; z-index:0`)
- [ ] JS loop makes squares with random levels 0–4 (`.l0`…`.l4`)
- [ ] Squares 56×56, gap 20px, radius ~8px

### 4. Fade
- [ ] Gradient overlay over grid: transparent → `#0f0f13`

### 5. Fit to screen
- [ ] `cols = floor((width - gap) / (size + gap))`, stretch so edge gaps = inner gaps
- [ ] Recompute on resize (debounced)

### 6. Backend
- [ ] Move `test.py` in here
- [ ] Add `GET /weeks.json` (reuse `get_weeks()`, keep cache)
- [ ] Serve `index.html` + static files from FastAPI

### 7. Real data
- [ ] `fetch('/weeks.json')`, use real levels, show last `cols` weeks
- [ ] Tooltip: `title="N contributions on YYYY-MM-DD"`
- [ ] Fallback: empty NONE grid if fetch fails

### 8. Mobile
- [ ] 16px side gutter instead of 96px
- [ ] Smaller squares on small screens
- [ ] Collapse nav pill if needed

### Later
- [ ] Projects / About / Contact sections (no design yet)
- [ ] Maybe: squares fade in on load, glow on hover
- [ ] Deploy on Chandeploy
