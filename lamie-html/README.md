# Lammie design, ontwerp website (december 2026)

Dit is een statisch HTML-ontwerp van de nieuwe website: de **homepage** en de **zes subpagina's**. Het dient als ontwerp en als referentie voor de bouw. Open `index.html` in een browser en klik door; de links tussen de pagina's zijn relatief (`ter-steege.html` enzovoort), de definitieve URL's staan in de sitemap hieronder.

| Bestand | Pagina |
|---------|--------|
| `index.html` | Home |
| `biografie.html` | Biografie, met tijdlijn 1975 tot 2027 |
| `ter-steege.html` | Ter Steege, terugblik december 2021 tot december 2026 (alles in de verleden tijd) |
| `schilderijen.html` | Schilderijen, met het label "Te koop" en een filter "Alleen te koop" |
| `servies.html` | Servies, drie lijnen, werkwijze, galerij, bedrijven en horeca |
| `nieuws.html` | Nieuws, berichten per jaar 2018 tot 2025 |
| `contact.html` | Contact, gegevens en kaart (geen formulier, besluit Paul 2026-12-21) |
| `css/site.css` | gedeelde stijl voor alle pagina's (kleuren als variabelen in `:root`) |
| `js/nav.js` | menu: inline op breed scherm, popover op smal scherm |
| `img/` | alle foto's, maximaal 1400 px breed |

De homepage is bewust kort: elke sectie is een ingang naar een subpagina. Gele, gestippelde kaders met "Voor de bouw:" in de pagina's zijn notities voor de ontwikkelaar en verdwijnen in de bouw.

## Sitemap en herbruikbare inhoud

| Nieuwe pagina | URL | Inhoud | Bron op de huidige site |
|---------------|-----|--------|-------------------------|
| Home | `/` | `index.html` | nieuw; quote "Ontwerpen is mijn passie, ontwerpen is vrijheid!" komt van de huidige home |
| Biografie | `/biografie/` | `biografie.html`: levensloop, opleidingen, tijdlijn, atelier, dromen | `/biografie/` als basis, aanvullen met feiten uit het Hallo Holten-interview (eerste aquarel, canvasdoek van haar vader in 2005, proefopdracht Ter Steege, Het Lammie Domein) en het einde bij Ter Steege per 31-12-2026 |
| Ter Steege | `/ter-steege/` | `ter-steege.html`: Designed by Lammie voor Ter Steege / TS Collection, december 2021 tot december 2026. De 25 series, materiaal (metaal met epoxylaag, mangohout), werkwijze (moodboard, A3-schilderingen, scan, proefexemplaar), waar het staat (bloemenzaken, tuincentra, Europa, Japan, Brazilië), bijzondere opdrachten (Bloem! 2023, Zuivelhoeve 2022, Groeneveld limited edition) | nieuw. Foto's uit Hallo Holten en van de winkels (rechten regelen). Feiten in research/bronnen-lammie-design-2026-12-21.md |
| Schilderijen | `/schilderijen/` | `schilderijen.html`: twaalf doeken, vier met "Te koop", werkwijze, Italiaanse muurschilderingen | `/schilderijen/`: tekst over acryl en olieverf, formaten 20x30 tot 60x80, eigen bloem- en landschapsfoto's als basis. 11 schilderijfoto's herbruikbaar (Beuseberg, Beukenlaantje, Paardenbloemen, Tamme kastanjes, Toscaans landschap, Varken op pallet, Zeilschip, Zinken vaas, Blauwe druifjes, 2 Italiaanse muurschilderingen). Hero-foto van de huidige home (hortensia's, 2026) hoort hier ook. Koptekst "Italiaanse muurschilderingen" kan blijven als apart blok |
| Servies | `/servies/` | `servies.html`: drie lijnen, werkwijze, galerij van 15 ontwerpen, bedrijven en horeca, bord voor Máxima | `/servies-ontwerpen/` overnemen: tekst (zomer-, winter- en blauw/groen servies, mix en match, techniek) en de ruim 60 foto's. Selectie maken: Fluitenkruid, Koningin Máxima, Fruits de mer, Kersenbloesem, thema-ontwerpen |
| Nieuws | `/nieuws/` | `nieuws.html`: 15 berichten per jaar; detailpagina's komen van de huidige site | `/nieuws/` met bestaande berichten (3 pagina's), aanvullen met Hallo Holten Magazine (dec 2025) en vazen in Japan (okt 2024) |
| Contact | `/contact/` | `contact.html`: adres, telefoon, mail, Instagram, kaart | `/contact/` overnemen (Google Maps-kaart, geen formulier) |
| Privacy, Cookies | `/privacy/`, `/cookies/` | ongewijzigd | bestaande pagina's |

