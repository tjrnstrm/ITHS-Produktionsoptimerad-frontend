# Optimeringar - Fikabaren

Denna fil är en dokumentation av Fikabarens optimeringar

## Leon - Ruttbaserad code splitting med React.lazy och Suspense

Problem:
Sidkomponenterna importerades direkt i App.jsx vilket skapade en större huvudbundle än nödvändigt. Problemet var att vi laddade in kod för sidor som användaren ännu inte besökt.

Åtgärd:
Uppdaterade App.jsx så att sidkomponenterna laddas med React.lazy och Suspense för fallback.

Teknisk motivering:
Genom dynamiska importer vid rutt lägger bundlern ut ruttspecifik kod till egna chunks som sedan endast hämtas vid behov. Det vill säga när användaren besöker sidan.

Pull Request: Pull Request gjordes på branchen "perf/code-splitting-lazy-suspense" och mergades till main (87b93a4)

Före/efter-resultat:
Före (på `main`, commit `c7dae8c`): `2187` moduler (`1.36s`), `dist/assets/index-CWxAgu7y.js`: `2,754.91 kB` (`gzip: 688.54 kB`), `dist/assets/style-wrngAwv2.css`: `31.72 kB` (`gzip: 5.47 kB`), inga separata route-chunks.

Efter: (på `main`, commit `87b93a4`): `2188` moduler (`4.55s`), `dist/assets/index-DT06lZOh.js`: `2,532.10 kB` (`gzip: 613.70 kB`), `dist/assets/style-wrngAwv2.css`: `31.72 kB` (`gzip: 5.47 kB`), samt separata chunks som `About-BwMJ1rny.js` (`207.20 kB` / `71.33 kB` gzip), `jsx-runtime-BMsyJmCf.js` (`9.30 kB` / `3.56 kB` gzip), `Product-B-_fzEIp.js` (`1.89 kB` / `0.81 kB` gzip), `Menu-E_2J9zDU.js` (`1.88 kB` / `0.83 kB` gzip), `Contact-BuHORA3W.js` (`1.79 kB` / `0.80 kB` gzip), `Cart-BqoCXQEx.js` (`1.73 kB` / `0.69 kB` gzip) och `NotFound-BuujGjLk.js` (`0.38 kB` / `0.27 kB` gzip).

Notera: Eftersom main mergades in i branchen innan bygget speglar mätningen både ändringarna i src/App.jsx och det som redan fanns på main.

Slutsats: Vi kan se att optimeringen minskade bundlen på `main` från `2,754.91 kB` (`688.54 kB` gzip) till `2,532.10 kB` (`613.70 kB` gzip).

## Leon - borttagning av lodash

Problem: Lodash lade till tredjepartskod som inte var nödvändig.

Åtgärd: Avinstallerade lodash och uppdaterade de filer som använde biblioteket (CartContext.jsx, Menu.jsx, Product.jsx, format.js, recommendations.js).

Teknisk motivering: Rensning av onödiga bibliotek kan minska mängden JavaScript som bundlas, minifieras, parsas samt körs i webbläsaren.

Pull Request:
Gjordes på branch perf/remove-lodash och mergades till main (0dbd67d)

Före/efter-resultat
Före:
Före (på `main`, commit `87b93a4`): `2188` moduler (`4.55s`), `dist/assets/index-DT06lZOh.js`: `2,532.10 kB` (`gzip: 613.70 kB`), `dist/assets/style-wrngAwv2.css`: `31.72 kB` (`gzip: 5.47 kB`).

Efter:
(på `main`, commit `0dbd67d`): `2187` moduler (`2.43s`), `dist/assets/index-C_6-ZpWr.js`: `2,460.39 kB` (`gzip: 587.36 kB`), `dist/assets/style-wrngAwv2.css`: `31.72 kB` (`gzip: 5.47 kB`).

Slutsats:
Borttagningen av lodash minskade bundlen med 71,71 kb råstorlek (26.34 kB gzip) på main samt minskade antalet transformerade moduler från tidigare 2188 till 2187.

