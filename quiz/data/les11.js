window.QBANK = window.QBANK || [];
QBANK.push(
  { id: "l11-01", ch: "11", source: "extra", concept: "statuten-vs-intern-reglement", type: "open", weight: 3,
    q: "Wat is het verschil tussen de statuten en het intern reglement van een vzw?",
    model: "De <b>statuten</b> zijn <b>verplicht</b> en vormen een belangrijk deel van de <b>oprichtingsakte</b>; ze bevatten de wettelijk verplichte vermeldingen (o.a. oprichters, naam en zetel, belangeloos doel en activiteiten, toetreding/uittreding van leden, bevoegdheden AV, benoeming bestuurders, bestemming vermogen bij ontbinding), worden <b>neergelegd ter griffie en gepubliceerd</b> in het Staatsblad en kunnen enkel door de <b>algemene vergadering met bijzondere meerderheid</b> gewijzigd worden. Het <b>intern reglement</b> (vroeger huishoudelijk reglement) is een <b>niet-verplicht, aanvullend document</b> dat <b>praktische werkafspraken, gedragsregels en taakverdelingen</b> vastlegt (taakverdeling, vergoedingen, vergaderstructuur, taken bestuur, gedragscode); het is <b>bindend voor bestuurders en leden</b> en <b>makkelijker aan te passen</b>, meestal door het <b>bestuursorgaan</b>.",
    points: ["statuten verplicht, deel van oprichtingsakte, wettelijke vermeldingen", "statuten: neergelegd/gepubliceerd, wijzigen door AV met bijzondere meerderheid", "intern reglement facultatief, praktische afspraken, gedragsregels, taakverdeling", "intern reglement bindend voor bestuurders en leden, makkelijker aanpasbaar (bestuursorgaan)"],
    explain: "Bron: OOI 11, slides 13–16.", page: "../les/les11.html#s3" },

  { id: "l11-02", ch: "11", source: "extra", concept: "statuten-vs-intern-reglement", type: "tfset",
    q: "Beoordeel elke stelling als juist of fout.",
    statements: [
      ["Een intern reglement is verplicht voor elke vzw.", false, "Het is een niet-verplicht, aanvullend document."],
      ["Het intern reglement is bindend voor bestuurders en leden.", true, "Slide 15."],
      ["Het intern reglement is makkelijker aan te passen omdat het meestal door het bestuursorgaan wordt goedgekeurd.", true, "Statuten vragen een bijzondere meerderheid van de AV (slide 16)."],
      ["Als statuten en wet elkaar tegenspreken, gaan de statuten voor.", false, "Dwingende wettelijke bepalingen hebben altijd voorrang."],
      ["De statuten zijn een draaiboek dat voor elke situatie zegt wat je moet doen.", false, "Statuten zijn afspraken over wat minimaal moet gebeuren als het fout loopt (notities slide 14)."]
    ],
    explain: "Bron: OOI 11, slides 13–16.", page: "../les/les11.html#s3" },

  { id: "l11-03", ch: "11", source: "extra", concept: "organen-vzw", type: "open", weight: 3,
    q: "Welke organen heeft een vzw? Beschrijf hun samenstelling en bevoegdheden.",
    model: "Verplicht zijn de <b>algemene vergadering (AV)</b> en het <b>bestuursorgaan</b> (vroeger raad van bestuur). De <b>AV</b> bestaat uit de <b>effectieve leden</b> (met stemrecht), <b>bepaalt het beleid</b> en <b>benoemt de bestuurders</b>; ze is exclusief bevoegd om o.a. de statuten te wijzigen, bestuurders te benoemen/ontslaan/bezoldigen, jaarrekening en begroting goed te keuren, kwijting te verlenen, een lid uit te sluiten, de vzw om te zetten of te ontbinden. Het <b>bestuursorgaan</b> <b>voert het beleid uit</b>, heeft de algemene bevoegdheid om de vzw te <b>besturen en te vertegenwoordigen</b> en is bevoegd voor <b>alles wat wet of statuten niet uitdrukkelijk aan de AV toekennen</b>. Facultatief (statutair): een <b>dagelijks bestuur</b> (lopend beheer) en <b>vertegenwoordiger(s)</b>.",
    points: ["verplicht: AV en bestuursorgaan", "AV = effectieve leden, bepaalt beleid, benoemt bestuur", "voorbehouden bevoegdheden AV (min. 3 noemen)", "bestuursorgaan: uitvoeren, besturen, vertegenwoordigen, residuaire bevoegdheid", "facultatief: dagelijks bestuur, vertegenwoordigers"],
    explain: "Bron: OOI 11, slides 17, 33–37.", page: "../les/les11.html#s4" },

  { id: "l11-04", ch: "11", source: "extra", concept: "bevoegdheden-av", type: "multi",
    q: "Welke beslissingen zijn wettelijk voorbehouden aan de algemene vergadering van een vzw? (meerdere antwoorden mogelijk)",
    options: ["De statuten wijzigen", "Kwijting verlenen aan bestuurders", "De jaarrekening en begroting goedkeuren", "De dagelijkse planning van de vrijwilligers opmaken", "Een lid uitsluiten", "De vzw vertegenwoordigen in een contract met een leverancier"],
    answer: [0, 1, 2, 4],
    explain: "Dagelijkse planning hoort bij het dagelijks bestuur; vertegenwoordigen is een bevoegdheid van het bestuursorgaan (of de vertegenwoordigers). Bron: OOI 11, slide 37.", page: "../les/les11.html#s4" },

  { id: "l11-05", ch: "11", source: "extra", concept: "bestuursorgaan", type: "mc",
    q: "Waarvoor is het bestuursorgaan van een vzw bevoegd?",
    options: ["Voor alles wat wet of statuten niet uitdrukkelijk aan de algemene vergadering toekennen", "Enkel voor de zaken die de algemene vergadering uitdrukkelijk aan het bestuursorgaan delegeert", "Voor alle beslissingen, inclusief statutenwijziging, zonder de leden te raadplegen", "Enkel voor het dagelijks bestuur van de vzw"],
    answer: 0,
    explain: "Het bestuursorgaan heeft de algemene (residuaire) bevoegdheid om te besturen en te vertegenwoordigen, behalve wat aan de AV voorbehouden is. Bron: OOI 11, slide 37.", page: "../les/les11.html#s4" },

  { id: "l11-06", ch: "11", source: "extra", concept: "leden-vzw", type: "open", weight: 2,
    q: "Welke soorten leden kent een vzw? Wat is het verschil?",
    model: "<b>Effectieve leden</b> (werkende/vaste leden) zijn de leden van de <b>structuur</b>: ze <b>zitten in de algemene vergadering</b>, hebben er <b>stemrecht</b> en denken mee na over de vzw (effectieve leden = de AV). <b>Gewone leden</b> zijn <b>deelnemers of gebruikers</b> van de diensten of producten, zonder bijdrage aan de organisatie en <b>zonder stemrecht</b>; meestal de grootste groep. <b>Toegetreden leden</b> hebben een band met de vzw en mogen mee vergaderen, met de rechten en plichten die de statuten bepalen, maar <b>zonder stemrecht in de AV</b> (vb. personeelsleden in de AV). Op slide 32 worden toegetreden en gewone leden samen genoemd; de docent noemde het verschil tussen <b>effectieve en gewone leden</b> het belangrijkste. Een bestuurder is niet altijd lid, en een lid is niet altijd bestuurder.",
    points: ["effectieve leden: structuur = AV, stemrecht", "gewone leden: deelnemer/gebruiker, geen stemrecht", "toegetreden leden: band met vzw, vergaderen mee, geen stemrecht", "lid ≠ bestuurder"],
    example: "Zwemclub (voorbeeld van de docent): 3 bestuurders, 6 leden in de AV (effectieve leden) en 200 gewone leden die zwemmen en niet in de structuur zitten.",
    explain: "Bron: OOI 11, slides 32–33 (met notities); uit de les (HC 11B, ±17:43–25:00).", page: "../les/les11.html#s5" },

  { id: "l11-07", ch: "11", source: "extra", concept: "leden-vzw", type: "tfset",
    q: "Beoordeel elke stelling als juist of fout.",
    statements: [
      ["Sinds het WVV (2019) mag het aantal leden van de AV gelijk zijn aan het aantal bestuurders.", true, "De regel ‘AV minstens één meer’ bestaat niet meer (slide 30)."],
      ["Een vrijwilliger heeft automatisch stemrecht in de algemene vergadering.", false, "Stemrecht hoort bij effectief lidmaatschap van de AV, niet bij vrijwilligerswerk."],
      ["Toegetreden leden hebben stemrecht in de algemene vergadering.", false, "Toegetreden leden hebben statutaire rechten en plichten, uitgezonderd stemrecht op de AV."],
      ["Een vzw mag gratis diensten aan haar leden aanbieden als die binnen het doel passen en geen verboden vermogensvoordeel vormen.", true, "Slide 31."],
      ["Een bestuurder is altijd ook lid van de vzw.", false, "Bestuurders kunnen ook externen zijn (notities slide 33)."]
    ],
    explain: "Bron: OOI 11, slides 29–34.", page: "../les/les11.html#s5" },

  { id: "l11-08", ch: "11", source: "extra", concept: "vzw-vs-vennootschap", type: "open", weight: 2,
    q: "Mag een vzw winst maken? Wat is in dit opzicht het verschil met een vennootschap?",
    model: "Ja. De wet verbiedt niet het <b>maken</b> van winst, wel de <b>uitkering</b> ervan aan leden, bestuurders of oprichters; de winst moet <b>volledig worden aangewend voor het belangeloos doel</b> van de vzw (WVV art. 1:2) – geen (on)rechtstreeks vermogensvoordeel. Een <b>vennootschap</b> heeft net als doel de <b>vennoten te verrijken</b> (vermogensvoordeel).",
    points: ["winst maken mag", "uitkeren aan leden/bestuurders/oprichters mag niet", "winst naar belangeloos doel", "vennootschap: doel = vennoten verrijken"],
    explain: "Bron: OOI 11, slides 8, 27, 31.", page: "../les/les11.html#s1" },

  { id: "l11-09", ch: "11", source: "extra", concept: "rechtspersoonlijkheid-vzw", type: "mc",
    q: "Vanaf welk moment heeft een vzw rechtspersoonlijkheid?",
    options: ["Bij de neerlegging van de oprichtingsakte en de statuten ter griffie", "Bij de ondertekening van de oprichtingsakte door de oprichters", "Bij de publicatie van de statuten in het Belgisch Staatsblad", "Bij de eerste algemene vergadering"],
    answer: 0,
    explain: "WVV art. 2:6: bij de neerlegging ter griffie, niet bij ondertekening of publicatie. Bron: OOI 11, slide 27.", page: "../les/les11.html#s1" },

  { id: "l11-10", ch: "11", source: "extra", concept: "ontbinding-vzw", type: "multi",
    q: "Welke uitspraken over de ontbinding van een vzw zijn juist? (meerdere antwoorden mogelijk)",
    options: ["Een vzw kan vrijwillig, van rechtswege of gerechtelijk ontbonden worden.", "Een rechtbank kan een vzw ontbinden tegen de wil van de leden, bv. bij ernstige wetsinbreuken of het niet neerleggen van jaarrekeningen.", "Het overblijvend vermogen wordt verdeeld onder de effectieve leden.", "Het overblijvend vermogen moet bestemd worden voor een ander belangeloos doel.", "Een vzw kan enkel ontbonden worden door de rechtbank."],
    answer: [0, 1, 3],
    explain: "Het vermogen gaat nooit naar leden of bestuurders. Bron: OOI 11, slide 28.", page: "../les/les11.html#s1" },

  { id: "l11-11", ch: "11", source: "extra", concept: "oprichting-vzw", type: "order",
    q: "Zet de stappen om een vzw op te richten in een logische volgorde.",
    items: ["Een algemene vergadering en een bestuursorgaan samenstellen", "Een oprichtingsakte met statuten opmaken volgens het WVV", "De akte en statuten neerleggen ter griffie van de ondernemingsrechtbank", "Publicatie per uittreksel in de bijlagen bij het Belgisch Staatsblad en inschrijving in de KBO met ondernemingsnummer"],
    explain: "Bron: OOI 11, slide 17. Elektronisch oprichten via Just Act kan ook (goedkoper).", page: "../les/les11.html#s2" },

  { id: "l11-12", ch: "11", source: "extra", concept: "vrijwilligerswerk-voorwaarden", type: "open", weight: 3,
    q: "Wat zijn de vier cumulatieve voorwaarden om een activiteit als vrijwilligerswerk te kwalificeren? Wat betekent ‘cumulatief’?",
    model: "Een activiteit is vrijwilligerswerk als ze: 1) <b>onbezoldigd en onverplicht</b> is; 2) wordt verricht <b>ten behoeve van anderen, een organisatie of de samenleving</b>; 3) <b>georganiseerd</b> wordt door een organisatie <b>buiten het familie- of privéverband</b>; 4) <b>niet</b> wordt verricht in het kader van een <b>arbeidsovereenkomst, dienstencontract of statutaire aanstelling</b>. Cumulatief: <b>alle vier</b> moeten tegelijk vervuld zijn; ontbreekt er één, dan is het geen vrijwilligerswerk.",
    points: ["onbezoldigd en onverplicht", "ten behoeve van anderen/organisatie/samenleving", "georganiseerd door organisatie buiten familie- of privéverband", "niet in kader van arbeidsovereenkomst, dienstencontract of statutaire aanstelling", "cumulatief = alle vier tegelijk"],
    example: "Je buurvrouw helpen verhuizen is geen vrijwilligerswerk: het is niet georganiseerd door een organisatie buiten de privésfeer.",
    explain: "Bron: OOI 11, slide 44.", page: "../les/les11.html#s7" },

  { id: "l11-13", ch: "11", source: "extra", concept: "vrijwilligerswerk-voorwaarden", type: "tfset",
    q: "Is dit vrijwilligerswerk? Beoordeel elke stelling als juist (= vrijwilligerswerk) of fout.",
    statements: [
      ["Een student begeleidt elke zaterdag onbezoldigd een groep in een jeugdbeweging (vzw).", true, "Voldoet aan alle vier de voorwaarden."],
      ["Een zoon doet wekelijks de boodschappen voor zijn grootmoeder.", false, "Gebeurt binnen het familieverband, niet georganiseerd door een organisatie."],
      ["Een maatschappelijk werker van vzw X werkt ’s avonds ‘als vrijwilliger’ dezelfde dossiers verder voor vzw X.", false, "Dezelfde activiteit als vrijwilliger mag enkel bij een andere organisatie."],
      ["Een student moet voor een verplichte stage onbetaald meewerken in een vzw.", false, "Niet onverplicht (en gebeurt in het kader van een stageovereenkomst) – afgeleid uit de voorwaarden."]
    ],
    explain: "Bron: OOI 11, slides 44 en 46 (laatste stelling afgeleid uit de voorwaarde ‘onverplicht’).", page: "../les/les11.html#s7" },

  { id: "l11-14", ch: "11", source: "extra", concept: "kostenvergoeding", type: "open", weight: 2,
    q: "Welke twee soorten kostenvergoeding bestaan er voor vrijwilligers? Mag je ze combineren?",
    model: "<b>Reële kostenvergoeding</b>: terugbetaling van de werkelijke kosten <b>op basis van bewijsstukken</b>. <b>Forfaitaire kostenvergoeding</b>: <b>vaste bedragen zonder bewijs</b>, binnen wettelijke plafonds (max. €44,02/dag en €1.760,83/jaar); binnen die grenzen geen belastingen of sociale bijdragen. Ze mogen <b>niet gecombineerd</b> worden, <b>behalve voor verplaatsingskosten</b>. Dat <b>cumulverbod geldt per vrijwilliger, niet per vereniging</b>: ook bij twee verschillende organisaties mag je niet de ene forfaitair en de andere reëel combineren.",
    points: ["reëel: met bewijsstukken", "forfaitair: vaste bedragen zonder bewijs, binnen plafonds", "niet combineren, behalve verplaatsingskosten", "cumulverbod per vrijwilliger, niet per vereniging"],
    explain: "Bron: OOI 11, slide 45.", page: "../les/les11.html#s7" },

  { id: "l11-15", ch: "11", source: "extra", concept: "kostenvergoeding", type: "mc",
    q: "Een vrijwilliger werkt voor twee vzw’s: vzw A geeft een forfaitaire vergoeding, vzw B een reële kostenvergoeding (geen verplaatsingskosten). Is dat toegelaten?",
    options: ["Neen, het cumulverbod geldt per vrijwilliger, ook over verschillende organisaties heen", "Ja, want het zijn twee verschillende verenigingen", "Ja, zolang het totaal onder €1.760,83 per jaar blijft", "Ja, als beide vzw’s het onderling afspreken"],
    answer: 0,
    explain: "Bron: OOI 11, slide 45.", page: "../les/les11.html#s7" },

  { id: "l11-16", ch: "11", source: "extra", concept: "vrijwilligerswerk-uitkering", type: "multi",
    q: "Een werkzoekende met een werkloosheidsuitkering wil vrijwilligerswerk doen. Welke uitspraken zijn juist? (meerdere antwoorden mogelijk)",
    options: ["Dat mag met behoud van uitkering.", "Hij/zij moet het vooraf melden aan de RVA.", "De activiteit mag geen betaalde arbeid vervangen.", "De activiteit mag de beschikbaarheid voor de arbeidsmarkt niet belemmeren.", "Hij/zij verliest automatisch de uitkering zodra het vrijwilligerswerk start."],
    answer: [0, 1, 2, 3],
    explain: "Voor iemand met leefloon geldt een melding aan het OCMW. Bron: OOI 11, slide 47.", page: "../les/les11.html#s7" },

  { id: "l11-17", ch: "11", source: "extra", concept: "aansprakelijkheid-vrijwilliger", type: "open", weight: 2,
    q: "Een vrijwilliger in een buurtcentrum laat per ongeluk een kast omvallen op een bezoeker. Wie is aansprakelijk, en waarom?",
    model: "In principe is de <b>organisatie burgerlijk aansprakelijk</b> voor schade die een vrijwilliger veroorzaakt aan derden, aan begunstigden en aan collega-vrijwilligers. Dat is een <b>beschermingsmechanisme voor vrijwilligers</b>. De organisatie moet minstens een <b>verzekering burgerlijke aansprakelijkheid</b> voor haar vrijwilligers afsluiten. Aansprakelijkheid veronderstelt een <b>fout</b>, <b>schade</b> en een <b>oorzakelijk verband</b>. (Bij bedrog of een zware fout kan de vrijwilliger zelf aansprakelijk zijn.)",
    points: ["organisatie is burgerlijk aansprakelijk", "beschermingsmechanisme voor vrijwilligers", "verplichte BA-verzekering", "voorwaarden: fout, schade, oorzakelijk verband"],
    explain: "Bron: OOI 11, slides 49–51. De uitzondering bij bedrog/zware fout is afgeleid uit slide 50 (‘aansprakelijkheid van de vrijwilligers: bedrog, fout, schade’).", page: "../les/les11.html#s8" },

  { id: "l11-18", ch: "11", source: "extra", concept: "aansprakelijkheid", type: "tfset",
    q: "Beoordeel elke stelling als juist of fout.",
    statements: [
      ["Voor aansprakelijkheid zijn een fout, schade en een oorzakelijk verband nodig.", true, "De drie voorwaarden (slide 49)."],
      ["Een vzw kan in haar statuten de bestuurders volledig vrijstellen van aansprakelijkheid.", false, "Bestuurders kunnen niet vrijgesteld worden (notities slide 50)."],
      ["Contractuele aansprakelijkheid gaat over het niet nakomen van afspraken.", true, "Slide 50."],
      ["Morele schade (zoals stress of reputatieschade) telt niet als schade.", false, "Schade kan materieel, lichamelijk of moreel zijn."]
    ],
    explain: "Bron: OOI 11, slides 49–50.", page: "../les/les11.html#s8" },

  { id: "l11-19", ch: "11", source: "extra", concept: "ubo-register", type: "multi",
    q: "Wie moet bij een vzw in het UBO-register worden opgenomen? (meerdere antwoorden mogelijk)",
    options: ["De leden van het bestuursorgaan", "De personen gemachtigd om de vzw te vertegenwoordigen", "De personen belast met het dagelijks bestuur", "Alle vrijwilligers van de vzw", "Alle toegetreden leden"],
    answer: [0, 1, 2],
    explain: "Daarnaast: natuurlijke personen in wiens hoofdzakelijk belang de vzw werkt en wie via andere middelen uiteindelijke zeggenschap heeft. Registratie binnen 30 dagen na oprichting, jaarlijks bevestigen; doel: witwassen en financiering van criminaliteit voorkomen. Bron: OOI 11, slides 38–42.", page: "../les/les11.html#s6" },

  { id: "l11-20", ch: "11", source: "extra", concept: "statuten-inhoud", type: "multi",
    q: "Welke vermeldingen moeten verplicht in de statuten van een vzw staan? (meerdere antwoorden mogelijk)",
    options: ["De precieze omschrijving van het belangeloos doel en de activiteiten", "De voorwaarden voor toetreding en uittreding van leden", "Het belangeloos doel waaraan het vermogen bij ontbinding wordt besteed", "De vergoedingen die vrijwilligers per activiteit krijgen", "De gedragscode voor medewerkers", "Het minimumaantal leden"],
    answer: [0, 1, 2, 5],
    explain: "Vergoedingen en gedragscodes horen typisch in het intern reglement. Bron: OOI 11, slides 13 en 15.", page: "../les/les11.html#s3" },

  { id: "l11-a01", ch: "11", source: "audio", concept: "aantal-leden-bestuurders", type: "open", weight: 2,
    q: "Kan een vzw met slechts één bestuurder werken? Hoeveel leden moet een vzw minimaal hebben? Motiveer.",
    model: "<b>Ja</b>: sinds het WVV (2019) moet een vzw <b>minstens één bestuurder</b> hebben (slide 30; de docent bevestigde in de les uitdrukkelijk ‘er moet minstens één bestuurder zijn’). De AV moet <b>minstens 3 leden</b> tellen; enkel als er maar 2 leden zijn, is 2 oké. Om op te richten zijn minstens 2 oprichters nodig. Het aantal AV-leden mag <b>gelijk zijn aan het aantal bestuurders</b>; de vroegere regel ‘AV minstens één meer’ bestaat niet meer – de controle op het bestuur is gewoon de wettelijke taak van de AV.",
    points: ["minstens één bestuurder", "minstens 3 leden in de AV (2 als er maar 2 zijn)", "AV mag even groot zijn als het bestuur", "vroegere regel ‘één meer’ afgeschaft; controle = taak AV"],
    explain: "Uit de les (HC 11B, ±16:09–22:26); OOI 11, slides 29–30. De sprekersnotities bij slide 33 vermelden nog ‘minimaal 3 bestuurders’, maar de docent gaf in de les ≥ 1 als antwoord.", page: "../les/les11.html#s5" },

  { id: "l11-a02", ch: "11", source: "audio", concept: "betaling-bestuurders", type: "tfset",
    q: "Wie mag in een vzw betaald worden? Beoordeel elke stelling als juist of fout.",
    statements: [
      ["Een werknemer van een vzw mag een loon krijgen.", true, "De vzw is een rechtspersoon die een contract afsluit met de werknemer; een personeelslid is geen deel van de structuur."],
      ["Een bestuurder van een vzw is in principe een vrijwilliger.", true, "‘Een bestuurder van een vzw is een vrijwilliger’ (docent): onbezoldigd, hooguit een kostenvergoeding."],
      ["De algemene vergadering kan beslissen een bestuurder te bezoldigen; die bestuurder blijft dan vrijwilliger.", false, "De AV kan bestuurders bezoldigen (slide 37), maar dan is die bestuurder geen vrijwilliger meer."],
      ["Wie een vzw opricht, kan als bestuurder van de winst leven.", false, "‘Als je een vzw opstart, kan je daar niet van eten’ – tenzij je werknemer van de vzw wordt."],
      ["Werknemer en stemgerechtigd bestuurder tegelijk zijn wordt afgeraden.", true, "Je zit constant in een belangenconflict, dat aangevochten kan worden."]
    ],
    explain: "Uit de les (HC 11A, ±01:01:49–01:05:21; HC 11B, ±41:23); OOI 11, slide 37.", page: "../les/les11.html#s5" },

  { id: "l11-a03", ch: "11", source: "audio", concept: "vzw-vs-vennootschap", type: "mc",
    q: "Een vzw verkoopt koffie en taart aan dezelfde prijs als het café op de hoek. Wat is volgens de docent het juridische verschil met het café (een vennootschap)?",
    options: [
      "Het verschil zit in wat er met het geld gebeurt: bij de vzw blijft het geld van de vzw en gaat het naar het belangeloos doel.",
      "Een vzw mag geen commerciële activiteiten ontplooien; dit is dus verboden.",
      "Een vzw mag wel verkopen, maar enkel aan haar eigen leden.",
      "Een vzw moet haar prijzen lager houden dan die van commerciële zaken."
    ],
    answer: 0,
    explain: "Juridisch is de verkoop geen probleem. De eigenaar van een vennootschap mag het geld uit de kassa voor zichzelf gebruiken; bij de vzw is het geld van de vzw, niet van de mensen erin. Uit de les (HC 11A, ±58:49–01:00:58).", page: "../les/les11.html#s1" },

  { id: "l11-a04", ch: "11", source: "audio", concept: "ontbinding-vzw", type: "open", weight: 2,
    q: "Noem drie manieren waarop een vzw kan worden ontbonden en geef bij elke manier een voorbeeld. Kan een rechtbank een vzw ontbinden tegen de wil van de leden?",
    model: "1) <b>Vrijwillig</b>: de AV zegt ‘we stoppen ermee’, zet een datum en legt dat neer bij de griffie. 2) <b>Van rechtswege</b> (automatisch): bv. het belangeloos doel is vervuld, de statuten worden geschonden, of het aantal leden zakt onder het minimum (‘als je nog alleen bent, kan je geen vereniging zijn’). 3) <b>Gerechtelijk</b>: een rechtbank beslist dat de vzw moet stoppen – dus <b>ja, ook tegen de wil van de leden</b> – bv. bij ernstige wetsinbreuken, onvoldoende leden, het niet neerleggen van de jaarrekening na waarschuwingen, of illegale activiteiten (een vzw die wiet verkoopt, ook zonder winst). Het overblijvend vermogen gaat naar een ander belangeloos doel, nooit naar de leden.",
    points: ["vrijwillig: beslissing AV + neerlegging", "van rechtswege: doel vervuld / statuten geschonden / te weinig leden", "gerechtelijk: rechtbank, ook tegen wil van leden", "voorbeeld gerechtelijk: wetsinbreuk, jaarrekening, illegale activiteit"],
    explain: "Uit de les (HC 11B, ±13:43–16:03); OOI 11, slides 26 en 28.", page: "../les/les11.html#s1" },

  { id: "l11-a05", ch: "11", source: "audio", concept: "bestuursorgaan", type: "open", weight: 2,
    q: "Mag het bestuursorgaan alles zelf beslissen zonder de leden te raadplegen? Leg uit met de bevoegdheden van de AV.",
    model: "<b>Niet alles, maar wel heel veel</b> (bv. een prijs verhogen, nieuwe activiteiten). Het bestuursorgaan mag alles beslissen, <b>tenzij</b> (1) het een <b>wettelijke bevoegdheid van de AV</b> is, of (2) de <b>statuten</b> het anders bepalen. De bevoegdheden van de AV zijn een <b>sluitende lijst</b> (‘niet meer en niet minder’, tenzij de statuten er iets aan toevoegen): statuten wijzigen, bestuurders benoemen/ontslaan/bezoldigen, jaarrekening en begroting goedkeuren, kwijting verlenen, een lid uitsluiten, omzetten in een andere rechtsvorm, reorganiseren, ontbinden.",
    points: ["niet alles, wel heel veel", "uitzondering 1: wettelijke bevoegdheid AV", "uitzondering 2: statuten bepalen anders", "AV-lijst is sluitend; minstens 3 bevoegdheden genoemd"],
    explain: "Uit de les (HC 11B, ±25:34–27:06 en ±29:54–32:51); OOI 11, slides 34 en 37.", page: "../les/les11.html#s4" },

  { id: "l11-a06", ch: "11", source: "audio", concept: "organen-vzw", type: "multi",
    q: "Welke organen van een vzw zijn verplicht? (meerdere antwoorden mogelijk)",
    options: ["Algemene vergadering", "Bestuursorgaan", "Dagelijks bestuur", "Commissaris", "Vertegenwoordiger", "Toegetreden leden"],
    answer: [0, 1],
    explain: "Enkel AV en bestuursorgaan zijn verplicht; al de rest is facultatief. Een commissaris (bedrijfsrevisor) is er enkel voor grote vzw’s. Uit de les (HC 11B, ±27:52–29:46).", page: "../les/les11.html#s4" },

  { id: "l11-a07", ch: "11", source: "audio", concept: "kwijting", type: "fill",
    q: "Met de ___ zegt de algemene vergadering na een werkjaar aan het bestuur: ‘vanaf nu zijn jullie niet meer alleen verantwoordelijk, wij dragen die verantwoordelijkheid mee’.",
    blanks: [["kwijting", "kwijting verlenen", "ontlasting"]],
    explain: "Uit de les (HC 11B, ±30:37–32:38); OOI 11, slide 37.", page: "../les/les11.html#s4" },

  { id: "l11-a08", ch: "11", source: "audio", concept: "statuten-vs-intern-reglement", type: "open", weight: 2,
    q: "Waarom regelt een vzw veel zaken in een intern reglement en niet in de statuten? Geef het antwoord van de docent en een voorbeeld van wat in een intern reglement thuishoort.",
    model: "De statuten zijn een officiële akte die <b>gepubliceerd</b> wordt in het Belgisch Staatsblad; <b>elke wijziging moet opnieuw neergelegd worden bij de griffie en dat kost geld</b> – dat wil je niet voor elk klein ding. Bovendien wijzigt alleen de AV de statuten (bijzondere meerderheid), terwijl het intern reglement meestal door het bestuursorgaan wordt goedgekeurd. Het intern reglement regelt ‘hoe wij hier de zaakjes regelen’: taakverdeling, financiële richtlijnen (vergoedingen), vergaderstructuur, taken van bestuur en dagelijks bestuur, gedragscodes. Vb.: een zwemclub met gedragsregels over het begeleiden van kinderen die zich omkleden of douchen.",
    points: ["statuten gepubliceerd; wijziging = neerlegging, kost geld", "intern reglement makkelijker aanpasbaar (bestuursorgaan)", "inhoud: taken, vergoedingen, vergaderingen, gedragscode", "correct voorbeeld"],
    explain: "Uit de les (HC 11A, ±36:58–40:43); OOI 11, slides 15–16.", page: "../les/les11.html#s3" },

  { id: "l11-a09", ch: "11", source: "audio", concept: "akte-oprichting", type: "tfset",
    q: "Beoordeel elke stelling over het oprichten van een vzw (zoals de docent het uitlegde).",
    statements: [
      ["Een akte is een overeenkomst die door een derde, objectieve partij wordt vastgesteld of neergelegd.", true, "Een onderhandse akte is een overeenkomst tussen de partijen zelf."],
      ["Voor een vzw is een notaris verplicht.", false, "Bij vzw’s gebeurt het meestal door neerlegging bij de griffie; een notaris is niet verplicht."],
      ["De zetel van een vzw mag op het thuisadres van een lid liggen.", true, "De zetel is gewoon een adres (vb. de kajakclub)."],
      ["Wie bestuurder wordt, kan anoniem blijven.", false, "Openbaarheid van bestuur: naam en adres zijn via het Staatsblad terug te vinden."],
      ["Het maximumbedrag van het lidgeld in de statuten is het bedrag dat elk lid moet betalen.", false, "Het is een maximum (vb. € 300 bij een kajakclub), niet het gevraagde bedrag."]
    ],
    explain: "Uit de les (HC 11A, ±23:44–34:12).", page: "../les/les11.html#s2" },

  { id: "l11-a10", ch: "11", source: "audio", concept: "kostenvergoeding", type: "open", weight: 2,
    q: "Leg het verschil uit tussen een reële en een forfaitaire kostenvergoeding met een voorbeeld van de docent. Waarom ‘plakt’ het cumulverbod aan de vrijwilliger en niet aan de organisatie?",
    model: "<b>Reëel</b>: je maakt kosten voor de vzw en wordt terugbetaald <b>met bewijs</b> (vb. ticketje van een bal voor het speelplein; € 40 brandstof voor 120 km naar een cliënt). <b>Forfaitair</b>: een <b>vast bedrag, voor iedereen hetzelfde, zonder bewijs</b>, binnen wettelijke plafonds per dag en per jaar (vb. een animator op het speelplein krijgt een vast bedrag per week en vraagt niets apart terug). ‘Het is of het een of het ander’ (behalve verplaatsingskosten). Het verbod geldt <b>per vrijwilliger</b>, anders zou je gewoon twee vzw’s oprichten – één voor forfaits, één voor reële kosten – en kan niemand nog controleren hoeveel je ontvangt.",
    points: ["reëel: met bewijs + voorbeeld", "forfaitair: vast bedrag zonder bewijs, binnen plafonds + voorbeeld", "niet combineren (behalve verplaatsing)", "per vrijwilliger: anders omzeiling via twee vzw’s, geen controle"],
    explain: "Uit de les (HC 11B, ±39:35–44:02); OOI 11, slide 45.", page: "../les/les11.html#s7" },

  { id: "l11-a11", ch: "11", source: "audio", concept: "vrijwilligerswerk-voorwaarden", type: "mc",
    q: "Een lector wil op de hogeschool waar die werkt ‘als vrijwilliger’ extra lessen geven. Wat zei de docent hierover?",
    options: [
      "Dat kan niet: in dezelfde organisatie kan je geen twee statuten hebben; dat beschermt de werknemer.",
      "Dat kan, zolang er enkel een forfaitaire kostenvergoeding tegenover staat.",
      "Dat kan, als de lector het vooraf meldt aan de RVA.",
      "Dat kan, want het gebeurt ten behoeve van anderen."
    ],
    answer: 0,
    explain: "Dezelfde activiteit als vrijwilliger kan enkel bij een andere organisatie (bv. een vzw voor stedelijk jeugdwerk). In dezelfde organisatie ben je gewoon werknemer – zo kan men je niet vragen om ‘vrijwillig’ extra te doen. Uit de les (HC 11B, ±44:30–45:35).", page: "../les/les11.html#s7" },

  { id: "l11-a12", ch: "11", source: "audio", concept: "ubo-register", type: "open", weight: 2,
    q: "Wat is het UBO-register en waarom bestaat het, volgens de uitleg in de les?",
    model: "Het UBO-register is een lijst (overheidswebsite) van de <b>Ultimate Beneficial Owners</b>, de uiteindelijke begunstigden van vennootschappen, vzw’s en stichtingen; als bestuurder van een vzw sta je er zelf in. Het bestaat omdat een vzw (rechtspersoon) zelf bestuurder kan zijn van een andere vzw: met zulke constructies kan je commerciële of illegale activiteiten verstoppen. Het register moet <b>witwassen en de financiering van illegale praktijken/terrorisme</b> tegengaan (Europese wetgeving, sinds 2018). Bij de oprichting moet de vzw erin; jaarlijks bevestigen. De fiscus kan er opzoeken en banken kunnen nagaan of een vzw te vertrouwen is.",
    points: ["register van uiteindelijke begunstigden (bestuurders e.a.)", "constructies kunnen activiteiten verstoppen", "tegen witwassen en terrorismefinanciering; Europees, sinds 2018", "registreren bij oprichting, jaarlijks bevestigen"],
    explain: "Uit de les (HC 11B, ±32:56–36:49); OOI 11, slides 38–42. De constructies zelf moet je volgens de docent niet kennen.", page: "../les/les11.html#s6" },

  { id: "l11-f01", ch: "11", source: "extra", concept: "organen-overzicht", type: "tfset",
    q: "Beoordeel elke stelling over de organen van een vzw (overzicht slides 35–36) als juist of fout.",
    statements: [
      ["Algemene vergadering en bestuursorgaan zijn de enige verplichte organen.", true, "Toegetreden leden, dagelijks bestuur, vertegenwoordiger en commissaris zijn niet verplicht, wel mogelijk via de statuten."],
      ["De AV controleert het bestuursorgaan o.a. door begroting en jaarrekening goed te keuren en kwijting te geven.", true, "Zo staat het op slide 36."],
      ["Een rechtspersoon kan geen bestuurder van een vzw zijn.", false, "Dat kan wel, maar dan moet er een vaste vertegenwoordiger aangeduid worden."],
      ["Een niet-bestuurder kan via de statuten een algemene vertegenwoordigingsbevoegdheid krijgen.", false, "Nieuw: geen algemene vertegenwoordiging meer door niet-bestuurders; de vertegenwoordigingsclausule voor niet-bestuurders is doorgestreept."],
      ["Een dagelijks bestuur is vooral nuttig als het bestuursorgaan groot is of de bestuurders geografisch verspreid wonen.", true, "Het beslist over minder belangrijke of hoogdringende zaken."],
      ["Een commissaris is voor elke vzw verplicht.", false, "Enkel bij de ‘grote’ vzw’s; andere vzw’s kunnen er vrijwillig voor kiezen of bv. verificateurs aanstellen."]
    ],
    explain: "Bron: OOI 11, slides 35–36 (figuur, overzicht van verenigingsinfo.be).", page: "../les/les11.html#s4" },

  { id: "l11-f02", ch: "11", source: "extra", concept: "leden-schema", type: "open", weight: 2,
    q: "Slide 33 toont de groepen in een vzw als overlappende cirkels (gewone leden, effectieve leden, toegetreden leden, bestuur, dagelijks bestuur, vertegenwoordiging). Leg uit wat het schema duidelijk maakt. Is een bestuurder altijd lid? Is een lid altijd bestuurder?",
    model: "Het belangrijkste is het verschil tussen <b>effectieve leden</b> (de structuur = de AV, met stemrecht) en <b>gewone leden</b> (gebruikers van de diensten, meestal de grootste groep). De cirkels overlappen maar vallen niet samen: effectieve leden kunnen ook externen zijn; het <b>bestuur</b> overlapt deels met de effectieve leden en steekt erbuiten, dus een bestuurder is <b>niet altijd lid</b> en een lid is <b>niet altijd bestuurder</b>. Dagelijks bestuur en vertegenwoordiging zijn kleinere groepen (leden en/of externen). <b>Toegetreden leden</b> staan buiten de AV: een band met de vzw, maar geen stemrecht.",
    points: ["effectief lid = AV = stemrecht; gewoon lid = gebruiker", "bestuurder niet altijd lid, lid niet altijd bestuurder", "dagelijks bestuur/vertegenwoordiging: leden en/of externen", "toegetreden leden: buiten de AV, geen stemrecht"],
    example: "Zwemclub: 3 bestuurders, 6 in de AV, 200 gewone leden die zwemmen.",
    explain: "Bron: OOI 11, slide 33 (figuur + notities); les HC 11B, ±17:43–25:00.", page: "../les/les11.html#s5" }
);
