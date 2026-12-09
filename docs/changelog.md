## 0.4.0 – 2026-12-09 (Leon, Alex)
### JavaScript och bundle-storlek (Leon)
- Ruttbaserad code splitting med React.lazy och Suspense
- lodash borttaget och ersatt med inbyggda metoder
- moment borttaget och ersatt med Intl och Date
- Endast de lucide-react-ikoner som används importeras
- reviews.json laddas med dynamisk import
- Tree-shaking av Chart.js (importerar bara det som används)
- 2 309 dubbletter borttagna ur reviews.json
- Huvudbundle 2 754,91 kB → 271,03 kB (gzip 688,54 kB → 86,97 kB)
### Tillgänglighet (Leon)
- lang="sv" på html-elementet och zoom tillåten i viewport
- aria-label, title och alt på ikonknappar, ikonlänkar, select-menyer, iframe och bilder
- Semantisk HTML (header, main, footer, section, button och länkar) samt labels i formulär
- Synlig fokusring med :focus-visible och borttagen tabindex i nyhetsbrevet
- Justerade färger för att uppfylla WCAG-kraven på kontrast
### Renderingsblockerande resurser och initial laddning (Alex)
- jQuery borttaget och fikatracker.js laddas med defer
- Fingeravtrycksloopen i fikatracker ersatt med crypto.randomUUID()
- Oanvända typsnitt och vikter borttagna, display=swap och preconnect till Google Fonts
- animate.css ersatt med egna keyframes (CSS 32,72 kB → 9,22 kB)
- Hero-bilden som img med fetchpriority="high" istället för bakgrundsbild satt via JS
- srcset på loggan så att 1x-skärmar laddar 240w-versionen
- Reserverad plats för erbjudandebannern för att förebygga layoutförskjutningar (CLS)

## 0.3.0 – 2026-12-03 (Alex)
### Caching, komprimering och CDN (Alex)
- Content hashes i filnamnen vid bygge
- Minifiering av JS och CSS i produktionsbygget
- Bilder flyttade till src/assets och importerade i koden så att de hashas
- Cache-Control på Render: no-cache för HTML, ett år (immutable) för /assets/* och en vecka för favicon

## 0.2.0 – 2026-12-02 (Leon, Alex)
### Bildoptimering (Leon, Alex)
- Alla bilder konverterade till WebP (inkl. hero)
- Lazy loading på bilder utanför första vyn
- width/height på alla bilder för att förebygga layoutförskjutningar (CLS)

## 0.1.0 – 2026-11-24
### Baseline
- Ursprungligt projekt före optimeringar