## Leon - Borttagning av moment

Problem:
Moment laddade ner språk och datumsbibliotek problemet var främst att paketet var tungt och det behövdes inte.

Åtgärd:
Ersatte moment med inbyggda Intl och Date samt avinstallerade moment.
teknisk motivering:
Moderna webbläsare har redan tillång till datum och tidformatering samt språk. Att ta bort moment miskar bundle storleken vi undviker även att hela språkpaketet skickas till klienten.

Pull Request:
Genomfördes i perf/remove-moment och mergades till main

Före/efter-resultat
Innan optimering:
Transformerade moduler: 2187
Huvudbundle (dist/assets/index-\*.js): 2,460.39 kB (gzip: 587.36 kB)
Efter optimering:
Transformerade moduler: 2186

Huvudbundle (dist/assets/index-\*.js): 2,159.71 kB (gzip: 508.54 kB)
Slutsats:
Borttagningen av moment minskade huvudbundlen med 300.68 kB (78.82 kB gzip)

## Leon - Optimering av lucide react ikoner

Problem: Visualizer visade att lucide react tog en stor bit i bundlern anledningen hade med att koden innan importerade alla ikoner.

Åtgärd:
Åtgärden var att endast importera de ikoner som faktiskt användes. I detta fall var det 11 ikoner.

Teknisk motivering:
Det blir tungt att importera hela lucide react när vi använder en liten del av biblioteket.

Pull Request:
Genomfördes på pref/lucide-icons och mergades till main

Före efter-resultat:
Innan optimering:
Transformerade moduler: 2186
Huvudbundle: (dist/assets/index-\*.js): 2,159.71 kB (gzip: 508.54 kB)

Efter optimering:
Transformerade moduler: 2186
Huvudbundle: (dist/assets/index-\*.js): 1,302.23 kB (gzip: 292.55 kB)

Slutsats:
Optimeringen av lucide-react minskade bundeln med 857,48 kB (215,99 kB).

## Leon - Lazy review

Problem: Visualizer visade att reviews.json tog en stor bit i bundeln och en av anledningarna var att koden importerade hela json filen i Home.jsx och Product.jsx

Åtgärd: Ändrade till dynamisk import med import('../data/reviews.json') i useEffect för Home.jsx och Product.jsx och sparade recensionerna i ett state.

Teknisk motivering:
Det blev tungt att hämta hela json datan direkt vid start.

Pull Request:
Genomförd i perf/lazy-reviews och mergades till main

Före/efter-resultat:
Innan optimering
Huvudbundle: (dist/assets/index-\*.js): 1,302.23 kB (gzip: 292.55 kB)

Efter optimering:

Huvudbundle: (dist/assets/index-\*.js): 271.03 kB (gzip: 86.97 kB) samt att recensionsdatan bröts ut till en egen chunk (reviews-DZLwFGdE.js på 1,031.44 kB / 204.38 kB gzip)

Slutsats:
Optimeringen drog ner på huvudbundlen.

## Leon - Chart.js tree-shaking

Problem:
About.jsx importerade chart.js/auto vilket hämtade hela Chart.js biblioteket.

Åtgärd:
Bytte import chart.js/auto och importerade endast det som användes.

Teknisk motivering:
Det blir tungt att importera hela Chart.js biblioteket speciellt när vi använder en liten del av den. Genom att importera de nödvändiga modulerna kan bundler utesluta onödig Chart.js kod.

Pull Request:
Genomförd i perf/tree-shake-charts och mergades till main.

Före/efter-resultat:
Innan optimering:
About-chunk (dist/assets/About-\*.js): 207.20 kB (gzip: 71.33 kB)

Efter optimering:
About-chunk (dist/assets/About-\*.js): 174.72 kB (gzip: 61.14 kB) (-32.48 kB / -10.19 kB gzip).

Slutsats:
Optimeringen minskade chunken utan att ge error.

## Leon - Borttagning av dubbletter i reviews.json