**Vervalt:** `/glas-ontwerpen/` (Glas/Fairs) en `/poppy-story/`. Zet een 301-redirect naar `/` of naar `/servies/`. De klaproosfoto's en de glasartikelen hoeven niet mee.

**Vervalt op de home:** het blok "categorieën" en het blok "Klanten vertellen" (bevat op de huidige site geen tekst).

## Kleuren (uit het logo)

| Token | Hex | Gebruik |
|-------|-----|---------|
| bruin | `#5f4231` | letters van het logo, knoppen, links |
| bruin-donker | `#3f2b1f` | koppen, footer, donkere sectie |
| goud | `#b8924a` | penseelstreek, accenten, "Te koop"-label, telefoonknop |
| goud-licht | `#d9c18a` | hover op goud, links op donker |
| crème | `#eae4d8` | achtergrond logo, header, hero |
| crème-licht | `#f6f2ea` | pagina-achtergrond |
| wit | `#fffdf9` | lichte secties, kaarten |

Alle kleuren staan als CSS-variabelen in het `:root`-blok bovenaan `css/site.css`.

## Lettertypen (Google Fonts)

- Koppen: Cormorant Garamond 600 (fallback Georgia, serif)
- Lopende tekst: Nunito Sans 400/600/700 (fallback system-ui, sans-serif)
- Alleen voor het "Te koop"-label: Great Vibes (handschrift, sluit aan bij het logo)

Het logo zelf blijft een afbeelding. Gebruik het scriptlettertype niet voor koppen.

## "Te koop"-label

Op elk schilderij dat te koop is staat een gouden penseelstreek met "Te koop" in handschrift, iets scheef, linksboven op het doek. Het is een `<span class="te-koop">` met een inline SVG als achtergrond, dus geen extra afbeelding. Op hover kantelt het licht. Zet het alleen op werken die echt te koop zijn; op de schilderijenpagina kan hetzelfde label dienen als filter. Op 2026-12-23 is de veeg vergroot (9.75 bij 4 rem, dikkere en vlakkere streken, letters 1.75 rem boven het midden, met wat lucht onder de p), zodat de letters helemaal binnen de verf vallen, ook de staart van de p; daarvoor staken de k en de p eruit.

## Navigatie

Eén `<nav>` voor mobiel en desktop. Op een smal scherm opent een menuknop een native popover; op een breed scherm staat het menu inline. Het script `js/nav.js` meet of alles past en zet dan de class `is-wide` op de header. Zonder script blijft de menuknop werken. Het actieve menu-item heeft `aria-current="page"`. Het telefoonnummer staat op smal scherm als icoon, het nummer blijft beschikbaar voor schermlezers.

## Logo

`img/logo-lammie-design.png` is vrijgesteld uit `logo lammie design.jpg` (crème-achtergrond weggerekend naar transparantie), 704 x 507 px. Dat is scherp genoeg voor de header (64 px hoog, ook op retina). De andere variant, `Lammie logo dec 2026.png`, heeft een grijze marmerachtergrond ingebakken en is daardoor niet bruikbaar als vrijstaand logo. Voor drukwerk of grote formaten is alsnog een vectorbestand nodig; voor de website niet.

## Beeldmateriaal

