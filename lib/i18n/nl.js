// Market file: Netherlands (nl-NL). Shape: lib/i18n/SCHEMA.md. Validate: node scripts/check-market.mjs nl
// NL facts verified 26 Dec 2026: ILT pages (ilent.nl), Rijksoverheid (kantonrechter < €25.000, no lawyer),
// Stcrt. 2025, 39855 (griffierecht 2026), Rb. Noord-Holland ECLI:NL:RBNHO:2022:714 and ECLI:NL:RBNHO:2024:10724
// (2-year vervaltermijn art. 8:1835 BW, cannot be interrupted), Rehder C-204/08, Consumentenbond.
export default {
  lang: "nl",
  hreflang: "nl-NL",
  country: "Netherlands",
  slugs: {
    extraordinary: "buitengewone-omstandigheden",
    letter: "voorbeeldbrief-claim",
  },
  ui: {
    onThisPage: "Op deze pagina",
    writtenBy: "Geschreven door",
    lastUpdated: "Laatst bijgewerkt",
    amountsChecked: "Bedragen gecontroleerd",
    generalInfo: "Dit is algemene informatie en geen juridisch advies. Regels, termijnen en kosten kunnen veranderen, dus controleer ze voor je eigen zaak.",
    checkTitle: "Check wat jouw vlucht oplevert",
    checkText: "Vul je vlucht in en zie of je recht hebt op compensatie en om welk bedrag het gaat. De uitgebreide calculator is in het Engels.",
    checkButton: "Naar de calculator",
    letterLink: "Gratis voorbeeldbrief voor je claim",
    extraordinaryLink: "Wat telt als buitengewone omstandigheden?",
    englishVersion: "English version",
    sources: "Bronnen",
    faqTitle: "Veelgestelde vragen",
    copyLetter: "Brief kopiëren",
  },

  pillar: {
    title: "Compensatie vertraging vlucht: je rechten onder EU261",
    metaDescription: "Compensatie bij vertraging of annulering van je vlucht: €250, €400 of €600 per persoon. Wanneer je recht hebt en hoe je vanuit Nederland zelf claimt.",
    h1: "Compensatie bij vertraging van je vlucht: je rechten onder Verordening 261/2004",
    lead: "Kwam je 3 uur of meer te laat aan, of werd je vlucht kort van tevoren geannuleerd? Dan heb je vaak recht op compensatie: €250, €400 of €600 per persoon, afhankelijk van de afstand. Dat staat in Verordening (EG) 261/2004, de Europese regels voor passagiersrechten. Hieronder lees je wanneer je recht hebt op compensatie voor een vertraagde vlucht en hoe je die vanuit Nederland zelf claimt, zonder claimbureau.",
    sections: [
      {
        id: "welke-vluchten",
        h2: "Voor welke vluchten geldt de verordening?",
        paras: [
          "Het hangt af van waar je vertrok en met welke maatschappij je vloog. Vertrek je vanaf Schiphol, Eindhoven of een ander vliegveld in de EU, dan maakt de maatschappij niet uit. Vlieg je vanuit een land buiten de EU naar Europa, dan ben je alleen beschermd als je met een Europese maatschappij vliegt.",
        ],
        table: {
          head: ["Je vlucht", "Maatschappij", "Gedekt?"],
          rows: [
            ["Vertrek vanaf een vliegveld in de EU (en IJsland, Noorwegen, Zwitserland)", "Elke maatschappij", "Ja"],
            ["Van buiten de EU naar de EU", "Europese maatschappij, zoals KLM of Transavia", "Ja"],
            ["Van buiten de EU naar de EU", "Niet-Europese maatschappij, ook Britse", "Nee"],
            ["Vertrek vanuit het Verenigd Koninkrijk", "Elke maatschappij", "Nee, daar geldt de Britse versie (UK261)"],
          ],
        },
        list: [
          "Sinds de brexit tellen Britse maatschappijen als niet-Europees. Een vlucht van Londen naar Amsterdam valt onder de Britse regels, een vlucht van Amsterdam naar Londen onder de Europese.",
          "Een vlucht van New York naar Amsterdam met KLM is gedekt. Dezelfde vlucht met een Amerikaanse of Britse maatschappij niet.",
          "Je moet een geldige boeking hebben en op tijd zijn geweest voor het inchecken. Wie gratis reisde, valt er niet onder. Kinderen met een eigen ticket wel.",
        ],
      },
      {
        id: "bedragen",
        h2: "Hoeveel compensatie krijg je?",
        paras: [
          "Het bedrag is vast en hangt af van de afstand van je vlucht, niet van wat je ticket kostte. Je krijgt het per passagier.",
        ],
        table: {
          head: ["Afstand", "Compensatie", "Gehalveerd als..."],
          rows: [
            ["Tot 1.500 km", "€250", "je werd omgeboekt en minder dan 2 uur later aankwam (dan €125)"],
            ["1.500 tot 3.500 km, en vluchten binnen de EU van meer dan 1.500 km", "€400", "je werd omgeboekt en minder dan 3 uur later aankwam (dan €200)"],
            ["Meer dan 3.500 km", "€600", "je werd omgeboekt en minder dan 4 uur later aankwam, of je vlucht 3 tot 4 uur vertraagd was (dan €300)"],
          ],
        },
      },
      {
        id: "voorbeelden",
        h2: "Voorbeelden vanaf Schiphol",
        paras: [
          "Amsterdam naar Londen of Barcelona valt in de eerste groep (€250). Amsterdam naar Athene, Istanbul of Tenerife in de tweede (€400). Amsterdam naar New York, Dubai of Curaçao in de derde (€600). Bij de langste afstand krijg je de helft, €300, als je 3 tot 4 uur te laat aankwam.",
        ],
      },
      {
        id: "vertraging",
        h2: "Wanneer telt een vertraging?",
        paras: [
          "Je hebt recht op compensatie als je 3 uur of meer te laat op je eindbestemming aankwam. Dat staat niet letterlijk in de verordening, maar volgt uit het arrest Sturgeon (C-402/07 en C-432/07) van het Europese Hof van Justitie. Volgens het Hof is een lange vertraging voor passagiers even ingrijpend als een annulering. Hoe de vertraging wordt gemeten, maakt veel uit:",
        ],
        list: [
          "De aankomsttijd telt, niet de vertrektijd. Vertrok je 3 uur te laat maar haalde de piloot tijd in, dan heb je geen recht op compensatie.",
          "Je bent pas aangekomen als minstens één deur van het vliegtuig opengaat (Germanwings tegen Henning, C-452/13). Het moment van landen telt dus niet. Wachten bij de gate of op het platform kan je net over de 3 uur tillen.",
          "Bij een overstap op één boeking telt de vertraging op je eindbestemming (Folkerts, C-11/11). Miste je door een vertraagde eerste vlucht je aansluiting en kwam je 3 uur of meer te laat aan, dan kun je ook claimen.",
        ],
      },
      {
        id: "annulering",
        h2: "Annulering: hoe lang van tevoren hoorde je het?",
        paras: [
          "Bij een annulering hangt je recht op compensatie af van wanneer de maatschappij je inlichtte en welke vervangende vlucht je kreeg.",
        ],
        table: {
          head: ["Wanneer je het hoorde", "Je krijgt compensatie, tenzij de nieuwe vlucht..."],
          rows: [
            ["14 dagen of meer voor vertrek", "Geen compensatie, wat de nieuwe vlucht ook is"],
            ["7 tot 13 dagen voor vertrek", "niet meer dan 2 uur eerder vertrekt en minder dan 4 uur later aankomt dan gepland"],
            ["Minder dan 7 dagen voor vertrek", "niet meer dan 1 uur eerder vertrekt en minder dan 2 uur later aankomt dan gepland"],
          ],
        },
      },
      {
        id: "geld-terug",
        h2: "Geld terug of een andere vlucht",
        paras: [
          "Hoe vroeg je ook werd ingelicht, bij een annulering mag je altijd kiezen: je ticketprijs terug of een vervangende vlucht naar je bestemming. Een voucher hoef je niet te accepteren. Dat geld terug staat los van de compensatie.",
        ],
      },
      {
        id: "verzorging",
        h2: "Eten, drinken en een hotel tijdens het wachten",
        paras: [
          "Naast compensatie heb je recht op verzorging. Dat geldt ook als de maatschappij niets aan de oorzaak kon doen, bijvoorbeeld bij een storm. Het recht begint na een bepaalde wachttijd.",
        ],
        table: {
          head: ["Afstand van de vlucht", "Verzorging na een vertraging van"],
          rows: [
            ["Tot 1.500 km", "2 uur"],
            ["1.500 tot 3.500 km", "3 uur"],
            ["Meer dan 3.500 km", "4 uur"],
          ],
        },
        list: [
          "Eten en drinken die passen bij de wachttijd, meestal via vouchers.",
          "Twee telefoontjes of e-mails.",
          "Een hotel en vervoer daarheen als je een nacht moet blijven.",
          "Je ticketprijs terug als de vertraging 5 uur of meer is en je besluit niet te vliegen. Ben je al onderweg, dan ook een vlucht terug naar je vertrekpunt.",
        ],
      },
      {
        id: "zelf-betalen",
        h2: "Kreeg je niets? Bewaar je bonnetjes",
        paras: [
          "Regelt de maatschappij niets, koop dan zelf wat redelijk is en bewaar de bonnetjes. Die kosten kun je achteraf terugvragen. Een normale maaltijd en een gewoon hotel worden vergoed, het duurste restaurant op het vliegveld meestal niet.",
        ],
      },
      {
        id: "uitzonderingen",
        h2: "Wanneer hoeft de maatschappij niet te betalen?",
        paras: [
          "De maatschappij hoeft geen compensatie te betalen als de vertraging of annulering kwam door buitengewone omstandigheden die ze ook met alle redelijke maatregelen niet had kunnen voorkomen. Denk aan zwaar weer, beperkingen of stakingen bij de luchtverkeersleiding of een vogel in de motor. Verzorging moet ze dan wel bieden.",
          "Technische storingen, personeelstekort en stakingen van eigen personeel tellen meestal niet als buitengewone omstandigheden. Het is aan de maatschappij om aan te tonen wat er gebeurde. Op de pagina over buitengewone omstandigheden lees je per oorzaak hoe rechters ernaar kijken.",
        ],
      },
      {
        id: "claimen",
        h2: "Zo claim je zelf vanuit Nederland",
        paras: [
          "Je hebt geen claimbureau nodig. Zelf claimen is gratis en je houdt het hele bedrag. Dit zijn de stappen:",
        ],
        table: {
          head: ["Stap", "Wat je doet"],
          rows: [
            ["1. De maatschappij", "Dien je claim in bij de maatschappij, via het claimformulier op de site of met een brief. Noem Verordening (EG) 261/2004, je vluchtnummer, de datum en hoe laat je aankwam. Volgens de ILT moet de maatschappij binnen 2 maanden reageren."],
            ["2. Melding bij de ILT", "Kom je er niet uit, of hoor je na 2 maanden niets? Dan kun je een melding doen bij de ILT-Luchtvaartautoriteit, via het online formulier. Dat kan als je vlucht uit Nederland vertrok, of met een Europese maatschappij van buiten de EU in Nederland aankwam, als de vlucht minder dan een jaar geleden was en geen deel van een pakketreis was. De ILT beoordeelt jouw klacht niet en behandelt geen individuele verzoeken om compensatie. Ze gebruikt meldingen voor haar toezicht en kan maatschappijen een boete geven."],
            ["3. ECC Nederland", "Gaat het om een maatschappij uit een ander Europees land, dan kun je volgens de Consumentenbond contact opnemen met het Europees Consumenten Centrum Nederland."],
            ["4. De kantonrechter", "Betaalt de maatschappij niet, dan kun je naar de kantonrechter. Die behandelt zaken onder €25.000 en je hebt er geen advocaat nodig. Je betaalt wel griffierecht. Voor een particulier was dat in 2026 €93 bij een vordering tot en met €500 en €233 bij een vordering van €500 tot €1.500. Het tarief wordt elk jaar aangepast."],
            ["5. Europese procedure voor geringe vorderingen", "Is de maatschappij gevestigd in een ander EU-land, dan kun je ook deze procedure gebruiken, voor bedragen tot €5.000. Het gaat met standaardformulieren en meestal schriftelijk, dus je hoeft niet naar een zitting te reizen."],
          ],
        },
      },
      {
        id: "rechter",
        h2: "Welke rechter, en waarom er geen geschillencommissie is",
        paras: [
          "Je mag naar de rechter van de plaats van vertrek of de plaats van aankomst zoals die in je boeking staan (Rehder, C-204/08). Vertrok of landde je vlucht in Nederland, dan kun je dus bij een Nederlandse kantonrechter terecht, ook tegen een buitenlandse maatschappij.",
          "Voor losse vliegtickets is er in Nederland geen geschillencommissie meer. De Geschillencommissie Luchtvaart is eind 2011 opgeheven. Heb je een pakketreis geboekt, dan is je reisorganisatie het aanspreekpunt en kun je kijken of je bij de Geschillencommissie Reizen terechtkunt.",
          "Een claimbureau verdient zijn geld vooral als je het papierwerk liever uit handen geeft of als de maatschappij blijft weigeren. Zo'n bureau houdt meestal 25 tot 35% in, inclusief btw, en tot 50% als het tot een rechtszaak komt.",
        ],
      },
      {
        id: "termijn",
        h2: "Hoe lang heb je om te claimen?",
        paras: [
          "De verordening zelf noemt geen termijn. Die komt uit het nationale recht (Moré tegen KLM, C-139/11). In Nederland passen rechters artikel 8:1835 BW toe: een vordering uit een luchtvervoerovereenkomst vervalt na 2 jaar, te rekenen vanaf de dag na de (geplande) aankomst. De Rechtbank Noord-Holland, waar Schiphol onder valt, deed dat bijvoorbeeld in 2022 (ECLI:NL:RBNHO:2022:714) en in 2024 (ECLI:NL:RBNHO:2024:10724).",
          "Let op: dit is een vervaltermijn en geen verjaringstermijn. Een brief of e-mail aan de maatschappij houdt hem niet tegen. Wil je zeker zijn, begin dan binnen 2 jaar na je vlucht een procedure bij de rechter. Sommige passagiers vinden dat de algemene termijn van 5 jaar uit boek 3 BW moet gelden, maar de rechter ging daar in deze zaken niet in mee. Een uitspraak van de Hoge Raad hierover hebben we niet gevonden.",
          "Het Europees Parlement heeft op 7 juli 2026 een herziening goedgekeurd die een claimtermijn van 9 maanden zou invoeren. Die geldt nog niet en wordt verwacht vanaf 2027. Tot die tijd gelden de nationale termijnen.",
        ],
      },
    ],
    faqs: [
      { q: "Hoeveel compensatie krijg ik bij een vertraagde vlucht?", a: "€250 voor vluchten tot 1.500 km, €400 voor vluchten van 1.500 tot 3.500 km en €600 voor langere vluchten, per passagier. Je moet dan wel 3 uur of meer te laat op je eindbestemming zijn aangekomen en de oorzaak mag geen buitengewone omstandigheid zijn." },
      { q: "Kan de ILT ervoor zorgen dat ik mijn geld krijg?", a: "Nee. De ILT-Luchtvaartautoriteit behandelt geen individuele verzoeken om compensatie en geeft geen oordeel over jouw klacht. Een melding helpt de ILT wel bij haar toezicht, en ze kan maatschappijen een boete geven. Om een maatschappij te laten betalen moet je naar de rechter." },
      { q: "Heb ik een advocaat nodig om naar de kantonrechter te gaan?", a: "Nee. Bij de kantonrechter, die zaken onder €25.000 behandelt, mag je zelf procederen. Je betaalt wel griffierecht. Voor een particulier was dat in 2026 €93 bij een vordering tot en met €500." },
      { q: "Hoe lang heb ik om mijn vertraagde vlucht te claimen?", a: "Nederlandse rechters passen een termijn van 2 jaar toe (artikel 8:1835 BW), te rekenen vanaf de dag na de aankomst. Het is een vervaltermijn: een brief aan de maatschappij houdt hem niet tegen. Begin dus binnen 2 jaar een procedure als de maatschappij niet betaalt." },
      { q: "Telt een vertraging van 3 uur bij vertrek?", a: "Niet per se. Het gaat om je aankomsttijd op de eindbestemming, gemeten op het moment dat de eerste deur van het vliegtuig opengaat. Een vlucht die 3 uur te laat vertrekt maar tijd inhaalt, levert geen compensatie op." },
      { q: "Krijg ik compensatie als mijn vlucht met een Britse maatschappij naar Amsterdam vertraagd was?", a: "Dat hangt af van waar je vertrok. Vanaf een vliegveld in de EU ben je gedekt, met welke maatschappij ook. Kwam je van buiten de EU, bijvoorbeeld uit Londen of New York, met een Britse maatschappij, dan geldt de Europese verordening niet." },
    ],
  },

  extraordinary: {
    title: "Buitengewone omstandigheden vlucht: wat telt wel en niet",
    metaDescription: "Claim afgewezen door buitengewone omstandigheden? Welke oorzaken rechters accepteren, zoals zwaar weer, en welke niet, zoals technische storingen.",
    h1: "Buitengewone omstandigheden bij een vlucht: wat telt wel en wat niet",
    lead: "Wijst een maatschappij je claim voor vertraging of annulering af, dan staat er bijna altijd ‘buitengewone omstandigheden’ in de brief. Juridisch is dat begrip smal: het gaat om een gebeurtenis die niet bij het normale werk van een maatschappij hoort en waar die geen controle over had. Ook dan moet de maatschappij laten zien dat ze alle redelijke maatregelen nam. Veel van wat in afwijzingen ‘buitengewoon’ heet, valt er volgens de rechter juist niet onder, zoals technische storingen, personeelstekort en stakingen van eigen personeel.",
    sections: [
      {
        id: "de-toets",
        h2: "De toets die rechters gebruiken",
        paras: [
          "Volgens artikel 5, lid 3 van Verordening 261/2004 hoeft een maatschappij geen compensatie te betalen als de annulering kwam door buitengewone omstandigheden die ook met alle redelijke maatregelen niet te voorkomen waren. Het Europese Hof van Justitie past datzelfde verweer toe op vertragingen van 3 uur of meer.",
          "In de zaak TAP Portugal (C-74/19) splitste het Hof dit op in twee voorwaarden. De gebeurtenis mag door haar aard of oorsprong niet inherent zijn aan de normale bedrijfsvoering van de maatschappij, en ze moet buiten haar werkelijke controle liggen. Aan allebei moet zijn voldaan. Daarnaast moet de maatschappij aantonen dat ze deed wat redelijkerwijs kon om de vertraging te voorkomen of te beperken, bijvoorbeeld door je op een andere vlucht te zetten.",
        ],
      },
      {
        id: "meestal-wel",
        h2: "Meestal wel buitengewone omstandigheden",
        paras: [
          "Ook bij deze oorzaken moet de maatschappij laten zien dat ze redelijke maatregelen nam. Liep de vertraging verder op dan de gebeurtenis zelf verklaart, dan kan een deel ervan toch voor rekening van de maatschappij komen.",
        ],
        list: [
          "Weer dat zo slecht is dat vliegen niet veilig kan.",
          "Beperkingen door de luchtverkeersleiding en stakingen van luchtverkeersleiders.",
          "Sluiting van een luchthaven.",
          "Veiligheidsdreigingen en politieke onrust.",
          "Een vogel die tegen het toestel vliegt (Pešková, C-315/15).",
          "Rommel op de startbaan die het toestel beschadigt (Germanwings, C-501/17).",
          "Een passagier die zich zo misdraagt dat het toestel moet uitwijken (TAP Portugal, C-74/19).",
        ],
      },
      {
        id: "meestal-niet",
        h2: "Meestal geen buitengewone omstandigheden",
        paras: [
          "Deze oorzaken horen volgens het Hof bij het normale werk van een maatschappij. Dan moet ze gewoon betalen.",
        ],
        list: [
          "Technische storingen, ook als die bij onderhoud worden ontdekt of onverwacht optreden (Wallentin-Hermann, C-549/07; van der Lans, C-257/14).",
          "Stakingen van eigen piloten of cabinepersoneel (Krüsemann, C-195/17; Airhelp tegen SAS, C-28/20).",
          "Personeelstekort en ziekte van de bemanning, zelfs het plotselinge overlijden van een copiloot (TAP Portugal, C-156/22).",
          "Overboeking.",
          "Vertraging die doorwerkt uit een eerdere vlucht, als die eerdere vlucht om een gewone reden te laat was.",
        ],
      },
      {
        id: "bewijs",
        h2: "De maatschappij moet het bewijzen",
        paras: [
          "Niet jij hoeft aan te tonen dat er geen buitengewone omstandigheid was. De maatschappij moet bewijzen wat er gebeurde en waarom ze het niet kon voorkomen. Een e-mail met ‘operationele redenen’ of ‘buitengewone omstandigheden’ bewijst op zichzelf niets.",
          "Krijg je zo'n afwijzing, vraag dan schriftelijk welke gebeurtenis precies de oorzaak was, op welke vlucht, en welke maatregelen de maatschappij nam. Vraag ook om stukken, zoals weerrapporten of berichten van de luchtverkeersleiding. Blijft de maatschappij vaag, dan is dat een reden om door te zetten.",
        ],
      },
      {
        id: "verzorging",
        h2: "Verzorging krijg je hoe dan ook",
        paras: [
          "Ook bij echte buitengewone omstandigheden moet de maatschappij je verzorgen: eten en drinken, twee telefoontjes of e-mails, en zo nodig een hotel met vervoer. Bij een annulering mag je kiezen tussen je geld terug of een andere vlucht. Alleen de vaste compensatie van €250, €400 of €600 vervalt.",
        ],
      },
      {
        id: "termijn",
        h2: "Hoe lang heb je om te claimen?",
        paras: [
          "De termijn komt uit het nationale recht, niet uit de verordening (Moré tegen KLM, C-139/11). Nederlandse rechters passen artikel 8:1835 BW toe: 2 jaar na de dag van aankomst vervalt je vordering. Een brief aan de maatschappij houdt die termijn niet tegen. Blijft de maatschappij zich op buitengewone omstandigheden beroepen, start dan op tijd een procedure bij de kantonrechter.",
        ],
      },
    ],
    faqs: [
      { q: "Wat zijn buitengewone omstandigheden bij een vlucht?", a: "Gebeurtenissen die niet bij het normale werk van een maatschappij horen en waar die geen controle over heeft. Denk aan zwaar weer, beperkingen en stakingen bij de luchtverkeersleiding, een gesloten luchthaven, veiligheidsdreigingen, een vogel in de motor, rommel op de startbaan of een passagier die zich misdraagt. De maatschappij moet ook laten zien dat ze alle redelijke maatregelen nam." },
      { q: "Is een technische storing een buitengewone omstandigheid?", a: "Meestal niet. Het Hof van Justitie oordeelde in Wallentin-Hermann (C-549/07) en van der Lans (C-257/14) dat technische problemen, ook onverwachte defecten aan onderdelen, bij het normale werk van een maatschappij horen. Schade van buitenaf, zoals door een vogel, kan anders zijn." },
      { q: "Telt een staking als buitengewone omstandigheid?", a: "Dat hangt af van wie er staakt. Een staking van luchtverkeersleiders valt er meestal wel onder. Een staking van de eigen piloten of het eigen cabinepersoneel meestal niet (Krüsemann, C-195/17; Airhelp tegen SAS, C-28/20)." },
      { q: "Wie moet bewijzen dat er buitengewone omstandigheden waren?", a: "De maatschappij. Zij moet aantonen wat er gebeurde, dat het buiten haar controle lag en dat ze alle redelijke maatregelen nam. Een algemene zin in een afwijzing is daarvoor niet genoeg." },
      { q: "Krijg ik bij buitengewone omstandigheden nog iets?", a: "Ja. Je houdt recht op verzorging, zoals eten, drinken en zo nodig een hotel. Bij een annulering mag je kiezen tussen je geld terug of een andere vlucht. Alleen de vaste compensatie vervalt." },
    ],
  },

  letter: {
    title: "Voorbeeldbrief vertraging vlucht: gratis claimbrief EU261",
    metaDescription: "Gratis voorbeeldbrief om compensatie te claimen bij vertraging of annulering van je vlucht. Vul hem in, stuur hem zelf op en houd 100% van het bedrag.",
    h1: "Voorbeeldbrief bij vertraging of annulering van je vlucht",
    lead: "Met deze voorbeeldbrief claim je zelf compensatie bij de maatschappij, zonder claimbureau. Vul de gegevens tussen [HAKEN] in, haal weg wat niet past en stuur de brief op. De brief noemt de artikelen 5, 6 en 7 van Verordening 261/2004 en geeft de maatschappij een termijn om te betalen.",
    sections: [
      {
        id: "invullen",
        h2: "Zo vul je de brief in",
        paras: [
          "Zoek eerst uit welk bedrag bij je vlucht hoort: €250, €400 of €600 per persoon, afhankelijk van de afstand. Reisde je met meer mensen op één boeking, zet dan alle namen in de brief en tel de bedragen op. Houd dit bij de hand:",
        ],
        list: [
          "Je boekingsbevestiging en instapkaarten, of een foto ervan.",
          "Het vluchtnummer, de datum en je geplande en werkelijke aankomsttijd.",
          "Wat de maatschappij je vertelde over de oorzaak, als je dat weet.",
          "Bonnetjes van eten, drinken of een hotel die je zelf betaalde.",
        ],
      },
      {
        id: "versturen",
        h2: "Zo verstuur je hem",
        paras: [
          "Gebruik het claimformulier op de site van de maatschappij als dat er is, en plak de brief in het tekstveld of voeg hem als bijlage toe. Is er geen formulier, stuur de brief dan per e-mail naar de klantenservice of per aangetekende post. Bewaar een kopie en het bewijs dat je hem verstuurde.",
          "Volgens de ILT moet de maatschappij binnen 2 maanden reageren. De 14 dagen in de brief zijn jouw betaaltermijn. Betaalt de maatschappij daarna niet, dan is ze in verzuim.",
        ],
      },
      {
        id: "afgewezen",
        h2: "Wat als de maatschappij weigert?",
        paras: [
          "Schrijft de maatschappij dat er buitengewone omstandigheden waren, vraag dan om de precieze oorzaak en bewijs. Het is aan haar om dat aan te tonen. Technische storingen en personeelstekort tellen meestal niet.",
          "Kom je er niet uit, dan kun je een melding doen bij de ILT-Luchtvaartautoriteit. Die beoordeelt jouw claim niet, maar gebruikt meldingen voor haar toezicht. Om de maatschappij te laten betalen ga je naar de kantonrechter. Daar heb je geen advocaat nodig voor zaken onder €25.000. Bij een maatschappij uit een ander EU-land kan ook de Europese procedure voor geringe vorderingen, voor bedragen tot €5.000.",
        ],
      },
      {
        id: "termijn",
        h2: "Let op de termijn van 2 jaar",
        paras: [
          "Nederlandse rechters passen artikel 8:1835 BW toe: je vordering vervalt 2 jaar na de dag van aankomst. Deze brief houdt die termijn niet tegen. Betaalt de maatschappij niet, begin dan binnen 2 jaar na je vlucht een procedure bij de rechter.",
        ],
      },
    ],
    faqs: [
      { q: "Moet ik een aangetekende brief sturen?", a: "Dat hoeft niet. Een claimformulier of e-mail is ook goed, zolang je kunt aantonen dat en wanneer je de claim verstuurde. Bewaar daarom altijd een kopie en een bevestiging." },
      { q: "Welke termijn geef ik de maatschappij?", a: "In de brief staat 14 dagen om te betalen. Dat is een gebruikelijke termijn voor een ingebrekestelling. Volgens de ILT moet een maatschappij binnen 2 maanden op een klacht reageren." },
      { q: "Kan ik voor mijn hele gezin één brief sturen?", a: "Ja, als jullie op dezelfde boeking reisden. Zet alle namen in de brief. De compensatie geldt per persoon, dus ook kinderen met een eigen ticket tellen mee." },
      { q: "Moet ik naast compensatie ook mijn onkosten noemen?", a: "Ja, als je zelf eten, drinken of een hotel betaalde omdat de maatschappij je niet verzorgde. Noem het bedrag en stuur de bonnetjes mee. Dat staat los van de vaste compensatie." },
    ],
    template:
      "[Je naam]\n[Je adres]\n[Postcode en woonplaats]\n[E-mailadres] · [Telefoonnummer]\n\n[Naam luchtvaartmaatschappij]\nAfdeling klantenservice / claims\n[Adres of e-mailadres]\n\n[Plaats], [datum]\n\nBetreft: claim compensatie vlucht [VLUCHTNUMMER] van [DATUM], boekingsnummer [BOEKINGSNUMMER]\n\nGeachte heer, mevrouw,\n\nOp [DATUM] had ik een bevestigde boeking voor vlucht [VLUCHTNUMMER] van [VERTREKLUCHTHAVEN] naar [AANKOMSTLUCHTHAVEN], boekingsnummer [BOEKINGSNUMMER]. Ik was op tijd aanwezig voor het inchecken.\n\n[Kies wat van toepassing is:]\n[De vlucht kwam met een vertraging van [AANTAL] uur aan op mijn eindbestemming [EINDBESTEMMING]. De geplande aankomsttijd was [TIJD], de werkelijke aankomsttijd [TIJD].]\n[De vlucht werd geannuleerd. Dit hoorde ik op [DATUM], minder dan 14 dagen voor vertrek.]\n\nOp grond van de artikelen 5, 6 en 7 van Verordening (EG) nr. 261/2004, zoals uitgelegd door het Hof van Justitie van de Europese Unie in onder meer Sturgeon (C-402/07 en C-432/07), heb ik recht op een compensatie van [€250 / €400 / €600] per passagier. Deze vlucht valt in de afstandscategorie [tot 1.500 km / 1.500 tot 3.500 km / meer dan 3.500 km].\n\nVoor zover mij bekend is de [vertraging / annulering] niet veroorzaakt door buitengewone omstandigheden in de zin van artikel 5, lid 3 van de verordening. Bent u van mening dat dat wel zo was, dan verzoek ik u mij de precieze oorzaak te noemen, met bewijsstukken, en te laten zien welke redelijke maatregelen u hebt genomen.\n\n[Als je zelf kosten maakte:] Daarnaast heb ik zelf kosten gemaakt voor [eten en drinken / hotel / vervoer] van in totaal [BEDRAG], omdat u mij niet de verzorging bood die artikel 9 van de verordening voorschrijft. De bonnetjes stuur ik mee.\n\nDeze claim geldt voor de volgende passagiers op dezelfde boeking: [NAMEN].\n\nIk verzoek u het totaalbedrag van [TOTAALBEDRAG] binnen 14 dagen na dagtekening van deze brief over te maken op rekeningnummer [IBAN] ten name van [NAAM], onder vermelding van [BOEKINGSNUMMER]. Betaalt u niet binnen deze termijn, dan bent u zonder nadere ingebrekestelling in verzuim en zal ik verdere stappen nemen, zoals een melding bij de ILT-Luchtvaartautoriteit en het voorleggen van mijn vordering aan de rechter. De wettelijke rente en eventuele kosten breng ik dan ook bij u in rekening.\n\nMet vriendelijke groet,\n\n[Je naam]\n\nBijlagen: boekingsbevestiging, instapkaart(en)[, bonnetjes]",
  },

  sources: [
    { label: "Verordening (EG) nr. 261/2004 (EUR-Lex)", url: "https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32004R0261" },
    { label: "ILT: Rechten bij vertraging of annulering vlucht", url: "https://www.ilent.nl/onderwerpen/luchtvaart/passagiers-en-omwonenden-luchtvaart/vertraging-annulering-vlucht" },
    { label: "ILT: Passagiersrechten luchtvaart", url: "https://www.ilent.nl/onderwerpen/luchtvaart/passagiers-en-omwonenden-luchtvaart/passagiersrechten" },
    { label: "ILT: Melding klacht naleving passagiersrechten luchtvaart", url: "https://e-loket.ilent.nl/formulier/nl-nl/defaultenvironment/MLu_005.aspx" },
    { label: "Rijksoverheid: Moet ik een advocaat nemen voor mijn rechtszaak?", url: "https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/rechtspraak-en-geschiloplossing/ben-ik-verplicht-een-advocaat-te-nemen-voor-mijn-rechtszaak-en-wat-kost-een-advocaat" },
    { label: "Staatscourant 2025, 39855: griffierechten 2026", url: "https://zoek.officielebekendmakingen.nl/stcrt-2025-39855.html" },
    { label: "Rechtbank Noord-Holland, ECLI:NL:RBNHO:2022:714 (vervaltermijn artikel 8:1835 BW)", url: "https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:RBNHO:2022:714" },
    { label: "Rechtbank Noord-Holland, ECLI:NL:RBNHO:2024:10724 (vervaltermijn artikel 8:1835 BW)", url: "https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:RBNHO:2024:10724" },
    { label: "Hof van Justitie, Rehder (C-204/08): bevoegde rechter", url: "https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:62008CJ0204" },
    { label: "Hof van Justitie, Moré tegen KLM (C-139/11): termijn naar nationaal recht", url: "https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:62011CJ0139" },
    { label: "Your Europe: Europese procedure voor geringe vorderingen", url: "https://europa.eu/youreurope/citizens/consumers/consumers-dispute-resolution/formal-legal-actions/index_nl.htm" },
    { label: "Consumentenbond: Klacht over vliegmaatschappij", url: "https://www.consumentenbond.nl/juridisch-advies/vliegen-vluchtvertraging/klacht-over-vliegmaatschappij" },
    { label: "Consumentenbond (2012): Geschillencommissie Luchtvaart opgeheven", url: "https://www.consumentenbond.nl/nieuws/2012/luchtvaartmaatschappijen-torpederen-passagiersrechten" },
  ],
};