Problem: Reviews.json filen hade ett flertal dubbletter av likadana recensioner detta gjorde reviews.json väldigt tung samtidigt som det renderade likadana omdömen i plattformen.

Åtgärd:
Rensade alla dubbletter, totalt: 2 309.

Teknisk motivering:
Att skicka dubbletter i JSON-datan tar onödig bandbredd och minne i webbläsaren utan att ge någon ny information

Pull Request:
Genomförd i perf/duplicate-reviews och mergad till main.

Före/efter-resultat:
Innan optimering:
reviews-chunk (dist/assets/reviews-\*.js): 1,031.44 kB (gzip: 204.38 kB)

Efter optimering:
reviews-chunk (dist/assets/reviews-\*.js): 78.84 kB (gzip: 17.09 kB) (-952.60 kB / -187.29 kB gzip).

Slutsats:
Rensingen av dubletterna minskade reviews med runt 92% och tog bort varningen för chunks över 500 kB i npm run build. Recensionerna syns nu även mer korrekt då den inte visar samma recension flertal gånger.

## Leon - Tillgänglighet: Optimering av kritiska och allvarliga axe-fel

Problem:
Efter skanning med lighthouse identifierades flera axe fel som påverkade både skärmläsare och zoomstöd för användarna. Saknat språkattribut, blockerad zoom i viewport samt knappar, länkar, select menyer, en iframe och bilder utan tillgängliga namn eller etiketter.

Åtgärd:
Lade till lang="sv" i html taggen, tog bort maximum-scale=1.0 och user-scalable=no i index.html. Lade till aria-label på ikonknappar, ikonlänkar och select-menyer i Header.jsx, Footer.jsx, Menu.jsx och Contact.jsx, samt aria-expanded på menyknappen i Header.jsx. Lade även till title på iframe-elementet i Contact.jsx och alt={product.name} på produktbilderna i Cart.jsx.

Teknisk motivering:
Skärmläsare kräver ett konkret språkattribute för uppläsning. Tillgängliga namn (aria-label, title, alt) på interaktiva kontroller, ramar och bilder är viktigt så att de kan tolkas av skärmläsare. Att tillåta pinch-to-zoom i viewport är relevant för de användare som har nedsatt syn.

Pull Request:
Genomförd i fix/a11y-semantics-axe och mergas till main.

Före/efter-resultat:
Notera resulaten mäter baseline i render gentemot npm run build/ preview.
Innan optimering:
Startsidan/ home 42 i Accessibility score.
Meny: 41 i Accessibility score.
Om oss: 50 i Accessibility score.
Kontakt: 37 i Accessibility score.
Varukorg: 36 i Accessibility score.

Efter optimering:
Startsidan/ Home: 89 i Accessibility score.
Meny: 94 i Accessibility score.
Om oss: 94 i Accessibility score.
Kontakt: 94 i Accessibility score.
Varukorg: 93 i Accessibility score.

Slutsats:
Vi kan se en enorm förbättring kring alla sidor. Startsidan gick upp med 49 lighthouse poäng.

## Leon - Optimering av Semantisk HTML

Problem:
Projektet saknade korrekt uppdelning av koden med header, main, footer och sektion element. Projektet byggde även flera delar med att använda divar och spans istället för knappar och Links för navigering. Flera element saknade även labels samt att forumlär saknade form attributet.

Åtgärd:
Ersatte divs med korrekt HTML struktur för content, footer, header etc samt ersatte div och span knapparna med buttons och links. Vidare lade jag till label där det behövdes.

Teknisk motivering:
Kod med semantiska HTML-element som exempelvis header, main, footer, section, button och länk-komponenter gör projektet mer strukturerat samtidigt som det ger rätt roll och funktion till webbläsare och hjälpmedel.

Pull Request:
Genomförd i fix/a11y-semantic-html och mergadas med main.