| Bestand | Gebruik op de home | Herkomst | Rechten / kwaliteit |
|---------|--------------------|----------|---------------------|
| logo-lammie-design.png | header | `logo lammie design.jpg`, vrijgesteld | klant; goed voor web |
| hh-lammie-schildert.jpg | hero | Hallo Holten nr. 11, p. 28 (foto Jennita Stegeman) | rechten fotograaf/magazine bevestigen; 1600 px |
| hh-herfstvazen.jpg | kaart Ter Steege | Hallo Holten nr. 11, p. 29 | idem; 825 px |
| hh-lammie-bloemen.jpg | Over Lammie | Hallo Holten nr. 11, p. 30 | idem; 846 px |
| hallo-holten-cover.jpg | nieuws | collage klant (cover Hallo Holten) | idem |
| schilderij-la-campagne.jpg | kaart Schilderijen, kop en galerij schilderijen (te koop) | e-mail klant 2026-12-22 | klant; origineel 4080 px, daglicht |
| schilderij-madeliefje.jpg | galerij schilderijen (te koop) | e-mail klant 2026-12-22 | klant; origineel 3987 px, bijgesneden tot de lijst |
| schilderij-magnolia.jpg | galerij schilderijen (te koop) | e-mail klant 2026-12-22 | klant; origineel 3997 px, bijgesneden tot de lijst |
| schilderij-paradijsvogelbloem.jpg | galerij schilderijen (te koop) | e-mail klant 2026-12-22 | klant; origineel 4040 px, bijgesneden tot de lijst |
| schilderij-paardenbloemen.jpg | galerij schilderijen (verkocht) | huidige site `/schilderijen/` | klant; origineel 2129 px |
| schilderij-hortensias-2026.jpg | galerij schilderijen (status onbekend) | huidige home (upload sept 2026) | klant; origineel 2560 px |
| schilderij-toscaans-landschap.jpg | schilderijen te koop | huidige site | klant; laag (757 px), nieuwe foto nodig |
| schilderij-tamme-kastanjes.jpg | schilderijen te koop | huidige site | klant; laag (670 px), nieuwe foto nodig |
| schilderij-zeilschip.jpg | schilderijen te koop | huidige site | klant; origineel 3596 px |
| servies-fluitenkruid-theepot.jpg | kaart Servies | huidige site `/servies-ontwerpen/` | klant; origineel 4859 px |
| ter-steege-vaas-rood.jpg | Designed by Lammie (16:9 boven); op Ter Steege ook seriegalerij en Groeneveld-kaart | herkomst niet genoteerd, oogt als dezelfde showroomreportage als de Hallo Holten-foto's (zelfde rode vazen als hh-vaas-kleurrijk) | bij de klant bevestigen; 1200 px |
| hh-cilindervazen.jpg | Designed by Lammie; op Ter Steege seriegalerij | Hallo Holten nr. 11 (foto Jennita Stegeman) | rechten fotograaf bevestigen; 826 px |
| hh-girafvaas.jpg | Designed by Lammie (`object-position: 50% 60%`); op Ter Steege seriegalerij | Hallo Holten nr. 11 (foto Jennita Stegeman) | idem; 825 px |
| vazen-japan.jpg | nieuws | Facebook Lammie, 20-10-2024 | klant; matig |
| nieuws-bloem-vaas.jpg | nieuws | wonen360.nl, 08-12-2023 | Ter Steege / wonen360, opvragen; 626 px |
| lammie-portret-palm.jpg | contact | collage klant (foto Jennita Stegeman) | rechten fotograaf bevestigen |

Twee foto's zijn bijgesneden: `hh-lammie-bloemen.jpg` (witte rand van de magazinescan links weg, nu 717 x 1125) en `vazen-japan.jpg` (donkere rand boven weg, nu 998 x 369).

Voor de subpagina's zijn op 2026-12-21 extra foto's van de huidige site gehaald (eigen materiaal van de klant, originelen in de WordPress-mediabibliotheek, hier teruggeschaald naar 1400 px): schilderij-beukenlaantje, schilderij-beuseberg (629 px, te klein), schilderij-varken-op-pallet, schilderij-zinken-vaas (570 px, te klein), muurschildering-1, muurschildering-2; servies-kop, servies-fluitenkruid-dinerbord, -etagere, -mokjes, servies-korenbloem, servies-druif-groen-blauw, servies-zomer-druif, servies-winter-dennenappels, servies-winter-amaryllis, servies-fruits-de-mer-amandelschelpen, -mosselen, -oesters, servies-aziatisch, servies-mediterraans, servies-bijen, servies-restolounge-collage (niet gebruikt); nieuws-f1-klompen, nieuws-kreeft-krab, nieuws-lemon-olives, nieuws-horecawaardig, nieuws-nieuw-logo-2021, nieuws-la-place, nieuws-kerstmarkt-2018, nieuws-kvk-2018, nieuws-maxima-featured, nieuws-maison-roberto, nieuws-koken-met-alex (de laatste drie niet gebruikt); kaart-holten.png (kaartafbeelding van de huidige contactpagina). `schilderij-blauwe-druifjes.jpg` en `schilderijen-kop.jpg` waren niet gebruikt (bord in plaats van doek, en een dubbel van de paardenbloemen). Op 2026-12-24 heeft Paul alle ongebruikte bestanden uit `img/` verwijderd (onder meer de kleine schilderijfoto's, de bordfoto's, servies-koningin-maxima, servies-la-place-holten, logo-lammie-design-small); de map bevat sindsdien alleen wat in de HTML of de CSS voorkomt, 60 bestanden.

