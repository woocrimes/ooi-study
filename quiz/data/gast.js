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
    explain: "Bron: Gastcollege systeemfouten, p. 10–14; uit de les (HC 10A): casus 1 en 2 zijn systeemfouten, casus 3 (de brief) is ‘gewoon een vergissing’.", page: "../les/gast.html#s2" },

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
    explain: "Bron: Gastcollege systeemfouten, p. 31; uit de les (HC 10B). Let op: de begrippenlijst spreekt van ‘3 manieren van politiseren’; de gastspreker gebruikte die woorden niet – de meest waarschijnlijke lezing is deze drie stappen.", page: "../les/gast.html#s8" },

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
    model: "De gastspreker vraagt: <b>wie heeft het meeste last van de laatste regel?</b> De verlamde inwoner, die door de digitalisering nu <b>elke drie maanden de berg op</b> moet naar de dokter – net een van de mensen voor wie men regels begon te maken. Elke stap (uitkering, één doktersbezoek als voorwaarde, meer mensen erkennen, controle tegen misbruik, digitaliseren om liggende dossiers te vermijden) was op zich <b>logisch</b>, maar ‘op het einde krijg je iets dat niet zo goed werkt als wat je bedoeld had in het begin’. Niemand wilde dit; het is gegroeid. (Het ene liggende dossier zelf is een simpel probleem: doorsturen.) Als sociaal werker: <b>stap 1 = bij de andere getroffenen gaan horen of zij hetzelfde probleem hebben</b>, zodat je meerdere mensen/dossiers vertegenwoordigt; dan naar je leidinggevende om te tonen dat er iets moet gebeuren (registreren – benoemen als structureel probleem, niet ‘de dokter wil niet’ – voorleggen). Enkel opvangen (bv. vrijwilligers die mensen naar de dokter rijden) helpt, maar verhelpt de fout niet. Als beleidsadviseur: lift, dokter laten langskomen, controle om de zes maanden, of blijvend toekennen als de beperking niet zal verdwijnen.",
    points: ["laatste regel treft de verlamde inwoner (elke 3 maanden de berg op)", "elke regel op zich logisch; resultaat benadeelt de doelgroep; gegroeid, niet gewild", "stap 1: andere getroffenen bevragen, dan voorleggen aan leidinggevende", "enkel opvangen verhelpt de fout niet", "advies aan dorpsraad: procedure aanpassen / blijvend toekennen"],
    explain: "Bron: Gastcollege systeemfouten, p. 3–9, 20–21; uit de les (HC 10A, ±09:53 en ±40:50–47:38).", page: "../les/gast.html#s2" },

  { id: "gast-a01", ch: "gast", source: "audio", concept: "casussen-systeemfout", type: "tfset",
    q: "Beoordeel elke stelling over de antwoorden die de gastspreker gaf bij de drie casussen.",
    statements: [
      ["Bij casus 1 (het attest) is dienst B schuldig, omdat die het attest weigert.", false, "Noch A noch B is schuldig: ‘het probleem zit op de naad’, in de samenwerking tussen de diensten."],
      ["Bij casus 1 zou iemand met overzicht de laatste regel kunnen schrappen of dienst A de tussenkomst meteen laten toekennen.", true, "Dat waren de twee oplossingen die de gastspreker noemde."],
      ["Bij casus 2 (het adres) is het eigenlijk niemands schuld, maar de vraag is waarom het systeem zo moet zijn.", true, "Letterlijk de redenering van de gastspreker; daarom is het een systeemfout."],
      ["Casus 3 (de brief) is een systeemfout omdat de burger een week moet wachten.", false, "Geen systeemfout: ‘gewoon een vergissing die wij allemaal wel eens maken’ en die snel rechtgezet wordt."]
    ],
    explain: "Uit de les (HC 10A, ±13:06–16:40).", page: "../les/gast.html#s2" },

  { id: "gast-a02", ch: "gast", source: "audio", concept: "vormen-institutionele-drempels", type: "open", weight: 3,
    q: "Institutionele drempels kunnen veel vormen aannemen. Noem de zes vormen die de gastspreker gaf en geef bij twee ervan een voorbeeld.",
    model: "1) <b>Complexe administratieve procedures</b> (vb. huurwaarborg: het OCMW geeft die pas nadat een andere instelling geweigerd heeft; intussen betaalt de cliënt twee maanden huur zonder sleutel); 2) <b>onduidelijke regelgeving</b> (vb. beperking van de werkloosheid in de tijd: RVA en VDAB konden niet zeggen of je na je studie nog een uitkering krijgt); 3) <b>lange doorlooptijden</b> (vb. drie maanden wachten op een afspraak bij de vakbond); 4) <b>beperkte informatiedoorstroming tussen organisaties</b> (vb. casus het attest); 5) <b>verschillen in werkwijze tussen instellingen</b> (vb. VDAB werkt anders dan een vzw rond arbeid); 6) <b>beperkte beleidsruimte om maatwerk toe te passen</b> (vb. veel regels rond individueel/collectief maatwerk, waardoor je cliënten niet kan bieden wat ze nodig hebben).",
    points: ["complexe administratieve procedures", "onduidelijke regelgeving", "lange doorlooptijden", "beperkte informatiedoorstroming tussen organisaties", "verschillen in werkwijze tussen instellingen", "beperkte beleidsruimte voor maatwerk", "twee correcte voorbeelden"],
    explain: "Uit de les (HC 10A, ±35:25–39:17); niet in de slidetekst.", page: "../les/gast.html#vormen" },

  { id: "gast-a03", ch: "gast", source: "audio", concept: "vormen-institutionele-drempels", type: "match",
    q: "Koppel elk voorbeeld uit de les aan de vorm van institutionele drempel.",
    pairs: [
      ["Het OCMW geeft een huurwaarborg pas nadat een andere instelling eerst geweigerd heeft", "Complexe administratieve procedures"],
      ["RVA en VDAB kunnen niet zeggen of je na je studie nog een uitkering krijgt", "Onduidelijke regelgeving"],
      ["Drie maanden wachten op een afspraak bij de vakbond", "Lange doorlooptijden"],
      ["Organisaties staan niet meer met elkaar in contact en bedenken apart regels", "Beperkte informatiedoorstroming tussen organisaties"],
      ["Veel regels en richtlijnen rond maatwerk, waardoor je de cliënt niet kan bieden wat nodig is", "Beperkte beleidsruimte om maatwerk toe te passen"]
    ],
    explain: "Uit de les (HC 10A, ±35:25–39:17).", page: "../les/gast.html#vormen" },

  { id: "gast-a04", ch: "gast", source: "audio", concept: "systeemfout-vs-individuele-fout", type: "mc",
    q: "Een student stelt: ‘Een systeemfout is uiteindelijk een menselijke fout.’ Wat antwoordde de gastspreker?",
    options: [
      "Dat is het net niet: een systeemfout zit in de structuren, vandaar ‘institutionele’ drempel.",
      "Klopt: elke regel werd ooit door een mens gemaakt, dus is elke systeemfout een menselijke fout.",
      "Klopt, maar alleen als de fout niet binnen een week rechtgezet wordt.",
      "Dat hangt af van het Cynefin-domein waarin het probleem zich bevindt."
    ],
    answer: 0,
    explain: "‘Dat is het net niet.’ Mensen hebben er wel mee te maken (ooit maakte iemand een regel die ‘verwatert’), maar het is geen ‘ik doe iets fout en morgen is het in orde’. Uit de les (HC 10A, ±39:27).", page: "../les/gast.html#s3" },

  { id: "gast-a05", ch: "gast", source: "audio", concept: "dorp-handelen", type: "open", weight: 2,
    q: "Terug naar het dorp: wat is volgens de gastspreker je eerste stap als sociaal werker, en waarom volstaat het niet om alleen vrijwilligers in te zetten die mensen naar de dokter rijden?",
    model: "<b>Stap 1</b>: bij de andere getroffenen gaan horen of zij hetzelfde probleem hebben. Hebben er nog twee hetzelfde probleem, dan vertegenwoordig je al drie mensen en kan je drie dossiers tonen; daarmee ga je naar je leidinggevende om te tonen ‘dit is een issue waar we iets aan moeten doen’. Een shuttle met vrijwilligers helpt de cliënt, maar als je <b>alleen</b> dat doet, ben je de helft van je tijd bezig de fout op te vangen (organiseren, vrijwilligers opvolgen) zonder dat ze structureel opgelost is: sociaal werkers ‘zijn fouten van het systeem aan het oplossen zonder ze te verhelpen. Ze blijven bestaan.’",
    points: ["andere getroffenen bevragen → meerdere dossiers", "naar leidinggevende / wie het kan veranderen", "shuttle = opvangen: helpt cliënt", "maar verhelpt de fout niet; ze blijft bestaan"],
    explain: "Uit de les (HC 10A, ±40:50–46:24).", page: "../les/gast.html#dorp-terug" },

  { id: "gast-a06", ch: "gast", source: "audio", concept: "cynefin-systeemfout", type: "match",
    q: "Koppel elk voorbeeld van de gastspreker aan het juiste Cynefin-domein.",
    pairs: [
      ["Iemand zonder inkomen heeft recht op leefloon → de aanvraag indienen", "Simpel"],
      ["Een cliënt met veel schulden waarvan duidelijk is hoe ze ontstaan zijn → schuldbemiddeling", "Ingewikkeld"],
      ["Een gezin met schulden, een drugsprobleem en een vermoeden van geweld: wat eerst aanpakken?", "Complex"],
      ["Een cliënt kan vanavond niet terug naar huis → nu oplossen, niet binnen twee weken", "Chaotisch"]
    ],
    explain: "Uit de les (HC 10B, ±02:50–06:12). Ook complex: wanneer meerdere organisaties (VDAB, RVA, OCMW …) nodig zijn.", page: "../les/gast.html#s5" },

  { id: "gast-a07", ch: "gast", source: "audio", concept: "keten-van-drempels", type: "open", weight: 2,
    q: "Leg de ‘keten van drempels’ (figuur 11, van systeem naar impact) uit: welk effect heeft een systeemfout op de organisatie, de cliënt en de begeleiding?",
    model: "<b>Organisatie</b>: verhoogde werkdruk en <b>rolvervaging</b> – ‘taken buiten je mandaat nemen wordt de norm’ (vb. begeleiders bij Velo schreven zelf indiceringsformulieren die het OCMW moet schrijven en werden teruggefloten); vraag naar je discretionaire ruimte: moet je ook jurist, psycholoog, cv-schrijver zijn? <b>Cliënt</b>: vooral stress, onzekerheid en uitval. <b>Begeleiding</b>: begeleiders vangen drempels op en zijn creatief, innovatief en flexibel, maar moeten vooral <b>escaleren, doorverwijzen, kaderen en signaleren</b>. Ideaal is de drempel bij het systeem aan te pakken; als alle inspanningen op organisatieniveau gebeuren, ‘doen we dubbel werk en geraakt dit nooit opgelost’.",
    points: ["organisatie: werkdruk, rolvervaging, taken buiten mandaat", "cliënt: stress, onzekerheid, uitval", "begeleiding: escaleren, doorverwijzen, kaderen, signaleren", "ideaal: aanpakken bij het systeem"],
    explain: "Uit de les (HC 10B, ±09:56–14:04); Gastcollege systeemfouten, p. 27.", page: "../les/gast.html#keten" },

  { id: "gast-a08", ch: "gast", source: "audio", concept: "spectrum-intrapreneurship", type: "tfset",
    q: "Beoordeel elke stelling over het spectrum opvangen – aanpakken – signaleren/politiseren zoals de gastspreker het uitlegde.",
    statements: [
      ["Opvangen is zinvol bij een eenmalig probleem, bv. complexe wetgeving die toevallig voor één persoon geldt.", true, "Opvangen = in stilte voor één persoon oplossen; zinvol bij een eenmalig probleem."],
      ["Een proefmaand bij Velo, zodat men pas inschrijft wie zal blijven, is een voorbeeld van aanpakken.", true, "De werkwijze wordt aangepast zodat de fout niet terugkomt."],
      ["Aanpakken kan je volledig alleen, zonder dat je organisatie het weet.", false, "Aanpakken vraagt overleg: je mag niet anders werken dan je collega’s zonder dat je baas het weet."],
      ["Signaleren/politiseren kan je helemaal niet alleen.", true, "Je hebt gelijkgezinden nodig en uiteindelijk mensen in een positie om te veranderen."],
      ["Wie op een half jaar vijftig keer dezelfde fout bijhoudt, versterkt zijn dossier om te politiseren.", true, "Zo toon je aan dat het geen alleenstaand geval is."]
    ],
    explain: "Uit de les (HC 10B, ±18:44–22:13).", page: "../les/gast.html#s7" },

  { id: "gast-a09", ch: "gast", source: "audio", concept: "paradox-opvangen", type: "mc",
    q: "Welke uitspraak vat volgens de gastspreker de paradox het best samen?",
    options: [
      "‘Je helpt de cliënt, maar je houdt het probleem in stand doordat je het oplost.’",
      "‘Je kan niet melden wat je niet ziet.’",
      "‘Recht is niet rechtvaardig.’",
      "‘Eendracht maakt macht.’"
    ],
    answer: 0,
    explain: "Het systeem blijft in stand omdat er mensen zijn die alles proberen op te lossen – ‘in onze sector vaak wij’. De andere uitspraken komen ook uit het gastcollege, maar gaan over zien, regels en samenwerken. Uit de les (HC 10B, ±17:39).", page: "../les/gast.html#s6" },

  { id: "gast-a10", ch: "gast", source: "audio", concept: "harm-reduction", type: "open", weight: 2,
    q: "Wat bedoelde de gastspreker met ‘harm reduction op het systeem’? Geef het voorbeeld uit de les.",
    model: "Als je voor een cliënt iets kan doen waardoor de <b>impact van de fout minder erg</b> is, pas je harm reduction toe – maar <b>de fout is er nog</b>. Vb.: bij een beslissing die op zich laat wachten toch eens bellen: ‘kan je niet al een akkoord geven? Mag ik hem al doorsturen? Mag ik het al in orde beginnen brengen?’",
    points: ["impact van de fout verminderen voor de cliënt", "de fout zelf blijft bestaan", "voorbeeld: bellen om al een akkoord te krijgen"],
    explain: "Uit de les (HC 10B, ±23:51).", page: "../les/gast.html#s8" },

  { id: "gast-a11", ch: "gast", source: "audio", concept: "ziel-van-de-stiel", type: "multi",
    q: "Welke uitspraken gebruikte de gastspreker als antwoord vanuit ‘de ziel van de stiel’? (meerdere antwoorden mogelijk)",
    options: [
      "Recht is niet rechtvaardig.",
      "Ik heb als sociaal werker een mandaat van mijn cliënt.",
      "Eendracht maakt macht – l’union fait la force.",
      "De regels zijn de regels.",
      "Het systeem is wat het is."
    ],
    answer: [0, 1, 2],
    explain: "‘De regels zijn de regels’ en ‘het systeem is wat het is’ zijn net de zinnen die je tegenhouden (door sociaal werkers zelf gezegd). Uit de les (HC 10B, ±24:30–33:45).", page: "../les/gast.html#s9" },

  { id: "gast-a12", ch: "gast", source: "audio", concept: "micro-meso-macro", type: "open", weight: 2,
    q: "Welke negatieve last draagt elk niveau (micro, meso, macro) bij een systeemfout volgens de gastspreker, en wat is de rol van de intrapreneur?",
    model: "<b>Micro</b> (waar je het probleem voelt): de cliënt voelt stress, verliest structuur, valt uit. <b>Meso</b> (team/organisatie, waar je er iets mee kan doen): het team neemt taken over, meer werk, kernactiviteiten komen in het gedrang (‘als ik een systeemfout aan het opvangen ben, zie ik misschien niet dat jij vandaag iets nodig had’). <b>Macro</b>: trage procedures door te weinig capaciteit en afstemming tussen diensten. Wie enkel op micro of meso iets doet, laat het probleem bestaan, ‘want het probleem zit in de structuur’. De <b>intrapreneur</b> werkt op mesoniveau en zorgt dat het signaal (het politiseren) naar het macroniveau gaat.",
    points: ["micro: stress, structuurverlies, uitval", "meso: team neemt taken over, kernwerk in gedrang", "macro: trage procedures, te weinig capaciteit/afstemming", "intrapreneur: meso → signaal naar macro"],
    explain: "Uit de les (HC 10B, ±06:50–09:12).", page: "../les/gast.html#s5" },
  { id: "gast-f01", ch: "gast", source: "extra", concept: "handelingsstrategieen", type: "match",
    q: "Koppel elk van de acht handelingsstrategieën van trajectbegeleiders (figuur 10) aan de juiste betekenis.",
    pairs: [
      ["Verzachten", "Emotionele ondersteuning bieden"],
      ["Copen", "Helpen omgaan met langdurige onzekerheid"],
      ["Harm reduction", "Schade beperken waar oplossen niet lukt"],
      ["Aanpakken", "Zelf actief stappen zetten"],
      ["Kaderen", "Situaties begrijpelijk maken voor de cliënt"],
      ["Perspectief geven", "Tonen dat een impasse tijdelijk is"],
      ["Benoemen", "Structurele tekorten expliciet maken"],
      ["Confronteren", "Instanties of collega’s aanspreken"]
    ],
    explain: "Bron: Gastcollege systeemfouten, p. 32 (figuur 10: typologie van acht handelingsstrategieën). De gastspreker: ‘alles wat je doet is terug te brengen naar een van deze acht’ (HC 10B, ±23:35).", page: "../les/gast.html#s8" },
  { id: "gast-f02", ch: "gast", source: "extra", concept: "institutionele-drempels", type: "multi",
    q: "Welke van de volgende zijn vormen van institutionele drempels volgens figuur 9 (slide 18)? (meerdere antwoorden mogelijk)",
    options: ["Lange doorlooptijden", "Gebrek aan motivatie bij de cliënt", "Beperkte informatiedoorstroming tussen organisaties", "Een medewerker die een brief naar het verkeerde adres stuurt", "Beperkte beleidsruimte om maatwerk toe te passen", "Verschillen in werkwijzen tussen instellingen", "Onduidelijke regelgeving", "Complexe administratieve procedures"],
    answer: [0, 2, 4, 5, 6, 7],
    explain: "De zes vormen: complexe administratieve procedures, onduidelijke regelgeving, lange doorlooptijden, beperkte informatiedoorstroming tussen organisaties, verschillen in werkwijzen tussen instellingen, beperkte beleidsruimte om maatwerk toe te passen. Motivatie van de cliënt is geen structurele drempel (verlies van motivatie is eerder een gevolg, zie figuur 11); een brief naar een verkeerd adres is een individuele fout. Bron: Gastcollege systeemfouten, p. 18 (figuur 9).", page: "../les/gast.html#vormen" },
  { id: "gast-f03", ch: "gast", source: "extra", concept: "keten-van-drempels", type: "order",
    q: "Zet de schakels van ‘de keten van drempels’ (figuur 11) in de juiste volgorde.",
    items: ["Systeemfalen (institutionele drempel)", "Aanpassing door de begeleider (extra, vaak informele acties)", "Impact op de cliënt (stress, onzekerheid, uitval)", "Impact op de organisatie (werkdruk, rolvervaging)"],
    explain: "Figuur 11 ‘van systeem naar impact’: de kern van het probleem – en dus ook van de oplossing – ligt op systeemniveau: niet méér veerkracht van professionals, maar betere afstemming en structurele samenwerking tussen instellingen. Bron: Gastcollege systeemfouten, p. 27 (figuur 11).", page: "../les/gast.html#keten" },
  { id: "gast-f04", ch: "gast", source: "extra", concept: "keten-van-drempels", type: "open", weight: 2,
    q: "Waar ligt volgens figuur 11 de kern van het probleem bij institutionele drempels, en waarom is ‘meer veerkracht van professionals’ geen oplossing?",
    model: "De kern van het probleem – en dus ook van de oplossing – ligt op <b>systeemniveau</b>. Begeleiders vangen drempels op met extra, vaak informele acties buiten hun mandaat (creatief handelen, netwerken, escaleren, kaderen en signaleren); dat leidt tot <b>werkdruk, rolvervaging</b> en spanning in het team, terwijl de drempel blijft bestaan en de cliënt toch stress, onzekerheid en risico op uitval ervaart. Meer veerkracht van professionals houdt het systeem net in stand (vgl. de paradox van het opvangen). Nodig is <b>betere afstemming en structurele samenwerking tussen instellingen</b>.",
    points: ["Kern op systeemniveau", "Begeleiders vangen op buiten mandaat → werkdruk, rolvervaging", "Drempel blijft, cliënt lijdt toch", "Oplossing: afstemming en structurele samenwerking tussen instellingen"],
    explain: "Bron: Gastcollege systeemfouten, p. 27 (figuur 11) en p. 29 (paradox).", page: "../les/gast.html#keten" }
);