Före/efter-resultat:
Före optimering:
Startsidan / Home: 89 i Accessibility score.
Meny: 94 i Accessibility score.
Om oss: 94 i Accessibility score.
Kontakt: 94 i Accessibility score.
Varukorg: 93 i Accessibility score.

Efter optimering:
Startsidan / Home: 91 i Accessibility score.
Meny: 96 i Accessibility score.
Om oss: 96 i Accessibility score.
Kontakt: 96 i Accessibility score.
Varukorg: 95 i Accessibility score.

Slutsats:
Optimeringen ökade lighthouse poängen i alla sidor men inte till lika hög grad som tidigare optimering.

## Leon - Optimering av tangentbordsnavigering

Problem:
CSS filen hade stylingen \*:focus {outline: none} detta är problematiskt då fokus ringen inte syns. För personer som förlitar sig på tangentbordsnavigering är fokus ringen extremt viktig för att kunna navigera plattformen. Newsletter.jsx hade en tab index, även denna var problematiskt då den kan störa den naturliga tabbordningen för användarna.

Åtgärd:
Ersatt den tidigare focus stylingen med focus-visible som får fokusringen att synas bättre. Tog även bort tabindex för newsletter.

Teknisk motivering:
Focus-visible visar en tydlig fokusram vid tangentbordsnavigering utan att störa musklick. Borttagning av tabindex gör så att navigeringen enklare kan följa DOM ordningen.

Pull Request:
Genomförd i feat/keyboard-navigation och mergas med main.

Före/efter-resultat:

Före optimering:
Startsidan / Home: 91 i Accessibility score.
Meny: 96 i Accessibility score.
Om oss: 96 i Accessibility score.
Kontakt: 96 i Accessibility score.
Varukorg: 95 i Accessibility score.

Efter optimering:
Startsidan / Home: 95 i Accessibility score.
Meny: 96 i Accessibility score.
Om oss: 96 i Accessibility score.
Kontakt: 96 i Accessibility score.
Varukorg: 95 i Accessibility score.

Slutsats:
Optimeringen har gjort så att användaren kan enklare navigera plattformen samtidigt som den ökat lighthouse poängen för startsidan/ Home med 4.

## Leon - Optimering Kontrast

Problem:
Flera texter och knappelement uppnådde inte kraven för färgkontrast. Detta gör det svårt att se vissa texter speciellt för människor med nedsatt syn.

Åtgärd:
Justerade färgvariablerna i :root.

Teknisk motivering:
För att uppnå WCAG kraven krävs tillräckligt kontrast mellan förgrund och bakgrund.

Pull Request:
Genomförd i fix/a11y-contrast och mergas till main.

Före/efter-resultat:

Före optimering:
Startsidan / Home: 95 i Accessibility score.
Meny: 96 i Accessibility score.
Om oss: 96 i Accessibility score.
Kontakt: 96 i Accessibility score.
Varukorg: 95 i Accessibility score.

Efter optimering:
Startsidan / Home: 100 i Accessibility score.
Meny: 100 i Accessibility score.
Om oss: 100 i Accessibility score.
Kontakt: 100 i Accessibility score.
Varukorg: 100 i Accessibility score.

Slutsats:
Optimeringen gör det enklare att se och läsa innehållet i plattformen. Accessibility score har ökat till 100 på alla sidor.

## Leon - Bildoptimering

Problem:
Projektet använde sig av flera PNG bilder och saknade stöd för lazy loading. Detta är problematiskt då vi inte endast laddar in stora bildfiler utan även att de laddas in när användaren inte ser bilderna. Det är alltså inte värt att använda resurser till att ladda in bilder som inte syns direkt på sidan.

Åtgärd:
Ändrade bildernas format från PNG till WebP och lade till lazy loading där det var relevant.

Teknisk motivering:
Äldre format som PNG ger större filstorlekar än WebP. Detta gör att webbläsaren behöver ladda ner mer data. Lazy loading är viktigt då den minskar den initiala nätverksbelastningen då den endast laddar ner bilder när de behövs.

Pull Request:
Genomfördes i Leon-feature-images och mergades med main.