Eerder al in `img/` voor de subpagina's: hh-giraf-servies, hh-girafvaas, hh-vaas-kleurrijk, hh-cilindervazen (Hallo Holten); ter-steege-vaas-rood, ter-steege-vazen-herfst, detail-hommel-bladgoud (Ter Steege-werk; ter-steege-vazen-herfst is dezelfde opstelling als hh-herfstvazen, vierkant); de acht productfoto's van Ter Steege (ts-dutch-blue-woonkamer, ts-cotton-cream, ts-fresia-fresh, ts-fiesta-fuchsia-keuken, ts-sparkle-spring-pot, ts-rose-rouge, ts-dienblad-mangohout, ts-snijplank-hert) en dutch-blue zijn op 2026-12-24 verwijderd (zie Ter Steege-foto's vervangen); nieuws-contract-ter-steege, nieuws-bord-maxima, nieuws-primera-mokken, zuivelhoeve-melkbus (nieuws); servies-koningin-maxima, servies-zomerservies-bramen, servies-kersenbloesem, servies-la-place-holten (servies); lammie-vaas-giraf, lammie-eekhoorn, lammie-atelier, lammie-bord-hortensia, lammie-vaas-boeket, curacao-muurschildering (klant).

De originelen van de huidige site staan in de WordPress-mediabibliotheek (`/wp-content/uploads/...`). Voor de magazinefoto's moet de klant de originelen en toestemming regelen (Jennita Stegeman, in afwachting); voor het ontwerp zijn de webversies gebruikt. De productfoto's van Ter Steege (Global Garden, Groeneveld, wonen360) zijn sinds 2026-12-24 niet meer in gebruik; alleen `nieuws-bloem-vaas.jpg` (wonen360) verviel al eerder met het Bloem!-bericht.

## Bronnen voor de teksten

Alle feiten op de home komen uit: lammiedesign.nl, het interview in Hallo Holten Magazine nr. 11 (december 2025, p. 28-31, issuu.com/reclamemakers/docs/hallo_holten_11), tersteege.nl, globalgarden.nl, bloemsierkunstgroeneveld.nl en wonen360.nl. De uitgewerkte bronnenlijst met citaten staat in `../../research/bronnen-lammie-design-2026-12-21.md`. Privézaken uit het interview zijn bewust weggelaten.

## Nog aan te leveren door de klant

Op 2026-12-23 per e-mail aan de klant gevraagd (Paul), samen met de keuze tussen de twee ontwerpen. De klant antwoordde dezelfde middag (zie Antwoorden klant 2026-12-23). Wat nog open staat:

- Foto's van Jennita Stegeman (Hallo Holten Magazine): toestemming en originelen. De klant heeft Jennita geappt en wacht op antwoord.
- Productfoto's van Ter Steege: weggehaald op 2026-12-24 (besluit Paul 2026-12-23, zie Ter Steege-foto's vervangen). Open: heeft de klant eigen foto's van haar Ter Steege-werk (showroom, beurs, winkels, foto's van klanten)? De seriegalerij heeft nu vier foto's in plaats van twaalf. En de herkomst van ter-steege-vaas-rood, ter-steege-vazen-herfst en detail-hommel-bladgoud bevestigen (ogen als de Hallo Holten-reportage). Bordfoto-besluit: niet gebruiken, biografie houdt de palmfoto.
- Status van Retro-dots hortensia's en Zeilschip (te koop of verkocht): in twee rondes niet beantwoord. Ze staan zonder label.
- Nieuwe foto van het bord met bloem en vlinder met ruimte boven het hoofd. Het origineel dat de klant op 2026-12-23 stuurde heeft die ruimte ook niet (zie hieronder).
- Eigen nieuwsberichten of foto's die de klant bij het nieuws wil: niet beantwoord.

