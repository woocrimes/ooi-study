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
    model: "<b>Effectieve leden</b> (werkende/vaste leden) <b>zitten in de algemene vergadering</b>, hebben er <b>stemrecht</b> en zorgen mee voor de organisatie. <b>Toegetreden leden</b> (gewone leden) zijn <b>deelnemers of gebruikers</b> van de diensten of producten, zonder (bestuurs)bijdrage aan de organisatie; ze hebben de rechten en plichten die de statuten bepalen, maar <b>geen stemrecht in de AV</b>. Een bestuurder is niet altijd lid, en een lid is niet altijd bestuurder.",
    points: ["effectieve leden: in AV, stemrecht", "toegetreden/gewone leden: deelnemer/gebruiker, geen stemrecht", "rechten en plichten via statuten", "lid ≠ bestuurder"],
    example: "In een jeugdhuis zijn de bezoekers met een lidkaart gewone/toegetreden leden; de kerngroep die in de AV stemt, zijn de effectieve leden.",
    explain: "Bron: OOI 11, slides 32–33 (met notities).", page: "../les/les11.html#s5" },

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
    explain: "Vergoedingen en gedragscodes horen typisch in het intern reglement. Bron: OOI 11, slides 13 en 15.", page: "../les/les11.html#s3" }
);