Före/efter-resultat:
Före optimering:
Startsidan: 35 i performance.
Meny: 42 i performance.
Varukorg: 46 i performance.

Efter optimering
Startsidan/ home 30 i performance.
Meny: 43 i performance
Varukorg: 46 i performance

Ur ett poäng perspektiv i Lighthouse såg jag ingen större skillnad i totalpoäng, men varningarna angående lazy loading och moderna bildformat försvann. Notera att testerna kördes lokalt via npm run preview medan tidigare mätningar var mot baseline i Render.

Slutsats:
Såg inte större förbättringar från lighthouse-testet men errors kring bildformat har åtgärdats samtidigt som vi behållit den originella designen.

## Alex - Bildoptimering av Om oss, produktsidan och hero

Problem:
Efter den första bildoptimeringen använde Om oss-sidan och produktsidan fortfarande PNG-bilder. Interiörbilden och de fyra teambilderna var cirka 800 kB styck, vilket gjorde Om oss till den tyngsta sidan på hela sajten. Hero-bilden låg som AVIF medan resten var WebP, och flera bilder saknade width/height. Interiörbilden saknade dessutom alt-text.

Åtgärd:
Konverterade interiörbilden och teambilderna till WebP och bytte hero-bilden från AVIF till WebP för ett enhetligt format. Lade till width/height på bilderna i About.jsx och Product.jsx samt alt-text på interiörbilden.

Teknisk motivering:
WebP ger betydligt mindre filer än PNG med samma upplevda kvalitet, så webbläsaren behöver ladda ner mindre data innan sidan är klar. Ett enhetligt format förenklar underhållet. Width/height gör att webbläsaren kan reservera platsen för bilden innan den har laddats, vilket förebygger layoutförskjutningar.

