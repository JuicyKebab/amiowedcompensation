// Market file: Spanish (Spain). Shape: lib/i18n/SCHEMA.md
export default {
  lang: "es",
  hreflang: "es-ES",
  country: "Spain",
  slugs: { extraordinary: "circunstancias-extraordinarias", letter: "carta-reclamacion" },
  ui: {
    onThisPage: "En esta página",
    writtenBy: "Redactado por",
    lastUpdated: "Última actualización",
    amountsChecked: "Importes revisados con el Reglamento (CE) 261/2004",
    generalInfo: "Información general sobre los derechos de los pasajeros aéreos, no asesoramiento jurídico. Que haya indemnización depende de su vuelo y de la causa del problema.",
    checkTitle: "Compruebe cuánto le corresponde",
    checkText: "Nuestra calculadora detallada está en inglés. Introduzca su vuelo y verá si entra en el Reglamento 261/2004 y qué importe puede reclamar.",
    checkButton: "Ir a la calculadora",
    letterLink: "Carta de reclamación gratuita",
    extraordinaryLink: "Qué cuenta como circunstancia extraordinaria",
    englishVersion: "English version",
    sources: "Fuentes",
    faqTitle: "Preguntas frecuentes",
    copyLetter: "Copiar la carta",
  },

  pillar: {
    title: "Indemnización por retraso de vuelo: guía para España",
    metaDescription: "Cuándo puede reclamar 250, 400 o 600 € por un retraso o una cancelación (Reglamento 261/2004) y cómo reclamarlo gratis en España ante la aerolínea y AESA.",
    h1: "Indemnización por retraso o cancelación de vuelo en España",
    lead: "Si su vuelo llegó con tres horas o más de retraso, o se lo cancelaron con poca antelación, puede tener derecho a una indemnización fija de 250, 400 o 600 € por pasajero. La regula el Reglamento (CE) 261/2004 y no depende de lo que pagó por el billete. Reclamar por su cuenta es gratis: primero a la aerolínea y, si no paga, ante AESA o el juzgado.",
    sections: [
      {
        id: "vuelos-cubiertos",
        h2: "Qué vuelos cubre el Reglamento 261/2004",
        paras: [
          "Lo que cuenta es el aeropuerto de salida y la compañía que opera el vuelo. Su nacionalidad o su lugar de residencia no influyen.",
          "Desde el Brexit, las aerolíneas británicas se consideran compañías de fuera de la UE. Un vuelo de British Airways de Nueva York a Madrid no entra en el Reglamento europeo; el mismo trayecto con Iberia, sí. Los vuelos que salen del Reino Unido se rigen por la norma británica equivalente (UK261).",
        ],
        table: {
          head: ["Trayecto", "Aerolínea", "¿Cubierto?"],
          rows: [
            ["Sale de un aeropuerto de la UE (más Islandia, Noruega y Suiza)", "Cualquiera", "Sí"],
            ["Llega a la UE desde fuera de la UE", "Aerolínea de la UE", "Sí"],
            ["Llega a la UE desde fuera de la UE", "Aerolínea de fuera de la UE, incluidas las británicas", "No"],
            ["Sale del Reino Unido", "Cualquiera", "No, se aplica UK261"],
          ],
        },
      },
      {
        id: "importes",
        h2: "Cuánto puede reclamar",
        paras: [
          "El importe depende de la distancia del vuelo, medida en línea recta entre el aeropuerto de salida y el destino final. El precio del billete no cambia nada. Se paga por pasajero, también por los niños, pero no a quien viajó gratis.",
          "Como referencia, Madrid a París o Barcelona a Roma entran en el primer tramo, Madrid a Tenerife o a Atenas en el segundo, y Madrid a Nueva York o a Buenos Aires en el tercero.",
        ],
        table: {
          head: ["Distancia del vuelo", "Indemnización", "Se reduce a la mitad si..."],
          rows: [
            ["Hasta 1.500 km", "250 €", "125 € si le ofrecieron otro vuelo y llegó con menos de 2 horas de retraso"],
            ["De 1.500 a 3.500 km", "400 €", "200 € si le ofrecieron otro vuelo y llegó con menos de 3 horas de retraso"],
            ["Más de 3.500 km", "600 €", "300 € si le ofrecieron otro vuelo y llegó con menos de 4 horas de retraso, o si el retraso fue de 3 a 4 horas"],
          ],
        },
      },
      {
        id: "retrasos",
        h2: "Cuándo da derecho a indemnización un retraso",
        paras: [
          "Tiene derecho si llegó a su destino final con 3 horas o más de retraso. El texto del Reglamento no lo dice así: lo estableció el Tribunal de Justicia de la UE en la sentencia Sturgeon (C-402/07 y C-432/07), que equiparó los retrasos largos a las cancelaciones. Para medir el retraso conviene tener en cuenta tres reglas.",
        ],
        list: [
          "Cuenta la hora de llegada, no la de salida. Un vuelo que sale 3 horas tarde pero recupera tiempo en el aire puede quedarse sin indemnización.",
          "La llegada se produce cuando se abre al menos una puerta del avión, no cuando toca pista (Germanwings contra Henning, C-452/13). Los minutos de espera en la plataforma pueden ser los que le hagan pasar de las 3 horas.",
          "Con una conexión en la misma reserva, el retraso se mide en el destino final (Folkerts, C-11/11). Si perdió el enlace por culpa del primer vuelo, lo que importa es a qué hora llegó al final.",
        ],
      },
      {
        id: "cancelaciones",
        h2: "Cancelaciones: depende de cuándo le avisaron",
        paras: [
          "Si le cancelan el vuelo, la indemnización depende de con cuánta antelación se lo comunicaron y del vuelo alternativo que le ofrecieron.",
          "Con independencia del aviso, puede elegir entre el reembolso completo del billete o un vuelo alternativo. La aerolínea no puede obligarle a aceptar un bono.",
        ],
        table: {
          head: ["Cuándo le avisaron", "Hay indemnización salvo que el vuelo alternativo..."],
          rows: [
            ["14 días o más antes de la salida", "No hay indemnización, sea cual sea el vuelo alternativo"],
            ["Entre 7 y 13 días antes", "Salga como máximo 2 horas antes y llegue menos de 4 horas después de lo previsto"],
            ["Menos de 7 días antes", "Salga como máximo 1 hora antes y llegue menos de 2 horas después de lo previsto"],
          ],
        },
      },
      {
        id: "asistencia",
        h2: "Comida, hotel y reembolso mientras espera",
        paras: [
          "El derecho de asistencia es independiente de la indemnización y se mantiene aunque la causa quede fuera del control de la aerolínea, por ejemplo una tormenta. Empieza a partir de 2 horas de retraso en vuelos de hasta 1.500 km, de 3 horas entre 1.500 y 3.500 km, y de 4 horas en vuelos de más de 3.500 km.",
          "Si la aerolínea no le da nada, compre lo razonable, guarde los tiques y pida que se lo devuelvan. Una comida normal y un hotel sensato se suelen reembolsar sin problema; el restaurante más caro de la terminal, no.",
        ],
        list: [
          "Comida y bebida en proporción a la espera, normalmente con vales.",
          "Dos llamadas telefónicas o correos electrónicos.",
          "Alojamiento en hotel y traslado hasta él si tiene que pasar la noche.",
          "Si el retraso llega a 5 horas y decide no viajar, el reembolso del billete y, si ya había hecho parte del viaje, un vuelo de vuelta al punto de partida.",
        ],
      },
      {
        id: "excepciones",
        h2: "Cuándo la aerolínea no tiene que pagar",
        paras: [
          "La aerolínea puede negarse a pagar la indemnización, pero no la asistencia, si el problema se debió a circunstancias extraordinarias que no habría podido evitar ni tomando todas las medidas razonables. La excepción es más estrecha de lo que dan a entender muchas respuestas de las aerolíneas: las averías técnicas, la falta de tripulación o las huelgas del propio personal normalmente no cuentan. Y es la aerolínea quien tiene que demostrarlo.",
        ],
      },
      {
        id: "como-reclamar",
        h2: "Cómo reclamar en España paso a paso",
        paras: [
          "No necesita una empresa de reclamaciones. Si lo hace usted mismo, es gratis y cobra el importe completo. Las agencias suelen quedarse entre el 25 y el 35 % con IVA incluido, y hasta el 50 % si el asunto acaba en el juzgado. Compensan sobre todo si no quiere ocuparse del papeleo o si la aerolínea se cierra en banda.",
        ],
        list: [
          "1. Reclame a la aerolínea por escrito. Cite el Reglamento (CE) 261/2004 e indique número de vuelo, fecha y hora real de llegada. Puede usar el formulario de la compañía o nuestra carta de reclamación. Guarde siempre la prueba del envío.",
          "2. Acuda a AESA si no le contestan en un mes o la respuesta no le convence. La Agencia Estatal de Seguridad Aérea está acreditada como entidad de resolución alternativa de litigios del transporte aéreo (Orden TMA/469/2023). El trámite es gratuito, se hace en su sede electrónica y hay que presentarlo en el plazo de un año desde la reclamación a la aerolínea. AESA es competente si su vuelo salió de España, con cualquier compañía, o si llegó a España desde fuera de la UE con una aerolínea de la UE.",
          "3. Qué pasa con la decisión de AESA. Para incidencias desde el 2 de junio de 2023, AESA resuelve en 90 días naturales desde que tiene toda la documentación. Su decisión es vinculante para la aerolínea, que tiene un mes para cumplirla; si no lo hace, puede pedir la ejecución en el juzgado. Para usted no es vinculante: si no está de acuerdo, puede ir a los tribunales. Eso sí, si ya ha presentado una demanda, AESA no tramitará su reclamación.",
          "4. Vaya al juzgado si hace falta. En reclamaciones de hasta 2.000 € puede presentar un juicio verbal sin abogado ni procurador, y la petición inicial de un procedimiento monitorio tampoco los necesita. Desde abril de 2025, la Ley Orgánica 1/2025 exige haber intentado antes una solución negociada, y la negociación directa entre las partes cuenta para ello. Conserve su reclamación a la aerolínea y la respuesta.",
          "5. Proceso europeo de escasa cuantía. Para reclamaciones de hasta 5.000 € existe este procedimiento por escrito, sin necesidad de desplazarse. Puede presentar la demanda en el país de salida o en el de llegada del vuelo (Rehder, C-204/08).",
        ],
      },
      {
        id: "plazo",
        h2: "Cuánto tiempo tiene para reclamar",
        paras: [
          "El Reglamento 261/2004 no fija un plazo; lo decide la ley de cada país (Moré contra KLM, C-139/11). Según AESA, en España dispone de cinco años desde la fecha del vuelo para reclamar a la aerolínea. Una vez presentada esa reclamación, tiene un año para acudir a AESA.",
          "El Parlamento Europeo aprobó el 7 de julio de 2026 una reforma que introduciría un plazo de 9 meses para reclamar. Todavía no está en vigor (se espera a partir de 2027), así que por ahora se siguen aplicando los plazos nacionales.",
        ],
      },
    ],
    faqs: [
      { q: "¿Cuánto me corresponde por un retraso de vuelo?", a: "Si llegó con 3 horas o más de retraso, 250 € en vuelos de hasta 1.500 km, 400 € entre 1.500 y 3.500 km y 600 € en vuelos de más de 3.500 km. En el tramo más largo, un retraso de 3 a 4 horas da derecho a 300 €." },
      { q: "¿Tengo derecho si el vuelo salió tarde pero llegó a tiempo?", a: "No. Lo que cuenta es el retraso en la llegada al destino final, medido cuando se abre la puerta del avión." },
      { q: "¿Puedo reclamar un vuelo de Ryanair o Vueling que salió de España?", a: "Sí. Todos los vuelos que salen de un aeropuerto de la UE entran en el Reglamento, sea cual sea la compañía. Y como salió de España, AESA es competente si la aerolínea no le paga." },
      { q: "¿Me sirve un bono en lugar del dinero?", a: "Solo si usted lo acepta por escrito. La indemnización se paga en dinero, por transferencia o cheque, y la aerolínea no puede imponerle un bono." },
      { q: "¿Necesito abogado para reclamar en el juzgado?", a: "No, si reclama hasta 2.000 €. En un juicio verbal de esa cuantía y en la petición inicial de un monitorio puede actuar sin abogado ni procurador." },
    ],
  },

  extraordinary: {
    title: "Circunstancias extraordinarias en vuelos: qué cuenta",
    metaDescription: "Las aerolíneas rechazan muchas reclamaciones alegando circunstancias extraordinarias. Qué aceptan los tribunales, como el mal tiempo, y qué no.",
    h1: "Circunstancias extraordinarias en un vuelo: qué cuenta y qué no",
    lead: "Cuando una aerolínea rechaza una reclamación por retraso o cancelación, casi siempre alega circunstancias extraordinarias. En derecho la expresión tiene un sentido bastante estrecho: un hecho que no forma parte de la actividad normal de una aerolínea y que esta no puede controlar. Muchas de las causas que aparecen en esas cartas de rechazo, como las averías técnicas, la falta de tripulación o las huelgas del propio personal, ya las han descartado los tribunales.",
    sections: [
      {
        id: "criterio",
        h2: "El criterio que aplican los tribunales",
        paras: [
          "El artículo 5, apartado 3, del Reglamento 261/2004 exime a la aerolínea de pagar la indemnización si la cancelación se debió a circunstancias extraordinarias que no podrían haberse evitado aunque se hubieran tomado todas las medidas razonables. El Tribunal de Justicia de la UE aplica la misma excepción a los retrasos de 3 horas o más.",
          "En la sentencia TAP Portugal (C-74/19), el Tribunal lo divide en dos requisitos que deben cumplirse a la vez: el hecho, por su naturaleza o su origen, no debe ser inherente al ejercicio normal de la actividad de la aerolínea, y debe escapar a su control efectivo. Además, la aerolínea tiene que demostrar que hizo lo razonablemente posible para evitar el retraso o acortarlo, por ejemplo buscándole otro vuelo.",
        ],
      },
      {
        id: "carga-prueba",
        h2: "La aerolínea es quien tiene que probarlo",
        paras: [
          "La carga de la prueba recae en la compañía. Un correo que hable de razones operativas o de circunstancias extraordinarias no demuestra nada por sí solo. Si usted insiste, la aerolínea tiene que explicar qué pasó exactamente y por qué no pudo evitarse.",
          "Si el retraso duró más de lo que explica el hecho alegado, una parte puede seguir siendo responsabilidad de la aerolínea.",
        ],
      },
      {
        id: "suele-aceptarse",
        h2: "Lo que suele aceptarse como extraordinario",
        paras: ["En estos casos la indemnización normalmente no se debe, aunque la aerolínea sigue teniendo que demostrar que tomó medidas razonables:"],
        list: [
          "Meteorología tan adversa que hace inseguro volar.",
          "Restricciones del control aéreo y huelgas de controladores.",
          "Cierre del aeropuerto.",
          "Alertas de seguridad e inestabilidad política.",
          "Impacto con un ave (Pešková, C-315/15).",
          "Objetos en la pista que dañan el avión (Germanwings, C-501/17).",
          "Un pasajero conflictivo que obliga a desviar el vuelo (TAP Portugal, C-74/19).",
        ],
      },
      {
        id: "no-suele-aceptarse",
        h2: "Lo que normalmente no es extraordinario",
        paras: ["Aquí la indemnización suele deberse, porque son problemas propios de la gestión de una aerolínea:"],
        list: [
          "Averías técnicas, tanto las detectadas en el mantenimiento como las que surgen de forma imprevista (Wallentin-Hermann, C-549/07; van der Lans, C-257/14).",
          "Huelgas de los pilotos o de la tripulación de cabina de la propia aerolínea, sean espontáneas o convocadas por un sindicato (Krüsemann, C-195/17; Airhelp contra SAS, C-28/20).",
          "Falta de tripulación o bajas por enfermedad, incluso la muerte repentina de un copiloto (TAP Portugal, C-156/22).",
          "La sobreventa de plazas.",
          "Retrasos en cadena por un vuelo anterior que se retrasó por un motivo ordinario.",
        ],
      },
      {
        id: "si-le-rechazan",
        h2: "Qué hacer si le rechazan la reclamación",
        paras: [
          "Pida por escrito la causa concreta y las pruebas. Si sigue pensando que no fue extraordinaria, presente su reclamación ante AESA, que es gratuita y cuya decisión obliga a la aerolínea, o acuda al juzgado. Y recuerde que, aunque la causa sí sea extraordinaria, conserva el derecho a comida, hotel y reembolso o vuelo alternativo.",
        ],
      },
    ],
    faqs: [
      { q: "¿Qué son las circunstancias extraordinarias en un vuelo?", a: "Hechos ajenos a la actividad normal de la aerolínea y fuera de su control: meteorología adversa, restricciones o huelgas del control aéreo, cierre del aeropuerto, riesgos de seguridad, impactos con aves, objetos en la pista o pasajeros conflictivos. La aerolínea debe probar además que tomó todas las medidas razonables." },
      { q: "¿Una avería técnica es una circunstancia extraordinaria?", a: "Normalmente no. El Tribunal de Justicia de la UE declaró en Wallentin-Hermann (C-549/07) y van der Lans (C-257/14) que los problemas técnicos, incluidas las averías imprevistas de piezas, forman parte de la actividad normal de una aerolínea." },
      { q: "¿Y una huelga?", a: "Depende de quién la haga. La huelga del personal de la propia aerolínea no suele ser extraordinaria (C-195/17 y C-28/20). La de los controladores aéreos o la de personal ajeno a la compañía normalmente sí lo es." },
      { q: "La aerolínea me contesta que fueron circunstancias extraordinarias. ¿Lo dejo?", a: "Todavía no. Pida que le indiquen por escrito la causa concreta. La prueba le corresponde a la aerolínea, y muchas negativas se basan en causas que los tribunales ya han descartado, como la falta de tripulación o las averías. Si no está de acuerdo, puede reclamar ante AESA." },
    ],
  },

  letter: {
    title: "Carta de reclamación a la aerolínea: modelo gratis",
    metaDescription: "Modelo de carta de reclamación a la aerolínea por retraso o cancelación (Reglamento 261/2004). Rellénela, envíela usted mismo y cobre el importe íntegro.",
    h1: "Carta de reclamación a la aerolínea por retraso o cancelación",
    lead: "Reclamar directamente a la aerolínea es gratis y la indemnización entera es para usted. Copie el modelo, complete los datos entre corchetes y envíelo al servicio de atención al cliente o de reclamaciones de la compañía. Esta carta es, además, la reclamación previa que necesitará si después acude a AESA.",
    sections: [
      {
        id: "como-usarla",
        h2: "Cómo usar el modelo",
        list: [
          "Compruebe antes qué importe le corresponde según la distancia y el retraso (250, 400 o 600 €).",
          "Rellene todos los campos entre corchetes y borre las opciones que no se apliquen.",
          "Adjunte la tarjeta de embarque o la confirmación de la reserva y, si los tiene, los tiques de gastos.",
          "Fije un plazo razonable para el pago, por ejemplo 14 días.",
        ],
      },
      {
        id: "como-enviarla",
        h2: "Cómo enviarla y guardar la prueba",
        paras: [
          "Lo más sencillo es el formulario de reclamaciones de la propia aerolínea: pegue el texto y guarde una captura o el correo de confirmación con el número de referencia. También puede enviarla por correo electrónico a la dirección de reclamaciones.",
          "Si quiere una prueba fehaciente del contenido y de la fecha de entrega, use un burofax con certificación de texto y acuse de recibo. Sea cual sea el medio, conserve una copia de la carta y de todas las respuestas: le harán falta ante AESA y, si llega el caso, ante el juzgado.",
        ],
      },
      {
        id: "si-la-rechazan",
        h2: "Si la aerolínea no responde o la rechaza",
        paras: [
          "Si en un mes no hay respuesta, o la que recibe no le convence, puede presentar su reclamación ante AESA en el plazo de un año desde que envió esta carta. Es gratuito y, para incidencias desde el 2 de junio de 2023, la decisión de AESA obliga a la aerolínea.",
          "También puede acudir al juzgado: hasta 2.000 € no necesita abogado ni procurador en un juicio verbal. Si la compañía alega circunstancias extraordinarias, pida que concrete la causa y la acredite.",
        ],
      },
    ],
    faqs: [
      { q: "¿A quién envío la carta de reclamación?", a: "A la aerolínea que operó el vuelo, aunque comprara el billete en una agencia de viajes o a otra compañía. Use su formulario o su dirección de reclamaciones." },
      { q: "¿Es obligatorio enviar un burofax?", a: "No. Basta con que pueda demostrar que reclamó y cuándo. El burofax con certificación de texto es la opción más segura si prevé problemas, pero el formulario de la aerolínea o un correo electrónico del que guarde constancia también sirven." },
      { q: "¿Puedo reclamar por varios pasajeros en la misma carta?", a: "Sí, siempre que viajaran en la misma reserva. Indique el nombre de cada pasajero; la indemnización se calcula por persona." },
      { q: "¿Cuánto tiempo tiene la aerolínea para contestar?", a: "Si en un mes no le ha respondido, ya puede reclamar ante AESA." },
    ],
    template:
      "[Su nombre y apellidos]\n[Su dirección]\n[Su correo electrónico y teléfono]\n\nA la atención de: [Nombre de la aerolínea], Servicio de Atención al Cliente / Reclamaciones\n[Dirección o canal de reclamaciones de la aerolínea]\n\n[Lugar], a [fecha]\n\nAsunto: Reclamación de compensación según el Reglamento (CE) 261/2004. Vuelo [número de vuelo] del [fecha del vuelo]. Reserva [localizador]\n\nMuy señores míos:\n\nViajé en el vuelo [número de vuelo] de [aeropuerto de salida] a [aeropuerto de llegada] el [fecha del vuelo], con el localizador de reserva [localizador]. Pasajeros: [nombre de cada pasajero].\n\nEl vuelo [llegó a su destino final con un retraso de X horas / fue cancelado y se me comunicó con menos de 14 días de antelación]. De acuerdo con los artículos 5, 6 y 7 del Reglamento (CE) 261/2004, y con la interpretación del Tribunal de Justicia de la Unión Europea en la sentencia Sturgeon (C-402/07 y C-432/07), me corresponde una compensación de [250 / 400 / 600] € por pasajero en función de la distancia del vuelo, es decir, [importe total] € en total.\n\nEsta compensación es independiente del reembolso del billete o del transporte alternativo. Hasta donde me consta, la incidencia no se debió a circunstancias extraordinarias. Si ustedes consideran lo contrario, les ruego que me indiquen la causa concreta y me faciliten la documentación que la acredite.\n\n[Opcional: Durante la espera tuve además los siguientes gastos de comida, alojamiento o transporte, cuyos justificantes adjunto: [detalle e importe].]\n\nLes ruego que abonen la cantidad de [importe total] € mediante transferencia a la cuenta [IBAN y titular] en un plazo de 14 días desde la recepción de esta carta. Si en ese plazo no recibo una respuesta satisfactoria, presentaré una reclamación ante la Agencia Estatal de Seguridad Aérea (AESA) y, si fuera necesario, ejerceré las acciones judiciales que me correspondan.\n\nAtentamente,\n\n[Firma]\n[Nombre y apellidos]\n\nDocumentos adjuntos: [tarjeta de embarque / confirmación de la reserva / justificantes de gastos]",
  },

  sources: [
    { label: "Reglamento (CE) n.º 261/2004 (EUR-Lex)", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32004R0261" },
    { label: "AESA: inicia tu reclamación", url: "https://www.seguridadaerea.gob.es/es/ambitos/derechos-de-los-pasajeros/inicia-tu-reclamacion-con-aesa" },
    { label: "AESA: procedimiento de resolución alternativa de litigios", url: "https://www.seguridadaerea.gob.es/es/ambitos/derechos-de-los-pasajeros/competencia-en-derechos-de-los-pasajeros/normativa-aplicable-a-derechos-de-pasajeros-en-el-transporte-aereo/procedimiento-para-reclamar/ral" },
    { label: "AESA: preguntas frecuentes sobre derechos de los pasajeros", url: "https://www.seguridadaerea.gob.es/es/preguntas-frecuentes-derechos-pasajeros" },
    { label: "Orden TMA/469/2023, de 17 de abril (BOE)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-11093" },
    { label: "Ley 1/2000 de Enjuiciamiento Civil, artículos 23, 31 y 814 (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2000-323" },
    { label: "Ley Orgánica 1/2025, artículo 5 (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2025-76" },
    { label: "Proceso europeo de escasa cuantía (Portal Europeo de e-Justicia)", url: "https://e-justice.europa.eu/topics/money-monetary-claims/small-claims_es" },
    { label: "TJUE, Rehder, C-204/08", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:62008CJ0204" },
    { label: "TJUE, Moré contra KLM, C-139/11", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:62011CJ0139" },
  ],
};
