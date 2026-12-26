// Market file: France (fr-FR). Shape: lib/i18n/SCHEMA.md. Validate: node scripts/check-market.mjs fr
// France-specific facts checked 26 Dec 2026 against the sources listed at the bottom
// (DGAC, service-public.gouv.fr, justice.fr, INC, Médiation Tourisme et Voyage, e-Justice, CJEU, Cour de cassation).
export default {
  lang: "fr",
  hreflang: "fr-FR",
  country: "France",
  slugs: { extraordinary: "circonstances-extraordinaires", letter: "lettre-reclamation" },

  ui: {
    onThisPage: "Sur cette page",
    writtenBy: "Rédigé par",
    lastUpdated: "Mis à jour le",
    amountsChecked: "Montants vérifiés le",
    generalInfo: "Information générale, pas un conseil juridique. Pour un cas précis, renseignez-vous auprès d'un professionnel du droit ou d'une association de consommateurs.",
    checkTitle: "Combien pouvez-vous obtenir ?",
    checkText: "Notre calculateur détaillé (en anglais) estime le montant pour votre vol à partir de la distance, du retard et du motif invoqué. Gratuit, sans inscription.",
    checkButton: "Vérifier mon vol",
    letterLink: "Modèle de lettre de réclamation gratuit",
    extraordinaryLink: "Circonstances extraordinaires : ce qui compte vraiment",
    englishVersion: "English version",
    sources: "Sources",
    faqTitle: "Questions fréquentes",
    copyLetter: "Copier la lettre",
  },

  pillar: {
    title: "Indemnisation retard avion : vos droits en France",
    metaDescription: "Vol retardé de 3 h ou plus, ou annulé : 250, 400 ou 600 € selon le règlement 261/2004. Montants, délais, médiation obligatoire et recours en France.",
    h1: "Indemnisation retard avion : vos droits en France (règlement CE 261/2004)",
    lead: "Un vol arrivé avec 3 heures de retard ou plus, ou annulé tardivement, peut vous ouvrir droit à une indemnisation forfaitaire de 250, 400 ou 600 € par passager. Le prix du billet n'y change rien : seule la distance compte. Vous pouvez réclamer vous-même, gratuitement, et garder la totalité de la somme. Voici les règles, et la marche à suivre en France depuis la réforme de février 2026.",
    sections: [
      {
        id: "vols-couverts",
        h2: "Quels vols sont couverts ?",
        paras: [
          "Tout dépend de l'aéroport de départ et de la compagnie qui opère réellement le vol. Votre nationalité et votre lieu de résidence n'entrent pas en compte.",
          "Depuis le Brexit, les compagnies britanniques sont des compagnies non européennes au sens du règlement. Un vol British Airways de New York à Paris n'est donc pas couvert, alors que le même trajet sur Air France l'est.",
          "Point propre à la France : pour l'application du règlement, la Nouvelle-Calédonie, la Polynésie française, Saint-Barthélemy et Saint-Pierre-et-Miquelon sont traités comme des pays tiers. Un départ de Papeete ou de Nouméa n'est couvert que si le vol est opéré par une compagnie européenne et arrive dans l'UE.",
        ],
        table: {
          head: ["Trajet", "Compagnie", "Règlement 261/2004"],
          rows: [
            ["Départ d'un aéroport de l'UE, d'Islande, de Norvège ou de Suisse", "Toute compagnie", "Couvert"],
            ["Arrivée dans l'UE depuis un pays tiers", "Compagnie européenne", "Couvert"],
            ["Arrivée dans l'UE depuis un pays tiers", "Compagnie non européenne (britanniques comprises)", "Non couvert"],
            ["Départ du Royaume-Uni", "Toute compagnie", "Relève du UK261, l'équivalent britannique"],
          ],
        },
      },
      {
        id: "montants",
        h2: "Combien pouvez-vous toucher ?",
        paras: [
          "Le montant dépend de la distance à vol d'oiseau entre l'aéroport de départ et votre destination finale. Il est dû par passager, enfants compris. Seuls les passagers qui voyagent gratuitement ou à un tarif réduit non accessible au public en sont exclus ; les billets obtenus avec des miles restent couverts.",
          "Pour vous situer : un Paris-Londres ou un Paris-Nice tombe dans la première tranche, un Paris-Athènes ou un Paris-Marrakech dans la deuxième, un Paris-New York ou un Paris-Dakar dans la troisième. Un vol de plus de 1 500 km qui reste à l'intérieur de l'UE est plafonné à 400 €.",
        ],
        table: {
          head: ["Distance du vol", "Indemnisation", "Réduite de moitié si..."],
          rows: [
            ["Jusqu'à 1 500 km", "250 €", "125 € si vous avez été réacheminé et êtes arrivé avec moins de 2 heures de retard"],
            ["De 1 500 à 3 500 km, et vols de plus de 1 500 km dans l'UE", "400 €", "200 € si vous avez été réacheminé et êtes arrivé avec moins de 3 heures de retard"],
            ["Plus de 3 500 km (hors UE)", "600 €", "300 € si vous avez été réacheminé et êtes arrivé avec moins de 4 heures de retard, ou si le vol avait entre 3 et 4 heures de retard"],
          ],
        },
      },
      {
        id: "retard",
        h2: "Quand un retard donne-t-il droit à indemnisation ?",
        paras: [
          "Il faut être arrivé à destination finale avec au moins 3 heures de retard. Le texte du règlement ne prévoit l'indemnisation qu'en cas d'annulation, mais la Cour de justice de l'UE a jugé dans l'arrêt Sturgeon (C-402/07 et C-432/07) qu'un retard de 3 heures à l'arrivée doit être traité comme une annulation. Trois précisions comptent :",
        ],
        list: [
          "C'est l'heure d'arrivée qui compte. Un vol parti avec 3 heures de retard qui en rattrape une partie en vol ne donne rien.",
          "L'arrivée correspond à l'ouverture d'au moins une porte de l'avion, pas au toucher des roues (Germanwings c. Henning, C-452/13). L'attente au parking peut vous faire passer la barre des 3 heures.",
          "Avec une correspondance réservée en une seule fois, le retard se mesure à la destination finale (Folkerts, C-11/11), même s'il est né sur le premier vol.",
        ],
      },
      {
        id: "annulation",
        h2: "Annulation : tout dépend du préavis",
        paras: [
          "En cas d'annulation, l'indemnisation dépend du moment où vous avez été prévenu et du vol de remplacement proposé.",
          "Quel que soit le préavis, vous pouvez choisir entre le remboursement du billet sous 7 jours et un réacheminement. Un avoir ne peut pas vous être imposé : il faut votre accord écrit.",
        ],
        table: {
          head: ["Vous avez été prévenu", "Indemnisation due, sauf si le vol de remplacement..."],
          rows: [
            ["14 jours ou plus avant le départ", "Pas d'indemnisation, quel que soit le vol proposé"],
            ["Entre 7 et 13 jours avant", "Part au plus 2 heures plus tôt et arrive moins de 4 heures après l'horaire prévu"],
            ["Moins de 7 jours avant", "Part au plus 1 heure plus tôt et arrive moins de 2 heures après l'horaire prévu"],
          ],
        },
      },
      {
        id: "assistance",
        h2: "Repas, hôtel, remboursement : le droit à la prise en charge",
        paras: [
          "Ce droit est distinct de l'indemnisation et s'applique même quand le retard est dû à une cause extérieure à la compagnie, un orage par exemple. Il démarre selon la distance du vol : après 2 heures de retard jusqu'à 1 500 km, après 3 heures entre 1 500 et 3 500 km (et pour les vols de plus de 1 500 km dans l'UE), après 4 heures au-delà.",
          "Si la compagnie ne vous donne rien, payez ce qui est raisonnable, gardez les tickets et demandez le remboursement. Un repas correct et un hôtel normal passent ; le restaurant le plus cher du terminal, beaucoup moins.",
        ],
        list: [
          "Des repas et rafraîchissements en rapport avec l'attente, souvent sous forme de bons.",
          "Deux appels téléphoniques ou deux e-mails.",
          "Une chambre d'hôtel et le transport jusqu'à l'hôtel si vous devez passer la nuit sur place.",
          "Le remboursement du billet si le retard atteint 5 heures et que vous renoncez à voyager, avec au besoin un vol retour vers votre point de départ.",
        ],
      },
      {
        id: "exceptions",
        h2: "Quand la compagnie n'a pas à payer",
        paras: [
          "La compagnie peut refuser l'indemnisation (jamais la prise en charge) si elle prouve que le retard ou l'annulation vient de circonstances extraordinaires qu'elle n'aurait pas pu éviter même en prenant toutes les mesures raisonnables. La notion est plus étroite que ne le laissent croire beaucoup de courriers de refus : une panne technique, un manque d'équipage ou une grève du personnel de la compagnie ne suffisent en principe pas. Le détail figure sur notre page consacrée aux circonstances extraordinaires.",
        ],
      },
      {
        id: "reclamer",
        h2: "Comment réclamer en France, étape par étape",
        paras: [
          "Inutile de passer par une société d'indemnisation : la démarche est gratuite et vous gardez 100 % de la somme. Depuis le 7 février 2026 (décret n° 2025-772 du 5 août 2025), le parcours a changé : la médiation est obligatoire avant toute action en justice fondée sur le règlement 261/2004, sous peine d'irrecevabilité.",
        ],
        list: [
          "1. Écrire à la compagnie. Envoyez une réclamation écrite au service clients, idéalement en lettre recommandée avec accusé de réception, en citant le règlement (CE) n° 261/2004, le numéro de vol, la date et le retard à l'arrivée. Gardez une copie de tout.",
          "2. Saisir la Médiation Tourisme et Voyage (MTV). Si la compagnie refuse ou ne répond pas dans les 60 jours, déposez une demande en ligne sur mtv.travel, au plus tard 12 mois après votre première réclamation. C'est gratuit pour le passager. Le médiateur rend en principe son avis sous 90 jours ; cet avis ne s'impose pas aux parties. Vérifiez d'abord que la compagnie figure parmi les adhérents de la MTV.",
          "3. Signaler le litige à la DGAC, si vous le souhaitez. La Direction générale de l'aviation civile veille à l'application du règlement pour les vols au départ de la France, et pour les vols vers la France au départ d'un pays tiers opérés par une compagnie européenne. Le signalement se fait en ligne, après une réclamation à la compagnie restée au moins 2 mois sans réponse satisfaisante. La DGAC peut infliger des amendes, mais elle ne traite pas les demandes individuelles d'indemnisation et ne remplace pas la médiation.",
          "4. Aller en justice. Si la médiation échoue, l'action se porte devant le tribunal judiciaire ou le tribunal de proximité, et uniquement par assignation, délivrée par un commissaire de justice (le plus souvent entre 50 et 150 € selon l'INC). L'avocat n'est pas obligatoire pour une demande jusqu'à 10 000 €. L'assignation ne peut être commune qu'avec des proches ayant pris le même vol (famille jusqu'au 4e degré, conjoint, partenaire de PACS ou concubin).",
        ],
      },
      {
        id: "tribunal",
        h2: "Quel tribunal, et la procédure européenne",
        paras: [
          "Vous n'êtes pas obligé de plaider au siège de la compagnie. Dans l'arrêt Rehder (C-204/08), la Cour de justice a jugé que le passager peut saisir, à son choix, le tribunal du lieu de départ ou celui du lieu d'arrivée prévus au contrat.",
          "Pour un litige transfrontière jusqu'à 5 000 €, la procédure européenne de règlement des petits litiges est une autre option. Elle se déroule surtout par écrit, avec des formulaires types, et l'avocat n'y est pas obligatoire.",
          "Une société d'indemnisation peut tout prendre en main si vous préférez ne pas gérer le dossier. Elle conserve en général 25 à 35 % TTC, et jusqu'à 50 % si l'affaire va au tribunal.",
        ],
      },
      {
        id: "delai",
        h2: "Combien de temps pour réclamer en France ?",
        paras: [
          "Le règlement ne fixe aucun délai : c'est le droit national qui s'applique. En France, vous avez 5 ans à compter du vol. La Cour de cassation l'a jugé dans deux arrêts du 10 octobre 2019 (n° 18-20.490 et 18-20.491), en appliquant la prescription de l'article 2224 du Code civil et en écartant le délai de 2 ans de la convention de Montréal.",
          "Le Parlement européen a approuvé le 7 juillet 2026 une réforme qui introduirait un délai de réclamation de 9 mois. Elle n'est pas encore en vigueur (application attendue à partir de 2027) : pour l'instant, les délais nationaux continuent de s'appliquer.",
        ],
      },
    ],
    faqs: [
      { q: "À partir de combien d'heures de retard peut-on être indemnisé ?", a: "À partir de 3 heures de retard à l'arrivée à votre destination finale, mesurées à l'ouverture des portes. Le montant va de 250 à 600 € selon la distance, sauf circonstances extraordinaires." },
      { q: "La médiation est-elle obligatoire avant d'aller au tribunal ?", a: "Oui, pour les demandes fondées sur le règlement 261/2004 portées devant un tribunal français depuis le 7 février 2026. Il faut passer par la Médiation Tourisme et Voyage, sinon le juge peut déclarer la demande irrecevable. Il existe des exceptions, par exemple pour les litiges nés plus de 4 ans avant le 7 février 2026." },
      { q: "Combien coûte la médiation ?", a: "Rien pour le passager. La saisine se fait en ligne sur mtv.travel, après une réclamation écrite à la compagnie refusée ou restée 60 jours sans réponse, et dans les 12 mois qui suivent cette réclamation." },
      { q: "Faut-il un avocat pour attaquer une compagnie aérienne ?", a: "Non, pas pour une demande jusqu'à 10 000 €. En revanche, depuis février 2026, le tribunal doit être saisi par assignation, ce qui passe par un commissaire de justice et a un coût." },
      { q: "Combien de temps ai-je pour réclamer ?", a: "5 ans à compter du vol, selon la Cour de cassation (arrêts du 10 octobre 2019). Une réforme européenne prévoyant 9 mois a été approuvée en 2026 mais n'est pas encore en vigueur." },
    ],
  },

  extraordinary: {
    title: "Circonstances extraordinaires vol : ce qui compte vraiment",
    metaDescription: "Météo, grève, panne : quand une compagnie peut-elle invoquer des circonstances extraordinaires pour refuser l'indemnisation ? La jurisprudence de la CJUE.",
    h1: "Circonstances extraordinaires : ce qui dispense vraiment la compagnie de payer",
    lead: "Quand une compagnie refuse d'indemniser un retard ou une annulation, elle invoque presque toujours des « circonstances extraordinaires ». En droit, la notion est étroite : un événement étranger à l'activité normale d'une compagnie, qu'elle ne maîtrise pas. Même dans ce cas, elle doit prouver qu'elle a pris toutes les mesures raisonnables. Une bonne partie de ce que les courriers de refus présentent comme extraordinaire ne l'est pas aux yeux de la Cour de justice de l'UE.",
    sections: [
      {
        id: "critere",
        h2: "Le critère appliqué par les juges",
        paras: [
          "L'article 5, paragraphe 3, du règlement (CE) n° 261/2004 dispense la compagnie de l'indemnisation si l'annulation est due à des circonstances extraordinaires qui n'auraient pas pu être évitées même si toutes les mesures raisonnables avaient été prises. La Cour de justice applique la même exception aux retards de 3 heures ou plus.",
          "Dans l'arrêt TAP Portugal (C-74/19), la Cour pose deux conditions cumulatives. L'événement ne doit pas, par sa nature ou son origine, être inhérent à l'exercice normal de l'activité de la compagnie. Et il doit échapper à sa maîtrise effective. Il faut en plus que la compagnie ait fait ce qu'elle pouvait raisonnablement pour éviter le retard ou le limiter, par exemple en vous réacheminant sur un autre vol.",
        ],
      },
      {
        id: "preuve",
        h2: "C'est à la compagnie de prouver",
        paras: [
          "La charge de la preuve pèse sur la compagnie, pas sur vous. Un e-mail qui se contente d'évoquer des « raisons opérationnelles » ou des « circonstances extraordinaires » ne prouve rien. Demandez par écrit la cause précise et les justificatifs. Si le retard a duré plus longtemps que ce que l'événement explique, une partie peut rester imputable à la compagnie.",
        ],
      },
      {
        id: "acceptees",
        h2: "Généralement admis comme circonstances extraordinaires",
        paras: [
          "La compagnie doit toujours montrer qu'elle a pris les mesures raisonnables, mais ces causes sont en principe reconnues :",
        ],
        list: [
          "Des conditions météorologiques qui rendent le vol dangereux.",
          "Les restrictions du contrôle aérien et les grèves des contrôleurs aériens.",
          "La fermeture d'un aéroport.",
          "Les risques pour la sûreté et l'instabilité politique.",
          "Une collision avec un oiseau (Pešková, C-315/15).",
          "Un débris sur la piste qui endommage l'avion (Germanwings, C-501/17).",
          "Un passager perturbateur qui oblige à dérouter l'avion (TAP Portugal, C-74/19).",
        ],
      },
      {
        id: "refusees",
        h2: "Généralement pas extraordinaires",
        paras: [
          "Ces causes relèvent de l'activité normale d'une compagnie. Un retard de 3 heures ou une annulation tardive qui en découle reste en principe indemnisable :",
        ],
        list: [
          "Les problèmes techniques, qu'ils soient découverts lors de la maintenance ou survenus de façon imprévue (Wallentin-Hermann, C-549/07 ; van der Lans, C-257/14).",
          "Les grèves du personnel de la compagnie, pilotes ou personnel de cabine, qu'il s'agisse d'une grève sauvage ou d'une grève syndicale légale (Krüsemann, C-195/17 ; Airhelp c. SAS, C-28/20).",
          "Le manque d'équipage ou la maladie d'un membre d'équipage, jusqu'au décès soudain d'un copilote (TAP Portugal, C-156/22).",
          "Le surbooking.",
          "Les retards en cascade dus à un vol précédent lui-même en retard pour une raison ordinaire.",
        ],
      },
      {
        id: "refus",
        h2: "Que faire si la compagnie invoque ces circonstances",
        paras: [
          "N'abandonnez pas tout de suite. Répondez par écrit en demandant la cause exacte et les preuves, et rappelez que la charge de la preuve lui incombe. Si la réponse ne vous convainc pas, saisissez la Médiation Tourisme et Voyage : depuis le 7 février 2026, c'est un passage obligé avant de pouvoir aller en justice en France. Le droit à la prise en charge (repas, hôtel) reste dû dans tous les cas, même quand la circonstance est réellement extraordinaire.",
          "En France, vous avez 5 ans à compter du vol pour réclamer (Cour de cassation, 10 octobre 2019, article 2224 du Code civil).",
        ],
      },
    ],
    faqs: [
      { q: "Une panne technique est-elle une circonstance extraordinaire ?", a: "En général non. La Cour de justice a jugé dans les arrêts Wallentin-Hermann (C-549/07) et van der Lans (C-257/14) que les problèmes techniques, même une pièce qui lâche de façon imprévue, font partie de l'activité normale d'une compagnie. Un dommage venu de l'extérieur, comme une collision avec un oiseau, peut être traité différemment." },
      { q: "La météo dispense-t-elle toujours la compagnie de payer ?", a: "Non. La compagnie doit montrer que la météo a réellement empêché votre vol et qu'elle a pris toutes les mesures raisonnables. Si d'autres avions décollaient normalement, ou si le retard venait en fait d'un vol précédent, l'argument tient beaucoup moins." },
      { q: "Une grève donne-t-elle droit à indemnisation ?", a: "Cela dépend de qui fait grève. Une grève du personnel de la compagnie n'est en principe pas extraordinaire (Krüsemann, C-195/17 ; Airhelp c. SAS, C-28/20). Une grève des contrôleurs aériens, sur laquelle la compagnie n'a aucune prise, l'est en général." },
      { q: "La compagnie a écrit « circonstances extraordinaires ». Dois-je abandonner ?", a: "Pas forcément. Demandez la cause précise par écrit : c'est à elle de la prouver, et beaucoup de refus s'appuient sur des motifs déjà écartés par la Cour de justice, comme un manque d'équipage. Si vous restez en désaccord, saisissez la Médiation Tourisme et Voyage." },
    ],
  },

  letter: {
    title: "Lettre réclamation retard avion : modèle gratuit",
    metaDescription: "Modèle gratuit de lettre de réclamation pour un vol retardé ou annulé (règlement 261/2004). À compléter et envoyer en recommandé. Gardez 100 % de la somme.",
    h1: "Lettre de réclamation pour retard ou annulation de vol : modèle gratuit",
    lead: "Réclamer directement auprès de la compagnie ne coûte rien, et l'indemnisation vous revient en entier. Copiez le modèle ci-dessous, remplacez les passages entre crochets, puis envoyez-le au service clients de la compagnie. Cette lettre vaut mise en demeure et constitue la réclamation écrite exigée avant de saisir le médiateur.",
    sections: [
      {
        id: "remplir",
        h2: "Comment remplir la lettre",
        paras: [
          "Indiquez le vol tel qu'il figure sur votre réservation : numéro de vol, date, aéroports et référence de réservation. Pour un retard, donnez l'heure réelle d'arrivée, c'est-à-dire l'ouverture des portes. Pour une annulation, précisez la date à laquelle vous avez été prévenu.",
          "Le montant dépend de la distance : 250 € jusqu'à 1 500 km, 400 € entre 1 500 et 3 500 km (et pour les vols de plus de 1 500 km dans l'UE), 600 € au-delà. Si plusieurs passagers figurent sur la réservation, chacun a droit au montant : listez-les tous.",
          "Joignez des copies, jamais les originaux : carte d'embarquement, confirmation de réservation, échanges avec la compagnie et tickets de caisse si vous avez avancé des frais de repas ou d'hôtel.",
        ],
      },
      {
        id: "envoyer",
        h2: "Comment l'envoyer",
        paras: [
          "Le plus sûr reste la lettre recommandée avec accusé de réception, qui donne une date certaine à votre réclamation. Beaucoup de compagnies imposent aussi un formulaire en ligne : vous pouvez y coller le texte, mais faites des captures d'écran et gardez l'e-mail de confirmation.",
          "Conservez une copie de tout ce que vous envoyez. Ces preuves serviront si vous devez saisir la Médiation Tourisme et Voyage, puis le tribunal.",
        ],
      },
      {
        id: "refus",
        h2: "Si la compagnie refuse ou ne répond pas",
        paras: [
          "Sans réponse au bout de 60 jours, ou en cas de refus, saisissez gratuitement la Médiation Tourisme et Voyage sur mtv.travel, dans les 12 mois qui suivent votre réclamation. Depuis le 7 février 2026, cette étape est obligatoire avant toute action en justice fondée sur le règlement. Si la compagnie invoque des circonstances extraordinaires, demandez-lui de les prouver.",
          "Si la médiation n'aboutit pas, vous pouvez assigner la compagnie devant le tribunal judiciaire ou le tribunal de proximité, au lieu de départ ou d'arrivée du vol. L'avocat n'est pas obligatoire jusqu'à 10 000 €. Vous avez 5 ans à compter du vol pour agir.",
          "Une société d'indemnisation peut prendre le relais si vous préférez ne pas gérer le dossier. Elle garde en général 25 à 35 % TTC, et jusqu'à 50 % en cas de procédure judiciaire.",
        ],
      },
    ],
    faqs: [
      { q: "Faut-il envoyer la lettre en recommandé ?", a: "Ce n'est pas exigé, mais c'est conseillé : l'accusé de réception prouve la date de votre réclamation, à partir de laquelle courent les délais de la médiation. Si la compagnie impose un formulaire en ligne, gardez une capture d'écran et l'e-mail de confirmation." },
      { q: "Quel délai laisser à la compagnie ?", a: "Le modèle lui laisse 30 jours pour payer. Pour la médiation, il faut attendre un refus, ou 60 jours sans réponse, avant de saisir la Médiation Tourisme et Voyage." },
      { q: "Puis-je réclamer pour toute ma famille avec une seule lettre ?", a: "Oui. Indiquez le nom de chaque passager figurant sur la réservation : l'indemnisation est due par personne, enfants compris." },
      { q: "Et si la compagnie me propose un bon d'achat ?", a: "Vous pouvez le refuser. L'indemnisation se paie en argent, par virement ou par chèque. Un bon ne peut remplacer le paiement qu'avec votre accord écrit." },
    ],
    template:
      "[Prénom Nom]\n[Adresse]\n[Code postal, Ville]\n[E-mail] · [Téléphone]\n\n[Nom de la compagnie]\nService clients / Réclamations\n[Adresse de la compagnie]\n\n[Ville], le [date]\n\nLettre recommandée avec accusé de réception\n\nObjet : demande d'indemnisation, vol [numéro de vol] du [date du vol], réservation [référence]\n\nMadame, Monsieur,\n\nJ'étais passager du vol [numéro de vol] de [aéroport de départ] à [aéroport d'arrivée] le [date du vol], réservation [référence].\n\nCe vol [est arrivé à destination avec [X] heures de retard / a été annulé et je n'en ai été informé que [X] jours avant le départ]. L'arrivée était prévue à [heure prévue] ; les portes de l'avion se sont ouvertes à [heure réelle].\n\nEn application des articles 5, 6 et 7 du règlement (CE) n° 261/2004, ainsi que de la jurisprudence de la Cour de justice de l'Union européenne (arrêt Sturgeon, C-402/07 et C-432/07, pour les retards de 3 heures ou plus), j'ai droit à une indemnisation forfaitaire de [250 / 400 / 600] € par passager, compte tenu de la distance du vol.\n\nPassagers concernés : [nom de chaque passager].\nMontant total demandé : [montant] €.\n\nCette indemnisation s'ajoute à tout remboursement ou réacheminement. À ma connaissance, la perturbation ne résulte pas de circonstances extraordinaires au sens de l'article 5, paragraphe 3, du règlement. Si vous estimez le contraire, je vous remercie de m'indiquer la cause précise et de m'en fournir les justificatifs.\n\n[Le cas échéant : j'ai également dû engager les frais suivants, que la compagnie aurait dû prendre en charge au titre du droit à l'assistance : [détail et montant]. Les justificatifs sont joints.]\n\nJe vous mets en demeure de me verser la somme de [montant] € dans un délai de 30 jours à compter de la réception de ce courrier, par virement sur le compte suivant :\nTitulaire : [nom]\nIBAN : [IBAN]\nBIC : [BIC]\n\nÀ défaut de paiement dans ce délai, je saisirai la Médiation Tourisme et Voyage puis, si nécessaire, la juridiction compétente.\n\nVeuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées.\n\n[Signature]\n[Prénom Nom]\n\nPièces jointes : copie de la carte d'embarquement, confirmation de réservation[, justificatifs de frais]",
  },

  sources: [
    { label: "Règlement (CE) n° 261/2004 (EUR-Lex)", url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32004R0261" },
    { label: "DGAC : que faire en cas de retard, annulation ou refus d'embarquement", url: "https://www.ecologie.gouv.fr/politiques-publiques/que-faire-cas-retard-depart-annulation-dun-vol-refus-dembarquement" },
    { label: "DGAC : dépliant « Vos droits lorsque vous effectuez des voyages aériens » (2026)", url: "https://www.ecologie.gouv.fr/sites/default/files/documents/flyer_droits_passagers_aeriens_2026.pdf" },
    { label: "DGAC : espace droits des passagers et signalement en ligne", url: "https://droits-passagers-aeriens.aviation-civile.gouv.fr/" },
    { label: "Service-Public.gouv.fr : litige avec une compagnie aérienne, ce qui change au 7 février 2026", url: "https://www.service-public.gouv.fr/particuliers/actualites/A18459" },
    { label: "Justice.fr : vol retardé, indemnisation et recours", url: "https://www.justice.fr/fiche/voyage-avion-vol-retarde" },
    { label: "INC : règlement judiciaire des litiges aériens, nouveautés au 7 février 2026", url: "https://www.inc-conso.fr/content/reglement-judiciaire-des-litiges-aeriens-nouveautes-au-7-fevrier-2026" },
    { label: "Médiation Tourisme et Voyage : saisir le médiateur", url: "https://mtv.travel/demande-saisine/" },
    { label: "Médiation Tourisme et Voyage : questions fréquentes", url: "https://mtv.travel/faq/" },
    { label: "Service-Public.gouv.fr : l'avocat est-il obligatoire dans un procès civil ?", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35586" },
    { label: "Que Choisir : Cour de cassation, 10 octobre 2019, prescription de 5 ans", url: "https://www.quechoisir.org/actualite-retard-ou-annulation-de-vol-5-ans-pour-demander-l-indemnisation-n72195" },
    { label: "CJUE : communiqué de presse n° 62/09, arrêt Rehder (C-204/08)", url: "https://curia.europa.eu/jcms/upload/docs/application/pdf/2009-07/cp090062de.pdf" },
    { label: "Portail e-Justice : procédure européenne de règlement des petits litiges", url: "https://e-justice.europa.eu/42/FR/small_claims" },
  ],
};