## Ter Steege-foto's vervangen (2026-12-24)

Besluit Paul 2026-12-23: de productfoto's van Ter Steege (van globalgarden.nl en bloemsierkunstgroeneveld.nl) niet gebruiken, de rechten liggen bij Ter Steege en de klant vond het gebruik zelf al "trikkie". Vervangen door eigen foto's en Hallo Holten-foto's (uitgaan van akkoord Jennita). Alleen in dit ontwerp, de wit-variant is bevroren.

- **Home, mozaiek Designed by Lammie:** boven (16:9) `ter-steege-vaas-rood.jpg` (de uitsnede toont het midden van de vaas, werkt als schilderij), onder `hh-cilindervazen.jpg` en `hh-girafvaas.jpg` (`object-position: 50% 60%`, zodat de giraf in beeld blijft). Drie verschillende lijnen: rood abstract, bos, safari.
- **Ter Steege, seriegalerij:** van twaalf naar vier figures (`galerij--vier galerij--breed`, één rij op desktop): vaas in rood, herfstvazen, cilindervazen, vaas met giraf. De kop "Vijfentwintig series" en de lijst met namen staan er nog; de foto's zijn een greep.
- **Ter Steege, Groeneveld-kaart:** `ter-steege-vaas-rood.jpg` in plaats van de Rose Rouge-foto van Groeneveld. De alt noemt het bladgoud maar claimt niet dat dit Touch of Gold is.
- **Alt cilindervazen gecorrigeerd:** de print toont vossen in een bos, geen vogels.
- **Gezocht naar extra eigen foto's** in de WordPress-mediabibliotheek (titels met Ter Steege, vaas, pot): niets nieuws. "Lammie design bij Ter Steege" (ID 2186) is dezelfde foto als `lammie-vaas-boeket.jpg`, de rest is servies of glas. Daarom aan de klant gevraagd of zij eigen foto's van haar Ter Steege-werk heeft.
- De acht `ts-*.jpg` zijn op 2026-12-24 ook lokaal uit `img/` verwijderd (Paul); rsync `--delete` had ze al van de server gehaald. Dezelfde dag zijn ook de andere ongebruikte afbeeldingen uit `img/` gegaan (zie Beeldmateriaal).
- **Serienamen (zelfde dag, besluit Paul):** de pilletjes met serienamen lazen als knoppen die nergens heen gaan. Op de home is de lijst weg (de knop naar Ter Steege staat eronder); op Ter Steege staat de lijst van 25 namen nu als lopende tekst met een gouden punt ertussen (`.collecties` in de CSS, de `ul` en het aria-label zijn gebleven). Css gewijzigd: `site.css?v=20261224b`; js ongewijzigd (`20261223d`).

## Antwoorden klant 2026-12-23 (e-mail 15:13 en 15:15, verwerkt dezelfde dag)

