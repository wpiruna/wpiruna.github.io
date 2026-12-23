/*
 * DATOS DE LA TEMPORADA 2026/27 — WP Iruña 9802 · 1ª Masculina
 * ---------------------------------------------------------------
 * Este es el ÚNICO archivo que hay que tocar para actualizar la web.
 * Lee LEEME.md para ver ejemplos.
 *
 * Partido:
 *   id          identificador único (no cambiar)
 *   fecha       "AAAA-MM-DD"
 *   hora        "HH:MM" o null si no se sabe
 *   franja      texto opcional si no hay hora exacta ("Mañana", "Tarde")
 *   local       id del equipo local (ver EQUIPOS)
 *   visitante   id del equipo visitante
 *   piscina     texto opcional con el lugar
 *   resultado   null si no se ha jugado, o { local: 12, visitante: 9 }
 *   parciales   opcional: [[3,2],[4,1],[2,3],[3,3]]  (local, visitante por cuarto)
 *   goleadores  opcional: [{ nombre: "Jon", goles: 3 }]
 *   stats       opcional: enlace a las estadísticas del partido
 *   cronica     opcional: { titulo: "...", texto: "párrafo 1\n\npárrafo 2" }
 *               video opcional dentro de cronica: { archivo: "video/xxx.mp4", poster: "video/xxx.jpg", despues: 3, pie: "..." }
 *               (sale en bucle y sin sonido tras el párrafo número `despues`)
 *   nota        opcional: aviso que se muestra en la ficha
 *   cartel      opcional: cartel de la ficha con foto
 *               { foto: "img/carteles/j01.jpg", encuadre: "50% 40%", lema: "¡A llenar la grada!" }
 *   convocatoria opcional: imagen de la convocatoria (1080×1920), sale en la ficha y en Inicio
 *               "img/convocatorias/j03-bilbao.jpg"
 *               encuadre y lema son opcionales (lema por defecto según casa/fuera)
 *
 * Equipo: escudo = ruta a su logo (img/escudos/<id>.png). Sin escudo se muestran sus siglas.
 *
 * Vídeo destacado de Inicio (opcional; borrar el bloque `video` para quitar la tarjeta):
 *   { titulo, etiqueta, texto, archivo: "video/xxx.mp4", poster: "video/xxx.jpg", duracion: "1:21" }
 */

