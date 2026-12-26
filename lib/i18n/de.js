// German market file (de-DE). Schema: lib/i18n/SCHEMA.md. Validate: node scripts/check-market.mjs de
export default {
  lang: "de",
  hreflang: "de-DE",
  country: "Germany",
  slugs: {
    extraordinary: "aussergewoehnliche-umstaende",
    letter: "musterbrief-entschaedigung",
  },
  ui: {
    onThisPage: "Auf dieser Seite",
    writtenBy: "Geschrieben von",
    lastUpdated: "Zuletzt aktualisiert",
    amountsChecked: "Beträge geprüft anhand der Verordnung (EG) 261/2004",
    generalInfo: "Allgemeine Information, keine Rechtsberatung.",
    checkTitle: "Wie viel steht Ihnen zu?",
    checkText: "Unser ausführlicher Rechner prüft Strecke, Verspätung und Fluggesellschaft und zeigt, welcher Betrag für Sie in Frage kommt. Den Rechner gibt es bisher nur auf Englisch.",
    checkButton: "Zum Rechner (Englisch)",
    letterLink: "Kostenloser Musterbrief für Ihre Forderung",
    extraordinaryLink: "Was als außergewöhnlicher Umstand gilt",
    englishVersion: "Englische Version",
    sources: "Quellen",
    faqTitle: "Häufige Fragen",
    copyLetter: "Brief kopieren",
  },

  pillar: {
    title: "Entschädigung Flugverspätung: Ihre EU-Fluggastrechte",
    metaDescription:
      "Entschädigung bei Flugverspätung und Annullierung: 250, 400 oder 600 Euro nach EU-Verordnung 261/2004. So fordern Sie Ihr Geld in Deutschland selbst ein.",
    h1: "Entschädigung bei Flugverspätung: Ihre Fluggastrechte in der EU",
    lead:
      "Kommt Ihr Flug drei Stunden oder mehr zu spät an oder fällt er kurzfristig aus, stehen Ihnen nach der EU-Fluggastrechteverordnung 250, 400 oder 600 Euro zu. Entscheidend ist die Flugstrecke, nicht der Ticketpreis. Hier lesen Sie, wann Sie Anspruch haben und wie Sie ihn in Deutschland ohne Fluggastrechte-Portal durchsetzen.",
    sections: [
      {
        id: "geltungsbereich",
        h2: "Welche Flüge fallen unter die Verordnung?",
        paras: [
          "Es kommt darauf an, wo der Flug startet und welche Fluggesellschaft ihn tatsächlich durchführt. Ihre Staatsangehörigkeit und Ihr Wohnort spielen keine Rolle.",
        ],
        table: {
          head: ["Strecke", "Fluggesellschaft", "Gilt die EU-Verordnung?"],
          rows: [
            ["Abflug von einem Flughafen in der EU (sowie Island, Norwegen, Schweiz)", "Jede Fluggesellschaft", "Ja"],
            ["Ankunft in der EU aus einem Land außerhalb der EU", "Fluggesellschaft aus der EU", "Ja"],
            ["Ankunft in der EU aus einem Land außerhalb der EU", "Fluggesellschaft von außerhalb der EU (auch britische)", "Nein"],
            ["Abflug aus Großbritannien", "Jede Fluggesellschaft", "Nein, dafür gilt die britische Fassung UK261"],
          ],
        },
        list: [
          "Seit dem Brexit zählen britische Fluggesellschaften als Airlines von außerhalb der EU. Ein British-Airways-Flug von New York nach Frankfurt fällt deshalb unter keine der beiden Regelungen, derselbe Flug mit Lufthansa dagegen unter die EU-Verordnung.",
        ],
      },
      {
        id: "hoehe",
        h2: "Wie hoch ist die Entschädigung?",
        paras: [
          "Die Höhe hängt allein von der Entfernung ab, gemessen in Luftlinie vom Abflughafen bis zu Ihrem Endziel. Was das Ticket gekostet hat, ist egal.",
        ],
        table: {
          head: ["Flugstrecke", "Entschädigung", "Halbiert, wenn ..."],
          rows: [
            ["Bis 1.500 km", "250 Euro", "125 Euro, wenn Sie umgebucht wurden und weniger als 2 Stunden zu spät ankamen"],
            ["1.500 bis 3.500 km", "400 Euro", "200 Euro, wenn Sie umgebucht wurden und weniger als 3 Stunden zu spät ankamen"],
            ["Über 3.500 km", "600 Euro", "300 Euro, wenn Sie umgebucht wurden und weniger als 4 Stunden zu spät ankamen oder der Flug 3 bis 4 Stunden Verspätung hatte"],
          ],
        },
        list: [
          "Zur Orientierung: Hamburg nach München liegt in der ersten Stufe, Frankfurt nach Teneriffa oder Athen in der zweiten, Frankfurt nach New York oder Dubai in der dritten.",
          "Der Anspruch gilt pro Person, auch für Kinder. Wer kostenlos mitgeflogen ist, geht leer aus.",
        ],
      },
      {
        id: "verspaetung",
        h2: "Ab wann zählt eine Verspätung?",
        paras: [
          "Sie haben Anspruch auf Entschädigung, wenn Sie Ihr Endziel mit drei Stunden Verspätung oder mehr erreichen. Das hat der Europäische Gerichtshof im Fall Sturgeon (C-402/07 und C-432/07) entschieden: Große Verspätungen sind wie Annullierungen zu behandeln. Dabei kommt es darauf an, wie man misst:",
        ],
        list: [
          "Es zählt die Ankunft. Startet ein Flug drei Stunden zu spät und holt in der Luft Zeit auf, reicht das nicht.",
          "Angekommen sind Sie erst, wenn mindestens eine Flugzeugtür geöffnet wird, nicht schon beim Aufsetzen (Germanwings gegen Henning, C-452/13). Die Minuten auf der Parkposition können also den Ausschlag geben.",
          "Bei Umsteigeverbindungen auf einer Buchung zählt die Verspätung am Endziel (Folkerts, C-11/11). Verpassen Sie wegen einer kleinen Verspätung auf der ersten Etappe den Anschluss, kann trotzdem ein Anspruch entstehen.",
        ],
      },
      {
        id: "annullierung",
        h2: "Annullierung: Was die Vorwarnzeit bedeutet",
        paras: [
          "Wird Ihr Flug gestrichen, hängt der Anspruch davon ab, wann Sie davon erfahren haben und welchen Ersatzflug man Ihnen angeboten hat.",
        ],
        table: {
          head: ["Wann Sie informiert wurden", "Entschädigung fällig, außer der Ersatzflug ..."],
          rows: [
            ["14 Tage oder mehr vor Abflug", "Keine Entschädigung, unabhängig vom Ersatzflug"],
            ["7 bis 13 Tage vorher", "startet höchstens 2 Stunden früher und kommt weniger als 4 Stunden später an als geplant"],
            ["Weniger als 7 Tage vorher", "startet höchstens 1 Stunde früher und kommt weniger als 2 Stunden später an als geplant"],
          ],
        },
        list: [
          "Egal wie früh Sie Bescheid bekommen: Sie können zwischen der vollen Erstattung des Ticketpreises und einem Ersatzflug wählen. Mit einem Gutschein müssen Sie sich nicht abspeisen lassen.",
        ],
      },
      {
        id: "betreuung",
        h2: "Verpflegung, Hotel und Erstattung während der Wartezeit",
        paras: [
          "Diese Betreuungsleistungen stehen Ihnen auch dann zu, wenn die Airline nichts für die Verspätung kann, etwa bei einem Unwetter. Betreuung und Entschädigung sind zwei getrennte Ansprüche.",
          "Kümmert sich die Airline nicht, kaufen Sie das Nötige in vernünftigem Rahmen selbst, heben die Belege auf und fordern das Geld später zurück. Eine normale Mahlzeit und ein ordentliches Hotel werden erstattet, das teuerste Restaurant im Terminal eher nicht.",
        ],
        table: {
          head: ["Flugstrecke", "Betreuung ab einer Verspätung von"],
          rows: [
            ["Bis 1.500 km", "2 Stunden"],
            ["1.500 bis 3.500 km", "3 Stunden"],
            ["Über 3.500 km", "4 Stunden"],
          ],
        },
        list: [
          "Essen und Getränke in angemessenem Verhältnis zur Wartezeit, meist als Gutschein",
          "Zwei Telefonate oder E-Mails",
          "Ein Hotel samt Transfer, wenn Sie über Nacht festsitzen",
          "Ab 5 Stunden Verspätung die Erstattung des Tickets, wenn Sie nicht mehr fliegen möchten, und bei Bedarf ein Rückflug zum Ausgangsort",
        ],
      },
      {
        id: "ausnahmen",
        h2: "Wann die Airline nicht zahlen muss",
        paras: [
          "Die Fluggesellschaft darf die Entschädigung verweigern, nicht aber die Betreuung, wenn die Störung auf außergewöhnliche Umstände zurückgeht, die sich auch mit allen zumutbaren Maßnahmen nicht hätten vermeiden lassen. Das trifft seltener zu, als viele Ablehnungsschreiben nahelegen. Technische Defekte, Personalmangel und Streiks des eigenen Personals gehören in der Regel nicht dazu. Beweisen muss das die Airline, nicht Sie.",
        ],
      },
      {
        id: "durchsetzen",
        h2: "So fordern Sie die Entschädigung in Deutschland selbst ein",
        paras: [
          "Sie brauchen kein Fluggastrechte-Portal. Wer selbst fordert, zahlt nichts und behält den vollen Betrag. So gehen Sie Schritt für Schritt vor:",
        ],
        table: {
          head: ["Schritt", "Was Sie tun"],
          rows: [
            ["1. Fluggesellschaft anschreiben", "Fordern Sie die Entschädigung schriftlich und berufen Sie sich auf die Verordnung (EG) 261/2004. Nennen Sie Flugnummer, Datum, Buchungsnummer und die tatsächliche Ankunftszeit und setzen Sie eine Frist, zum Beispiel 14 Tage. Viele Airlines haben dafür ein Online-Formular."],
            ["2. Schlichtung beantragen", "Lehnt die Airline ab oder meldet sie sich nicht, können Sie eine Schlichtungsstelle einschalten. Ist die Airline Mitglied der Schlichtungsstelle Reise & Verkehr (früher söp), ist diese zuständig, für alle übrigen Airlines die Schlichtungsstelle Luftverkehr beim Bundesamt für Justiz. Für Fluggäste ist die Schlichtung in der Regel kostenlos. Beim Bundesamt für Justiz müssen Sie Ihre Forderung zuvor bei der Airline gestellt und zwei Monate gewartet haben, es sei denn, die Airline hat schon früher abgelehnt."],
            ["3. Beschwerde beim Luftfahrt-Bundesamt", "Das Luftfahrt-Bundesamt (LBA) ist die nationale Beschwerde- und Durchsetzungsstelle. Es geht Verstößen gegen die Verordnung nach und kann Bußgelder gegen Airlines verhängen. Ihre Entschädigung treibt es aber nicht für Sie ein. Geht es Ihnen nur ums Geld, sind Schlichtung oder Gericht der richtige Weg."],
            ["4. Klage beim Amtsgericht", "Seit dem 1. Januar 2026 sind die Amtsgerichte für Streitigkeiten bis 10.000 Euro zuständig, vorher lag die Grenze bei 5.000 Euro. Einen Anwalt brauchen Sie dort nicht. Bei Flügen innerhalb der EU dürfen Sie wählen, ob Sie am Gericht des Abflug- oder des Ankunftsorts klagen (Rehder, C-204/08). Die Gerichtskosten müssen Sie vorstrecken, am Ende trägt sie in der Regel, wer verliert."],
            ["5. Europäisches Verfahren für geringfügige Forderungen", "Für grenzüberschreitende Fälle bis 5.000 Euro gibt es das Europäische Verfahren für geringfügige Forderungen. Es läuft in der Regel schriftlich, eine Reise zu einem Gericht im Ausland ist also nicht nötig."],
          ],
        },
        list: [
          "Ein Fluggastrechte-Portal lohnt sich vor allem, wenn Sie sich den Schriftverkehr sparen möchten oder die Airline hartnäckig ablehnt. Die Portale behalten meist 25 bis 35 Prozent inklusive Mehrwertsteuer ein, mit Gerichtsverfahren bis zu 50 Prozent.",
        ],
      },
      {
        id: "verjaehrung",
        h2: "Wie lange Sie Zeit haben",
        paras: [
          "Die Verordnung selbst nennt keine Frist, es gilt das Recht des Landes, in dem Sie klagen. In Deutschland ist das die regelmäßige Verjährung von drei Jahren (§ 195 BGB). Sie beginnt erst am Ende des Jahres, in dem der Anspruch entstanden ist (§ 199 BGB). Für einen verspäteten Flug im März 2024 läuft die Frist also bis zum 31. Dezember 2027.",
          "Das Europäische Parlament hat am 7. Juli 2026 einer Reform zugestimmt, die eine Frist von neun Monaten für Forderungen einführen würde. Sie ist noch nicht in Kraft und wird frühestens ab 2027 erwartet. Bis dahin gelten die nationalen Fristen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Wie viel Entschädigung bekomme ich bei einer Flugverspätung?",
        a: "Ab drei Stunden Verspätung am Endziel gibt es 250 Euro für Flüge bis 1.500 km, 400 Euro für 1.500 bis 3.500 km und 600 Euro für längere Strecken. Auf der Langstrecke halbiert sich der Betrag bei 3 bis 4 Stunden Verspätung auf 300 Euro.",
      },
      {
        q: "Gilt die Verordnung auch für Billigflieger und Airlines von außerhalb der EU?",
        a: "Bei Abflug in der EU gilt sie für jede Fluggesellschaft, also auch für Billigflieger und Airlines aus Drittstaaten. Bei Flügen in die EU hinein gilt sie nur, wenn eine Airline aus der EU den Flug durchführt. Britische Airlines zählen seit dem Brexit nicht dazu.",
      },
      {
        q: "Kostet die Schlichtung etwas?",
        a: "Für Fluggäste ist die Schlichtung in der Regel kostenlos, die Kosten trägt die Airline. Das gilt für die Schlichtungsstelle Reise & Verkehr ebenso wie für die Schlichtungsstelle Luftverkehr beim Bundesamt für Justiz.",
      },
      {
        q: "Hilft mir das Luftfahrt-Bundesamt, mein Geld zu bekommen?",
        a: "Nein. Das LBA kann Verstöße mit Bußgeldern ahnden, setzt aber keine zivilrechtlichen Ansprüche einzelner Fluggäste durch. Für die Entschädigung wenden Sie sich an eine Schlichtungsstelle oder an das Amtsgericht.",
      },
      {
        q: "Bis wann muss ich meine Entschädigung fordern?",
        a: "In Deutschland verjährt der Anspruch nach drei Jahren, gerechnet ab dem Ende des Jahres, in dem der Flug stattfand. Eine EU-Reform mit einer Frist von neun Monaten hat das Parlament zwar gebilligt, sie gilt aber noch nicht.",
      },
    ],
  },

  extraordinary: {
    title: "Außergewöhnliche Umstände beim Flug: was wirklich zählt",
    metaDescription:
      "Airline lehnt wegen außergewöhnlicher Umstände ab? Welche Gründe der EuGH gelten lässt, etwa Vogelschlag, und welche nicht, etwa technische Defekte.",
    h1: "Außergewöhnliche Umstände: Wann die Airline wirklich nicht zahlen muss",
    lead:
      "Lehnt eine Fluggesellschaft Ihre Entschädigung ab, steht als Begründung fast immer „außergewöhnliche Umstände“. Rechtlich ist der Begriff eng gefasst: Gemeint sind Ereignisse, die nicht zum normalen Flugbetrieb gehören und die die Airline nicht beherrschen kann. Vieles, was in Ablehnungsschreiben so heißt, haben Gerichte längst anders bewertet, darunter technische Defekte, Personalmangel und Streiks des eigenen Personals.",
    sections: [
      {
        id: "pruefung",
        h2: "Der Maßstab der Gerichte",
        paras: [
          "Nach Artikel 5 Absatz 3 der Verordnung (EG) 261/2004 muss die Airline keine Entschädigung zahlen, wenn die Annullierung auf außergewöhnliche Umstände zurückgeht, die sich auch mit allen zumutbaren Maßnahmen nicht hätten vermeiden lassen. Der Europäische Gerichtshof wendet diese Ausnahme genauso auf Verspätungen von drei Stunden und mehr an.",
          "Im Urteil TAP Portugal (C-74/19) hat der Gerichtshof die Prüfung in zwei Teile zerlegt. Das Ereignis darf seiner Natur oder Ursache nach nicht zur normalen Tätigkeit der Airline gehören, und es muss außerhalb ihrer tatsächlichen Kontrolle liegen. Beides muss zutreffen. Außerdem muss die Airline zeigen, dass sie alles Zumutbare getan hat, um die Verspätung zu vermeiden oder kurz zu halten, zum Beispiel durch eine Umbuchung auf einen anderen Flug.",
        ],
      },
      {
        id: "meist-anerkannt",
        h2: "Was meist als außergewöhnlich gilt",
        paras: [
          "In diesen Fällen gibt es in der Regel keine Entschädigung. Die Airline muss trotzdem belegen, dass sie zumutbare Maßnahmen ergriffen hat. Dauert die Verspätung länger, als das Ereignis erklärt, kann ein Teil davon auf ihr Konto gehen.",
        ],
        list: [
          "Wetter, bei dem sicheres Fliegen nicht möglich ist",
          "Beschränkungen der Flugsicherung und Fluglotsenstreiks",
          "Schließung eines Flughafens",
          "Sicherheitsrisiken und politische Unruhen",
          "Vogelschlag (Pešková, C-315/15)",
          "Fremdkörper auf der Startbahn, die das Flugzeug beschädigen (Germanwings, C-501/17)",
          "Ein randalierender Fluggast, der eine Zwischenlandung erzwingt (TAP Portugal, C-74/19)",
        ],
      },
      {
        id: "meist-nicht",
        h2: "Was meist nicht als außergewöhnlich gilt",
        paras: [
          "Diese Gründe gehören nach der Rechtsprechung zum gewöhnlichen Betrieb einer Fluggesellschaft. Die Entschädigung bleibt dann in aller Regel fällig.",
        ],
        list: [
          "Technische Defekte, ob bei der Wartung entdeckt oder unerwartet aufgetreten (Wallentin-Hermann, C-549/07; van der Lans, C-257/14)",
          "Streiks der eigenen Piloten oder Flugbegleiter, auch wilde Streiks (Krüsemann, C-195/17; Airhelp gegen SAS, C-28/20)",
          "Personalmangel und erkrankte Crew, sogar der plötzliche Tod eines Kopiloten (TAP Portugal, C-156/22)",
          "Überbuchung",
          "Folgeverspätungen eines früheren Flugs, der aus einem gewöhnlichen Grund zu spät war",
        ],
      },
      {
        id: "beweislast",
        h2: "Die Beweislast liegt bei der Airline",
        paras: [
          "Nicht Sie müssen beweisen, dass kein außergewöhnlicher Umstand vorlag. Die Airline muss darlegen, was genau passiert ist und warum sie es nicht verhindern konnte. Ein pauschaler Hinweis auf „schlechtes Wetter“ oder „betriebliche Gründe“ reicht dafür nicht.",
          "Bitten Sie die Airline, den konkreten Grund schriftlich zu nennen und zu belegen. Sind zur selben Zeit andere Maschinen vom selben Flughafen gestartet, spricht das gegen einen wetterbedingten Ausfall. Schreiben Sie auf, was Ihnen am Gate oder an Bord gesagt wurde.",
        ],
      },
      {
        id: "betreuung",
        h2: "Betreuung und Erstattung bleiben bestehen",
        paras: [
          "Auch bei außergewöhnlichen Umständen muss die Airline Sie während der Wartezeit versorgen, mit Essen, Getränken und bei Bedarf einem Hotel. Wird der Flug gestrichen, haben Sie weiterhin die Wahl zwischen Erstattung und Ersatzflug. Nur die pauschale Entschädigung entfällt.",
        ],
      },
      {
        id: "naechste-schritte",
        h2: "Wenn Sie die Ablehnung nicht überzeugt",
        paras: [
          "Halten Sie die Begründung für falsch, können Sie kostenlos eine Schlichtung beantragen: bei der Schlichtungsstelle Reise & Verkehr, wenn die Airline dort Mitglied ist, sonst bei der Schlichtungsstelle Luftverkehr beim Bundesamt für Justiz. Als letzter Schritt bleibt die Klage beim Amtsgericht. In Deutschland haben Sie dafür drei Jahre Zeit, gerechnet ab dem Ende des Jahres, in dem der Flug stattfand.",
        ],
      },
    ],
    faqs: [
      {
        q: "Was zählt bei einer Flugverspätung als außergewöhnlicher Umstand?",
        a: "Ereignisse, die nicht zum normalen Flugbetrieb gehören und die die Airline nicht beherrschen kann: schweres Unwetter, Einschränkungen und Streiks der Flugsicherung, Flughafenschließungen, Sicherheitsrisiken, Vogelschlag, Fremdkörper auf der Startbahn und randalierende Fluggäste. Die Airline muss außerdem zeigen, dass sie alles Zumutbare getan hat.",
      },
      {
        q: "Ist ein technischer Defekt ein außergewöhnlicher Umstand?",
        a: "In der Regel nicht. Der Europäische Gerichtshof hat in Wallentin-Hermann (C-549/07) und van der Lans (C-257/14) entschieden, dass technische Probleme, auch unerwartet ausfallende Bauteile, zum normalen Betrieb gehören. Anders kann es bei einem verborgenen Konstruktionsfehler sein, den der Hersteller gemeldet hat, oder bei Schäden von außen wie einem Vogelschlag.",
      },
      {
        q: "Zählt ein Streik als außergewöhnlicher Umstand?",
        a: "Das hängt davon ab, wer streikt. Ein Streik des eigenen Personals gehört zum normalen Betrieb der Airline (Krüsemann, C-195/17; Airhelp gegen SAS, C-28/20). Ein Fluglotsenstreik liegt dagegen außerhalb ihrer Kontrolle und gilt meist als außergewöhnlich.",
      },
      {
        q: "Die Airline beruft sich auf außergewöhnliche Umstände. Soll ich aufgeben?",
        a: "Noch nicht. Verlangen Sie den konkreten Grund schriftlich. Die Airline trägt die Beweislast, und viele Ablehnungen stützen sich auf Gründe, die Gerichte schon verworfen haben. Danach können Sie kostenlos eine Schlichtung beantragen.",
      },
    ],
  },

  letter: {
    title: "Musterbrief Flugverspätung: Entschädigung selbst fordern",
    metaDescription:
      "Kostenloser Musterbrief zur Entschädigung bei Flugverspätung oder Annullierung nach Art. 7 VO (EG) 261/2004. Ausfüllen, senden, vollen Betrag behalten.",
    h1: "Musterbrief für Ihre Entschädigung bei Flugverspätung oder Annullierung",
    lead:
      "Mit diesem Schreiben fordern Sie die Entschädigung direkt bei der Fluggesellschaft an, ohne Portal und ohne Provision. Kopieren Sie den Text, ersetzen Sie alle Angaben in eckigen Klammern und schicken Sie den Brief an den Kundendienst der Airline.",
    sections: [
      {
        id: "ausfuellen",
        h2: "So füllen Sie den Brief aus",
        paras: [
          "Prüfen Sie zuerst, welcher Betrag Ihnen zusteht: 250 Euro bis 1.500 km, 400 Euro bis 3.500 km, 600 Euro darüber. Maßgeblich ist die Luftlinie bis zu Ihrem Endziel.",
        ],
        list: [
          "Ersetzen Sie jede Angabe in eckigen Klammern und löschen Sie die Variante, die nicht auf Sie zutrifft.",
          "Reisen mehrere Personen auf einer Buchung, nennen Sie alle Namen. Der Anspruch gilt pro Person.",
          "Legen Sie Bordkarten und Buchungsbestätigung als Kopie bei, nie die Originale.",
        ],
      },
      {
        id: "versand",
        h2: "So schicken Sie den Brief ab",
        paras: [
          "Viele Airlines möchten, dass Sie ihr Online-Formular nutzen. Fügen Sie den Text dann dort ein oder laden Sie ihn als PDF hoch. Gibt es kein Formular, schicken Sie den Brief per E-Mail an die Kundenbetreuung oder per Einschreiben an die Postanschrift.",
          "Wichtig ist, dass Sie den Zugang nachweisen können. Heben Sie die Eingangsbestätigung oder den Einlieferungsbeleg auf und notieren Sie sich, wann die Frist abläuft.",
        ],
      },
      {
        id: "ablehnung",
        h2: "Wenn die Airline ablehnt oder schweigt",
        paras: [
          "Viele Fluggesellschaften lehnen zunächst ab, oft mit Verweis auf außergewöhnliche Umstände. Damit ist die Sache nicht erledigt.",
        ],
        list: [
          "Schlichtung: Ist die Airline Mitglied der Schlichtungsstelle Reise & Verkehr (früher söp), wenden Sie sich dorthin. Andernfalls ist die Schlichtungsstelle Luftverkehr beim Bundesamt für Justiz zuständig. Für Fluggäste ist die Schlichtung in der Regel kostenlos. Beim Bundesamt für Justiz gilt eine Wartefrist von zwei Monaten nach Ihrer Forderung, es sei denn, die Airline hat vorher abgelehnt.",
          "Luftfahrt-Bundesamt: Dort können Sie Verstöße melden. Das LBA kann Bußgelder verhängen, treibt Ihre Entschädigung aber nicht ein.",
          "Amtsgericht: Für Forderungen bis 10.000 Euro ist das Amtsgericht zuständig, ein Anwalt ist dort nicht vorgeschrieben. Bei Flügen innerhalb der EU können Sie am Abflug- oder am Ankunftsort klagen.",
          "Ein Fluggastrechte-Portal kann den Fall übernehmen, behält aber meist 25 bis 35 Prozent inklusive Mehrwertsteuer ein, mit Gerichtsverfahren bis zu 50 Prozent.",
        ],
      },
    ],
    faqs: [
      {
        q: "Muss ich den Brief per Einschreiben schicken?",
        a: "Nein, eine E-Mail oder das Online-Formular der Airline genügt. Sie sollten aber nachweisen können, dass Ihre Forderung angekommen ist. Speichern Sie deshalb jede Bestätigung.",
      },
      {
        q: "Welche Frist sollte ich der Airline setzen?",
        a: "Üblich sind 14 Tage. Antwortet die Airline nicht oder lehnt sie ab, können Sie eine Schlichtung beantragen. Beim Bundesamt für Justiz müssen Sie dafür in der Regel zwei Monate ab Ihrer Forderung abwarten.",
      },
      {
        q: "Darf die Airline mir statt Geld einen Gutschein geben?",
        a: "Nur wenn Sie schriftlich zustimmen. Die Verordnung sieht Zahlung in bar, per Überweisung oder per Scheck vor. Einen Gutschein müssen Sie nicht annehmen.",
      },
      {
        q: "Kann ich den Brief auch für eine Annullierung verwenden?",
        a: "Ja. Löschen Sie die Variante zur Verspätung und geben Sie an, wann Sie von der Annullierung erfahren haben und wann Sie mit dem Ersatzflug angekommen sind.",
      },
    ],
    template: [
      "[Vorname Nachname]",
      "[Straße Hausnummer]",
      "[PLZ Ort]",
      "[E-Mail] · [Telefon]",
      "",
      "[Name der Fluggesellschaft]",
      "Kundenbetreuung / Customer Relations",
      "[Anschrift oder E-Mail-Adresse der Fluggesellschaft]",
      "",
      "[Ort], [Datum]",
      "",
      "Ausgleichsleistung nach Art. 7 der Verordnung (EG) Nr. 261/2004",
      "Flug [Flugnummer] am [Flugdatum], Buchungsnummer [Buchungsnummer]",
      "",
      "Sehr geehrte Damen und Herren,",
      "",
      "ich hatte eine bestätigte Buchung für den Flug [Flugnummer] von [Abflughafen] nach [Zielflughafen] am [Flugdatum], Buchungsnummer [Buchungsnummer]. Auf derselben Buchung reisten außerdem: [Namen der Mitreisenden oder „keine weiteren Personen“].",
      "",
      "[VARIANTE VERSPÄTUNG] Der Flug erreichte das Endziel [Zielflughafen] erst um [tatsächliche Ankunftszeit] statt planmäßig um [geplante Ankunftszeit], also mit einer Verspätung von [Anzahl] Stunden. Nach der Rechtsprechung des Europäischen Gerichtshofs (Sturgeon, C-402/07 und C-432/07) steht eine Ankunftsverspätung von drei Stunden oder mehr bei der Ausgleichsleistung einer Annullierung gleich.",
      "",
      "[VARIANTE ANNULLIERUNG] Der Flug wurde annulliert. Darüber wurde ich am [Datum der Mitteilung] informiert, also [Anzahl] Tage vor dem geplanten Abflug. Mit dem Ersatzflug [Flugnummer Ersatzflug] erreichte ich [Zielflughafen] am [Datum] um [Uhrzeit].",
      "",
      "Nach Art. 5 bzw. Art. 6 in Verbindung mit Art. 7 der Verordnung (EG) Nr. 261/2004 steht mir bei einer Entfernung von [Entfernung] km eine Ausgleichsleistung von [250 / 400 / 600] Euro pro Person zu, insgesamt [Gesamtbetrag] Euro. Dieser Anspruch besteht unabhängig von einer Erstattung des Ticketpreises oder einer Umbuchung.",
      "",
      "Nach meinem Kenntnisstand beruhte die Störung nicht auf außergewöhnlichen Umständen im Sinne von Art. 5 Abs. 3 der Verordnung. Sollten Sie das anders sehen, bitte ich Sie, den konkreten Grund zu nennen und mit Unterlagen zu belegen.",
      "",
      "Bitte überweisen Sie [Gesamtbetrag] Euro bis zum [Datum, 14 Tage ab heute] auf folgendes Konto:",
      "",
      "Kontoinhaber: [Name]",
      "IBAN: [IBAN]",
      "BIC: [BIC]",
      "",
      "Einen Gutschein akzeptiere ich nicht. Geht bis zum genannten Datum keine Zahlung ein, werde ich eine Schlichtungsstelle einschalten und behalte mir gerichtliche Schritte vor.",
      "",
      "Mit freundlichen Grüßen",
      "",
      "[Vorname Nachname]",
      "",
      "Anlagen: Kopie der Buchungsbestätigung, Kopie der Bordkarte(n)[, Belege für Auslagen]",
    ].join("\n"),
  },

  sources: [
    { label: "Verordnung (EG) Nr. 261/2004 über Fluggastrechte (EUR-Lex)", url: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32004R0261" },
    { label: "Beschwerde beim Luftfahrt-Bundesamt wegen Fluggastrechten (BayernPortal)", url: "https://www.bayernportal.de/dokumente/leistung/6198423149285" },
    { label: "Bundesministerium für Verkehr: Fluggastrechte, Durchsetzungs- und Schlichtungsstellen", url: "https://www.bmv.de/DE/Themen/Mobilitaet/Luft/Fluggastrechte/fluggastrechte.html" },
    { label: "Schlichtungsstelle Reise & Verkehr e.V. (ehemals söp)", url: "https://www.schlichtung-reise-und-verkehr.de/" },
    { label: "Bundesamt für Justiz: Schlichtungsstelle Luftverkehr", url: "https://www.bundesjustizamt.de/DE/Themen/Verbraucherrechte/Schlichtungsstellen/Luftverkehr/Luftverkehr_node.html" },
    { label: "Bundesamt für Justiz: Voraussetzungen des Schlichtungsverfahrens", url: "https://www.bundesjustizamt.de/DE/Themen/Verbraucherrechte/Schlichtungsstellen/Luftverkehr/Schlichtungsverfahren/Schlichtungsverfahren_node.html" },
    { label: "Europäisches Verbraucherzentrum Deutschland: Schlichtungsstellen für Fernreisen", url: "https://www.evz.de/einkaufen-internet/odr-adr/schlichtungsstellen-deutschland/fernreise-nahverkehr.html" },
    { label: "§ 23 GVG: Zuständigkeit der Amtsgerichte", url: "https://www.gesetze-im-internet.de/gvg/__23.html" },
    { label: "IHK Schwerin: Neue Wertgrenzen im Zivilprozess seit 1. Januar 2026", url: "https://www.ihk.de/schwerin/recht/aktuelles/streitwertgrenz-6934128" },
    { label: "§ 78 ZPO: Anwaltszwang", url: "https://www.gesetze-im-internet.de/zpo/__78.html" },
    { label: "§ 195 BGB: Regelmäßige Verjährungsfrist", url: "https://www.gesetze-im-internet.de/bgb/__195.html" },
    { label: "§ 199 BGB: Beginn der regelmäßigen Verjährungsfrist", url: "https://www.gesetze-im-internet.de/bgb/__199.html" },
    { label: "EuGH, Urteil Rehder, C-204/08 (EUR-Lex)", url: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:62008CJ0204" },
    { label: "Europäisches Justizportal: Verfahren für geringfügige Forderungen", url: "https://e-justice.europa.eu/42/EN/small_claims" },
  ],
};