Pull Request:
Genomförd i a/feat/image-optimization (#3) och mergades till main. Hero-bilden konverterades i en separat commit (c331dc2).

Före/efter-resultat:
Mätt med Lighthouse 12.8.2, mobilprofil, median av 5 körningar, tom cache. Före: `73cd665`, efter: `c331dc2`. Fullständiga tabeller och rapporter finns i reports/README.md.

Före optimering:
Om oss: 53 i performance, LCP 28,77 s, 6 788 kB överförd data, 51 i Accessibility, 10 axe-regler bryts (39 element).
Startsidan: 51 i performance, LCP 5,86 s, 859 kB överförd data.
Meny: 59 i performance, LCP 5,49 s, 774 kB överförd data.

Efter optimering:
Om oss: 55 i performance, LCP 5,64 s, 742 kB överförd data, 61 i Accessibility, 9 axe-regler bryts (34 element).
Startsidan: 47 i performance, LCP 5,84 s, 841 kB överförd data.
Meny: 59 i performance, LCP 5,48 s, 774 kB överförd data.

Med varm cache gick Om oss från 55 till 67 i performance och LCP från 27,25 s till 4,21 s.

Slutsats:
Optimeringen gav störst effekt på Om oss där överförd data minskade med 89 % (6 788 kB → 742 kB) och LCP sjönk från 28,77 s till 5,64 s. Alt-texten åtgärdade axe-felet image-alt (critical) och höjde Accessibility från 51 till 61. Startsidan och menyn påverkades knappt eftersom deras bilder redan var konverterade. Performance-poängen ändrades lite eftersom den ominifierade JavaScript-koden (593 kB) fortfarande dominerade. TBT på startsidan ökade från 294 ms till 434 ms trots att JavaScript-koden är identisk i båda versionerna, vilket vi bedömer beror på variation i mätningen.

## Alex - Caching, komprimering och CDN

Problem:
Render skickade `Cache-Control: no-store, no-cache, must-revalidate` och `Pragma: no-cache` på alla filer. Webbläsaren fick alltså inte spara något, så varje besök laddade ner hela sajten igen. Bygget hade dessutom fasta filnamn utan content hash (`assets/[name].js`) och minifiering av JS och CSS var avstängd. Bilderna låg i public/ och fick därför inga hashar.

Åtgärd:
Återställde content hashes i filnamnen och aktiverade minifiering av JS och CSS i vite.config.js. Flyttade bilderna till src/assets och importerade dem i koden så att de hashas vid bygget. Satte Cache-Control i render.yaml: `no-cache` för HTML, `public, max-age=31536000, immutable` för /assets/* och en vecka för favicon.

Teknisk motivering:
När filnamnet innehåller en hash av innehållet får en ändrad fil alltid ett nytt namn. Därför kan filerna under /assets cachas i ett år som immutable utan risk för att användaren får gammal kod. HTML-filen har `no-cache` så att webbläsaren alltid kontrollerar om det finns en ny deploy och då hämtar de nya filnamnen. Minifiering tar bort blanksteg och kortar namn, vilket minskar mängden JavaScript och CSS som ska laddas ner och tolkas. Render komprimerar textfiler med brotli/gzip och levererar dem via sitt CDN.

Pull Request:
Genomförd i fix/caching-compression-cdn (#5) och mergades till main.

Före/efter-resultat:
Mätt med Lighthouse 12.8.2, mobilprofil, median av 5 körningar. Lokal server med samma headers som render.yaml och brotli/gzip-komprimering. Före: `e087744`, efter: `c7dae8c`. Fullständiga tabeller och rapporter finns i reports/README.md.

Före optimering (tom cache):
Startsidan: 47 i performance, LCP 5,86 s, 841 kB överförd data, 593 kB JavaScript.
Meny: 59 i performance, LCP 5,49 s, 774 kB överförd data.
Om oss: 55 i performance, LCP 5,64 s, 742 kB överförd data.

Efter optimering (tom cache):
Startsidan: 56 i performance, LCP 5,12 s, 702 kB överförd data, 457 kB JavaScript.
Meny: 65 i performance, LCP 4,81 s, 635 kB överförd data.
Om oss: 64 i performance, LCP 4,88 s, 603 kB överförd data.

Före optimering (varm cache, återbesök):
Startsidan: 61 i performance, LCP 4,28 s, 628 kB överförd data, 43 % av requests från cache.
Meny: 67 i performance, LCP 4,21 s, 597 kB överförd data, 37 % från cache.
Om oss: 67 i performance, LCP 4,20 s, 565 kB överförd data, 41 % från cache.

Efter optimering (varm cache, återbesök):
Startsidan: 82 i performance, LCP 0,78 s, ≈0 kB överförd data, 90 % från cache.
Meny: 89 i performance, LCP 0,75 s, ≈0 kB överförd data, 89 % från cache.
Om oss: 88 i performance, LCP 0,75 s, ≈0 kB överförd data, 88 % från cache.

Slutsats:
Störst effekt syns vid återbesök. Överförd data gick från cirka 600 kB till nästan ingenting, LCP från drygt 4 s till under 0,8 s och performance ökade med 21–22 poäng på alla tre sidorna. Vid första besöket gav minifieringen 136 kB mindre JavaScript och 6–9 poäng högre performance. TBT vid återbesök blev däremot högre (startsidan 258 ms → 664 ms) med stor spridning mellan körningarna. När allt kommer från cachen körs all JavaScript direkt efter varandra, och den tunga koden som fanns kvar i den här versionen (bland annat fingeravtrycksloopen i fikatracker) hamnar då i längre sammanhängande uppgifter istället för att spridas ut av nätverksväntan. Det åtgärdades senare i optimeringen av renderingsblockerande resurser.

## Alex - Renderingsblockerande resurser, typsnitt och initial laddning

Problem:
jQuery (ominifierad, cirka 285 kB) laddades synkront i head från en extern CDN men användes bara för en `$(document).ready` i fikatracker.js. fikatracker.js laddades också synkront och körde en fingeravtrycksloop på cirka 9 miljoner iterationer. Google Fonts laddade flera typsnitt och vikter som aldrig användes, via både en link och en `@import` i CSS, med `display=block` som gör texten osynlig tills typsnittet laddats. animate.css importerades i sin helhet för två animationer. Hero-bilden sattes som bakgrundsbild via JavaScript och kunde därför inte upptäckas tidigt av webbläsaren, hero-rubriken startade på `opacity: 0`, loggan laddades i 480w trots att den visas 160 px bred och erbjudandebannern tryckte ner sidan när den dök upp efter 1,8 s.

Åtgärd:
Tog bort jQuery och ersatte `$(document).ready` med `DOMContentLoaded`. Lade till `defer` på fikatracker.js och ersatte fingeravtrycksloopen med `crypto.randomUUID()`. Tog bort `@import` och oanvända typsnitt och vikter, lade till `display=swap` och `preconnect` till fonts.googleapis.com och fonts.gstatic.com. Ersatte animate.css med två egna `@keyframes` med stöd för `prefers-reduced-motion`. Gjorde hero-bilden till en `img` med `fetchpriority="high"`, lät hero-rubriken vara synlig från start, lade till `srcset` på loggan och reserverade platsen för erbjudandebannern från start.

Teknisk motivering:
Synkrona skript i head stoppar tolkningen av HTML tills de har hämtats och körts, och en extern domän kräver dessutom en ny anslutning. `defer` och borttagna beroenden låter sidan renderas direkt. Färre typsnittsfiler och `preconnect` minskar väntan på text, och `display=swap` visar texten direkt med ett reservtypsnitt. En mindre CSS-fil blockerar renderingen kortare tid. En `img` med `fetchpriority="high"` upptäcks och hämtas tidigt, vilket förbättrar LCP. Reserverad plats för innehåll som visas senare förhindrar layoutförskjutningar (CLS).

Pull Request:
Genomförd i fix/rendering-optimization (#22) och mergades till main.

Före/efter-resultat:
Mätt med Lighthouse 12.8.2, mobilprofil, median av 5 körningar. Före: `1fa0cbc`, efter: `2c5380c`. Fullständiga tabeller och rapporter finns i reports/README.md.

Före optimering (tom cache):
Startsidan: 81 i performance, LCP 3,70 s, CLS 0,085, 420 kB överförd data, 26 requests, 161 kB JavaScript.
Meny: 86 i performance, LCP 3,24 s, CLS 0,085, 326 kB överförd data, 22 requests, 147 kB JavaScript.
Om oss: 84 i performance, LCP 3,49 s, CLS 0,085, 345 kB överförd data, 20 requests, 198 kB JavaScript.

Efter optimering (tom cache):
Startsidan: 87 i performance, LCP 3,31 s, CLS 0,000, 324 kB överförd data, 23 requests, 92 kB JavaScript.
Meny: 92 i performance, LCP 2,88 s, CLS 0,000, 224 kB överförd data, 18 requests, 79 kB JavaScript.
Om oss: 90 i performance, LCP 3,10 s, CLS 0,000, 248 kB överförd data, 17 requests, 130 kB JavaScript.

Varm cache (återbesök), före → efter:
Startsidan: 98 → 99 i performance.
Meny: 89 → 95 i performance, CLS 0,226 → 0,132.
Om oss: 89 → 95 i performance, CLS 0,226 → 0,132.

Accessibility låg på 100 på alla sidor både före och efter.

Slutsats:
Optimeringen höjde performance med 6 poäng på alla tre sidorna vid första besöket. CLS gick från 0,085 till 0 eftersom erbjudandebannern inte längre trycker ner innehållet, LCP minskade med cirka 0,4 s och den överförda datamängden minskade med cirka 100 kB per sida. JavaScript minskade med cirka 70 kB per sida, främst genom att jQuery togs bort. TBT var låg både före och efter (under 25 ms vid första besöket). axe-resultatet är oförändrat: en moderate-regel (region) på alla sidor och role-img-alt (serious) på diagrammen på Om oss, som inte berördes av den här optimeringen.
