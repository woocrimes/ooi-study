window.QBANK = window.QBANK || [];
QBANK.push(
  { id: "gast-01", ch: "gast", source: "extra", concept: "institutionele-drempel", type: "open", weight: 2,
    q: "Wat is een systeemfout (institutionele drempel) in het sociaal werk? Geef een precieze definitie.",
    model: "Een systeemfout in het sociaal werk noemen we een <b>institutionele drempel</b>: een <b>structurele, organisatorische en beleidsmatige belemmering</b> die de <b>toegang tot sociale grondrechten of diensten bemoeilijkt</b>. Vaak gaat het om <b>complexe regels, ondoorzichtige procedures of tegenstrijdige wetgeving</b> die zowel <b>cliënten als maatschappelijk werkers</b> in de weg staan.",
    points: ["structureel / organisatorisch / beleidsmatig (niet persoonlijk)", "bemoeilijkt toegang tot sociale grondrechten of diensten", "complexe regels, ondoorzichtige procedures, tegenstrijdige wetgeving", "treft zowel cliënten als sociaal werkers"],
    example: "Een referentieadres hangt af van een OCMW-comité dat maar om de 1 à 2 maanden samenkomt, waardoor iemand bijna een jaar op begeleiding wacht.",
    explain: "Bron: Gastcollege systeemfouten, p. 16–17 (Van de Poel, 2026, naar Vandekinderen e.a., 2018).", page: "../les/gast.html#s3" },

  { id: "gast-02", ch: "gast", source: "extra", concept: "systeemfout-vs-individuele-fout", type: "open", weight: 2,
    q: "Wat is het verschil tussen een systeemfout en een individuele fout? Illustreer met een casus uit het gastcollege.",
    model: "Een <b>systeemfout</b> zit niet in één persoon maar in <b>hoe regels, organisaties en tijdslogica’s op elkaar aansluiten</b>; ze is vaak niet gekozen maar <b>gegroeid</b>, is <b>terugkerend</b> en treft een groep (vooral kwetsbare mensen). Een <b>individuele fout</b> is een vergissing van een persoon die <b>eenmalig</b> is en rechtgezet kan worden zonder de structuur te veranderen. Vb. systeemfout: dienst A vraagt een attest van dienst B, maar B geeft dat attest alleen aan wie de tussenkomst van A al kreeg (niemand doet iets fout, de regels sluiten niet aan). Vb. individuele fout: een ambtenaar stuurt een brief naar het verkeerde adres, na een week is het rechtgezet.",
    points: ["systeemfout: in de aansluiting tussen delen / structuur", "gegroeid, niet gewild; terugkerend; treft groep", "individuele fout: eenmalig, bij één persoon, snel te herstellen", "correct voorbeeld van elk"],
    explain: "Bron: Gastcollege systeemfouten, p. 10–14 (toepassing op de casussen is eigen uitwerking).", page: "../les/gast.html#s2" },

  { id: "gast-03", ch: "gast", source: "extra", concept: "casussen-systeemfout", type: "tfset",
    q: "Beoordeel elke stelling als juist of fout.",
    statements: [
      ["Casus ‘het attest’ (dienst A vraagt een attest dat dienst B enkel geeft aan wie de tussenkomst al kreeg) is een systeemfout.", true, "De regels van twee diensten sluiten niet op elkaar aan; niemand doet iets fout."],
      ["Casus ‘de brief’ (brief naar verkeerd adres, na een week rechtgezet) is een systeemfout omdat de burger hinder ondervindt.", false, "Hinder alleen volstaat niet: het is een eenmalige individuele fout die snel gecorrigeerd wordt."],
      ["Bij een systeemfout is er altijd iemand die bewust voor de uitsluiting gekozen heeft.", false, "Vaak heeft niemand dit gewild; het is zo gegroeid (vraag ‘Wie wilde dit?’)."],
      ["Om te beoordelen of iets een systeemfout is, vraag je o.a. of de drempel in een persoon zit of in hoe de delen op elkaar aansluiten.", true, "Een van de vier vragen op p. 14."],
      ["Een institutionele drempel hindert enkel cliënten, niet de sociaal werkers zelf.", false, "Volgens de definitie staan ze zowel cliënten als maatschappelijk werkers in de weg."]
    ],
    explain: "Bron: Gastcollege systeemfouten, p. 10–17.", page: "../les/gast.html#s2" },

  { id: "gast-04", ch: "gast", source: "extra", concept: "institutionele-drempel", type: "multi",
    q: "Welke elementen horen in de definitie van institutionele drempels? (meerdere antwoorden mogelijk)",
    options: [
      "Structurele, organisatorische en beleidsmatige belemmeringen",
      "Ze bemoeilijken de toegang tot sociale grondrechten of diensten",
      "Ze ontstaan door gebrekkige motivatie van de cliënt",
      "Vaak complexe regels, ondoorzichtige procedures of tegenstrijdige wetgeving",
      "Fouten van individuele ambtenaren die niet correct werken"
    ],
    answer: [0, 1, 3],
    explain: "Institutionele drempels zitten in structuren, organisatie en beleid – niet in de cliënt of in een individuele medewerker. Bron: Gastcollege systeemfouten, p. 17.", page: "../les/gast.html#s3" },

  { id: "gast-05", ch: "gast", source: "extra", concept: "zien-politiseren", type: "open", weight: 2,
    q: "Welke twee vaardigheden heeft een sociaal werker nodig om met systeemfouten om te gaan? Leg ze uit en geef hun onderlinge verband.",
    model: "<b>Zien</b>: herkennen dat het een fout van het systeem is en niet van de persoon; dat vraagt inzicht in structuren (wie bevoegd is, hoe organisaties op elkaar aansluiten, welke tijdslogica elk hanteert). <b>Politiseren</b>: het individuele probleem benoemen als een <b>collectief</b> probleem en het brengen <b>bij wie het kan veranderen</b>; dat vraagt durf, een plek om het te zeggen en iemand die luistert. Verband: <b>zonder zien geen politiseren</b>; wie ziet maar niet politiseert, vangt de fout op en houdt ze onzichtbaar.",
    points: ["zien = fout van systeem, niet van persoon; inzicht in bevoegdheid, aansluiting, tijdslogica", "politiseren = individueel probleem als collectief benoemen + naar wie het kan veranderen", "politiseren vraagt durf, plek, iemand die luistert", "zonder zien geen politiseren; zien zonder politiseren houdt de fout onzichtbaar"],
    explain: "Bron: Gastcollege systeemfouten, p. 19.", page: "../les/gast.html#s4" },

  { id: "gast-06", ch: "gast", source: "extra", concept: "spectrum-intrapreneurship", type: "open", weight: 3,
    q: "Intrapreneurship tegenover systeemfouten: leg het spectrum opvangen – aanpakken – signaleren/politiseren uit en pas toe op een voorbeeld uit sociaal werk.",
    model: "<b>Opvangen</b>: je lost het <b>voor deze persoon</b> op, <b>in stilte</b> (vb. het dossier zelf schrijven, bellen, het gesprek voorbereiden). <b>Aanpakken</b>: je <b>past de werkwijze aan</b> zodat de fout <b>niet terugkomt</b> (vb. een proefmaand afspreken, een vaste contactpersoon). <b>Signaleren en politiseren</b>: je <b>maakt het patroon zichtbaar voor wie het kan veranderen</b> (vb. terugkerende fouten registreren en voorleggen). Het is een spectrum: hoe verder naar rechts, hoe groter de nood om het niet alleen aan te pakken. Toepassing: een trajectbegeleider merkt dat artikel 60-dossiers bij het OCMW telkens te laat komen. Opvangen = zelf het dossier schrijven; aanpakken = met het OCMW een vaste contactpersoon afspreken; politiseren = alle vertragingen registreren en met patroon en casus voorleggen aan de OCMW-raad of het beleid.",
    points: ["opvangen: voor deze persoon, in stilte", "aanpakken: werkwijze aanpassen zodat fout niet terugkomt", "signaleren/politiseren: patroon zichtbaar maken voor wie het kan veranderen", "spectrum: hoe verder rechts, hoe meer nodig om het niet alleen aan te pakken", "correcte toepassing op elk van de drie"],
    explain: "Bron: Gastcollege systeemfouten, p. 30 (spectrum door de spreker); voorbeeld naar p. 28–29.", page: "../les/gast.html#s7" },

  { id: "gast-07", ch: "gast", source: "extra", concept: "spectrum-intrapreneurship", type: "match",
    q: "Koppel elke actie aan de juiste plek op het spectrum.",
    pairs: [
      ["Zelf het dossier schrijven dat het OCMW niet op tijd klaar krijgt", "Opvangen"],
      ["Met een instantie een vaste contactpersoon afspreken zodat het niet opnieuw misloopt", "Aanpakken"],
      ["Terugkerende fouten registreren en voorleggen aan wie de regel kan veranderen", "Signaleren en politiseren"]
    ],
    explain: "Bron: Gastcollege systeemfouten, p. 30.", page: "../les/gast.html#s7" },

  { id: "gast-08", ch: "gast", source: "extra", concept: "drie-stappen-politiseren", type: "order",
    q: "Zet de drie stappen van politiseren (‘van dossier naar patroon’) in de juiste volgorde.",
    items: ["Registreren: terugkerende fouten noteren (wat, wanneer, wie getroffen)", "Benoemen: presenteren als structureel probleem, niet als fout van één medewerker", "Voorleggen: brengen naar wie het kan veranderen, met patroon en casus"],
    explain: "Bron: Gastcollege systeemfouten, p. 31.", page: "../les/gast.html#s8" },

  { id: "gast-09", ch: "gast", source: "extra", concept: "drie-stappen-politiseren", type: "open", weight: 2,
    q: "Op welke drie manieren (stappen) politiseer je een systeemfout? Wat is het risico?",
    model: "1) <b>Registreren</b>: terugkerende fouten noteren – wat, wanneer, wie getroffen. 2) <b>Benoemen</b>: het voorstellen als een <b>structureel probleem</b>, niet als fout van één medewerker. 3) <b>Voorleggen</b>: het brengen naar <b>wie het kan veranderen</b>, met <b>patroon én casus</b>. Risico: de ruimte is smal – in het onderzoek werd een begeleider teruggefloten; politiseren vraagt <b>steun van je team</b>.",
    points: ["registreren (wat, wanneer, wie)", "benoemen als structureel probleem", "voorleggen aan wie het kan veranderen, met patroon en casus", "risico: smalle ruimte, steun van team nodig"],
    explain: "Bron: Gastcollege systeemfouten, p. 31. Afgeleid: de begrippenlijst spreekt van ‘3 manieren van politiseren’; in het gastcollege zijn dat deze drie stappen.", page: "../les/gast.html#s8" },

  { id: "gast-10", ch: "gast", source: "extra", concept: "intrapreneurship-strategieen", type: "multi",
    q: "Welke handelingsstrategieën van intrapreneurs vond de spreker in de interviews bij Velo vzw Leuven? (meerdere antwoorden mogelijk)",
    options: ["Creatief handelen", "Netwerken en escaleren", "Kaderen en opvangen", "Signaleren", "Juridisch procederen tegen het OCMW", "Het probleem negeren tot het vanzelf verdwijnt"],
    answer: [0, 1, 2, 3],
    explain: "De vier strategieën: creatief handelen (rollenspel), netwerken en escaleren (directie inschakelen), kaderen en opvangen (eerlijk zijn over je beperkte invloed), signaleren (opkomen voor één cliënt, zelden gebundeld naar beleid). Bron: Gastcollege systeemfouten, p. 28.", page: "../les/gast.html#s6" },

  { id: "gast-11", ch: "gast", source: "extra", concept: "paradox-opvangen", type: "open", weight: 2,
    q: "Leg de paradox van het opvangen uit. Waarom is enkel opvangen problematisch?",
    model: "Wie een systeemfout voor de cliënt stil oplost (vb. dossiers schrijven die het OCMW niet op tijd kon schrijven), helpt de persoon, maar <b>houdt de fout onzichtbaar</b>: de druk op de falende instantie wordt niet gevoeld, dus er verandert niets. Het systeem wordt net <b>in stand gehouden</b> doordat mensen alles proberen op te lossen. Daarom moet opvangen samengaan met zichtbaar maken (signaleren/politiseren): ‘Doe wat nodig is voor de mens voor je. Maak ook zichtbaar waarom het nodig was.’",
    points: ["opvangen helpt de individuele cliënt", "maar maakt de fout onzichtbaar / houdt systeem in stand", "voorbeeld opleidingscoach – OCMW-dossiers", "oplossing: ook zichtbaar maken (politiseren)"],
    explain: "Bron: Gastcollege systeemfouten, p. 19, 29, 37.", page: "../les/gast.html#s6" },

  { id: "gast-12", ch: "gast", source: "extra", concept: "micro-meso-macro", type: "tfset",
    q: "Beoordeel elke stelling als juist of fout.",
    statements: [
      ["Een fout op macroniveau (trage procedures, te weinig capaciteit) leidt op mesoniveau tot meer werkdruk en vervagende rollen.", true, "Keten van systeem tot mens (p. 25)."],
      ["Wie goed bijstuurt op micro- en mesoniveau, lost de bron van de systeemfout op.", false, "Wie enkel op meso of micro bijstuurt, laat de bron onaangeroerd."],
      ["De intrapreneur werkt op mesoniveau en zorgt dat het signaal het macroniveau bereikt.", true, "Letterlijk p. 25."],
      ["Op microniveau doet de begeleider vaak informeel meer, terwijl de cliënt stress voelt of uitvalt.", true, "Microniveau in de keten (p. 25)."]
    ],
    explain: "Bron: Gastcollege systeemfouten, p. 25 (met micro-meso-macro uit OOI 5).", page: "../les/gast.html#s5" },

  { id: "gast-13", ch: "gast", source: "extra", concept: "cynefin-systeemfout", type: "mc",
    q: "Welke fout wordt volgens het gastcollege vaak gemaakt bij institutionele drempels, vanuit het Cynefin-model?",
    options: ["Een complex probleem behandelen alsof het ingewikkeld is", "Een simpel probleem behandelen alsof het chaotisch is", "Een chaotisch probleem eerst willen begrijpen voor je handelt", "Een ingewikkeld probleem aan een expert overlaten"],
    answer: 0,
    explain: "‘Veelgemaakte fout: een complex probleem behandelen alsof het ingewikkeld is.’ Complex vraagt experimenteren, leren en samenwerken, niet ‘zoek, herstel, klaar’. (Een ingewikkeld probleem aan een expert geven is net de juiste aanpak.) Bron: Gastcollege systeemfouten, p. 24.", page: "../les/gast.html#s5" },

  { id: "gast-14", ch: "gast", source: "extra", concept: "samenwerken-aan-de-naden", type: "multi",
    q: "Welke criteria voor samenwerking (‘samenwerken aan de naden’) noemt het gastcollege? (meerdere antwoorden mogelijk)",
    options: ["Gezamenlijk doel of ambitie", "Gezamenlijke timing", "Urgentie: waarom nu?", "Gelijkwaardigheid in rollen", "Openheid over belangen en risico’s", "Eén partner die de leiding neemt en de anderen aanstuurt"],
    answer: [0, 1, 2, 3, 4],
    explain: "Vijf criteria; ‘één partner die de leiding neemt’ is in strijd met gelijkwaardigheid. Bij complexe problemen past een netwerk, maar check eerst of samenwerken de beste strategie is. Bron: Gastcollege systeemfouten, p. 26.", page: "../les/gast.html#s5" },

  { id: "gast-15", ch: "gast", source: "extra", concept: "zien-politiseren", type: "fill",
    q: "Politiseren is het individuele probleem benoemen als ___ probleem en het brengen bij wie het kan ___.",
    blanks: [["collectief"], ["veranderen"]],
    explain: "Bron: Gastcollege systeemfouten, p. 19.", page: "../les/gast.html#s4" },

  { id: "gast-16", ch: "gast", source: "extra", concept: "grondhouding", type: "open", weight: 2,
    q: "Een collega zegt: ‘De regels zijn de regels, ik voer alleen maar uit.’ Hoe reageer je vanuit de grondhouding van de sociaal werker?",
    model: "Regels passen we als maatschappij regelmatig aan; recht is niet altijd rechtvaardig en sociaal werkers zijn de ‘luis in de pels’. Als sociaal werker heb je ook een <b>mandaat naar je cliënten</b>: je bent er niet om een slecht systeem in stand te houden, je bent kritisch, hebt <b>discretionaire ruimte</b> en innoveert. Je doet aan <b>belangenbehartiging</b>: met collega’s praten, het melden aan je teamleider, mailen, bellen, actie voeren, empoweren (eendracht maakt macht). Let ook op <b>cognitieve dissonantie</b>: als uitvoerder ga je slechte regels makkelijk als rationeel zien om in het reine te blijven met je normen.",
    points: ["regels zijn veranderbaar; recht ≠ rechtvaardig", "mandaat naar cliënten, discretionaire ruimte, kritisch", "belangenbehartiging, samen (eendracht maakt macht)", "cognitieve dissonantie als valkuil"],
    explain: "Bron: Gastcollege systeemfouten, p. 33–35.", page: "../les/gast.html#s9" },

  { id: "gast-17", ch: "gast", source: "extra", concept: "cognitieve-dissonantie", type: "multi",
    q: "Hoe probeert je brein volgens het gastcollege de spanning van cognitieve dissonantie kwijt te raken? (meerdere antwoorden mogelijk)",
    options: ["Gedrag aanpassen", "Gedachten aanpassen: rationaliseren", "Goedpraten: argumenten zoeken, tegenbewijs negeren", "De systeemfout registreren en voorleggen", "Steun zoeken bij het team"],
    answer: [0, 1, 2],
    explain: "Drie (meestal onbewuste) reacties. De val: slechte regels als rationele regels gaan zien; zien wordt moeilijker zodra je zelf uitvoerder bent. Bron: Gastcollege systeemfouten, p. 35.", page: "../les/gast.html#s9" },

  { id: "gast-18", ch: "gast", source: "extra", concept: "systeemfout-toepassing", type: "open", weight: 3,
    q: "Bespreek het verhaal van ‘het dorp’: waar ontstaan systeemfouten en wat zou je als sociaal werker doen?",
    model: "Elke beslissing is op zich redelijk, maar samen bouwen ze drempels op (eigen analyse): de uitkering hangt af van <b>één poortwachter</b> (de enige dokter, op een berg); controles om de drie maanden uit angst voor misbruik verhogen de last; als één schakel een fout maakt (dossier niet doorgestuurd) verliest iemand zijn inkomen <b>zonder vangnet</b>; de <b>digitalisering</b> maakt huisbezoeken onmogelijk en sluit wie fysiek niet mobiel is uit. Niemand wilde dit; het is gegroeid. Als sociaal werker: eerst <b>zien</b> (structuur erachter lezen), dan niet alleen <b>opvangen</b> (cliënt helpen), maar ook <b>aanpakken</b> (werkwijze aanpassen) en <b>politiseren</b>: gevallen registreren, als structureel probleem benoemen en voorleggen aan het parlement (wie het kan veranderen), met patroon en casus.",
    points: ["drempels: één poortwachter, controlelogica, geen vangnet, digitalisering", "gegroeid, niet gewild", "zien – opvangen – aanpakken – politiseren", "voorleggen aan wie het kan veranderen"],
    explain: "Bron: Gastcollege systeemfouten, p. 3–9, 19–21, 30–31. Analyse van het dorp is een eigen uitwerking (het college geeft geen modelantwoord).", page: "../les/gast.html#s2" }
);
