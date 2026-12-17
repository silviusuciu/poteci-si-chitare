# Poteci și Chitare

Site bilingv pentru un proiect universitar de turism de evenimente. Weekendul din 12–13 iunie 2027, la Piatra Fântânele, este o propunere. Organizatorul este fictiv.

## Deschidere în VS Code

1. Dezarhivează proiectul și deschide folderul care conține `index.html`.
2. Deschide `index.html` în browser sau folosește Live Server. Pagina funcționează și direct de pe disc.
3. Comută între RO și EN din meniu. Toate fonturile și imaginile sunt locale.

Nu ai nevoie de npm, compilare, conturi sau chei API.

## Modificări rapide

| Ce vrei să schimbi | Unde găsești |
|---|---|
| Texte, orar, întrebări, legături | `index.html` și `en/index.html`. Editează ambele versiuni. |
| Culori, lățime, spațiere, fonturi | Variabilele din `:root`, la începutul fișierului `assets/css/style.css`. |
| Titlu și imagine de copertă | Caută `.hero`, `.hero-image` și `h1` în CSS. Fotografia este `assets/images/poteca.webp`. |
| Afișare pe telefon | Secțiunea 12 din CSS. Schimbă încadrarea pozei cu `object-position`. |
| Siglă și emblemă | Sigla din antet este SVG în HTML, cu identificatorul `headstock`. Subsolul o reutilizează. Faviconul este `logo.svg`, iar emblemele sunt `stamp-ro.svg` și `stamp-en.svg`. |
| Tarif și locuri | În fiecare HTML, schimbă textul prețului, `data-price`, totalul inițial și, dacă e cazul, opțiunile din `#places`, numărul de locuri și `maximumAttendeeCapacity`. |
| Calendar | Fișierele `assets/poteci-ro.ics` și `assets/poteci-en.ics` folosesc ore UTC. Verifică și datele din HTML și JSON-LD când schimbi programul. |
| Interacțiuni | `assets/js/main.js` gestionează meniul, poziția pe mobil și biletul. Experiențele și traseele folosesc butoane radio și CSS. Întrebările folosesc `details`. |

## Publicare pe GitHub Pages

1. Pune conținutul arhivei la rădăcina repository-ului `poteci-si-chitare`. Fișierele `index.html` și `.nojekyll` trebuie să fie lângă folderele `assets` și `en`.
2. Trimite modificările pe ramura `main`. În GitHub, deschide **Settings → Pages**, alege **Deploy from a branch**, apoi **main** și **/(root)**. Salvează.
3. După publicare, verifică pagina principală și versiunea `/en/` folosind adresa afișată în Pages.

Adresa configurată pentru metadate este `https://silviusuciu.github.io/poteci-si-chitare/`. Dacă publici sub alt nume sau domeniu, înlocuiește această adresă în ambele fișiere HTML. Legăturile interne sunt relative.

[Instrucțiunile GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Ce face demonstrația

Formularul calculează totalul pentru 1–12 adulți și generează în browser un bilet care poate fi tipărit sau salvat ca PDF. Prenumele este opțional. Scriptul nu salvează și nu transmite date. Biletul nu rezervă locuri, nu procesează plăți și nu oferă acces la un eveniment. Calendarul marchează propunerea drept provizorie.

Tariful estimat este de 450 lei de persoană, cu minimum 11 participanți plătitori. Programul și bugetul provin din prezentarea și fișa de calcul ale proiectului. Înainte de orice înscriere reală trebuie verificate traseele, accesul microbuzului, condițiile de campare și acordul gazdei. Orice vânzare reală ar necesita conectarea unui serviciu de rezervări.

## Hartă și surse

Schița folosește porțiuni simplificate din traseele publicate de Via Transilvanica. Am folosit aproximativ ultimii 6 km ai primei etape și primii 3 km ai celei de-a doua, cu revenire pe același drum. Reperele sunt orientative. Consultă harta oficială pentru navigație.

- [Etapa 08a, Lunca Ilvei – Tășuleasa Social, varianta A](https://www.viatransilvanica.com/ro/tinuturi/tinutul-de-sus/lunca-ilvei-tasuleasa-social-varianta-a)
- [Etapa 09, Tășuleasa Social – Bistrița Bârgăului](https://www.viatransilvanica.com/ro/tinuturi/tinutul-de-sus/tasuleasa-social-bistrita-bargaului)
- [Harta Via Transilvanica](https://www.viatransilvanica.com/ro/harta)
- [Acces și localizare la Lacul Colibița](https://www.laccolibita.ro/localizare/)

Curbele de nivel din `relief.svg` au fost calculate din datele de altitudine [Mapzen / Tilezen](https://github.com/tilezen/joerd/blob/master/docs/attribution.md), sectorul N47E024. Produced using Copernicus data and information funded by the European Union - EU-DEM layers. SRTM terrain data courtesy of the U.S. Geological Survey.

## Imagini și fonturi

Imaginile sunt ilustrative, generate pentru acest proiect. Ele nu documentează o ediție anterioară sau locul exact de campare. Imaginea pentru distribuire este `assets/images/preview.jpg`.

Fonturile variabile [Manrope](https://fontsource.org/fonts/manrope) și [Nunito Sans](https://fontsource.org/fonts/nunito-sans) sunt incluse local în format WOFF2. Licențele SIL Open Font License se află în `assets/fonts`.