- **Keuze:** het eerste ontwerp, met de warme tinten. De wit-variant kreeg deze ronde dezelfde tekstwijzigingen nog mee en wordt daarna niet meer bijgewerkt; de servermap blijft staan tot de overdracht (zie Wit-variant).
- **Aquarel:** alle ontwerpen voor Ter Steege en voor de mokken zijn aquarelontwerpen. De klant maakt de laatste tijd veel aquarelontwerpen en wilde dat vooral in de voorstel-tekst terugzien. Verwerkt in de hero-intro en de sectie Mijn ontwerpen op de home, in de intro en het slot van Ter Steege en in de mokkenregel op servies.
- **Uit de galerij:** Toscaans landschap, Zinken vaas met bloemen en Tamme kastanjes, op verzoek van de klant. Retro-dots hortensia's en Zeilschip blijven zonder label.
- **Bloem!:** het bericht over de jubileumvaas is weg van de home, van nieuws (het jaar 2023 verviel daarmee, ook uit de jaarknoppen) en van Ter Steege. Op de home staat nu F1-logo's op klompen (januari 2025) als derde kaart, anders bleven er twee over en rekt het grid ze uit.
- **Bordfoto:** de klant stuurde het origineel van de foto met het bord met bloem en vlinder: `img/lammie-bord-origineel-2026-12-23.jpg`, 770 x 1031 px. Ook hier raakt het haar de bovenrand en de foto is klein. Niet gebruikt; de biografie houdt `lammie-portret-palm.jpg`. Bestand op 2026-12-24 uit `img/` verwijderd, het origineel zit in de e-mail van de klant.
- **Hallo Holten:** Hanneke (Hallo Holten) is akkoord met het gebruik van de teksten (tweede mail, 15:15). De ingekorte hagelslag-zin is goed zo. De foto's van Jennita Stegeman: de klant heeft haar geappt, wachten op antwoord.
- **Viooltje:** hoort bij de lijn blauw en groen. De tekst klopte al.
- **Hert:** het is een snijplank. Bijschrift en alt aangepast. De klant vindt het gebruik van de Ter Steege-productfoto's "trikkie" en vraagt wat Paul vindt. Besluit Paul 2026-12-23: weghalen; uitgevoerd 2026-12-24 (zie hieronder).
- **Vanaf 2027:** letterlijke tekst van de klant: "Vanaf 01-01-2027 sta ik open voor: Een samenwerking met creatieve uitdagingen, waarin ik mijn passie kwijt kan maar ook verder kan ontwikkelen, is voor mij een droomsituatie." Verwerkt in de hero-intro en het blok Over Lammie op de home, in het slot van Ter Steege (kop "Vanaf 2027 open voor een nieuwe samenwerking") en in de tijdlijn op de biografie. Css en js zijn niet gewijzigd, `?v=` blijft `20261223d`.

## Antwoorden klant 2026-12-22 (e-mail, verwerkt 2026-12-23)

Reactie op de presentatiekopie: zeer positief. Verwerkt:

- **Te koop** zijn La Campagne ici est L'amie de tour, Het Madeliefje, De Magnolia en De Paradijsvogelbloem. De klant stuurde daglichtfoto's van deze vier (originelen circa 4000 px, hier bijgesneden tot de lijst en teruggeschaald naar 1400 px: `schilderij-la-campagne.jpg`, `-madeliefje.jpg`, `-magnolia.jpg`, `-paradijsvogelbloem.jpg`). Ze staan vooraan in de galerij met het label; La Campagne is ook de kop van de schilderijenpagina en de kaart Schilderijen op de home.
- **Verkocht:** Paardenbloemen, Beukenlaantje, Beuseberg, Tamme kastanjes en Varken op pallet. Label weg; Beuseberg is uit de galerij gehaald (foto 629 px, geen nieuwe foto te verwachten van een verkocht werk). Niet genoemd door de klant en daarom zonder label: Retro-dots hortensia's, Toscaans landschap, Zeilschip, Zinken vaas.
- **Instagram (lammie_design) en LinkedIn (Lammie van Wieringen)** mogen op de contactpagina. LinkedIn linkt naar het profiel met de eigen slug (lammie-van-wieringen-lammie-design); Paul bevestigde op 2026-12-23 dat dit het juiste profiel is.
- **Correctie homepage:** Lammie beschildert geen vazen en potten; haar ontwerpen worden in het buitenland op metalen potten en vazen gedrukt. Hero-intro en de kop "Mijn ontwerpen" op de home aangepast, en overal "beschilderde vaas/vazen" van Ter Steege-producten vervangen door print of ontwerp (alts op home, Ter Steege, biografie en nieuws; de Zuivelhoeve-melkbus en de Japan-berichten). Handbeschilderd servies, de F1-klompen en het Máxima-bord blijven handwerk en zijn niet aangepast. Het interviewcitaat "even een vaasje beschilderen, zo werkt het niet" blijft staan, dat zegt precies dit.

## Besluiten Paul 2026-12-21 (feitencheck)

