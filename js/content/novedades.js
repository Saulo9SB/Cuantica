/* =====================================================================
 * novedades.js — Lo que pasó en computación cuántica en 2026, explicado
 * para quien sigue el curso: qué pasó, por qué importa, qué lección lo
 * explica y qué mirar con lupa. Revisado con las fuentes de cada noticia
 * el 4 de diciembre de 2026.
 *   QC.novedades.items     noticias (más reciente primero)
 *   QC.novedades.rsa       cómo ha bajado la estimación para romper RSA-2048
 *   QC.novedades.quiz      mini test de comprensión
 * También añade los hitos de 2026 a la línea de tiempo de Historia.
 * ===================================================================== */
(function () {
  const QC = window.QC;

  QC.novedades = {
    updated: '4 de diciembre de 2026',
    cats: {
      hw: ['🔩', 'Hardware'],
      qec: ['🧱', 'Corrección de errores'],
      ventaja: ['🏁', 'Ventaja cuántica'],
      cripto: ['🔐', 'Criptografía'],
      politica: ['🏛️', 'Políticas y normas'],
    },
    resumen: [
      'Los récords de 2026 son de <b>calidad</b>, no de cantidad: qubits lógicos con 5 errores por millón (Quantinuum) y estados mágicos con 99,99 % de fidelidad (Google).',
      'Hay <b>afirmaciones serias de ventaja cuántica</b> (IBM y socios, julio), pero la comunidad aún las pone a prueba en un rastreador público.',
      'Romper RSA o las curvas elípticas parece <b>mucho más barato</b> de lo que se creía: las estimaciones bajaron de ~1 millón a decenas de miles de qubits físicos.',
      'Por eso <b>se adelantan los plazos</b>: EE. UU. exige criptografía post-cuántica en sus sistemas más sensibles para 2030–2031 y el NIST fija 2030/2035 para retirar RSA y ECC.',
    ],
    items: [
      {
        id: 'anthropic', fecha: '30 nov – 3 dic 2026', cat: 'cripto',
        titulo: 'La IA encuentra un atajo teórico contra la criptografía post-cuántica',
        que: 'Anthropic publica artículos en los que, con ayuda de Claude, describe un ataque cuántico <b>teórico</b> contra la matemática de retículos de ML-KEM y ML-DSA. La NSA pide acelerar la migración y varias tecnológicas firman una declaración conjunta.',
        importa: 'No rompe nada hoy (el ataque sería inviable en la práctica), pero muestra que la IA ya hace investigación criptográfica seria y que conviene poder cambiar de algoritmo rápido.',
        ojo: 'No confundas "ataque teórico" con "cifrado roto". Lee la explicación completa antes de compartir titulares.',
        lecc: ['🛡️ Entiende la noticia paso a paso', '#/postcuantica'],
        fuente: ['CNBC (3-dic-2026)', 'https://www.cnbc.com/2026/12/03/tech-microsoft-anthropic-quantum-crypto-nsa-warning.html'],
      },
      {
        id: 'ibm-qdc', fecha: '11 nov 2026', cat: 'hw',
        titulo: 'IBM: Nighthawk r2 en servicio y un sistema de 1 040 qubits para 2027',
        que: 'En su conferencia de desarrolladores, IBM informa de que Nighthawk r2 (120 qubits, más de 7 500 operaciones de dos qubits fiables) funciona desde septiembre, y anuncia Nighthawk r3 para 2027: 520 qubits por chip y dos chips enlazados en un sistema de 1 040. También estrena librerías como <code>qiskit-mitigation</code> y Qiskit Fermions. La meta tolerante a fallos (Starling) sigue en 2029.',
        importa: 'La cifra que más importa no es el número de qubits, sino cuántas compuertas de dos qubits puedes encadenar antes de que el ruido lo arruine: eso decide la profundidad de circuito que podrás ejecutar.',
        ojo: 'Son hojas de ruta de la propia empresa: las fechas pueden moverse.',
        lecc: ['Transpilación: del circuito ideal al chip real', '#/m/5/l/5'],
        fuente: ['Quantum Computing Report (11-nov-2026)', 'https://quantumcomputingreport.com/ibm-unveils-520-qubit-nighthawk-r3-processor-1040-qubit-linked-roadmap-and-managed-hybrid-workflows-at-qdc-2026/amp/'],
      },
      {
        id: 'alicebob', fecha: '29 oct 2026', cat: 'cripto',
        titulo: 'Alice & Bob: RSA-2048 con 22 593 qubits "de gato" en ~3 días',
        que: 'La empresa francesa estima que, con su arquitectura de qubits de gato (que suprimen de forma natural un tipo de error), Shor podría factorizar RSA-2048 con unos 22 600 qubits físicos en algo más de tres días.',
        importa: 'Es otra señal de que el coste de romper RSA baja según mejora la ingeniería de la corrección de errores, no solo según crece el número de qubits.',
        ojo: 'Es una estimación sobre hardware que aún no existe a esa escala. Compárala con otras usando la misma métrica (qubits × tiempo).',
        lecc: ['El algoritmo de Shor', '#/m/7/l/3'],
        fuente: ['HPCwire (29-oct-2026)', 'https://www.hpcwire.com/?p=200442'],
      },
      {
        id: 'nist8547', fecha: '27 oct 2026', cat: 'politica',
        titulo: 'El NIST publica su plan definitivo para retirar RSA y las curvas elípticas',
        que: 'La versión final del informe NIST IR 8547 mantiene las dos fechas del borrador: la criptografía de clave pública vulnerable a Shor queda <b>obsoleta después de 2030</b> y <b>prohibida después de 2035</b> en los estándares del NIST. HQC sigue en camino como alternativa a ML-KEM.',
        importa: 'Ya no es una propuesta: cualquier sistema que viva más allá de 2030 debe planear su migración ahora. Es exactamente el trabajo que describe el módulo 13.',
        ojo: 'Algunos sistemas federales sensibles tienen plazos más cortos (ver la orden ejecutiva de junio).',
        lecc: ['"Cosechar ahora, descifrar después" y la migración', '#/m/8/l/2'],
        fuente: ['Help Net Security (28-oct-2026)', 'https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/'],
      },
      {
        id: 'helios', fecha: '19 oct 2026', cat: 'qec',
        titulo: 'Quantinuum: qubit lógico con 99,9995 % de fidelidad en Helios',
        que: 'Con un código de color en su ordenador de iones atrapados Helios (98 qubits), Quantinuum logra unos 5 errores por millón de operaciones en un qubit lógico, y cada aumento de la distancia del código reduce el error unas 12 veces. Un mes antes había marcado otro récord con un código distinto (Helix), que usa menos qubits por qubit lógico.',
        importa: 'Es la idea del módulo 9 hecha realidad: si estás por debajo del umbral, añadir qubits al código hace el error lógico exponencialmente menor. También muestra el compromiso entre usar pocos qubits por qubit lógico y tener menos errores.',
        ojo: 'Los iones son muy precisos pero lentos (cada ronda de corrección tarda del orden de décimas de segundo); la velocidad también cuenta.',
        lecc: ['Código de superficie y qubits lógicos', '#/m/9/l/5'],
        fuente: ['The Quantum Insider (19-oct-2026)', 'https://thequantuminsider.com/2026/10/19/quantinuum-reports-a-10x-reduction-in-logical-error-rate-on-helios/'],
      },
      {
        id: 'magic', fecha: '15 oct 2026', cat: 'qec',
        titulo: 'Google "cultiva" estados mágicos en Willow',
        que: 'Google Quantum AI demuestra en hardware real el cultivo de estados mágicos (<i>magic state cultivation</i>): prepara estados T con 99,99 % de fidelidad lógica y 40 veces menos errores que sin cultivar. Publicado en <i>Science</i>.',
        importa: 'Las compuertas Clifford (H, S, CNOT) son "fáciles" de proteger, pero para ser universal hace falta la compuerta T, y en un ordenador tolerante a fallos T se consigue gastando estados mágicos. Fabricarlos barato era uno de los grandes cuellos de botella.',
        ojo: 'Es un componente, no un ordenador completo tolerante a fallos.',
        lecc: ['📐 Manual: Clifford + T', '#/chuleta?t=pro'],
        fuente: ['The Block (16-oct-2026)', 'https://theblock.co/news/web3/2026-10-16-google-quantum-computing-breakthrough-418787'],
      },
      {
        id: 'darpa', fecha: '7 oct 2026', cat: 'politica',
        titulo: 'DARPA: cuatro equipos más pasan a la fase final de verificación',
        que: 'Atom Computing (átomos neutros), Diraq (espines en silicio), IBM (superconductores) e IonQ (iones) entran en la etapa C de la Quantum Benchmarking Initiative, donde el gobierno de EE. UU. verifica de forma independiente si su máquina podría ser útil a escala industrial hacia 2033.',
        importa: 'Es un "juez externo" a las notas de prensa: que tecnologías tan distintas sigan en carrera confirma que aún no hay una plataforma ganadora.',
        ojo: 'Pasar a la etapa C significa ser evaluado a fondo, no haber cumplido el objetivo.',
        lecc: ['Plataformas de hardware', '#/m/9/l/2'],
        fuente: ['DARPA (7-oct-2026)', 'https://www.darpa.mil/news/2026/four-more-teams-enter-quantum-benchmarking-initiative-final-stage'],
      },
      {
        id: 'ventaja', fecha: '30 jul 2026', cat: 'ventaja',
        titulo: 'IBM y socios publican tres demostraciones de "ventaja cuántica fiable"',
        que: 'IBM, la Universidad de Chicago, Algorithmiq y Qedma presentan tres trabajos con resultados que, según ellos, ningún método clásico reproduce, y con formas de comprobar que el resultado cuántico es fiable. El problema de materiales de Algorithmiq llevaba ocho meses sin que nadie lo igualara clásicamente.',
        importa: 'La pregunta ya no es solo "¿es más rápido?", sino "¿cómo sé que el resultado es correcto si ningún ordenador clásico puede comprobarlo?". La verificación es la nueva frontera.',
        ojo: 'Los tres trabajos no tienen el mismo peso, y el <b>Quantum Advantage Tracker</b> (un rastreador público abierto a retos clásicos) los trata como candidatos, no como veredictos.',
        lecc: ['Por qué importa: límites de lo clásico', '#/m/1/l/2'],
        fuente: ['IBM Research blog (30-jul-2026)', 'https://www.ibm.com/quantum/blog/quantum-advantage'],
      },
      {
        id: 'eo14412', fecha: '22 jun 2026', cat: 'politica',
        titulo: 'EE. UU. adelanta a 2030–2031 la migración post-cuántica de sus sistemas sensibles',
        que: 'La Orden Ejecutiva 14412 obliga a las agencias federales a usar intercambio de claves post-cuántico en sus sistemas más sensibles antes del <b>31-dic-2030</b> y autenticación post-cuántica antes del <b>31-dic-2031</b>, y pide que los contratistas cumplan los estándares FIPS post-cuánticos a finales de 2030. Una orden hermana impulsa construir un ordenador cuántico potente.',
        importa: 'Antes la referencia era 2035. Los plazos se acortan porque los datos que se roban hoy podrían descifrarse mañana ("cosechar ahora, descifrar después").',
        ojo: 'Aplica a EE. UU., pero arrastra a proveedores de todo el mundo, incluido México.',
        lecc: ['🎓 Módulo 13: cómo lo hacen las grandes empresas', '#/m/13/l/4'],
        fuente: ['Cloudflare (blog sobre la EO 14412)', 'https://blog.cloudflare.com/post-quantum-eo-2026'],
      },
      {
        id: 'majorana2', fecha: '2 jun 2026', cat: 'hw',
        titulo: 'Microsoft presenta Majorana 2 y adelanta su meta a 2029',
        que: 'El segundo chip topológico de Microsoft cambia de materiales (plomo en lugar de aluminio, diseñados con ayuda de IA) y reporta qubits que mantienen su estado más de 20 segundos, unas 1 000 veces más fiables que Majorana 1. La empresa adelanta su objetivo de un ordenador útil de 2033 a 2029.',
        importa: 'Si los qubits topológicos funcionan, necesitarían mucha menos corrección de errores. Es la apuesta más arriesgada (y potencialmente más rentable) del sector.',
        ojo: 'Majorana 1 recibió fuertes críticas por falta de datos y varios físicos siguen siendo escépticos. Espera a la réplica independiente.',
        lecc: ['Plataformas de hardware', '#/m/9/l/2'],
        fuente: ['The Quantum Insider (2-jun-2026)', 'https://thequantuminsider.com/2026/06/02/microsoft-reports-advances-in-majorana-2-following-debate-over-last-years-topological-claims/'],
      },
      {
        id: 'ecc', fecha: '30–31 mar 2026', cat: 'cripto',
        titulo: 'Las curvas elípticas, más fáciles de romper de lo que se pensaba',
        que: 'Google estima que la criptografía de curva elíptica de 256 bits (la de Bitcoin, Ethereum y gran parte de TLS) caería con menos de 500 000 qubits superconductores en minutos. El mismo día, la empresa Oratomic calcula que con átomos neutros bastarían unos 10 000 qubits, aunque tardaría años por su lentitud.',
        importa: 'Para un ordenador cuántico, ECC-256 es <b>más fácil</b> que RSA-2048, aunque clásicamente se considere igual de segura con claves más cortas. Cloudflare adelantó a 2029 su objetivo de seguridad post-cuántica completa.',
        ojo: 'Menos qubits no siempre es más peligro: importa también la velocidad. 10 000 qubits lentos tardarían ~3 años en romper una sola clave.',
        lecc: ['Criptografía actual vs. computación cuántica', '#/m/8/l/1'],
        fuente: ['Physics World', 'https://physicsworld.com/a/new-findings-shorten-the-road-to-cryptographically-relevant-quantum-computers/'],
      },
      {
        id: 'atomos', fecha: '24 mar 2026', cat: 'hw',
        titulo: 'Google suma los átomos neutros a sus qubits superconductores',
        que: 'Google Quantum AI abre un programa de átomos neutros en Boulder (EE. UU.) dirigido por Adam Kaufman, sin abandonar sus chips superconductores.',
        importa: 'Resume bien el estado del campo: los superconductores escalan mejor en <b>profundidad</b> (operaciones rápidas, de microsegundos) y los átomos neutros en <b>cantidad</b> (matrices de miles de qubits con conexiones flexibles).',
        ojo: 'Diversificar indica que ni siquiera los líderes saben qué tecnología ganará.',
        lecc: ['Plataformas de hardware', '#/m/9/l/2'],
        fuente: ['HPCwire (3-abr-2026)', 'https://www.hpcwire.com/?p=189754'],
      },
    ],

    // Qubits físicos estimados para romper RSA-2048 (escala logarítmica en la página)
    rsa: [
      { y: '2012', s: 'Primeras', n: 1e9, t: '~1 000 millones', d: 'primeras estimaciones con código de superficie' },
      { y: '2019', s: 'Gidney y Ekerå', n: 2e7, t: '~20 millones', d: 'Google, unas 8 horas de cálculo' },
      { y: '2025', s: 'Gidney', n: 1e6, t: '< 1 millón', d: 'Google, menos de una semana' },
      { y: '2026', s: 'Compilaciones', n: 1e5, t: '~100 000', d: 'nuevas compilaciones publicadas en febrero' },
      { y: '2026', s: 'Alice & Bob', n: 22593, t: '22 593', d: 'qubits de gato, unos 3 días' },
      { y: '2026', s: 'Oratomic', n: 11000, t: '~11 000–13 000', d: 'átomos neutros; son tan lentos que con 10 000 qubits tardaría ~120 años' },
    ],

    quiz: [
      { q: '¿Qué récord de 2026 mide mejor el progreso hacia un ordenador tolerante a fallos?', o: ['El chip con más qubits físicos', 'Qubits lógicos con menos errores a medida que crece el código', 'El precio de las acciones de las empresas cuánticas', 'El número de notas de prensa'], a: 1, e: 'Lo decisivo es que el error lógico baje al hacer el código más grande (estar por debajo del umbral), como mostraron Quantinuum y Google.' },
      { q: '¿Para qué sirve el "cultivo de estados mágicos" que demostró Google?', o: ['Para medir sin colapsar', 'Para conseguir compuertas T fiables, necesarias para la universalidad', 'Para enfriar el chip', 'Para romper ML-KEM'], a: 1, e: 'Clifford + T es un conjunto universal. En un ordenador tolerante a fallos, T se implementa consumiendo estados mágicos de alta calidad.' },
      { q: 'Según el plan final del NIST (IR 8547), ¿qué pasa con RSA y las curvas elípticas?', o: ['Ya están prohibidos', 'Obsoletos después de 2030 y prohibidos después de 2035', 'Siguen recomendados hasta 2050', 'Se sustituyen por QKD obligatoria'], a: 1, e: 'Deprecados después de 2030 y no permitidos después de 2035; algunos sistemas de EE. UU. tienen plazos más cortos por la Orden Ejecutiva 14412.' },
      { q: 'Para un ordenador cuántico, ¿qué es más fácil de romper?', o: ['RSA-2048', 'ECC-256', 'AES-256', 'SHA-256'], a: 1, e: 'Shor necesita menos recursos contra curvas elípticas de 256 bits que contra RSA-2048. AES y SHA solo sufren la aceleración de Grover.' },
      { q: '¿Por qué el Quantum Advantage Tracker trata las demostraciones de IBM como "candidatas"?', o: ['Porque IBM no las publicó', 'Porque la ventaja debe resistir los intentos de los mejores métodos clásicos', 'Porque usaron solo 2 qubits', 'Porque fueron en un simulador'], a: 1, e: 'Una ventaja solo es sólida si nadie logra igualarla clásicamente con el tiempo; por eso se publica abierta a retos.' },
    ],
  };

  // ---------------------------------------------------------------- Hitos de 2026 en la Historia
  const era = (QC.eras || []).find((e) => e.id === 'ventaja');
  if (era && !era.events.some((v) => v.id === 'n2026')) {
    const nuevos = [
      { id: 'n2026', y: '2026', t: 'Ventaja "fiable", récords de corrección de errores y Shor más barato',
        que: 'IBM y socios presentan demostraciones de ventaja cuántica con resultados verificables (julio). Quantinuum logra un qubit lógico con 5 errores por millón y Google cultiva estados mágicos en Willow (octubre). Las estimaciones para romper RSA-2048 bajan de ~1 millón a decenas de miles de qubits físicos, y EE. UU. adelanta a 2030–2031 su migración post-cuántica.',
        importa: 'El campo pasa de "¿funciona la corrección de errores?" a "¿cuándo será útil y cuánto costará?". Y la seguridad no puede esperar a saberlo.',
        link: ['📰 Todas las novedades de 2026', '#/novedades'] },
    ];
    const i = era.events.findIndex((v) => v.y === '2026');
    era.events.splice(i < 0 ? era.events.length : i, 0, ...nuevos);
  }
})();
