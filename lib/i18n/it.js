// Italian market file (it-IT). Shape: lib/i18n/SCHEMA.md. Validate: node scripts/check-market.mjs it
// Italy-specific facts verified 26 Dec 2026 against the sources listed at the bottom (ENAC, ART, e-Justice, Cassazione 4427/2024).
export default {
  lang: "it",
  hreflang: "it-IT",
  country: "Italy",
  slugs: { extraordinary: "circostanze-eccezionali", letter: "lettera-reclamo" },
  ui: {
    onThisPage: "In questa pagina",
    writtenBy: "A cura di",
    lastUpdated: "Ultimo aggiornamento",
    amountsChecked: "Importi verificati il",
    generalInfo: "Queste sono informazioni di carattere generale sui diritti dei passeggeri, non una consulenza legale. Per un caso specifico rivolgiti a un avvocato o a un'associazione dei consumatori.",
    checkTitle: "Quanto ti spetta per il tuo volo?",
    checkText: "Il calcolatore dettagliato è in inglese: inserisci aeroporti, data e ritardo e ti dice quale importo si applica e cosa fare dopo.",
    checkButton: "Verifica il tuo volo",
    letterLink: "Modello gratuito di lettera di reclamo",
    extraordinaryLink: "Circostanze eccezionali: cosa conta davvero",
    englishVersion: "English version",
    sources: "Fonti",
    faqTitle: "Domande frequenti",
    copyLetter: "Copia la lettera",
  },

  pillar: {
    title: "Risarcimento ritardo volo: fino a 600 euro con il Reg. 261",
    metaDescription:
      "Volo in ritardo di 3 ore o cancellato? Col Regolamento 261/2004 ti spettano 250, 400 o 600 euro. Come chiedere il rimborso da solo, senza agenzie.",
    h1: "Risarcimento per ritardo del volo: i tuoi diritti con il Regolamento (CE) 261/2004",
    lead:
      "Se il tuo volo è arrivato con 3 ore o più di ritardo, è stato cancellato all'ultimo momento o ti hanno negato l'imbarco, la compagnia aerea può doverti una compensazione fissa di 250, 400 o 600 euro. L'importo dipende dalla distanza, non dal prezzo del biglietto. Puoi chiederla da solo, gratis, e tenerti l'intera somma. Qui trovi regole, importi e passi da seguire in Italia, dal reclamo alla compagnia fino alla conciliazione e al giudice di pace.",
    sections: [
      {
        id: "voli-coperti",
        h2: "Quali voli sono coperti",
        paras: [
          "Contano l'aeroporto di partenza e la compagnia che opera il volo. La tua nazionalità e il paese in cui vivi non c'entrano.",
          "Dopo la Brexit le compagnie britanniche sono compagnie extra UE ai fini del Regolamento 261. Un volo British Airways da New York a Roma, quindi, non è coperto, mentre lo stesso volo operato da ITA Airways sì. I voli in partenza dal Regno Unito rientrano invece nella versione britannica della norma (UK261).",
        ],
        table: {
          head: ["Tratta", "Compagnia", "Regolamento 261"],
          rows: [
            ["Partenza da un aeroporto dell'UE (più Islanda, Norvegia e Svizzera)", "Qualsiasi compagnia", "Coperto"],
            ["Arrivo nell'UE da un paese extra UE", "Compagnia dell'UE", "Coperto"],
            ["Arrivo nell'UE da un paese extra UE", "Compagnia extra UE (comprese quelle britanniche)", "Non coperto"],
            ["Partenza dal Regno Unito", "Qualsiasi compagnia", "Si applica UK261"],
          ],
        },
      },
      {
        id: "importi",
        h2: "Quanto ti spetta: gli importi",
        paras: [
          "La compensazione è fissa e si calcola sulla distanza in linea d'aria tra l'aeroporto di partenza e la destinazione finale. Quanto hai pagato il biglietto non conta.",
          "Per orientarti: Roma-Parigi rientra nella prima fascia, Milano-Tenerife nella seconda, Roma-New York nella terza. L'importo vale per ogni passeggero, bambini compresi, ma non per chi ha viaggiato gratis.",
        ],
        table: {
          head: ["Distanza del volo", "Compensazione", "Si dimezza se..."],
          rows: [
            ["Fino a 1.500 km", "250 euro", "125 euro se ti hanno spostato su un altro volo e sei arrivato con meno di 2 ore di ritardo"],
            ["Da 1.500 a 3.500 km, e tutti i voli interni all'UE oltre 1.500 km", "400 euro", "200 euro se ti hanno spostato su un altro volo e sei arrivato con meno di 3 ore di ritardo"],
            ["Oltre 3.500 km", "600 euro", "300 euro se ti hanno spostato su un altro volo e sei arrivato con meno di 4 ore di ritardo, o se il ritardo era tra 3 e 4 ore"],
          ],
        },
      },
      {
        id: "ritardo",
        h2: "Quando un ritardo dà diritto alla compensazione",
        paras: [
          "Ti spetta la compensazione se sei arrivato alla destinazione finale con 3 ore o più di ritardo. Lo ha stabilito la Corte di giustizia dell'UE nella sentenza Sturgeon (C-402/07 e C-432/07), che equipara i ritardi lunghi alle cancellazioni. Conta però come si misura il ritardo:",
        ],
        list: [
          "Conta l'orario di arrivo. Un volo partito con 3 ore di ritardo che recupera tempo in volo non dà diritto a nulla.",
          "Conta l'apertura delle porte. Sei arrivato quando si apre almeno una porta dell'aereo, non quando le ruote toccano la pista (Germanwings contro Henning, C-452/13). L'attesa in piazzola può farti superare le 3 ore.",
          "Conta la destinazione finale. Con una coincidenza nella stessa prenotazione, il ritardo si misura alla fine del viaggio (Folkerts, C-11/11).",
        ],
      },
      {
        id: "cancellazione",
        h2: "Volo cancellato: conta il preavviso",
        paras: [
          "In caso di cancellazione, quello che ti spetta dipende da quando sei stato avvisato e dal volo alternativo che ti hanno proposto.",
          "Qualunque sia il preavviso, puoi scegliere tra il rimborso completo del biglietto e un volo alternativo. La compagnia non può costringerti ad accettare un voucher.",
        ],
        table: {
          head: ["Quando sei stato avvisato", "Compensazione dovuta, salvo che il nuovo volo..."],
          rows: [
            ["14 giorni o più prima della partenza", "Nessuna compensazione, qualunque sia il nuovo volo"],
            ["Da 7 a 13 giorni prima", "Parta al massimo 2 ore prima e arrivi meno di 4 ore dopo l'orario previsto"],
            ["Meno di 7 giorni prima", "Parta al massimo 1 ora prima e arrivi meno di 2 ore dopo l'orario previsto"],
          ],
        },
      },
      {
        id: "assistenza",
        h2: "Pasti, hotel e rimborso durante l'attesa",
        paras: [
          "L'assistenza ti spetta anche quando la causa era fuori dal controllo della compagnia, per esempio una tempesta. È un diritto separato dalla compensazione. Scatta dopo 2 ore di ritardo per i voli fino a 1.500 km, dopo 3 ore per quelli tra 1.500 e 3.500 km e dopo 4 ore per quelli oltre 3.500 km.",
          "Se la compagnia non ti dà niente, compra il necessario, conserva gli scontrini e chiedi il rimborso. Un pasto normale e un hotel di livello medio te li rimborsano, il ristorante più caro del terminal no.",
        ],
        list: [
          "Pasti e bevande in proporzione all'attesa, di solito con buoni.",
          "Due telefonate o due email.",
          "Hotel e trasferimento, se devi passare la notte.",
          "Rimborso del biglietto se il ritardo arriva a 5 ore e decidi di non partire, più un volo di ritorno al punto di partenza se sei a metà viaggio.",
        ],
      },
      {
        id: "eccezioni",
        h2: "Quando la compagnia non deve pagare",
        paras: [
          "La compagnia può rifiutare la compensazione, ma non l'assistenza, se il ritardo o la cancellazione dipendono da circostanze eccezionali che non si potevano evitare con tutte le misure ragionevoli. Ci rientrano il maltempo serio, gli scioperi dei controllori di volo e la chiusura dell'aeroporto. Di regola non ci rientrano i guasti tecnici, gli scioperi del personale della compagnia e la mancanza di equipaggio. Spetta alla compagnia dimostrarlo.",
        ],
      },
      {
        id: "come-chiedere",
        h2: "Come chiedere il risarcimento in Italia, passo per passo",
        paras: [
          "Non ti serve un'agenzia. Fare da solo è gratis e la compensazione resta tutta tua. Le agenzie di solito trattengono dal 25 al 35% IVA inclusa, fino al 50% se si va in tribunale. Possono avere senso se non vuoi occuparti delle pratiche o se la compagnia continua a dire no.",
        ],
        list: [
          "1. Scrivi alla compagnia aerea. Usa il suo modulo online o la nostra lettera di reclamo, cita il Regolamento (CE) 261/2004 e indica numero del volo, data e ritardo all'arrivo. Conserva la prova dell'invio.",
          "2. Se non risponde o rifiuta, chiedi la conciliazione all'Autorità di regolazione dei trasporti (ART) sulla piattaforma ConciliaWeb. Puoi farlo se la compagnia non ti ha risposto entro 30 giorni o se la risposta non ti soddisfa, ed entro un anno dal reclamo. È gratuita, si accede con SPID o CIE (chi non risiede in Italia si registra) e non serve un avvocato. Di solito si chiude in circa 30 giorni.",
          "3. In parallelo puoi segnalare il caso a ENAC, l'organismo che in Italia vigila sull'applicazione del Regolamento 261. Il reclamo è gratuito e si presenta solo con il modulo online, dopo esserti registrato, se la compagnia non risponde entro sei settimane o se la risposta non ti convince. ENAC può sanzionare la compagnia, ma non ottiene il pagamento per te.",
          "4. Se la conciliazione non va a buon fine, puoi rivolgerti al giudice di pace, competente per le cause fino a 10.000 euro. Per cause fino a 1.100 euro puoi stare in giudizio da solo, senza avvocato. Per le controversie elencate dall'ART il tentativo di conciliazione è obbligatorio prima di andare dal giudice.",
          "5. Per i casi transfrontalieri fino a 5.000 euro c'è anche il procedimento europeo per le controversie di modesta entità, che si svolge per iscritto e non richiede un avvocato.",
        ],
      },
      {
        id: "quale-giudice",
        h2: "Davanti a quale giudice",
        paras: [
          "Secondo la Corte di giustizia (Rehder, C-204/08), puoi scegliere se agire davanti al giudice del luogo di partenza o di quello di arrivo del volo. Se sei partito da un aeroporto italiano o sei atterrato in Italia, di regola puoi quindi rivolgerti a un giudice italiano.",
        ],
      },
      {
        id: "termini",
        h2: "Entro quanto tempo puoi chiedere",
        paras: [
          "Il Regolamento non fissa un termine: lo stabilisce il diritto nazionale (Moré contro KLM, C-139/11). In Italia la questione è stata a lungo discussa. Con l'ordinanza n. 4427 del 20 febbraio 2024 la Cassazione ha chiarito che alla compensazione del Regolamento 261 non si applica il termine di due anni della Convenzione di Montreal, perché si tratta di un istituto autonomo: valgono le regole nazionali sulla prescrizione.",
          "Nei tribunali, però, il contrasto non è del tutto chiuso, e ENAC segnala che alcune compagnie non accettano reclami presentati oltre 6 mesi dal disservizio. Per prudenza scrivi alla compagnia entro 6 mesi dal volo. ENAC indica comunque che il reclamo può essere presentato entro due anni dalla data del volo.",
          "Il 7 luglio 2026 il Parlamento europeo ha approvato una riforma che introdurrebbe un termine di 9 mesi per presentare la richiesta. Non è ancora in vigore e si prevede che si applichi dal 2027: fino ad allora valgono i termini nazionali.",
        ],
      },
    ],
    faqs: [
      {
        q: "Quanto mi spetta per un volo in ritardo di 3 ore?",
        a: "Dipende dalla distanza: 250 euro fino a 1.500 km, 400 euro tra 1.500 e 3.500 km, 600 euro oltre i 3.500 km. Sui voli oltre 3.500 km, con un ritardo tra 3 e 4 ore l'importo si dimezza a 300 euro. Il ritardo si misura all'arrivo, quando si aprono le porte.",
      },
      {
        q: "La compagnia può darmi un voucher invece dei soldi?",
        a: "Solo se sei d'accordo e lo firmi. La compensazione si paga in denaro, per esempio con bonifico. Un voucher puoi rifiutarlo.",
      },
      {
        q: "ENAC mi fa avere il risarcimento?",
        a: "No. ENAC verifica le violazioni del Regolamento 261 e può sanzionare la compagnia, ma non recupera la compensazione per te. Per ottenere il pagamento servono la conciliazione ART su ConciliaWeb o, se non basta, il giudice di pace.",
      },
      {
        q: "Serve un avvocato per andare dal giudice di pace?",
        a: "Per cause fino a 1.100 euro puoi stare in giudizio da solo. La richiesta di un singolo passeggero, al massimo 600 euro, resta sotto questa soglia. Se riunisci più passeggeri e superi i 1.100 euro serve un avvocato, salvo che il giudice ti autorizzi a stare in giudizio da solo.",
      },
      {
        q: "Il volo è partito dall'Italia con una compagnia straniera. Sono coperto?",
        a: "Sì. Tutti i voli in partenza da un aeroporto dell'UE sono coperti, qualunque sia la compagnia, anche extra UE o britannica.",
      },
    ],
  },

  extraordinary: {
    title: "Circostanze eccezionali volo: cosa conta e cosa no",
    metaDescription:
      "La compagnia nega il risarcimento per circostanze eccezionali? Quali cause accettano i giudici, come il maltempo, e quali no, come i guasti tecnici.",
    h1: "Circostanze eccezionali nel trasporto aereo: cosa conta e cosa no",
    lead:
      "Quando una compagnia respinge una richiesta per ritardo o cancellazione, il motivo indicato è quasi sempre lo stesso: circostanze eccezionali. Per la legge l'espressione ha un significato ristretto: un evento che non fa parte della normale attività di una compagnia aerea e che sfugge al suo controllo. Anche in quel caso la compagnia deve dimostrare di aver preso tutte le misure ragionevoli. Molte delle cause citate nelle lettere di rifiuto i giudici le hanno già escluse, come i guasti tecnici, la mancanza di equipaggio e gli scioperi del personale della compagnia.",
    sections: [
      {
        id: "criterio",
        h2: "Il criterio che applicano i giudici",
        paras: [
          "L'articolo 5, paragrafo 3, del Regolamento 261/2004 esonera la compagnia dalla compensazione fissa se la cancellazione è dovuta a circostanze eccezionali che non si sarebbero potute evitare anche adottando tutte le misure del caso. La Corte di giustizia applica la stessa regola ai ritardi di 3 ore o più.",
          "Nella sentenza TAP Portugal (C-74/19) la Corte ha diviso il criterio in due parti. L'evento, per natura o origine, non deve essere inerente al normale esercizio dell'attività della compagnia, e deve sfuggire al suo effettivo controllo. Servono entrambe le condizioni. In più la compagnia deve dimostrare di aver fatto quanto ragionevolmente possibile per evitare il ritardo o ridurlo, per esempio spostandoti su un altro volo.",
          "La prova spetta alla compagnia. Una email che parla genericamente di motivi operativi o di circostanze eccezionali non prova nulla. Se contesti, la compagnia deve spiegare cosa è successo e perché non si poteva evitare.",
        ],
      },
      {
        id: "accettate",
        h2: "Di solito considerate circostanze eccezionali",
        paras: [
          "Anche in questi casi la compagnia deve dimostrare di aver preso misure ragionevoli. Se il ritardo è durato più di quanto l'evento giustifichi, una parte può essere imputata alla compagnia.",
        ],
        list: [
          "Maltempo tale da rendere il volo non sicuro.",
          "Restrizioni del controllo del traffico aereo e scioperi dei controllori di volo.",
          "Chiusura dell'aeroporto.",
          "Allarmi per la sicurezza e disordini politici.",
          "Impatto con un volatile (Pešková, C-315/15).",
          "Detriti sulla pista che danneggiano l'aereo (Germanwings, C-501/17).",
          "Un passeggero molesto che costringe a dirottare il volo (TAP Portugal, C-74/19).",
        ],
      },
      {
        id: "non-accettate",
        h2: "Di solito non considerate circostanze eccezionali",
        paras: [
          "In questi casi la compensazione resta di regola dovuta, se sei arrivato con almeno 3 ore di ritardo o se il volo è stato cancellato con poco preavviso.",
        ],
        list: [
          "Guasti tecnici emersi durante la manutenzione o comparsi all'improvviso (Wallentin-Hermann, C-549/07; van der Lans, C-257/14).",
          "Scioperi di piloti o assistenti di volo della compagnia, sia spontanei sia proclamati dai sindacati (Krüsemann, C-195/17; Airhelp contro SAS, C-28/20).",
          "Mancanza o malattia dell'equipaggio, perfino la morte improvvisa di un copilota (TAP Portugal, C-156/22).",
          "Overbooking.",
          "Ritardi a catena causati da un volo precedente arrivato tardi per un motivo ordinario.",
        ],
      },
      {
        id: "cosa-fare",
        h2: "Cosa fare se la compagnia invoca le circostanze eccezionali",
        paras: [
          "Chiedi per iscritto la causa precisa e le prove, per esempio bollettini meteo, comunicazioni del controllo del traffico aereo o registro tecnico dell'aereo. Molti rifiuti si basano su cause che i giudici hanno già escluso.",
          "Se pensi che la compagnia abbia torto, puoi chiedere la conciliazione gratuita all'Autorità di regolazione dei trasporti su ConciliaWeb e segnalare il caso a ENAC. Se non basta, puoi rivolgerti al giudice di pace.",
          "L'assistenza (pasti, comunicazioni, hotel) ti spetta comunque, anche quando la circostanza eccezionale c'è davvero.",
        ],
      },
    ],
    faqs: [
      {
        q: "Cosa sono le circostanze eccezionali per un volo in ritardo?",
        a: "Eventi estranei alla normale attività di una compagnia aerea e fuori dal suo controllo: maltempo serio, restrizioni e scioperi del controllo del traffico aereo, chiusura dell'aeroporto, rischi per la sicurezza, impatti con volatili, detriti sulla pista e passeggeri molesti. La compagnia deve anche dimostrare di aver preso tutte le misure ragionevoli per limitare il ritardo.",
      },
      {
        q: "Un guasto tecnico è una circostanza eccezionale?",
        a: "Di regola no. Nelle sentenze Wallentin-Hermann (C-549/07) e van der Lans (C-257/14) la Corte di giustizia ha stabilito che i problemi tecnici, compresi i guasti improvvisi di un componente, fanno parte della normale attività di una compagnia aerea. Un difetto di fabbricazione nascosto segnalato dal costruttore, o un danno esterno come l'impatto con un volatile, possono essere casi diversi.",
      },
      {
        q: "Lo sciopero del personale della compagnia esclude il risarcimento?",
        a: "Di solito no. La Corte ha considerato parte della normale attività sia lo sciopero spontaneo (Krüsemann, C-195/17) sia lo sciopero sindacale legittimo del personale della compagnia (Airhelp contro SAS, C-28/20). Diverso è lo sciopero dei controllori di volo, che di norma conta come circostanza eccezionale.",
      },
      {
        q: "La compagnia ha risposto circostanze eccezionali. Devo rinunciare?",
        a: "Non ancora. Chiedi per iscritto la causa specifica e le prove, perché l'onere della prova è della compagnia. Se la risposta non ti convince, prova la conciliazione ART su ConciliaWeb.",
      },
    ],
  },

  letter: {
    title: "Lettera reclamo compagnia aerea: modello gratuito",
    metaDescription:
      "Modello gratuito di lettera di reclamo alla compagnia aerea per ritardo o cancellazione, con gli artt. 5, 6 e 7 del Reg. 261/2004. Come inviarla.",
    h1: "Lettera di reclamo alla compagnia aerea: modello gratuito",
    lead:
      "Chiedere la compensazione direttamente alla compagnia è gratis e l'intera somma resta a te. Copia il modello qui sotto, completa le parti tra [PARENTESI QUADRE] e invialo alla compagnia. Prima verifica l'importo che ti spetta, che dipende dalla distanza e dal ritardo all'arrivo.",
    sections: [
      {
        id: "come-usarla",
        h2: "Come usare il modello",
        paras: [
          "Sostituisci ogni [SEGNAPOSTO] con i tuoi dati e cancella le alternative che non ti riguardano. Allega la carta d'imbarco o la conferma di prenotazione e conserva una copia di tutto.",
        ],
        list: [
          "Verifica l'importo: 250, 400 o 600 euro a seconda della distanza, dimezzato in alcuni casi.",
          "Indica il ritardo all'arrivo alla destinazione finale o, per una cancellazione, quando sei stato avvisato.",
          "Fissa un termine di pagamento, per esempio 14 giorni.",
          "Se nella stessa prenotazione c'erano altri passeggeri, elencali tutti: la compensazione spetta a ciascuno.",
        ],
      },
      {
        id: "come-inviarla",
        h2: "Come inviarla",
        paras: [
          "Il modo più semplice è il modulo reclami sul sito della compagnia: incolla il testo e salva la ricevuta o uno screenshot dell'invio. Se vuoi una prova certa della ricezione, usa la PEC, se la compagnia ne ha una, oppure la raccomandata con ricevuta di ritorno all'indirizzo della sede o del servizio clienti.",
          "Scrivi alla compagnia che ha emesso il biglietto, anche se hai prenotato tramite un sito di viaggi. Se il volo faceva parte di un pacchetto, rivolgiti al tour operator. Per prudenza invia il reclamo entro 6 mesi dal volo, perché ENAC segnala che alcune compagnie non accettano reclami più tardivi.",
        ],
      },
      {
        id: "se-rifiuta",
        h2: "Se la compagnia rifiuta o non risponde",
        paras: [
          "Dopo 30 giorni senza risposta, o se la risposta non ti soddisfa, puoi chiedere la conciliazione gratuita all'Autorità di regolazione dei trasporti sulla piattaforma ConciliaWeb, entro un anno dal reclamo. Per le controversie elencate dall'ART è un passaggio obbligatorio prima di andare dal giudice.",
          "Puoi anche presentare un reclamo a ENAC con il modulo online se la compagnia non risponde entro sei settimane: ENAC può sanzionarla, ma non ti fa avere il pagamento. Se la conciliazione fallisce, resta il giudice di pace, dove per cause fino a 1.100 euro puoi stare in giudizio da solo.",
          "Se la compagnia invoca circostanze eccezionali, chiedi la causa precisa e le prove. Molti rifiuti si basano su cause, come guasti tecnici o mancanza di equipaggio, che i giudici hanno già escluso.",
        ],
      },
    ],
    faqs: [
      {
        q: "Devo mandare la lettera per raccomandata?",
        a: "Non è obbligatorio. Va bene anche il modulo online della compagnia, purché tu conservi la prova dell'invio. PEC e raccomandata con ricevuta di ritorno servono se vuoi una prova certa della data di ricezione.",
      },
      {
        q: "Entro quanto tempo deve rispondere la compagnia?",
        a: "Il Regolamento non fissa un termine, ma nella lettera puoi indicarne uno, per esempio 14 giorni. Dopo 30 giorni senza risposta puoi già avviare la conciliazione ART, e dopo sei settimane puoi rivolgerti anche a ENAC.",
      },
      {
        q: "Posso chiedere anche il rimborso di pasti e hotel?",
        a: "Sì. Se la compagnia non ti ha dato assistenza, puoi chiedere il rimborso delle spese ragionevoli per pasti, comunicazioni, hotel e trasferimenti, allegando le ricevute. È una voce separata dalla compensazione fissa.",
      },
      {
        q: "Serve un avvocato per scrivere il reclamo?",
        a: "No. Il reclamo alla compagnia, la conciliazione ART e il reclamo a ENAC li puoi fare da solo, e sono gratuiti.",
      },
    ],
    template:
      "[NOME E COGNOME]\n[INDIRIZZO]\n[EMAIL] · [TELEFONO]\n\n[LUOGO], [DATA]\n\nSpett.le [NOME DELLA COMPAGNIA AEREA]\nServizio Clienti / Ufficio Reclami\n[INDIRIZZO, PEC O EMAIL DEL SERVIZIO RECLAMI]\n\nOggetto: Richiesta di compensazione pecuniaria ai sensi del Regolamento (CE) n. 261/2004, volo [NUMERO DEL VOLO] del [DATA DEL VOLO]\n\nGentili Signori,\n\nero passeggero con prenotazione confermata sul volo [NUMERO DEL VOLO] da [AEROPORTO DI PARTENZA] a [AEROPORTO DI ARRIVO] del [DATA DEL VOLO], codice di prenotazione [CODICE PRENOTAZIONE]. Nella stessa prenotazione viaggiavano con me: [NOMI DEGLI ALTRI PASSEGGERI, OPPURE CANCELLARE].\n\nIl volo [è arrivato a destinazione con un ritardo di [NUMERO] ore / è stato cancellato e ne sono stato informato solo [NUMERO] giorni prima della partenza / mi è stato negato l'imbarco contro la mia volontà].\n\nAi sensi degli articoli 5, 6 e 7 del Regolamento (CE) n. 261/2004, come interpretati dalla Corte di giustizia dell'Unione europea (sentenza Sturgeon, cause C-402/07 e C-432/07), ho diritto a una compensazione pecuniaria di [250 / 400 / 600] euro per passeggero, per un totale di [IMPORTO TOTALE] euro. Tale compensazione è distinta da qualsiasi rimborso o volo alternativo.\n\nPer quanto mi risulta, il disservizio non è dovuto a circostanze eccezionali ai sensi dell'articolo 5, paragrafo 3, del Regolamento. Qualora riteniate il contrario, vi chiedo di indicarmi per iscritto la causa specifica e di fornirmi la relativa documentazione, poiché l'onere della prova grava sul vettore.\n\n[FACOLTATIVO: Chiedo inoltre il rimborso delle spese sostenute per pasti, comunicazioni, albergo e trasferimenti, pari a [IMPORTO] euro, come da ricevute allegate, non avendo ricevuto l'assistenza prevista dall'articolo 9 del Regolamento.]\n\nVi chiedo di versare l'importo di [IMPORTO TOTALE] euro entro 14 giorni dal ricevimento della presente, mediante bonifico sul conto intestato a [INTESTATARIO], IBAN [IBAN].\n\nIn mancanza di un riscontro soddisfacente entro tale termine, mi riservo di avviare la procedura di conciliazione presso l'Autorità di regolazione dei trasporti tramite la piattaforma ConciliaWeb, di presentare reclamo all'ENAC e, se necessario, di agire in giudizio per la tutela dei miei diritti.\n\nDistinti saluti,\n\n[NOME E COGNOME]\n\nAllegati: carta d'imbarco o conferma di prenotazione, [RICEVUTE DELLE SPESE, SE PRESENTI].",
  },

  sources: [
    { label: "Regolamento (CE) n. 261/2004, testo italiano (EUR-Lex)", url: "https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32004R0261" },
    { label: "ENAC: a chi deve essere inviato il reclamo (negato imbarco, cancellazione, ritardo)", url: "https://www.enac.gov.it/passeggeri/diritti-dei-passeggeri/modalita-di-reclamo-per-negato-imbarco-cancellazione-ritardo/" },
    { label: "Autorità di regolazione dei trasporti: Servizio conciliazioni e ConciliaWeb", url: "https://autorita-trasporti.it/servizio-conciliazioni-art" },
    { label: "MIMIT: Servizio conciliazioni ART (requisiti, tempi, accesso)", url: "https://www.mimit.gov.it/it/sceglilalternativa/strumenti/servizio-conciliazioni-art" },
    { label: "Delibera ART n. 21/2023, Allegato A (procedure di conciliazione)", url: "https://www.fi.camcom.gov.it/sites/default/files/uploads/Regolazione_del_mercato/CONCILIAZIONE/All.-A-delibera%20ART-n.-21_2023_signed.pdf" },
    { label: "Portale europeo della giustizia: controversie di modesta entità in Italia (giudice di pace, art. 82 c.p.c.)", url: "https://e-justice.europa.eu/topics/money-monetary-claims/small-claims/it_it" },
    { label: "Regolamento (CE) n. 861/2007, procedimento europeo per le controversie di modesta entità (EUR-Lex)", url: "https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:02007R0861-20170714" },
    { label: "Corte di cassazione, sez. III, ordinanza 20 febbraio 2024 n. 4427, con nota (Diritto dei trasporti)", url: "https://www.dirittodeitrasporti.it/app/uploads/2025/04/16_Fogliani-_GIUR.pdf" },
    { label: "Corte di giustizia UE, Rehder, C-204/08", url: "https://curia.europa.eu/juris/liste.jsf?num=C-204/08" },
    { label: "Corte di giustizia UE, Moré contro KLM, C-139/11 (sintesi EUR-Lex)", url: "https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=CELEX:62011CJ0139_SUM" },
  ],
};