Atelier alleen op afspraak (woonhuis), overal zo geformuleerd. "Van Nederland tot Japan" in plaats van "van Holten tot Japan". Contactkop "Een schilderij, een servies of een opdracht?". Hortensia-bord neutraal "bloem met vlinder". Namen van derden alleen als ze op de huidige site staan: Wendy van Hoevelaak blijft (staat in het kerstmarktbericht), Willie Kerkhof-Ter Steege is weggehaald (komt alleen uit het interview). "Het Lammie Domein" niet als atelier-label met adres gebruiken; de naam blijft alleen in de biografie ("Mijn atelier heet het Lammie Domein", uit het interview) en in het nieuwsbericht over het magazine. De Ter Steege-pagina mag in het ontwerp gewoon mee, het is alleen ontwerp. Geen contactformulier: het voorstel is van de contactpagina gehaald, de kaart staat nu als enig blok onder de gegevens.

## Teksten

De teksten zijn gebaseerd op de bronnen hierboven, de teksten van de huidige site, de aangeleverde foto's en de gesprekspunten van de klant. Telefoonnummer 06-24288301 is bevestigd. Er is niets verzonnen. Biografie, Ter Steege, Schilderijen en Servies staan in de ik-vorm, zoals de huidige site; Nieuws en Contact zijn neutraal. Alles over Ter Steege staat in de verleden tijd (december 2021 tot en met december 2026).

## Presentatiekopie op lammiedesign.nl (2026-12-21)

Voor de presentatie aan de klant staat een kopie van dit ontwerp als statische map op de live server: `https://lammiedesign.nl/ontwerp-2026-8529fa/` (serverpad `/home/gentle_darkness/files/ontwerp-2026-8529fa/`, SSH-alias `lammiedesign-live`). WordPress laat een bestaande map met rust, dus de pagina's worden direct geserveerd. Verschillen met deze map: de `<p class="notitie">`-regels ("Voor de bouw") zijn uit de HTML geknipt en de `.notitie`-regels uit de CSS, en elke pagina heeft `<meta name="robots" content="noindex, nofollow">`. README, feitencheck en de ongebruikte foto's zijn niet meegegaan. De kopie wordt gemaakt uit deze map (bron blijft hier); na wijzigingen opnieuw genereren en met rsync uploaden met `gen-presentatie.sh` (naast de handoffs in `$AI_VAULT/handoffs/clients/lammiedesign/`, draaien vanuit deze map, `--dry` voor een proefrun). Let op: de server geeft 403 op requests zonder browser-user-agent (curl zonder `-A` lijkt dan kapot). Cache (les 2026-12-23): LiteSpeed cachet ook deze statische map, en css/js/afbeeldingen krijgen `max-age` van een jaar, zodat de klant en Paul na een update de oude versie bleven zien. Daarom staat in de presentatiemap een `.htaccess` met `RewriteRule .* - [E=Cache-Control:no-cache]` (HTML niet meer in de LiteSpeed-cache), staan css en js in de HTML met `?v=JJJJMMDDx` (ophogen bij elke wijziging aan die bestanden) en na elke upload `wp litespeed-purge all` in `files/` draaien. Tweede les: de uitvoermap niet met `mktemp -d` aanmaken zonder `chmod 755`, want rsync neemt de 700-rechten mee en de server geeft dan op alles 404 (WordPress vangt de map op). Na de presentatie de map op de server weer verwijderen.

## Controle

Elke pagina is op 2026-12-21 gecontroleerd met headless Chrome op 1280 px (desktop) en 390 px (mobiel, via een hostpagina met een iframe, omdat Chrome zelf minimaal 500 px breed rendert). Na de feitencheck-correcties is dat herhaald. Les: één canvas per pagina wordt voor beoordeling te sterk verkleind en de mobiele pagina's zijn tot 16000 px lang. Werk daarom met stroken van 2000 px (iframe met negatieve `margin-top` in de hostpagina) en een eigen hostbestand en Chrome-profiel per pagina, anders lopen parallelle runs door elkaar. Script: `shoot-stroken.sh` in de sessie-scratchpad, niet in deze map. Voor de live presentatiekopie: zelfde methode, maar de hostpagina's met het iframe moeten op dezelfde server staan (submap `_controle/` in de presentatiemap; op 2026-12-24 van de server verwijderd, bij een nieuwe controle opnieuw aanmaken), want de server stuurt `X-Frame-Options: SAMEORIGIN` en een lokaal hostbestand krijgt dan een leeg iframe. Chrome met een browser-user-agent starten (anders 403). Voorbij het einde van de pagina is een strook effen crème, niet grijs. Script `shoot-live2.sh` naast de handoffs (verwijderd 2026-12-24, `shoot-live3.sh` is de bewaarde versie); zeven pagina's elk door een eigen Haiku-subagent beoordeeld.