window.DATOS = {
  temporada: "2026/27",
  competicion: "1ª División Masculina",
  nosotros: "iruna",

  video: {
    titulo: "Volvemos al agua",
    etiqueta: "Videoclip · Temporada 26/27",
    texto: "La vieja guardia ha vuelto. Dale al play con sonido.",
    archivo: "video/volvemos-al-agua.mp4",
    poster: "video/volvemos-al-agua.jpg",
    duracion: "1:21",
  },

  equipos: {
    iruna:     { nombre: "WP Iruña 9802",           corto: "Iruña",      sigla: "IRU" },
    sestao:    { nombre: "Sestao",                  corto: "Sestao",     sigla: "SES", escudo: "img/escudos/sestao.png" },
    lauro:     { nombre: "Lauro",                   corto: "Lauro",      sigla: "LAU", escudo: "img/escudos/lauro.png" },
    cdb:       { nombre: "Club Deportivo Bilbao",   corto: "C.D. Bilbao", sigla: "CDB", escudo: "img/escudos/cdb.png" },
    lautada:   { nombre: "Lautada",                 corto: "Lautada",    sigla: "LTD", escudo: "img/escudos/lautada.png" },
    np:        { nombre: "Náutica de Portugalete",  corto: "Portugalete", sigla: "NPO", escudo: "img/escudos/np.png" },
    askartza:  { nombre: "Askartza",                corto: "Askartza",   sigla: "ASK", escudo: "img/escudos/askartza.png" },
    larraina:  { nombre: "Larraina",                corto: "Larraina",   sigla: "LAR", escudo: "img/escudos/larraina.png" },
    leioa:     { nombre: "Leioa",                   corto: "Leioa",      sigla: "LEI", escudo: "img/escudos/leioa.png" },
    urgara:    { nombre: "Urgara",                  corto: "Urgara",     sigla: "URG", escudo: "img/escudos/urgara.png" },
    donosti:   { nombre: "Donosti",                 corto: "Donosti",    sigla: "DON", escudo: "img/escudos/donosti.png" },
    urbatb:    { nombre: "Urbat B",                 corto: "Urbat B",    sigla: "URB", escudo: "img/escudos/urbatb.png" }
  },

  /*
   * PISCINAS — destino del enlace a Google Maps ("Cómo llegar") de cada piscina.
   * La clave es el nombre tal cual aparece en `piscina` o en `lugar`.
   * Valor: coordenadas "lat,lng" (sacadas de Clupik) o una dirección de texto.
   */
  /*
   * PLANTILLA Y ESTADÍSTICAS — se copian de Clupik después de cada partido.
   *   pj partidos jugados · goles · penMarcados · penFallados · penCometidos
   *   rojas (tarjetas rojas)
   * Las manzanadas se calculan solas: roja = 5, penalti fallado = 2, penalti cometido = 1, penalti marcado = −1.
   * manzanadasExtra (opcional): manzanadas que no salen en el acta y pone el vestuario.
   * Cara de cada jugador: img/plantilla/<id>.svg (cabezones de los Iruña Toons).
   */
  plantilla: [
    { id: "larry",    apodo: "Larry",    portero: true, pj: 7, goles: 0, penMarcados: 0, penFallados: 0, penCometidos: 1, rojas: 0 },
    { id: "angel",    apodo: "Ángel",    pj: 8, goles: 6, penMarcados: 0, penFallados: 0, penCometidos: 0, rojas: 1, manzanadasExtra: 1 },
    { id: "beor",     apodo: "Beor",     pj: 9, goles: 9, penMarcados: 0, penFallados: 0, penCometidos: 5, rojas: 0 },
    { id: "juli2",    apodo: "Juli II",  pj: 5, goles: 10, penMarcados: 0, penFallados: 0, penCometidos: 0, rojas: 0 },
    { id: "aritz",    apodo: "Aritz",    pj: 4, goles: 2, penMarcados: 0, penFallados: 0, penCometidos: 1, rojas: 0 },
    { id: "iker",     apodo: "Iker",     pj: 9, goles: 8, penMarcados: 3, penFallados: 0, penCometidos: 1, rojas: 0, manzanadasExtra: 1 },
    { id: "tainta",   apodo: "Tainta",   pj: 7, goles: 14, penMarcados: 0, penFallados: 2, penCometidos: 2, rojas: 0, manzanadasExtra: 1 },
    { id: "iglesias", apodo: "Iglesias", pj: 8, goles: 10, penMarcados: 0, penFallados: 0, penCometidos: 0, rojas: 0 },
    { id: "eguilaz",  apodo: "Eguilaz",  pj: 5, goles: 9, penMarcados: 1, penFallados: 0, penCometidos: 0, rojas: 1 },
    { id: "julen",    apodo: "Julen",    pj: 7, goles: 30, penMarcados: 3, penFallados: 1, penCometidos: 1, rojas: 1, manzanadasExtra: 3 },
    { id: "reclu",    apodo: "Reclu",    pj: 4, goles: 1, penMarcados: 1, penFallados: 0, penCometidos: 0, rojas: 0, manzanadasExtra: 1 },
    { id: "rafa",     apodo: "Rafa",     pj: 8, goles: 4, penMarcados: 0, penFallados: 0, penCometidos: 0, rojas: 1, manzanadasExtra: 2 },
    { id: "juli1",    apodo: "Juli I",   pj: 7, goles: 0, penMarcados: 0, penFallados: 0, penCometidos: 1, rojas: 0, manzanadasExtra: 3 },
    { id: "bartu",    apodo: "Bartu",    pj: 1, goles: 1, penMarcados: 0, penFallados: 0, penCometidos: 0, rojas: 0 },
    { id: "labairu",  apodo: "Labairu",  pj: 7, goles: 8, penMarcados: 0, penFallados: 0, penCometidos: 2, rojas: 0 },
    { id: "borja",    apodo: "Borja",    pj: 8, goles: 15, penMarcados: 1, penFallados: 0, penCometidos: 6, rojas: 0 },
    { id: "murua",    apodo: "Murua",    pj: 5, goles: 0, penMarcados: 0, penFallados: 0, penCometidos: 2, rojas: 0, manzanadasExtra: 1 },
    { id: "txema",    apodo: "Txema",    pj: 0, goles: 0, penMarcados: 0, penFallados: 0, penCometidos: 0, rojas: 0 },
    { id: "echandi",  apodo: "Echandi",  pj: 4, goles: 2, penMarcados: 1, penFallados: 0, penCometidos: 0, rojas: 0 },
    { id: "olabe",    apodo: "Olabe",    pj: 5, goles: 1, penMarcados: 0, penFallados: 0, penCometidos: 1, rojas: 0, manzanadasExtra: 3 }
  ],

  piscinas: {
    "UPNA":                             "42.7967038,-1.6295517",
    "Behekosoloa Kiroldegia":           "Lauro Ikastola, Loiu",
    "Claret Askartza Kiroldegia":       "Polideportivo Claret Askartza, Sarriena Auzoa 173, Leioa",
    "Complejo Deportivo Mendizorrotza": "42.83164559999999,-2.7215201",
    "Sakoneta Kiroldegia":              "43.3247191,-2.9881035",
    "Orbea Kiroldegia":                 "43.1873424,-2.4630009",
    "Club Deportivo Bilbao":            "43.264712,-2.934510999999999",
    "Polideportivo Las Llanas":         "Polideportivo Las Llanas, Alameda las Llanas 12, Sestao",
    "P.M. Muelle de Txurruka":          "43.32620180000001,-3.0217049000000316",
    "C.D. Larraina":                    "42.81713389999999,-1.6551422",
    "Azken Portu Kiroldegia":           "43.34144320000001,-1.7763287999999875",
    "Altza Kiroldegia":                 "43.3184398,-1.9276579"
  },

  partidos: [
    // ---------- 1ª VUELTA ----------
    { id: "p01", fecha: "2026-10-10", hora: "15:00", local: "iruna",    visitante: "sestao",   piscina: "UPNA",
      resultado: { local: 13, visitante: 12 },
      parciales: [[4,3],[3,3],[4,1],[2,5]],
      goleadores: [
        { nombre: "Juli II", goles: 3 }, { nombre: "Beor", goles: 2 }, { nombre: "Borja", goles: 2 },
        { nombre: "Iglesias", goles: 2 }, { nombre: "Ángel", goles: 1 }, { nombre: "Iker", goles: 1 },
        { nombre: "Julen", goles: 1 }, { nombre: "Bartu", goles: 1 }
      ],
      stats: "https://clupik.pro/es/tournament/1343463/match/145658057/results",
      cronica: { titulo: "Iglesias firma el 13-12 y el primer infarto de la temporada",
                 texto: "Hay estrenos tranquilos y luego está el del Iruña. En dos minutos el Sestao ya mandaba 0-2 y en la grada de la UPNA más de uno empezó a echar cuentas. Falsa alarma: Juli II abrió la lata, Iker empató de penalti y Beor se marcó un doblete antes de acabar el primer cuarto (4-3). En la grada ya se escuchaba «¡Beorlegui, MVP!».\n\nA partir de ahí, waterpolo del bueno. Defensa con dientes, un 71 % de acierto en superioridad y goles repartidos entre ocho jugadores, hasta cerrar el tercer cuarto con un 11-7 que olía a victoria tranquila. Tan tranquila que alguien debió de pensar que así no tenía gracia.\n\nEl último cuarto arrancó con alguna manzanada de la casa, los árbitros en modo ahorro de silbato y un tal Jon Ruiz decidido a hacer el partido de su vida: cuatro goles en el último cuarto, seis en total, y 12-12 a falta de cuatro minutos. La grada, con el corazón en la garganta.\n\nPero los héroes aparecen cuando hacen falta. Con 2:19 por jugar, Iglesias, que ya había marcado el 12-9, clavó el 13-12. Quedaba aguantar, y se aguantó: ni el tiempo muerto del Sestao a 15 segundos del final cambió nada. Primera jornada, primera victoria y primer infarto. Si toda la liga va a ser así, que la federación vaya mandando desfibriladores." },
      cartel: { foto: "img/carteles/j01.jpg", encuadre: "45% 45%", lema: "¡A por ellos!" } },
    { id: "p02", fecha: "2026-10-18", hora: "15:00", local: "lauro",    visitante: "iruna",    piscina: "Behekosoloa Kiroldegia",
      resultado: { local: 11, visitante: 9 },
      parciales: [[3,2],[2,3],[3,2],[3,2]],
      goleadores: [
        { nombre: "Beor", goles: 2 }, { nombre: "Borja", goles: 2 }, { nombre: "Ángel", goles: 1 },
        { nombre: "Iker", goles: 1 }, { nombre: "Tainta", goles: 1 }, { nombre: "Labairu", goles: 1 },
        { nombre: "Rafa", goles: 1 }
      ],
      stats: "https://clupik.pro/es/tournament/1343463/match/145658060/results",
      cronica: { titulo: "Se escapó en Loiu: Lauro 11, Iruña 9",
                 texto: "Segundo partido del día y con todo en contra. A las bajas de Juli II, Julen, Aritz y Eguilaz se sumó la de Larry, fuera del agua por el dedo de la mañana. Bajo los palos se puso Juan Olabe y cumplió con nota: Lauro solo marcó una de sus ocho superioridades y, con 9-8 en el último cuarto, se quedó sin el gol de un penalti.\n\nEl partido fue igualado de principio a fin. Lauro se puso 3-1 y 5-3, y el Iruña respondió las dos veces: Beor firmó el 5-5 del descanso, y Tainta y Ángel el 7-7 del tercer cuarto. En ataque, cuatro de cinco superioridades y goles de siete jugadores, Rafa incluido, que jugó con el hombro tocado.\n\nPero cada vez que nos acercábamos, Lauro encontraba respuesta. Iker puso el 9-8 y Borja el 10-9 a falta de 2:23; Unzilla cerró el 11-9 a 16 segundos del final. Dos partidos en un día, la enfermería llena y los puntos para Loiu. Toca recuperar a la gente: el domingo 25 viene el Bilbao a la UPNA." },
      cartel: { foto: "img/carteles/j02.jpg", encuadre: "35% 40%" } },
    { id: "p03", fecha: "2026-10-25", hora: "11:00", local: "iruna",    visitante: "cdb",      piscina: "UPNA",
      resultado: { local: 21, visitante: 10 },
      parciales: [[6,3],[4,1],[5,3],[6,3]],
      goleadores: [
        { nombre: "Tainta", goles: 4 }, { nombre: "Labairu", goles: 4 }, { nombre: "Julen", goles: 3 },
        { nombre: "Ángel", goles: 2 }, { nombre: "Echandi", goles: 2 }, { nombre: "Iker", goles: 2 },
        { nombre: "Beor", goles: 1 }, { nombre: "Borja", goles: 1 }, { nombre: "Rafa", goles: 1 },
        { nombre: "Reclu", goles: 1 }
      ],
      stats: "https://clupik.pro/es/tournament/1343463/match/145658067/results",
      cronica: { titulo: "Iruña 21, Bilbao 10: festival en la UPNA, con manzanas de postre",
                 texto: "Hay domingos en los que el waterpolo se pone serio y domingos como el de hoy. A los 20 segundos Julen ya había estrenado el marcador y, aunque el Bilbao empató enseguida, el primer cuarto se cerró 6-3 con Iker clavando un penalti a ocho segundos de la bocina. Al descanso, 10-4, y en la grada de la UPNA ya se hablaba más del vermú que del partido.\n\nAtrás, Juan Olabe volvió a ponerse el gorro 1 y el Bilbao se encontró con un muro: falló un penalti con 6-3 y solo sacó provecho de 5 de sus 13 superioridades. Mientras tanto, arriba, el Iruña se marcó un 9-1 entre el 5-3 y el 14-4 que dejó el partido visto para sentencia antes de acabar el tercer cuarto.\n\nLo de los goles fue un reparto de los que gustan: diez goleadores distintos. Tainta y Labairu firmaron cuatro cada uno (tres de Labairu en el último cuarto, que es cuando se cobran las horas extra) y Julen hizo tres. Echandi estrenó su cuenta con el Iruña por partida doble, y Reclu, el de la clarísima de Askartza, se quitó la espina con su primer gol de la temporada, de penalti y sin temblar. Cuatro penaltis a favor, cuatro dentro: dos de Iker, uno de Echandi y otro de Reclu.\n\nPero esto es el Iruña, y ni ganando de once nos libramos del Manzano. El vestuario reparte manzanadas a Murua, por coleccionar tres expulsiones y ver el final desde el banquillo; a Tainta y a Juli I, por regalarle el balón al contrario como quien reparte caramelos en la cabalgata; a Rafa, por no sacársela bien; y a Julen, que a un metro del portero decidió que lo más sensato era pasársela a él. Con esto Tainta sale del partido como máximo goleador del equipo, empatado con Beor, y líder del Manzano del año. Hay que valer.\n\nPrimera goleada de la temporada, 6 puntos, séptimos en la tabla y la diferencia de goles otra vez en positivo. El sábado toca Vitoria: Lautada, a las 16:30 en Mendizorrotza. Que alguien guarde las manzanas para el viaje." },
      cartel: { foto: "img/carteles/j03-manzanos.jpg", encuadre: "50% 30%", lema: "No seáis manzanos\ny no os confiéis" },
      convocatoria: "img/convocatorias/j03-bilbao.jpg?v=2" },
    { id: "p04", fecha: "2026-10-31", hora: "16:30", local: "lautada",  visitante: "iruna",    piscina: "Complejo Deportivo Mendizorrotza",
      resultado: { local: 10, visitante: 18 },
      parciales: [[3,5],[1,6],[2,3],[4,4]],
      goleadores: [
        { nombre: "Julen", goles: 7 }, { nombre: "Tainta", goles: 3 }, { nombre: "Iglesias", goles: 3 },
        { nombre: "Ángel", goles: 2 }, { nombre: "Labairu", goles: 2 }, { nombre: "Rafa", goles: 1 }
      ],
      stats: "https://clupik.pro/es/tournament/1343463/match/145658073/results",
      cronica: { titulo: "Lautada 10, Iruña 18: una parte de cine y otra de manzanas",
                 texto: "Víspera de Halloween en Mendizorrotza, y el Iruña salió disfrazado de equipo serio. Rafa estrenó el marcador en el primer minuto, Labairu hizo el 0-2 y el primer cuarto se cerró 3-5. En el segundo, el disfraz nos quedaba todavía mejor: parcial de 1-6, 4-11 al descanso y seis de ocho superioridades dentro. Un waterpolo de los que se enseñan en los cursillos.\n\nLo de Julen merece párrafo propio: siete goles. En el segundo cuarto falló un penalti y, cuatro segundos después, la metió igual, como si el portero no le hubiera parado nada. Tras él, Tainta e Iglesias con tres cada uno (Iglesias firmó el 10-18 final), Ángel y Labairu con dos, y Rafa. Atrás, Larry volvió bajo los palos con el dedo ya en su sitio, y Lautada solo sacó una de sus cinco superioridades.\n\nAhora, en honor a la verdad: entraba un sol que rebotaba en el agua y dejaba a más de uno jugando a ciegas. Es la mejor excusa que tenemos para lo que vino después, y pensamos usarla. Porque tras el descanso, con el partido ya encarrilado, abrió el mercado de las manzanas. Aquí va el resumen del tercer y el cuarto cuarto:\n\nLa jugada de la tarde fue de Juan Olabe: se quedó solo delante del portero, amagó una vez, amagó otra, siguió amagando hasta que el sol cambió de sitio… y falló. El vestuario, que no perdona, le cuelga dos manzanas por la jugada. Juli I tampoco quiso quedarse fuera de la foto: dos veces se vio en el 5 con un compañero esperando el pase de gol, y las dos decidió que lo suyo era tirar. Mal, además. Manzana al canto, y de propina regaló el penalti del 8-16. Resultado: la segunda parte la ganamos 7-6, que en el Iruña viene a ser casi un empate moral.\n\nTercera victoria, 9 puntos y sextos en la tabla. Julen sale de Vitoria como máximo goleador del equipo y, con el penalti fallado, empatado con Tainta en lo más alto del Manzano del año. Así es el Iruña: lo que da con una mano, lo quita con la otra. El domingo 8 viene Portugalete a la UPNA, a las 10:30. Que alguien lleve gafas de sol, por si acaso.",
                 video: { archivo: "video/j04-manzanas.mp4", poster: "video/j04-manzanas.jpg", despues: 3,
                          pie: "Resumen del 3.º y 4.º cuarto. Dale al sonido 🔊" } },
      cartel: { foto: "img/carteles/j04.jpg", encuadre: "15% 50%" } },
    { id: "p05", fecha: "2026-11-08", hora: "10:30", local: "iruna",    visitante: "np",       piscina: "UPNA",
      resultado: { local: 13, visitante: 18 },
      parciales: [[4,5],[4,4],[3,7],[2,2]],
      goleadores: [
        { nombre: "Julen", goles: 4 }, { nombre: "Juli II", goles: 3 }, { nombre: "Borja", goles: 2 },
        { nombre: "Iglesias", goles: 2 }, { nombre: "Beor", goles: 1 }, { nombre: "Eguilaz", goles: 1 }
      ],
      stats: "https://clupik.pro/es/tournament/1343463/match/145658078/results",
      cronica: { titulo: "Iruña 13, Portugalete 18: se plantó cara hasta el final",
                 texto: "Domingo, 10:30, y enfrente uno de los cocos de la liga: el Portugalete, el ataque más goleador del campeonato, con 85 goles en cuatro partidos. El Iruña salió sin complejos. Julen abrió de penalti a los 17 segundos y Beor hizo el 2-0 antes del primer minuto. Eguilaz volvió a ponernos por delante (3-2), Juli II empató a cuatro y solo un gol de Pocero a 17 segundos de la bocina dejó el primer cuarto en 4-5.\n\nFue un partido de mucho nivel, de los que se juegan con los dientes apretados. Portugalete apretó en el segundo cuarto hasta el 4-7 y el Iruña respondió con carácter: Iglesias, Borja por partida doble y Julen, a siete segundos del descanso, dejaron el 8-9. En el tercero, más de lo mismo. Cada vez que se iban, volvíamos: Julen puso el 9-11, Iglesias el 10-12 y Juli II el 11-12 a falta de 1:41.\n\nAhí se rompió el partido. En el último minuto y medio del tercer cuarto, el Portugalete metió cuatro goles seguidos, dos de Sanado, uno de De Lucas y otro de Riol a un segundo de la bocina, con la tercera exclusión de Beor por en medio, y se fue al último cuarto con 11-16. Es lo que tiene un equipo tan potente: te perdona poco. Nos pitaron doce exclusiones, sacaron cuatro de esas superioridades, y Riol y De Lucas, con cuatro goles cada uno, castigaron cada despiste.\n\nPero este equipo no sabe bajar los brazos. El último cuarto acabó 2-2, con Juli II y Julen cerrando el 13-18. Julen se fue a cuatro goles, Juli II a tres, y Borja e Iglesias a dos. Y un dato que dice mucho del trabajo atrás: Barcina, su máximo goleador de la liga, se fue de la UPNA sin marcar.\n\nEso sí, el Manzano no descansa ni en los días de pelea. Las estadísticas dejan dos rojas, a Eguilaz y a Ángel, y los penaltis cometidos de Borja e Iker. El vestuario, además, le cuelga a Ángel una manzanada extra por estrellarla en el larguero a un metro y con la portería vacía. Y aquí viene lo gordo, porque hoy hemos asistido a una remontada histórica. Ángel llegó a la UPNA con el expediente inmaculado: cero manzanadas en cinco partidos, el ejemplo que se pone a los cadetes. En 32 minutos ha pasado de no tener ninguna a ser líder en solitario del Manzano del año, con seis, por delante de Tainta, Julen y Eguilaz. Ni en el Bernabéu se recuerdan remontadas así. Desde hoy, el vestuario ya sabe a quién mirar cuando caiga la primera manzana.\n\nY para acabar, lo más importante: desde la grada, la afición sale muy orgullosa de este equipo. Por la cara que se le plantó a un rival tan potente, por lo que se peleó cada balón hasta el último segundo y porque, en muchas fases del partido, en la UPNA se vio waterpolo de muy alto nivel. Así se pierde con la cabeza bien alta. Seguimos sextos, con 9 puntos, y con muchas ganas de más. El sábado 21 toca derbi: Larraina, en la UPNA, a las 18:00." },
      cartel: { foto: "img/carteles/j05.jpg", encuadre: "52% 30%" },
      convocatoria: "img/convocatorias/j05-portugalete.jpg?v=2" },
    { id: "p06", fecha: "2026-10-18", hora: "10:30", local: "askartza", visitante: "iruna",    piscina: "Claret Askartza Kiroldegia",
      resultado: { local: 12, visitante: 3 },
      parciales: [[3,1],[3,0],[3,1],[3,1]],
      goleadores: [
        { nombre: "Beor", goles: 1 }, { nombre: "Eguilaz", goles: 1 }, { nombre: "Tainta", goles: 1 }
      ],
      stats: "https://clupik.pro/es/tournament/1343463/match/145658086/results",
      cronica: { titulo: "Larry, estelar en Askartza: 12-3 y a por Lauro",
                 texto: "Domingo, 10:30 de la mañana, y enfrente el Askartza B: joven, rápido y con dos victorias en el bolsillo. El Iruña llegaba con la enfermería llena y el banquillo corto, sin Juli II, Julen ni Aritz, con Rafa tocado del hombro e Iglesias de la espalda. Y aun así el primero en celebrar fue Beor, que a los 32 segundos ya había puesto el 0-1. Ese ratito de liderato no nos lo quita nadie.\n\nDuró lo que duró. Askartza le dio la vuelta en el último minuto y medio del primer cuarto (3-1) y a partir de ahí impuso piernas y ritmo: ocho goles seguidos hasta el 8-1 del tercer cuarto, cuando Eguilaz cortó la sangría con el 8-2. Desde ese momento el partido fue suyo, y no hay que darle más vueltas.\n\nLo que sí hay que contar es lo de Larry. Askartza tiró seis penaltis y marcó uno. Jugó siete superioridades y marcó una. Y por en medio, un uno contra uno tras otro que Larry fue sacando con una mano, con la otra y con lo que hiciera falta. Sin él, el marcador habría sido de otro deporte. En el último cuarto se le salió un dedo y tuvo que dejar el agua; entró Iglesias, con su espalda dolorida y el gorro 13, a defender la portería. Eso es tener equipo.\n\nEl resto del parte: estreno de Echandi con el Iruña, expulsión de bautismo incluida, y una mañana completita de Tainta, que falló un penalti, cometió otro y marcó el 12-3 quince segundos después del tiempo muerto de Miriam. Con eso y los tres penaltis que cometió Borja, los dos se reparten el liderato del Manzano del año. El vestuario, además, le apunta una manzanada a Reclu por fallar una clarísima de esas que no se fallan. Y ahora, hielo para el dedo de Larry, paciencia para la espalda de Iglesias y la mirada en Loiu: a las tres toca Lauro, y ese es el partido que de verdad había que ganar hoy.\n\nÚltima hora: buenas noticias desde la enfermería. Lo de Larry no es rotura, solo se le salió la falange del meñique. Ya está mejor y pronto lo tendremos de vuelta bajo los palos." },
      cartel: { foto: "img/carteles/j06.jpg", encuadre: "25% 50%" } },
    { id: "p07", fecha: "2026-11-21", hora: "18:00", local: "iruna",    visitante: "larraina", piscina: "UPNA",
      resultado: { local: 23, visitante: 7 },
      parciales: [[5,1],[8,2],[4,3],[6,1]],
      goleadores: [
        { nombre: "Julen", goles: 5 }, { nombre: "Eguilaz", goles: 4 }, { nombre: "Borja", goles: 3 },
        { nombre: "Tainta", goles: 3 }, { nombre: "Beor", goles: 2 }, { nombre: "Iglesias", goles: 2 },
        { nombre: "Juli II", goles: 1 }, { nombre: "Iker", goles: 1 }, { nombre: "Rafa", goles: 1 },
        { nombre: "Olabe", goles: 1 }
      ],
      stats: "https://clupik.pro/es/tournament/1343463/match/145658090/results",
      cronica: { titulo: "Iruña 23, Larraina 7: derbi engrasado y manzanas de postre",
                 texto: "Sábado, 18:00, UPNA. Derbi contra el Larraina y un Iruña que ya llega engrasado: tanto, que el partido se decidió antes de que a muchos en la grada les diera tiempo a sentarse. Julen abrió con un penalti a los dos minutos, Juli II hizo el 2-0, Eguilaz y otra vez Julen pusieron el 4-0, y Eguilaz cerró el 5-0. El Larraina estrenó su cuenta a siete segundos de la bocina del primer cuarto, de penalti. Fue casi un detalle de cortesía.\n\nEl segundo cuarto fue un monólogo: 8-2. Marcaron Tainta, Borja, Julen, Beor y Juan Olabe, que se estrenó como goleador con el 10-3. Después, Julen, Eguilaz y otra vez Julen, que firmó el 13-3 a un segundo del descanso, por si alguien pensaba irse al bar antes de tiempo.\n\nLa segunda parte sirvió para repartir minutos y goles. Iglesias metió dos, Tainta y Borja dejaron el 17-6 del tercer cuarto, y en el último cuarto llovió: Eguilaz de penalti, Rafa, Beor, Borja y Tainta. Y el 23-7, a diez segundos del final, lo marcó Iker. El mismo Iker que esta tarde se presentó con toda la puntualidad del mundo… en la piscina del Larraina. Jugábamos en casa, en la UPNA. Llegó, eso sí, a tiempo de cerrar la cuenta.\n\nLos números son de los que se enmarcan. Marcaron diez jugadores distintos: Julen 5, Eguilaz 4, Borja 3, Tainta 3, Beor 2, Iglesias 2, y Juli II, Iker, Rafa y Olabe uno cada uno. Julen ya lleva 26 en seis partidos. Atrás, el Larraina solo hizo cuatro goles en juego en 32 minutos; los otros tres fueron de penalti. Sacó una de sus seis superioridades, y Mateo Soler, que llegaba con 20 goles en cuatro partidos, se quedó en tres. Lo del informe del rival, esta vez, salió de cine. Y Ángel, retratado.\n\nPero esto es el Iruña, y ni ganando de dieciséis cierra el Manzano. Tainta falló un penalti (dos manzanas) y Larry, Beor y Aritz cometieron uno cada uno. Juli I vio el final desde el banquillo tras tres exclusiones. El vestuario, además, reparte extras: una para Iker, por el GPS; otra para Juan Olabe, por no sacarse una falta que estaba pidiendo a gritos; y una para Julen, por insistencia de Iglesias y de Tainta, que no pararon hasta que se la apuntaron: se quedó solo delante del portero, amagó una vez, amagó dos… hasta ocho, la perdió, y el Larraina nos la metió a la contra. Parece que en este equipo los amagos se contagian. Que Tainta, con un penalti fallado esta misma tarde, ande repartiendo manzanas a los demás tiene su mérito.\n\nY novedad en el reglamento del Manzano: desde hoy, cada penalti marcado resta una manzana. Hasta ahora el fallado costaba dos y el marcado no daba nada, y eso era mucho castigo para los valientes que cogen el balón en los cinco metros. La norma vale para toda la temporada, así que la tabla se recalcula entera. Hoy Julen y Eguilaz ya se descuentan uno cada uno. Iker, con sus tres penaltis dentro, se queda en −1, igual que Echandi: los primeros con manzanas en negativo, el Manzano les debe una. Y Tainta, que de penaltis marcados no anda sobrado, no rasca nada y sigue líder del Manzano del año con 7, por delante de Ángel (6) y Borja (5). El Manzano no entiende de goleadas.\n\nCon esta victoria llegamos a 15 puntos y nos quedamos en el grupo de arriba, empatados con Donosti y Leioa. Y precisamente el Donosti, que hoy le ha ganado al Askartza, es el siguiente: domingo 13 de diciembre, a las 11:00 en la UPNA. En la UPNA, Iker. En la UPNA." },
      cartel: { foto: "img/carteles/j06.jpg", encuadre: "25% 50%", lema: "El derbi\nse queda en casa" },
      convocatoria: "img/convocatorias/j07-larraina.jpg" },
    { id: "p08", fecha: "2027-02-13", hora: "13:25", local: "leioa",    visitante: "iruna",    piscina: "Sakoneta Kiroldegia", resultado: null },
    { id: "p09", fecha: "2027-01-30", hora: "16:00", local: "iruna",    visitante: "urgara",   piscina: "UPNA", resultado: null,
      nota: "Aplazado del 6 de diciembre.",
      cartel: { foto: "img/carteles/j03-manzanos.jpg", encuadre: "50% 30%", lema: "No seáis manzanos\ny no os confiéis" } },
    { id: "p10", fecha: "2026-12-13", hora: "11:00", local: "iruna",    visitante: "donosti",  piscina: "UPNA",
      resultado: { local: 10, visitante: 11 },
      parciales: [[5,3],[0,3],[4,2],[1,3]],
      goleadores: [
        { nombre: "Julen", goles: 4 }, { nombre: "Borja", goles: 2 }, { nombre: "Juli II", goles: 2 },
        { nombre: "Eguilaz", goles: 1 }, { nombre: "Labairu", goles: 1 }
      ],
      stats: "https://clupik.pro/es/tournament/1343463/match/145658110/results",
      cartel: { foto: "img/carteles/j10.jpg", encuadre: "55% 40%" },
      convocatoria: "img/convocatorias/j10-donosti.jpg" },
    { id: "p11", fecha: "2027-02-12", hora: "21:15", local: "urbatb",   visitante: "iruna",    piscina: "Orbea Kiroldegia", resultado: null },

    // ---------- 2ª VUELTA ----------
    { id: "p12", fecha: "2027-01-09", hora: null, franja: "Mañana", local: "cdb",    visitante: "iruna", piscina: "Club Deportivo Bilbao", resultado: null,
      nota: "Adelantado del 30 de enero. Doble jornada en Bizkaia: Bilbao por la mañana y Sestao por la tarde." },
    { id: "p13", fecha: "2027-01-09", hora: "20:15", local: "sestao", visitante: "iruna", piscina: "Polideportivo Las Llanas", resultado: null,
      nota: "Adelantado del 16 de enero. Doble jornada en Bizkaia: Bilbao por la mañana y Sestao por la tarde." },
    { id: "p14", fecha: "2027-01-24", hora: "12:00", local: "iruna",    visitante: "lauro",    piscina: "UPNA", resultado: null },
    { id: "p15", fecha: "2027-02-07", hora: "12:00", local: "iruna",    visitante: "lautada",  piscina: "UPNA", resultado: null },
    { id: "p16", fecha: "2027-02-13", hora: "18:00", local: "np",       visitante: "iruna",    piscina: "P.M. Muelle de Txurruka", resultado: null },
    { id: "p17", fecha: "2027-02-21", hora: "11:00", local: "iruna",    visitante: "askartza", piscina: "UPNA", resultado: null },
    { id: "p18", fecha: "2027-02-27", hora: null, local: "larraina", visitante: "iruna",    piscina: "C.D. Larraina", resultado: null },
    { id: "p19", fecha: "2026-11-14", hora: "15:45", local: "iruna",    visitante: "leioa",    piscina: "UPNA",
      resultado: { local: 20, visitante: 16 },
      parciales: [[5,5],[6,3],[4,5],[5,3]],
      goleadores: [
        { nombre: "Julen", goles: 6 }, { nombre: "Borja", goles: 3 }, { nombre: "Iker", goles: 3 },
        { nombre: "Aritz", goles: 2 }, { nombre: "Tainta", goles: 2 }, { nombre: "Eguilaz", goles: 2 },
        { nombre: "Iglesias", goles: 1 }, { nombre: "Juli II", goles: 1 }
      ],
      stats: "https://clupik.pro/es/tournament/1343463/match/145658166/results",
      cronica: { titulo: "Iruña 20, Leioa 16: partidazo y un uno más de diez",
                 texto: "Sábado, 15:45, UPNA. Enfrente, un Leioa que venía de ganar en Larraina dos horas antes y que se guardaba una sorpresa: Markel Garay y Aitor Hernando, sus dos máximos goleadores, no habían jugado por la mañana y se pusieron el gorro para nosotros con las piernas frescas. Garay lo dejó claro enseguida, con cuatro goles en el primer cuarto. Aritz abrió el marcador en superioridad, pero el Leioa le dio la vuelta hasta el 2-4. Ahí apareció el equipo: Iker, Julen e Iglesias pusieron el 5-4, y solo otro de Garay a diez segundos de la bocina dejó el 5-5.\n\nFue un partidazo de verdad. Intenso, serio, sin un segundo de respiro, y con un Iruña que jugó muy, muy bien. En el segundo cuarto llegó el primer golpe: Tainta, Iker y Julen por partida doble, 9-5 y tiempo muerto del Leioa. Se acercaron con dos penaltis y un gol de Calvo, pero Julen, a dos segundos del descanso, dejó el 11-8.\n\nEl tercer cuarto fue el del susto. Lander Gallego se puso a marcar como si no hubiera mañana, cuatro goles en el cuarto, y Hernando empató a 11. Miriam, que ya llevaba una amarilla de recuerdo, paró el partido, y el equipo respondió como responden los grandes: dos goles seguidos de Borja para el 13-11. Garay falló un penalti, y Aritz y Juli II, este a diez segundos del final, mantuvieron la renta: 15-13.\n\nY al último cuarto, con el corazón en un puño. Becerra y Garay empataron a 15 con seis minutos por jugar, y en la grada ya se olía otro infarto como el del Sestao. Pero esta vez no. Tiempo muerto de Miriam, Julen puso el 16-15 y Borja el 17-15. Calvo recortó, y Eguilaz se marcó un doblete en treinta segundos (19-16). Iker cerró el 20-16 con 1:24 por jugar. Un 5-1 justo cuando más quemaba. Al Leioa se le acabó la paciencia en el último minuto: roja para Cacho y otra para su entrenadora.\n\nLa clave, el uno más. El Iruña metió 8 de sus 10 superioridades, un 80 % de los que no se ven todos los días: tres de Julen, dos de Borja, dos de Aritz y una de Iglesias. Atrás, el Leioa solo sacó 2 de las 7 suyas. Julen se fue a seis goles y ya lleva 21 en cinco partidos; Borja e Iker metieron tres cada uno, y marcaron ocho jugadores distintos.\n\nEl Manzano, eso sí, no perdona ni en las victorias. Borja, que firmó tres goles, cometió también dos penaltis, y Beor uno. Con esas dos manzanadas, Borja alcanza a Ángel en lo más alto del Manzano del año: seis cada uno. Al líder en solitario la soledad le ha durado exactamente una semana. El vestuario, además, le apunta una manzanada extra a Rafa por chupársela en ataque, tirando desde el lado malo con 14 segundos de posesión todavía por delante. Menos mal que íbamos ganando y quedaba poco. Y otra para Juli I, expulsado en una contra que no llevaba ningún peligro, por el lado malo: no se separó lo suficiente y se dejó provocar la exclusión por su par del Leioa.\n\nCon esta victoria llegamos a 12 puntos y nos metemos en el grupo de arriba, igualados con Portugalete, Donosti y el propio Leioa, al que ya le hemos ganado. Y el sábado 21, a las 18:00 en la UPNA, el derbi contra el Larraina. A por él." },
      cartel: { foto: "img/carteles/j01.jpg", encuadre: "45% 45%" },
      convocatoria: "img/convocatorias/j19-leioa.jpg" },
    { id: "p20", fecha: "2027-03-13", hora: null, local: "urgara",   visitante: "iruna",    piscina: "Azken Portu Kiroldegia", resultado: null },
    { id: "p21", fecha: "2027-03-20", hora: null, local: "donosti",  visitante: "iruna",    piscina: "Altza Kiroldegia", resultado: null },
    { id: "p22", fecha: "2027-04-11", hora: "11:00", local: "iruna",    visitante: "urbatb",   piscina: "UPNA", resultado: null }
  ],

  /*
   * JORNADAS — todos los partidos de la liga, copiados de Clupik (1ª vuelta leída el 30/09/2026, 2ª vuelta el 01/10/2026, horarios revisados el 08/10/2026).
   * Cada jornada: n (número), fecha (la de la liga) y partidos.
   *   { id: "p05" }  → nuestro partido: se toma de la lista de arriba (no repetir datos).
   *   Otros partidos: { local, visitante, lugar, fecha, hora, resultado: { local: 10, visitante: 7 } }
   *   (fecha: solo si no es la de la jornada; lugar, hora y resultado pueden ir a null)
   */
  jornadas: [
    { n: 1, fecha: "2026-10-10", partidos: [
      { local: "leioa",   visitante: "lauro",   lugar: "Sakoneta Kiroldegia", hora: "13:25", resultado: { local: 22, visitante: 9 } },
      { id: "p01" },
      { local: "askartza", visitante: "lautada", lugar: "Claret Askartza Kiroldegia", hora: "16:00", resultado: { local: 16, visitante: 6 } },
      { local: "np",      visitante: "urgara",  lugar: "P.M. Muelle de Txurruka", hora: "17:00", resultado: { local: 25, visitante: 5 } },
      { local: "donosti", visitante: "urbatb",  lugar: "Altza Kiroldegia", hora: "20:00", resultado: { local: 5, visitante: 10 } },
      { local: "larraina", visitante: "cdb",     lugar: "C.D. Larraina", fecha: "2026-10-11", hora: "13:45", resultado: { local: 17, visitante: 9 } }
    ] },
    { n: 2, fecha: "2026-10-17", partidos: [
      { local: "cdb",     visitante: "leioa",   lugar: "Club Deportivo Bilbao", fecha: "2026-10-16", hora: "21:00", resultado: { local: 9, visitante: 15 } },
      { id: "p02" },
      { local: "sestao",  visitante: "donosti", lugar: "Polideportivo Las Llanas", fecha: "2027-01-24", hora: "13:15", resultado: null },
      { local: "urgara",  visitante: "urbatb",  lugar: "Azken Portu Kiroldegia", hora: "18:15", resultado: { local: 10, visitante: 14 } },
      { local: "np",      visitante: "askartza", lugar: "P.M. Muelle de Txurruka", hora: "17:00", resultado: { local: 12, visitante: 14 } },
      { local: "lautada", visitante: "larraina", lugar: "Complejo Deportivo Mendizorrotza", fecha: "2026-10-18", hora: "12:30", resultado: { local: 6, visitante: 13 } }
    ] },
    { n: 3, fecha: "2026-10-24", partidos: [
      { local: "urbatb",  visitante: "sestao",  lugar: "Orbea Kiroldegia", fecha: "2026-10-23", hora: "21:15", resultado: { local: 13, visitante: 11 } },
      { id: "p03" },
      { local: "askartza", visitante: "urgara",  lugar: "Claret Askartza Kiroldegia", hora: "18:15", resultado: { local: 17, visitante: 7 } },
      { local: "larraina", visitante: "np",      lugar: "C.D. Larraina", fecha: "2026-10-25", hora: "16:30", resultado: { local: 9, visitante: 27 } },
      { local: "leioa",   visitante: "lautada", lugar: "Sakoneta Kiroldegia", hora: "13:20", resultado: { local: 15, visitante: 9 } },
      { local: "donosti", visitante: "lauro",   lugar: "Altza Kiroldegia", hora: "18:30", resultado: { local: 13, visitante: 8 } }
    ] },
    { n: 4, fecha: "2026-10-31", partidos: [
      { local: "urgara",  visitante: "sestao",  lugar: "Azken Portu Kiroldegia", hora: "16:15", resultado: { local: 4, visitante: 26 } },
      { local: "askartza", visitante: "larraina", lugar: "Claret Askartza Kiroldegia", hora: "16:00", resultado: { local: 14, visitante: 2 } },
      { local: "cdb",     visitante: "donosti", lugar: "Club Deportivo Bilbao", hora: "15:30", resultado: { local: 7, visitante: 21 } },
      { local: "np",      visitante: "leioa",   lugar: "P.M. Muelle de Txurruka", hora: "18:00", resultado: { local: 21, visitante: 14 } },
      { local: "lauro",   visitante: "urbatb",  lugar: "Behekosoloa Kiroldegia", hora: "11:30", resultado: { local: 8, visitante: 11 } },
      { id: "p04" }
    ] },
    { n: 5, fecha: "2026-11-07", partidos: [
      { local: "sestao",  visitante: "lauro",   lugar: "Polideportivo Las Llanas", hora: "20:15", resultado: { local: 13, visitante: 11 } },
      { id: "p05" },
      { local: "larraina", visitante: "urgara",  lugar: "C.D. Larraina", fecha: "2027-02-13", hora: "16:30", resultado: null },
      { local: "leioa",   visitante: "askartza", lugar: "Sakoneta Kiroldegia", hora: "13:25", resultado: { local: 9, visitante: 18 } },
      { local: "urbatb",  visitante: "cdb",     lugar: "Orbea Kiroldegia", fecha: "2026-11-06", hora: "21:15", resultado: { local: 17, visitante: 4 } },
      { local: "donosti", visitante: "lautada", lugar: "Altza Kiroldegia", hora: "17:00", resultado: { local: 20, visitante: 8 } }
    ] },
    { n: 6, fecha: "2026-11-14", partidos: [
      { id: "p06" },
      { local: "cdb",     visitante: "sestao",  lugar: "Club Deportivo Bilbao", fecha: "2026-11-13", hora: "21:00", resultado: { local: 11, visitante: 16 } },
      { local: "larraina", visitante: "leioa",   lugar: "C.D. Larraina", hora: "13:45", resultado: { local: 12, visitante: 15 } },
      { local: "urgara",  visitante: "lauro",   lugar: "Azken Portu Kiroldegia", fecha: "2026-11-15", hora: "12:00", resultado: { local: 8, visitante: 21 } },
      { local: "np",      visitante: "donosti", lugar: "P.M. Muelle de Txurruka", fecha: "2026-11-15", hora: "12:30", resultado: { local: 7, visitante: 5 } },
      { local: "lautada", visitante: "urbatb",  lugar: "Complejo Deportivo Mendizorrotza", fecha: "2026-11-15", hora: "12:30", resultado: { local: 4, visitante: 13 } }
    ] },
    { n: 7, fecha: "2026-11-21", partidos: [
      { local: "sestao",  visitante: "lautada", lugar: "Polideportivo Las Llanas", hora: "20:15", resultado: { local: 18, visitante: 11 } },
      { id: "p07" },
      { local: "lauro",   visitante: "cdb",     lugar: "Behekosoloa Kiroldegia", hora: "18:20", resultado: { local: 11, visitante: 10 } },
      { local: "leioa",   visitante: "urgara",  lugar: "Sakoneta Kiroldegia", hora: "13:25", resultado: { local: 22, visitante: 8 } },
      { local: "urbatb",  visitante: "np",      lugar: "Orbea Kiroldegia", fecha: "2026-11-20", hora: "21:15", resultado: { local: 9, visitante: 21 } },
      { local: "donosti", visitante: "askartza", lugar: "Altza Kiroldegia", hora: "14:45", resultado: { local: 12, visitante: 9 } }
    ] },
    { n: 8, fecha: "2026-11-28", partidos: [
      { local: "askartza", visitante: "urbatb",  lugar: "Claret Askartza Kiroldegia", fecha: "2026-11-29", hora: "10:00", resultado: { local: 10, visitante: 9 } },
      { local: "larraina", visitante: "donosti", lugar: "C.D. Larraina", hora: "16:30", resultado: { local: 7, visitante: 16 } },
      { local: "urgara",  visitante: "cdb",     lugar: "Azken Portu Kiroldegia", fecha: "2026-11-29", hora: "10:00", resultado: { local: 7, visitante: 17 } },
      { local: "np",      visitante: "sestao",  lugar: "P.M. Muelle de Txurruka", hora: "19:00", resultado: { local: 23, visitante: 5 } },
      { local: "lautada", visitante: "lauro",   lugar: "Complejo Deportivo Mendizorrotza", fecha: "2027-03-06", hora: null, resultado: null },
      { id: "p08" }
    ] },
    { n: 9, fecha: "2026-12-05", partidos: [
      { id: "p09" },
      { local: "sestao",  visitante: "askartza", lugar: "Polideportivo Las Llanas", fecha: "2027-01-10", hora: "12:00", resultado: null },
      { local: "cdb",     visitante: "lautada", lugar: "Club Deportivo Bilbao", fecha: "2026-12-04", hora: "21:00", resultado: { local: 12, visitante: 11 } },
      { local: "lauro",   visitante: "np",      lugar: "Behekosoloa Kiroldegia", fecha: "2026-12-04", hora: "20:15", resultado: { local: 14, visitante: 26 } },
      { local: "urbatb",  visitante: "larraina", lugar: "Orbea Kiroldegia", hora: "14:45", resultado: { local: 21, visitante: 5 } },
      { local: "donosti", visitante: "leioa",   lugar: "Altza Kiroldegia", hora: "19:45", resultado: { local: 11, visitante: 7 } }
    ] },
    { n: 10, fecha: "2026-12-12", partidos: [
      { id: "p10" },
      { local: "askartza", visitante: "lauro",   lugar: "Claret Askartza Kiroldegia", hora: "17:45", resultado: { local: 17, visitante: 12 } },
      { local: "larraina", visitante: "sestao",  lugar: "C.D. Larraina", hora: "13:45", resultado: { local: 10, visitante: 12 } },
      { local: "urgara",  visitante: "lautada", lugar: "Azken Portu Kiroldegia", fecha: "2026-12-13", hora: "12:00", resultado: { local: 13, visitante: 20 } },
      { local: "np",      visitante: "cdb",     lugar: "P.M. Muelle de Txurruka", fecha: "2026-12-13", hora: "12:30", resultado: { local: 23, visitante: 3 } },
      { local: "leioa",   visitante: "urbatb",  lugar: "Sakoneta Kiroldegia", hora: "13:25", resultado: { local: 11, visitante: 13 } }
    ] },
    { n: 11, fecha: "2026-12-19", partidos: [
      { local: "sestao",  visitante: "leioa",   lugar: "Polideportivo Las Llanas", hora: "20:15", resultado: { local: 14, visitante: 17 } },
      { local: "cdb",     visitante: "askartza", lugar: "Club Deportivo Bilbao", hora: "15:30", resultado: { local: 10, visitante: 17 } },
      { local: "lauro",   visitante: "larraina", lugar: "Behekosoloa Kiroldegia", hora: "18:00", resultado: null },
      { local: "lautada", visitante: "np",      lugar: "Complejo Deportivo Mendizorrotza", fecha: "2026-12-20", hora: "14:15", resultado: { local: 6, visitante: 25 } },
      { id: "p11" },
      { local: "donosti", visitante: "urgara",  lugar: "Altza Kiroldegia", hora: "16:00", resultado: { local: 18, visitante: 9 } }
    ] },
    { n: 12, fecha: "2027-01-16", partidos: [
      { id: "p13" },
      { local: "cdb",     visitante: "larraina", lugar: "Club Deportivo Bilbao", hora: null, resultado: null },
      { local: "urgara",  visitante: "np",      lugar: "Azken Portu Kiroldegia", fecha: "2027-01-17", hora: "11:00", resultado: null },
      { local: "lauro",   visitante: "leioa",   lugar: "Behekosoloa Kiroldegia", hora: "18:00", resultado: null },
      { local: "lautada", visitante: "askartza", lugar: "Complejo Deportivo Mendizorrotza", hora: "19:55", resultado: null },
      { local: "urbatb",  visitante: "donosti", lugar: "Orbea Kiroldegia", fecha: "2027-01-17", hora: "14:45", resultado: null }
    ] },
    { n: 13, fecha: "2027-01-23", partidos: [
      { local: "donosti", visitante: "sestao",  lugar: "Altza Kiroldegia", fecha: "2026-10-17", hora: "17:00", resultado: { local: 14, visitante: 8 } },
      { local: "askartza", visitante: "np",      lugar: "Claret Askartza Kiroldegia", hora: null, resultado: null },
      { local: "larraina", visitante: "lautada", lugar: "C.D. Larraina", hora: null, resultado: null },
      { local: "leioa",   visitante: "cdb",     lugar: "Sakoneta Kiroldegia", hora: null, resultado: null },
      { local: "urbatb",  visitante: "urgara",  lugar: "Orbea Kiroldegia", fecha: "2027-01-22", hora: "21:15", resultado: null },
      { id: "p14" }
    ] },
    { n: 14, fecha: "2027-01-30", partidos: [
      { id: "p12" },
      { local: "urgara",  visitante: "askartza", lugar: "Azken Portu Kiroldegia", fecha: "2027-01-31", hora: "12:15", resultado: null },
      { local: "sestao",  visitante: "urbatb",  lugar: "Polideportivo Las Llanas", hora: null, resultado: null },
      { local: "np",      visitante: "larraina", lugar: "P.M. Muelle de Txurruka", hora: null, resultado: null },
      { local: "lauro",   visitante: "donosti", lugar: "Behekosoloa Kiroldegia", hora: null, resultado: null },
      { local: "lautada", visitante: "leioa",   lugar: "Complejo Deportivo Mendizorrotza", hora: null, resultado: null }
    ] },
    { n: 15, fecha: "2027-02-06", partidos: [
      { local: "larraina", visitante: "askartza", lugar: "C.D. Larraina", hora: "16:30", resultado: null },
      { local: "sestao",  visitante: "urgara",  lugar: "Polideportivo Las Llanas", fecha: "2027-02-14", hora: "13:15", resultado: null },
      { local: "leioa",   visitante: "np",      lugar: "Sakoneta Kiroldegia", hora: null, resultado: null },
      { local: "urbatb",  visitante: "lauro",   lugar: "Orbea Kiroldegia", fecha: "2027-02-05", hora: "21:15", resultado: null },
      { local: "donosti", visitante: "cdb",     lugar: "Altza Kiroldegia", hora: null, resultado: null },
      { id: "p15" }
    ] },
    { n: 16, fecha: "2027-02-13", partidos: [
      { local: "askartza", visitante: "leioa",   lugar: "Claret Askartza Kiroldegia", hora: "19:00", resultado: null },
      { local: "cdb",     visitante: "urbatb",  lugar: "Club Deportivo Bilbao", hora: null, resultado: null },
      { local: "urgara",  visitante: "larraina", lugar: "Azken Portu Kiroldegia", fecha: "2026-11-07", hora: "17:30", resultado: { local: 12, visitante: 17 } },
      { id: "p16" },
      { local: "lauro",   visitante: "sestao",  lugar: "Behekosoloa Kiroldegia", hora: null, resultado: null },
      { local: "lautada", visitante: "donosti", lugar: "Complejo Deportivo Mendizorrotza", hora: null, resultado: null }
    ] },
    { n: 17, fecha: "2027-02-20", partidos: [
      { local: "sestao",  visitante: "cdb",     lugar: "Polideportivo Las Llanas", hora: null, resultado: null },
      { local: "lauro",   visitante: "urgara",  lugar: "Behekosoloa Kiroldegia", hora: null, resultado: null },
      { local: "leioa",   visitante: "larraina", lugar: "Sakoneta Kiroldegia", hora: null, resultado: null },
      { local: "urbatb",  visitante: "lautada", lugar: "Orbea Kiroldegia", hora: null, resultado: null },
      { local: "donosti", visitante: "np",      lugar: "Altza Kiroldegia", hora: null, resultado: null },
      { id: "p17" }
    ] },
    { n: 18, fecha: "2027-02-27", partidos: [
      { local: "askartza", visitante: "donosti", lugar: "Claret Askartza Kiroldegia", hora: null, resultado: null },
      { local: "cdb",     visitante: "lauro",   lugar: "Club Deportivo Bilbao", hora: null, resultado: null },
      { id: "p18" },
      { local: "urgara",  visitante: "leioa",   lugar: "Azken Portu Kiroldegia", hora: null, resultado: null },
      { local: "np",      visitante: "urbatb",  lugar: "P.M. Muelle de Txurruka", hora: null, resultado: null },
      { local: "lautada", visitante: "sestao",  lugar: "Complejo Deportivo Mendizorrotza", hora: null, resultado: null }
    ] },
    { n: 19, fecha: "2027-03-06", partidos: [
      { local: "cdb",     visitante: "urgara",  lugar: "Club Deportivo Bilbao", hora: null, resultado: null },
      { local: "sestao",  visitante: "np",      lugar: "Polideportivo Las Llanas", hora: null, resultado: null },
      { local: "lauro",   visitante: "lautada", lugar: "Behekosoloa Kiroldegia", fecha: "2026-11-28", hora: "18:15", resultado: { local: 10, visitante: 9 } },
      { local: "urbatb",  visitante: "askartza", lugar: "Orbea Kiroldegia", hora: null, resultado: null },
      { local: "donosti", visitante: "larraina", lugar: "Altza Kiroldegia", hora: null, resultado: null },
      { id: "p19" }
    ] },
    { n: 20, fecha: "2027-03-13", partidos: [
      { local: "askartza", visitante: "sestao",  lugar: "Claret Askartza Kiroldegia", hora: null, resultado: null },
      { local: "larraina", visitante: "urbatb",  lugar: "C.D. Larraina", hora: null, resultado: null },
      { id: "p20" },
      { local: "np",      visitante: "lauro",   lugar: "P.M. Muelle de Txurruka", hora: null, resultado: null },
      { local: "lautada", visitante: "cdb",     lugar: "Complejo Deportivo Mendizorrotza", hora: null, resultado: null },
      { local: "leioa",   visitante: "donosti", lugar: "Sakoneta Kiroldegia", hora: null, resultado: null }
    ] },
    { n: 21, fecha: "2027-03-20", partidos: [
      { local: "cdb",     visitante: "np",      lugar: "Club Deportivo Bilbao", hora: null, resultado: null },
      { local: "sestao",  visitante: "larraina", lugar: "Polideportivo Las Llanas", hora: null, resultado: null },
      { local: "lauro",   visitante: "askartza", lugar: "Behekosoloa Kiroldegia", hora: null, resultado: null },
      { local: "lautada", visitante: "urgara",  lugar: "Complejo Deportivo Mendizorrotza", hora: null, resultado: null },
      { local: "urbatb",  visitante: "leioa",   lugar: "Orbea Kiroldegia", hora: null, resultado: null },
      { id: "p21" }
    ] },
    { n: 22, fecha: "2027-04-10", partidos: [
      { local: "askartza", visitante: "cdb",     lugar: "Claret Askartza Kiroldegia", hora: null, resultado: null },
      { local: "larraina", visitante: "lauro",   lugar: "C.D. Larraina", hora: null, resultado: null },
      { local: "urgara",  visitante: "donosti", lugar: "Azken Portu Kiroldegia", hora: null, resultado: null },
      { local: "np",      visitante: "lautada", lugar: "P.M. Muelle de Txurruka", hora: null, resultado: null },
      { local: "leioa",   visitante: "sestao",  lugar: "Sakoneta Kiroldegia", hora: null, resultado: null },
      { id: "p22" }
    ] }
  ],

  /*
   * CLASIFICACIÓN — se copia a mano de la tabla oficial.
   * Ordena las filas por posición. pj, g, e, p, gf, gc, pts.
   */
  clasificacion: {
    actualizada: "2026-12-20", // p. ej. "2026-10-12"
    filas: [
      { equipo: "np",       pj: 11, g: 10, e: 0, p: 1, gf: 228, gc: 97, pts: 30 },
      { equipo: "donosti",  pj: 11, g: 9, e: 0, p: 2, gf: 146, gc: 90, pts: 27 },
      { equipo: "askartza", pj: 10, g: 9, e: 0, p: 1, gf: 144, gc: 82, pts: 27 },
      { equipo: "urbatb",   pj: 10, g: 8, e: 0, p: 2, gf: 130, gc: 89, pts: 24 },
      { equipo: "leioa",    pj: 11, g: 6, e: 0, p: 5, gf: 163, gc: 144, pts: 18 },
      { equipo: "iruna",    pj: 9, g: 5, e: 0, p: 4, gf: 130, gc: 107, pts: 15 },
      { equipo: "sestao",   pj: 10, g: 5, e: 0, p: 5, gf: 135, gc: 127, pts: 15 },
      { equipo: "lauro",    pj: 10, g: 4, e: 0, p: 6, gf: 115, gc: 138, pts: 12 },
      { equipo: "larraina", pj: 10, g: 3, e: 0, p: 7, gf: 99, gc: 155, pts: 9 },
      { equipo: "cdb",      pj: 11, g: 2, e: 0, p: 9, gf: 102, gc: 176, pts: 6 },
      { equipo: "lautada",  pj: 11, g: 1, e: 0, p: 10, gf: 100, gc: 173, pts: 3 },
      { equipo: "urgara",   pj: 10, g: 0, e: 0, p: 10, gf: 83, gc: 197, pts: 0 }
    ]
  }
};
