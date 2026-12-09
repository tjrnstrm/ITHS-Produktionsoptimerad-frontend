## Alex AI: Claude

- Använde för att konvertera png bilder till webp.
- Använde för att sätta måtten för att förebygga layoutförskjutningar.
- Importera bilder genom koden istället, för att bilderna ska hashas i dist.
- Användes för att kolla vilka resursoptimeringar som kan göras i projektet.
- Användes för att göra om besöksräknaren i fikatracker.
- Användes för att ta bort fonts som inte används.
- Använt för att summera och skriva commit meddelanden.
- Använt för att matcha fade animeringen från animate.css iställlet för att behöva importera hela scriptet.

## Leon AI: Claude/ Copilot

- Använde vid konvertering av bilder från png → webp
- Använde AI för bild måtten
- Använde AI för att rensa reviews.json filen av dubbletter
- Använde AI vid förbättringsförslag kring bundling, code splitting & onödig JS.
- Använde AI för att se om jag missat något eller ifall det finns ytterligare förbättringsutrymme under optimeringen av accessibility.
- Använde AI för CSS förslag under arbetet av accessibility för att behålla designen korrekt enligt orginalet.
- Använde AI för att plocka CSS färger som uppnår WCAG.

**Exempel där ett AI-förslag behövde ändras:**
I början importerade `format.js` hela `moment/min/moment-with-locales` tillsammans med `moment.locale('sv'). Jag fick förslaget att istället bara importera det svenska språket. Detta fungerade inte som väntat för omdömenas datum (fromNow) då de ändrades till engelska (e.x _"a year ago"_) i stället för svenska. Jag valde sedan att ta bort moment.