Uitkomst controle live kopie (2026-12-21, avond): geen harde fouten. Vier verbeteringen doorgevoerd in deze map en in de kopie: het gouden offset-kader achter de hero-foto staat op smal scherm uit (stak als los randje onder de foto uit; het bijschrift staat nu gewoon onder de foto), de kaartafbeelding is bijgesneden zonder de Google-overlay (700 x 331, blok nu 2:1), het logo-beeld bij "Nieuw logo" (2021) wordt niet meer bijgesneden (`object-fit: contain`), en de twee muurschilderingen staan op desktop naast elkaar over de volle breedte (`.galerij--twee`). Niet aangepast: op de biografie lijkt op desktop de rechterkolom naast de tijdlijn leeg in de stroken, maar dat is een artefact van de methode (de foto is `position: sticky` en een iframe van 10000 px scrolt niet); in een echte browser scrolt de foto mee.

Controle 2026-12-23 (na de klantantwoorden, 79 stroken, zeven Haiku-subagents, script `shoot-live3.sh` naast de handoffs): geen harde lay-outfouten. Twee correcties daarna: het bijschrift onder de nieuwe hero op de schilderijenpagina noemde nog de hortensia's, en bij de Primera-foto overschreef een inline `object-position` de CSS. Regel van Paul (2026-12-23): op elke foto met een persoon moet op mobiel en desktop ruimte boven het hoofd blijven. Daarvoor staat onderaan `site.css` een blok `object-position`-regels per persoonsfoto (kader hoger), en `lammie-bord-hortensia.jpg` is vervangen (biografie: `lammie-portret-palm.jpg`) en uit de serviesgalerij gehaald, omdat het origineel zelf het haar afsnijdt. Krap maar niet afgesneden en niet verder op te lossen zonder andere foto: de hero op de home op desktop (het origineel heeft weinig lucht boven het hoofd). Bekend en gelaten: op nieuws is de Japan-kaart (16:9) lager dan de buurkaarten in 2024, waardoor de koppen in die rij niet op één lijn staan; op schilderijen hebben niet alle werken een materiaalregel.

Controle 2026-12-23 (middag): Paul zag op de live kopie nog afgesneden hoofden (onder meer de kaart Bloem!, december 2023) en letters buiten de veeg van het label. Oorzaak van het eerste: de browser en LiteSpeed serveerden nog de CSS van vóór het `object-position`-blok (zie Presentatiekopie, cache). Gecontroleerd met een simulatie van alle uitsnedes van persoonsfoto's (container-verhouding plus `object-position`, script `crops.py` in de sessie-scratchpad) en met screenshots van de live kopie op 1280 px en 390 px (schilderijen boven, nieuwskaarten home): hoofden staan erop, label past binnen de veeg. `nieuws-kvk-2018.jpg` staat nu op `50% 0`; het origineel snijdt het haar zelf al af.

## Wit-variant (2026-12-23)

**Verwijderd op 2026-12-24** (lokaal en op de server, besluit Paul na de keuze van de klant; de bestanden staan in de git-historie tot commit 3803dd7). Naast dit ontwerp stond in `../homepage-2026-12-wit/` een tweede versie van alle zeven pagina's op een witte pagina met meer lucht (zie de README daar). Presentatiekopie was `https://lammiedesign.nl/ontwerp-2026-wit-1f6056/` (weg). Correctie in dit ontwerp op 2026-12-23 (middag): de home-sectie "Schilderijen die een muur zoeken" toonde nog de oude vier werken met label (hortensia's, Toscaans landschap, Tamme kastanjes, Zeilschip), terwijl Tamme kastanjes verkocht is; nu staan daar de vier werken die de klant op 2026-12-22 noemde, en de kaart Schilderijen toont de hortensia's zonder label (La Campagne stond anders twee keer op de pagina). Tekstwijzigingen in beide mappen doorvoeren zolang beide ontwerpen naast elkaar bestaan. Keuze klant 2026-12-23: dit ontwerp (warme tinten). De wit-variant kreeg de antwoorden van 2026-12-23 nog mee en wordt daarna niet meer bijgewerkt.
