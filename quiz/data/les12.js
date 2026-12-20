window.QBANK = window.QBANK || [];
QBANK.push(
  { id: "l12-01", ch: "12", source: "extra", concept: "uitvinding-vs-innovatie", type: "open", weight: 3,
    q: "Wat is het verschil tussen een uitvinding en een innovatie? Wanneer wordt een uitvinding een innovatie?",
    model: "Een <b>uitvinding</b> is <b>iets nieuws maken</b>: een technisch, conceptueel of creatief nieuw idee, object of principe dat <b>op papier of als prototype</b> bestaat. Een <b>innovatie</b> is een vernieuwing die <b>toegepast, aangenomen</b> wordt en <b>impact genereert</b>. Het onderscheidende criterium is <b>implementatie mét waardecreatie</b>. Een uitvinding wordt een innovatie wanneer ze 1) is <b>ingevoerd in een concrete praktijk</b> (organisatie, samenleving, markt), 2) een <b>merkbare verbetering</b> creëert (efficiënter, inclusiever, goedkoper, duurzamer, toegankelijker) en 3) <b>daadwerkelijk gebruikt</b> wordt door een <b>kritische massa</b>. Zonder adoptie en waardecreatie is een uitvinding geen innovatie.",
    points: ["uitvinding = iets nieuws maken (idee/object/principe, papier of prototype)", "innovatie = toegepast, aangenomen, genereert impact", "criterium: implementatie mét waardecreatie", "3 voorwaarden: concrete praktijk, merkbare verbetering, kritische massa"],
    example: "Een prototype van een app die vrijwilligers en eenzame ouderen koppelt is een uitvinding; zodra een OCMW ze invoert, veel buurtbewoners ze gebruiken en het isolement merkbaar daalt, is het een innovatie.",
    explain: "Bron: OOI 12, slides 11–13; OOI 1.", page: "../les/les12.html#s2" },

  { id: "l12-02", ch: "12", source: "extra", concept: "uitvinding-vs-innovatie", type: "multi",
    q: "Wanneer wordt een uitvinding een innovatie? (meerdere antwoorden mogelijk)",
    options: ["Ze is ingevoerd in een concrete praktijk (organisatie, samenleving, markt)", "Ze creëert een merkbare verbetering", "Ze wordt daadwerkelijk gebruikt door een kritische massa", "Ze is gepatenteerd", "Ze maakt gebruik van nieuwe digitale technologie", "Ze is nog nooit eerder ergens bedacht"],
    answer: [0, 1, 2],
    explain: "Een patent, digitale technologie of absolute nieuwheid zijn geen criteria; het gaat om adoptie en waardecreatie. Bron: OOI 12, slide 12.", page: "../les/les12.html#s2" },

  { id: "l12-03", ch: "12", source: "extra", concept: "innovatie-definitie", type: "open", weight: 2,
    q: "Wat is innovatie? Geef een precieze omschrijving.",
    model: "Innovatie is het <b>bewust doorvoeren van verandering(en) om een bepaalde strategie te bereiken</b>: kunnen we vernieuwen en veranderen om ons doel beter, sneller, kwaliteitsvoller, goedkoper … te bereiken? Het is <b>vernieuwing van iets concreets</b>: een nieuw <b>product, productie, proces, dienst, systeem</b> of een combinatie daarvan. <b>Een idee is dus geen innovatie</b>, en innovatie is <b>geen doel op zich</b>.",
    points: ["bewust doorvoeren van verandering", "om een strategie/doel te bereiken (finaliteit)", "vernieuwing van iets concreets: product, productie, proces, dienst, systeem (of combinatie)", "idee ≠ innovatie; geen doel op zich"],
    explain: "Bron: OOI 12, slides 6 en 10; OOI 1.", page: "../les/les12.html#s1" },

  { id: "l12-04", ch: "12", source: "extra", concept: "innovatie-definitie", type: "tfset",
    q: "Beoordeel elke stelling als juist of fout.",
    statements: [
      ["Innovatie is een doel op zich voor een organisatie.", false, "Innovatie is geen doel op zich; het gaat om de finaliteit (strategie bereiken)."],
      ["Een goed idee is al een innovatie.", false, "Een idee is geen innovatie; het moet geïmplementeerd worden en waarde creëren."],
      ["Innovatie is synoniem voor digitalisering.", false, "Wordt vaak zo gebruikt, maar innovatie kan ook proces, dienst, samenwerking … betreffen."],
      ["Je bent innovatief als je regelmatig de status quo ter discussie stelt, waardevolle ideeën zoekt en die omzet in actie.", true, "Slide 8."],
      ["Innovatie kan ook een vernieuwing zijn van samenwerkingen en de samenhang tussen actoren (systemen).", true, "Systeeminnovatie (notities slide 7)."]
    ],
    explain: "Bron: OOI 12, slides 6–10.", page: "../les/les12.html#s1" },

  { id: "l12-05", ch: "12", source: "extra", concept: "innovatie-vs-sociale-innovatie", type: "open", weight: 3,
    q: "Wat is het verschil tussen innovatie en sociale innovatie? Geef een voorbeeld van sociale innovatie in sociaal werk.",
    model: "<b>Innovatie</b> is het bewust doorvoeren van verandering om een strategie te bereiken: vernieuwing van iets concreets (product, productie, proces, dienst, systeem) die wordt toegepast en waarde creëert – het doel beter, sneller, goedkoper … bereiken. <b>Sociale innovatie</b> is <b>sociale vernieuwing</b> waarmee <b>sociale behoeften en/of maatschappelijke vraagstukken op een betere manier worden vervuld dan met bestaande oplossingen</b>; het vernieuwt de <b>arbeidsorganisatie, bedrijfsvoering of maatschappelijke processen</b> om beter in te spelen op behoeften van mensen en complexe uitdagingen (klimaat, zorg, ongelijkheid), richting een meer productieve, inclusieve, democratische, zorgzame of duurzame samenleving. Het verschil zit dus in de <b>finaliteit</b>: maatschappelijke meerwaarde. Voorbeeld: <b>zorgzame buurten</b>, waar buren, vrijwilligers en diensten samen zorg en ontmoeting organiseren.",
    points: ["definitie innovatie", "definitie sociale innovatie: sociale behoeften/maatschappelijke vraagstukken beter vervullen dan bestaande oplossingen", "vernieuwing arbeidsorganisatie, bedrijfsvoering, maatschappelijke processen", "doel: inclusievere, zorgzamere, duurzamere … samenleving", "passend voorbeeld"],
    explain: "Bron: OOI 12, slides 6, 10, 17 (voorbeelden Tony’s Chocolonely en zorgzame buurten: notities slide 10). Het expliciete contrast ‘finaliteit’ is afgeleid uit de twee definities.", page: "../les/les12.html#s4" },

  { id: "l12-06", ch: "12", source: "extra", concept: "sociale-innovatie", type: "fill",
    q: "Sociale innovatie is sociale ___ waarmee sociale behoeften en/of maatschappelijke vraagstukken op een ___ manier worden vervuld dan met ___ oplossingen.",
    blanks: [["vernieuwing"], ["betere", "betere manier"], ["bestaande"]],
    explain: "Bron: OOI 12, slides 10 en 17.", page: "../les/les12.html#s4" },

  { id: "l12-07", ch: "12", source: "extra", concept: "sociale-innovatie", type: "multi",
    q: "Welke uitspraken over sociale innovatie zijn juist? (meerdere antwoorden mogelijk)",
    options: ["Ze vernieuwt arbeidsorganisatie, bedrijfsvoering of maatschappelijke processen.", "Ze speelt beter in op behoeften van mensen en complexe uitdagingen zoals klimaat, zorg of ongelijkheid.", "Ze leidt tot een meer productieve, inclusieve, democratische, zorgzame of duurzame samenleving.", "Ze is per definitie het werk van een sociale onderneming.", "Elke nieuwe technologie in de zorg is automatisch een sociale innovatie."],
    answer: [0, 1, 2],
    explain: "Sociale innovatie kan door elke actor gebeuren (burger, vereniging, overheid …), niet enkel door sociale ondernemingen; technologie is pas (sociale) innovatie als ze sociale behoeften beter vervult en wordt toegepast. Bron: OOI 12, slides 17 en 20.", page: "../les/les12.html#s4" },

  { id: "l12-08", ch: "12", source: "extra", concept: "tien-types-innovatie", type: "open", weight: 2,
    q: "Waarom toonde de docent de tien types innovatie van Doblin? Wat moet je eruit onthouden?",
    model: "De tien types dienen <b>ter illustratie</b> van wat innovatie allemaal kan zijn; volgens de docent moet je ze (en de voorbeelden) <b>niet van buiten kennen</b>. Wat je eruit onthoudt: innovatie is veel meer dan een nieuw product. De types vallen in drie groepen: <b>configuratie</b> (de organisatie doet langs de binnenkant iets anders, bv. business model, proces), <b>aanbod</b> (de productinnovaties – waar iedereen aan denkt, maar slechts een klein deel) en <b>ervaring</b> van de klant (bv. service, kanaal). Grote innovaties combineren meerdere types; enkel op product innoveren levert vaak het minste op. Vb.: Spotify veranderde niet het product (muziek) maar het businessmodel.",
    points: ["ter illustratie, niet van buiten te kennen", "innovatie ≠ enkel nieuw product", "drie groepen: configuratie, aanbod, ervaring", "voorbeeld"],
    explain: "Bron: OOI 12, slides 14–16; uit de les (HC 12A, ±17:53 en ±27:56): ‘Steek uw tijd niet in die tien innovaties van buiten leren.’", page: "../les/les12.html#s3" },

  { id: "l12-09", ch: "12", source: "extra", concept: "tien-types-innovatie", type: "match",
    q: "Koppel elk voorbeeld aan het type innovatie. (Oefening ter illustratie – volgens de docent moet je de tien types niet van buiten kennen.)",
    pairs: [
      ["Spotify: gratis met reclame of betalend abonnement (freemium)", "Business model (winstmodel)"],
      ["Apple bouwt een ecosysteem van app-ontwikkelaars rond de App Store", "Netwerk"],
      ["Toyota: lean manufacturing en just-in-time", "Proces"],
      ["LEGO: sets, figuren, films en games die elkaar versterken", "Productsysteem"],
      ["Too Good To Go brengt anders verspild voedsel bij consumenten", "Kanaal"],
      ["Patagonia: ‘Don’t buy this jacket’", "Merk"]
    ],
    explain: "Voorbeelden uit de shownotes, ter illustratie – niet van buiten te kennen (docent, HC 12A). Bron: OOI 12, notities slide 16.", page: "../les/les12.html#s3" },

  { id: "l12-10", ch: "12", source: "extra", concept: "tien-types-innovatie", type: "tfset",
    q: "Beoordeel elke stelling als juist of fout. (De tien types zijn ter illustratie; ken vooral het idee erachter.)",
    statements: [
      ["Service, kanaal, merk en klantbetrokkenheid draaien rond de ervaring van de klant.", true, "Types 7–10 (notities slide 15)."],
      ["Structuurinnovatie hoort bij de groep ‘aanbod’.", false, "Structuur hoort bij configuratie (1–4)."],
      ["Productprestatie-innovatie kan zowel disruptief als incrementeel zijn.", true, "Bv. elektrische wagen (disruptief) vs nieuwe smartphoneversie (incrementeel)."],
      ["Volgens Doblin levert innoveren op het product alleen meestal het meeste concurrentievoordeel op.", false, "Net omgekeerd: vaak de laagste return en het minste concurrentievoordeel."],
      ["Grote innovaties zijn volgens Doblin een combinatie van de tien basistypes.", true, "Slide 14."],
      ["Volgens de docent moet je de tien types en hun voorbeelden van buiten kennen voor het examen.", false, "‘Die zijn ter illustratie. Je moet die niet van buiten kennen.’ (HC 12A)"]
    ],
    explain: "Bron: OOI 12, slides 14–16; uit de les (HC 12A, ±17:53).", page: "../les/les12.html#s3" },

  { id: "l12-11", ch: "12", source: "extra", concept: "sociaal-innovator-vs-ondernemer", type: "open", weight: 2,
    q: "Wat is het verschil tussen een sociaal innovator en een sociaal ondernemer?",
    model: "<b>Sociaal innovator – impact first</b>: iedereen kan werken aan een betere toekomst; doe je dat als <b>burger, vereniging, overheid, bedrijf of kennisinstelling</b>, dan ben je een sociaal innovator. <b>Sociaal ondernemer – profit first</b>: je brengt <b>zelf producten of diensten op de markt</b> en realiseert zo jouw <b>sociale, culturele of ecologische missie</b>.",
    points: ["sociaal innovator = impact first", "elke actor: burger, vereniging, overheid, bedrijf, kennisinstelling", "sociaal ondernemer = profit first", "brengt zelf producten/diensten op de markt om sociale, culturele of ecologische missie te realiseren"],
    explain: "Bron: OOI 12, slide 20.", page: "../les/les12.html#s5" },

  { id: "l12-12", ch: "12", source: "extra", concept: "sociaal-innovator-vs-ondernemer", type: "mc",
    q: "Een groep buurtbewoners organiseert onbetaald een repair café om afval en eenzaamheid tegen te gaan. Volgens OOI 12 zijn zij …",
    options: ["sociaal innovatoren (impact first)", "sociaal ondernemers (profit first)", "geen innovatoren, want ze verkopen niets", "uitvinders, want het idee bestaat al elders"],
    answer: 0,
    explain: "Iedereen (ook burgers) die werkt aan een betere toekomst is sociaal innovator; sociaal ondernemer ben je als je zelf producten of diensten op de markt brengt om je missie te realiseren. Bron: OOI 12, slide 20.", page: "../les/les12.html#s5" },

  { id: "l12-13", ch: "12", source: "extra", concept: "vernieuwing-sociale-innovatie", type: "multi",
    q: "Waarin kan de vernieuwing bij sociale innovatie zitten volgens OOI 12? (meerdere antwoorden mogelijk)",
    options: ["Een nieuw of verbeterd product", "Innovatie in het proces", "Verandering bij het organisatiemodel", "Een hogere winstuitkering aan aandeelhouders", "Uitsluitend nieuwe technologie"],
    answer: [0, 1, 2],
    explain: "Bron: OOI 12, slides 21–22.", page: "../les/les12.html#s6" },

  { id: "l12-14", ch: "12", source: "extra", concept: "intrapreneur-vs-coalitiebouwer", type: "match",
    q: "Koppel elk voorbeeld aan waar de vernieuwing zit.",
    pairs: [
      ["Modecollecties gemaakt uit reststoffen", "Nieuw of verbeterd product"],
      ["Bio-groenten geteeld door personen met een afstand tot de arbeidsmarkt", "Innovatie in het proces"],
      ["Een fabrikant van huishoudtoestellen en een vzw bouwen samen een circulair model tegen energiearmoede", "Verandering bij het organisatiemodel"]
    ],
    explain: "Product en proces = intrapreneurship (in de organisatie); organisatiemodel = coalitiebouwer (tussen organisaties). Bron: OOI 12, slides 21–22.", page: "../les/les12.html#s6" },

  { id: "l12-15", ch: "12", source: "extra", concept: "intrapreneur-vs-coalitiebouwer", type: "open", weight: 2,
    q: "Leg het verschil uit tussen intrapreneurship en de coalitiebouwer bij sociale innovatie. Geef bij elk een voorbeeld.",
    model: "<b>Intrapreneurship</b> is vernieuwing <b>in</b> de eigen organisatie: een nieuw of verbeterd product of een innovatie in het proces (vb. een vzw laat bio-groenten telen door personen met een afstand tot de arbeidsmarkt). De <b>coalitiebouwer</b> vernieuwt <b>tussen</b> organisaties: hij brengt actoren samen in nieuwe samenwerkingsvormen en verandert zo het <b>organisatiemodel</b> (vb. een fabrikant van huishoudtoestellen en een vzw voor mensen in kwetsbare posities die samen een circulair model uitbouwen én energiearmoede bestrijden; wooncoöperaties).",
    points: ["intrapreneurship: in de organisatie (product, proces)", "coalitiebouwer: tussen organisaties (organisatiemodel)", "passend voorbeeld bij elk"],
    explain: "Bron: OOI 12, slides 21–22.", page: "../les/les12.html#s6" },

  { id: "l12-16", ch: "12", source: "extra", concept: "uitvinding-vs-innovatie", type: "tfset",
    q: "Uitvinding of innovatie? Beoordeel elke stelling als juist of fout.",
    statements: [
      ["Een student ontwerpt een prototype van een slimme pillendoos die nog nergens gebruikt wordt: dat is een innovatie.", false, "Bestaat enkel als prototype: een uitvinding."],
      ["Een uitvinding bestaat op papier of als prototype.", true, "Slide 11."],
      ["Een nieuwe werkwijze die een OCMW invoert, die door alle maatschappelijk werkers gebruikt wordt en de wachttijden merkbaar verkort, is een innovatie.", true, "Ingevoerd, merkbare verbetering, kritische massa."],
      ["Het onderscheidende criterium tussen uitvinding en innovatie is de mate van technische vernuftigheid.", false, "Het criterium is implementatie mét waardecreatie."]
    ],
    explain: "Bron: OOI 12, slides 11–12.", page: "../les/les12.html#s2" },

  { id: "l12-17", ch: "12", source: "extra", concept: "subsidies-beleidsniveau", type: "multi",
    q: "Je zoekt subsidies voor een nieuw sociaal project. Op welke beleidsniveaus check je volgens de les? (meerdere antwoorden mogelijk)",
    options: ["Lokaal: subsidiereglementen van de gemeente/stad", "Vlaams: het betreffende departement", "Federaal", "Europees", "Alleen bij de eigen algemene vergadering"],
    answer: [0, 1, 2, 3],
    explain: "‘Check het beleidsniveau’: lokaal, Vlaams, federaal – Europees. Bron: OOI 12, slide 28.", page: "../les/les12.html#s7" },

  { id: "l12-18", ch: "12", source: "extra", concept: "innovatie-soorten", type: "match",
    q: "Koppel elke soort vernieuwing (Gelders &amp; Cattrysse, uit les 1) aan de juiste omschrijving.",
    pairs: [
      ["Product", "Een nieuw product"],
      ["Productie", "Een nieuwe methode om tot het product te komen"],
      ["Proces", "Een nieuwe aanpak in management of marketing"],
      ["Diensten", "Een nieuwe dienst, service of ondersteuning"],
      ["Systemen", "Nieuwe samenwerkingen, samenhang, invloed op elkaar"]
    ],
    explain: "Bron: OOI 12, notities slide 7 (Bedrijfskunde en ondernemen, Gelders &amp; Cattrysse).", page: "../les/les12.html#s1" },

  { id: "l12-a01", ch: "12", source: "audio", concept: "innovatie-context", type: "open", weight: 2,
    q: "Is iets nog innovatie als het elders al eens gebeurd is? Leg uit met de uitleg van de docent en een voorbeeld uit sociaal werk.",
    model: "<b>Ja.</b> Innovatie is ‘iets anders gaan doen’ om je doel beter, sneller of kwaliteitsvoller te bereiken – het bewust doorvoeren van een verandering om een strategie te bereiken. ‘<b>De toepassingscontext maakt wat precies de innovatie is</b>’: het gaat om vernieuwing in <i>jouw</i> context. Vb.: een klein OCMW dat een werkwijze van een grote stad overneemt; of <b>outreachend werken</b>, dat voor de sector niet nieuw is, maar wel innovatief kan zijn voor een klein OCMW dat verdrinkt in loketwerk. Voorwaarde blijft dat het ingevoerd wordt en waarde creëert.",
    points: ["ja, innovatie is contextgebonden", "‘de toepassingscontext maakt wat de innovatie is’", "innovatie = iets anders doen om je doel beter te bereiken", "passend voorbeeld (bv. OCMW, outreachend werken)"],
    explain: "Uit de les (HC 12A, ±07:38–10:20).", page: "../les/les12.html#s1" },

  { id: "l12-a02", ch: "12", source: "audio", concept: "uitvinding-vs-innovatie", type: "mc",
    q: "Een stagiair zegt bij de evaluatie: ‘Ik heb veel ideeën gehad, maar er is niks mee gedaan.’ Waarom is dat volgens de docent geen innovatie?",
    options: [
      "Er is geen adoptie en geen waardecreatie: pas als het idee in actie wordt omgezet, collega’s het overnemen en het waarde creëert, is het innovatie.",
      "Omdat stagiairs per definitie niet kunnen innoveren in een organisatie.",
      "Omdat de ideeën niet digitaal waren.",
      "Omdat innovatie altijd volledig nieuw moet zijn voor de hele sector."
    ],
    answer: 0,
    explain: "‘Een idee is geen innovatie.’ ‘Een uitvinding is iets nieuws. Een innovatie is het als iedereen ermee aan de slag is.’ De docent verwacht net dat je op stage innoveert. Uit de les (HC 12A, ±14:50–16:19).", page: "../les/les12.html#s2" },

  { id: "l12-a03", ch: "12", source: "audio", concept: "innovatief-handelen", type: "tfset",
    q: "Beoordeel elke stelling over wat de docent zei over innovatie.",
    statements: [
      ["Ook een vereenvoudiging kan een innovatie zijn.", true, "‘Ook vereenvoudigingen kunnen innovaties zijn.’"],
      ["Innovatie gaat altijd over grote technologische vooruitgang.", false, "Wordt vaak zo gezien, maar dat hoeft helemaal niet: ‘denk daar niet groot over’."],
      ["Als stagiair heb je een externe blik die je kan gebruiken door te blijven vragen ‘waarom doe je dat zo?’.", true, "Zo leg je praktijken bloot die je kan innoveren."],
      ["Je bent innovatief als je de status quo van je praktijk in vraag stelt, ideeën zoekt én in actie gaat.", true, "Probleem → praktijk → oplossing: je stelt het middelste blokje in vraag."],
      ["Organisaties die getroffen worden door besparingen, hoeven niet te innoveren.", false, "Net wel: ‘verder ontwikkelen om te overleven’ – iets nieuws doen om nieuwe middelen aan te boren."]
    ],
    explain: "Uit de les (HC 12A, ±10:20–15:29 en ±35:04).", page: "../les/les12.html#s1" },

  { id: "l12-a04", ch: "12", source: "audio", concept: "sociale-innovatie", type: "open", weight: 2,
    q: "Volgens het kader van de Sociale Innovatiefabriek zijn er twee intenties bij sociale innovatie. Welke, en welke twee profielen volgen daaruit?",
    model: "Je wil iets veranderen aan je <b>impact</b>, of aan je <b>verdienmodel</b> – beide zijn sociale innovatie, en het hoeft niet wereldschokkend te zijn of over producten te gaan. Dat kan een win-win zijn tussen non-profitorganisaties met veel focus op impact en profitorganisaties die stilstaan bij duurzaamheid of armoede. Daaruit volgen twee profielen: de <b>sociaal innovator</b> (<i>impact first</i>) en de <b>sociaal ondernemer</b> (<i>profit first</i>).",
    points: ["intentie 1: impact veranderen", "intentie 2: verdienmodel veranderen", "sociaal innovator = impact first", "sociaal ondernemer = profit first"],
    explain: "Uit de les (HC 12A, ±29:07–31:26); OOI 12, slides 18–20.", page: "../les/les12.html#s5" },

  { id: "l12-a05", ch: "12", source: "audio", concept: "intrapreneur-vs-coalitiebouwer", type: "mc",
    q: "Een stagiair in een CAW vraagt zich af: ‘Waarom werken wij niet samen met de bank twee straten verder, die onze financiering kan ondersteunen?’ Welke rol neemt de stagiair hier op?",
    options: [
      "Coalitiebouwer: vernieuwing tussen organisaties, met de maatschappelijke vijfhoek als speelveld.",
      "Intrapreneur: vernieuwing van het eigen product binnen de organisatie.",
      "Sociaal ondernemer: de stagiair brengt zelf een product op de markt.",
      "Geen enkele: samenwerken met een bank is geen sociale innovatie."
    ],
    answer: 0,
    explain: "De coalitiebouwer legt verbindingen tussen organisaties – niet enkel sociaal werk met sociaal werk, maar ook met bedrijven, overheid, kennisinstellingen en burgers (de maatschappelijke vijfhoek). Dat verandert het organisatiemodel. Uit de les (HC 12A, ±31:26–35:04).", page: "../les/les12.html#s6" },

  { id: "l12-a06", ch: "12", source: "audio", concept: "subsidies", type: "open", weight: 2,
    q: "Hoe worden subsidies bepaald, hoeveel vrijheid heeft een organisatie bij het besteden ervan, en wat is de eerste stap als je subsidies zoekt?",
    model: "Subsidies worden bepaald via <b>reglementen</b>, volgens het principe van <b>openbaarheid van bestuur</b>: om de concurrentie eerlijk te houden, moet elke organisatie kunnen weten wat ze moet doen om de subsidie te krijgen. Een reglement bevat de spelregels: wie in aanmerking komt, voorwaarden/criteria, wat je krijgt (bv. basisbedrag + extra per lid) en wat je ervoor moet doen. De <b>vrijheid</b> bij het besteden is ‘niet zo veel, en eigenlijk minder en minder’: de voorwaarden worden jaar na jaar strenger (bv. minstens 50 activiteiten). <b>Eerste stap</b>: check het <b>beleidsniveau</b> dat bevoegd is (lokaal – Vlaams – federaal – Europees) en vraag je af wat je ambitie en doelstellingen zijn; vergelijk dan de reglementen.",
    points: ["via reglementen (openbaarheid van bestuur, eerlijke concurrentie)", "reglement = spelregels: wie, voorwaarden, bedrag, tegenprestatie", "weinig en steeds minder vrijheid", "eerste stap: beleidsniveau + eigen ambitie/doelstellingen"],
    explain: "Uit de les (HC 12B, ±00:36–12:43); OOI 12, slides 26–31.", page: "../les/les12.html#subsidies" },

  { id: "l12-a07", ch: "12", source: "audio", concept: "subsidies", type: "match",
    q: "Koppel elke organisatie aan het beleidsniveau waar de docent haar voor subsidies naartoe stuurde.",
    pairs: [
      ["Een kleine vzw voor ontwikkelingssamenwerking met een klein netwerk in de regio, zonder ambitie om groot te worden", "Lokaal (de stad/gemeente)"],
      ["Een jeugdbeweging (jeugd = gemeenschapsaangelegenheid)", "Vlaams (departement Cultuur, Jeugd en Media)"],
      ["Een organisatie die een overzicht per thema en een maandelijkse nieuwsbrief met subsidies wil", "Subsidiedatabank van VLAIO"]
    ],
    explain: "Uit de les (HC 12B, ±04:17–11:51).", page: "../les/les12.html#subsidies" },

  { id: "l12-a08", ch: "12", source: "audio", concept: "subsidies", type: "multi",
    q: "Welke soorten subsidielijnen noemde de docent bij een Vlaams departement? (meerdere antwoorden mogelijk)",
    options: ["Projectsubsidies", "Experimentele subsidies", "Structurele subsidies (vaste werking)", "Winstsubsidies voor bestuurders", "Persoonlijke subsidies voor vrijwilligers"],
    answer: [0, 1, 2],
    explain: "Elk departement heeft subsidielijnen met jaarlijkse deadlines: project-, experimentele en structurele subsidies. Uit de les (HC 12B, ±05:01).", page: "../les/les12.html#subsidies" },

  { id: "l12-f01", ch: "12", source: "extra", concept: "spectrum-impact-profit", type: "order",
    q: "Zet deze organisatievormen in de volgorde van het spectrum op slide 19, van <b>impact first</b> naar <b>profit first</b>.",
    items: ["Zuivere non-profit", "Non-profit met businessactiviteiten", "Sociale onderneming", "Bedrijf met MVO-strategie", "Bedrijf met liefdadigheid", "Zuivere profit"],
    explain: "Bron: OOI 12, slide 19 (figuur, Sociale Innovatiefabriek). Sociale innovatie kan vertrekken vanuit de impact of vanuit het verdienmodel.", page: "../les/les12.html#s5" },

  { id: "l12-f02", ch: "12", source: "extra", concept: "movisie-samenwerkingspartijen", type: "match",
    q: "Koppel elke samenwerkingspartij aan haar bijdrage aan sociale innovatie (Movisie, ‘Wat werkt bij sociale innovatie’).",
    pairs: [["Overheid", "Sociale innovaties inkopen en ruimte geven in wet- en regelgeving"], ["Bedrijfsleven", "Investeren en maatschappelijk verantwoord ondernemen"], ["Sociaal werk", "Sociale vraagstukken formuleren en agenderen, profijtgroepen betrekken"], ["Burgerinitiatieven", "Kansen, knelpunten en leemten opsporen; praktijkgericht pionieren"], ["Kennisinstituten", "Onderzoek naar werkzame elementen; kennis duiden en samenbrengen"]],
    explain: "Bron: OOI 12, slide 23 (figuur, Movisie).", page: "../les/les12.html#movisie" },

  { id: "l12-f03", ch: "12", source: "extra", concept: "movisie-ecosysteem", type: "open", weight: 2,
    q: "Hoe omschrijft Movisie sociale innovatie, en in welke omgeving gedijt ze volgens hen het best? Noem ook twee soorten hulpbronnen.",
    model: "Sociale innovatie = het ontwikkelen van <b>nieuwe ideeën (producten, diensten) en samenwerkingsverbanden</b> om <b>complexe sociale vraagstukken</b> aan te pakken. Ze gedijt het best in een <b>krachtig sociaal ecosysteem met voldoende hulpbronnen</b>: een infrastructuur die de samenwerking tussen uiteenlopende partijen (overheid, bedrijfsleven, sociaal werk, burgers, kennisinstituten) rond een sociaal vraagstuk vergemakkelijkt. Hulpbronnen: <b>financieel</b> (subsidies, investeerders), <b>sociaal</b> (formele en informele netwerken), <b>menselijk</b> (voldoende capaciteit en kwaliteit).",
    points: ["nieuwe ideeën én samenwerkingsverbanden voor complexe sociale vraagstukken", "krachtig sociaal ecosysteem = infrastructuur voor samenwerking tussen partijen", "hulpbronnen: financieel, sociaal, menselijk"],
    example: "Een OCMW, een woningbouwmaatschappij, een hogeschool en buurtbewoners zoeken samen een aanpak voor energiearmoede; de stad geeft projectsubsidie en ruimte in het reglement.",
    explain: "Bron: OOI 12, slide 23 (figuur, Movisie). De docent besprak de infografiek niet in detail; ze sluit aan bij de coalitiebouwer en de maatschappelijke vijfhoek.", page: "../les/les12.html#movisie" }
);
