/* Módulo 13: Ciberseguridad cuántica, cómo llegar a ser especialista.
 * Comandos y código probados con OpenSSL 3.5.7, OpenSSH 10.3 y Python 3 (4-dic-2026). */
(function () {
  const { code } = UI;
  const box = (type, title, body) => `<div class="callout ${type}"><b>${title}</b>${body}</div>`;
  const eq = (s) => `<div class="eq">${s}</div>`;
  const T = (es, en) => `<b>${es}</b> <span class="en">(${en})</span>`;
  const M = QC.modules;

  /* =============================================================== */
  M.push({
    id: 13, icon: '🛡️', level: 2,
    title: 'Ciberseguridad cuántica: cómo llegar a serlo', en: 'Quantum cybersecurity career',
    desc: 'Qué hace un especialista en ciberseguridad cuántica, qué necesitas saber, cómo es una migración post-cuántica real, los ataques que hay que conocer, las herramientas del oficio y un plan de 12 meses para conseguir tu primer puesto.',
    goals: ['Conocer los frentes y los puestos de la ciberseguridad cuántica.', 'Saber planificar y ejecutar una migración post-cuántica.', 'Tener un plan de estudio y un portafolio para conseguir empleo.'],
    lessons: [
      {
        id: '13-1', title: '¿Qué es la ciberseguridad cuántica?', en: 'What is quantum cybersecurity?', minutes: 10, tags: 'ciberseguridad cuántica pqc qkd roles puestos empleo',
        html: () => `
<p>La ${T('ciberseguridad cuántica', 'quantum cybersecurity')} protege la información en un mundo con ordenadores cuánticos. No es una sola cosa: son cuatro frentes, y en cada uno hay trabajo.</p>
<div class="grid g2">
<div class="card"><h3>🛡️ 1. Defenderse de los ordenadores cuánticos</h3><p class="small">Cambiar RSA y las curvas elípticas por criptografía <b>post-cuántica</b> (ML-KEM, ML-DSA…) en webs, apps, bancos, VPN, firmware y certificados. Es el frente con <b>más puestos de trabajo</b> y más urgencia.</p></div>
<div class="card"><h3>📡 2. Usar la física cuántica para defenderse</h3><p class="small">Distribución cuántica de claves (QKD, como <a href="#/lab/bb84">BB84</a>) y generadores cuánticos de números aleatorios (QRNG). Un nicho de telecomunicaciones, gobiernos y defensa.</p></div>
<div class="card"><h3>🔬 3. Criptoanálisis y vigilancia</h3><p class="small">Estimar cuántos qubits harían falta para romper cada cifrado, seguir los avances (también los de la IA) y avisar a tiempo. Es trabajo de investigación.</p></div>
<div class="card"><h3>🖥️ 4. Proteger los propios ordenadores cuánticos</h3><p class="small">Ordenadores cuánticos en la nube compartidos por muchos usuarios: aislar sus trabajos, proteger los circuitos (propiedad intelectual) y los resultados. Es un campo de investigación temprano.</p></div>
</div>
<h2>¿Por qué ahora?</h2>
<ul><li>Los plazos ya tienen fecha: el NIST (plan definitivo de octubre de 2026) deja RSA y las curvas elípticas obsoletas después de <b>2030</b> y prohibidas después de <b>2035</b>; EE. UU. exige migrar sus sistemas más sensibles para 2030–2031 y la UE quiere las infraestructuras críticas migradas en 2030.</li>
<li>En diciembre de 2026, una IA de Anthropic encontró un atajo teórico contra la matemática de los nuevos cifrados, y la NSA y ocho grandes tecnológicas pidieron <b>acelerar</b> la migración (te lo explicamos en <a href="#/postcuantica">Criptografía post-cuántica, explicada</a>).</li>
<li>Migrar una gran organización lleva años, y hay muy poca gente que entienda a la vez de seguridad, de criptografía y de lo cuántico.</li></ul>
<h2>Los puestos de trabajo</h2>
<table><tr><th>Puesto</th><th>Qué hace en un día normal</th><th>De dónde suele venir</th></tr>
<tr><td><b>Ingeniero/a de migración PQC</b></td><td>Inventaría la criptografía, actualiza bibliotecas, activa TLS/SSH/VPN híbridos y mide el rendimiento</td><td>Desarrollo, DevOps, administración de sistemas</td></tr>
<tr><td><b>Ingeniero/a de PKI y certificados</b></td><td>Gestiona autoridades de certificación, HSM, certificados post-cuánticos y firma de código</td><td>Sistemas, seguridad</td></tr>
<tr><td><b>Arquitecto/a de seguridad</b></td><td>Diseña el plan de migración, la agilidad criptográfica y exige planes a los proveedores</td><td>Seguridad con experiencia</td></tr>
<tr><td><b>Ingeniero/a de criptografía</b></td><td>Implementa ML-KEM y ML-DSA en C, Rust o hardware, en tiempo constante y resistentes a canales laterales</td><td>Programación de sistemas, electrónica</td></tr>
<tr><td><b>Analista de riesgo y cumplimiento</b></td><td>Inventario (CBOM), normas (NIST, CNSA 2.0, UE), auditorías y contratos</td><td>Auditoría, consultoría</td></tr>
<tr><td><b>Pentester criptográfico</b></td><td>Busca criptografía débil, configuraciones que permiten degradar a lo clásico e implementaciones vulnerables</td><td>Pentesting, CTF</td></tr>
<tr><td><b>Investigador/a en criptografía</b></td><td>Diseña y ataca esquemas (también con IA) y demuestra su seguridad</td><td>Matemáticas, informática teórica (doctorado)</td></tr>
<tr><td><b>Ingeniero/a de comunicaciones cuánticas</b></td><td>Despliega y certifica redes QKD y QRNG</td><td>Física, telecomunicaciones</td></tr></table>
${box('key', 'La buena noticia', 'No hace falta ser físico. La mayoría de los puestos son de <b>ingeniería de seguridad con conocimientos de criptografía post-cuántica</b>. La física cuántica que necesitas cabe en los módulos 1–8 de este curso.')}`,
        check: { q: '¿Qué frente de la ciberseguridad cuántica concentra hoy más puestos de trabajo?', o: ['Construir ordenadores cuánticos', 'La migración a la criptografía post-cuántica', 'La teletransportación de datos', 'Romper RSA para gobiernos'], a: 1, e: 'Todas las organizaciones tienen que cambiar su criptografía antes de 2030–2035, y faltan especialistas que sepan hacerlo.' },
      },
      {
        id: '13-2', title: 'Lo que necesitas saber: el mapa', en: 'The knowledge map', minutes: 12, tags: 'habilidades conocimientos tls pki retículos matemáticas programación',
        html: () => `
<p>Un especialista en ciberseguridad cuántica es, ante todo, un buen profesional de seguridad. Esto es lo que necesitas, de lo imprescindible a lo que te hará destacar:</p>
<table><tr><th>Área</th><th>Lo imprescindible</th><th>Para destacar</th><th>Dónde aprenderlo</th></tr>
<tr><td><b>🌐 Redes y sistemas</b></td><td>TCP/IP, DNS, HTTP, Linux y cómo funciona el saludo (handshake) de TLS 1.3</td><td>Wireshark, nginx, VPN (IPsec, WireGuard), nube</td><td>Documentación de Linux y TLS, laboratorios propios</td></tr>
<tr><td><b>🔐 Criptografía aplicada</b></td><td>Simétrica y asimétrica, hashes, firmas, certificados X.509 y PKI</td><td>Protocolos (TLS, SSH, Signal) y errores típicos (nonces repetidos, mala aleatoriedad)</td><td><i>Cryptography I</i> (Dan Boneh, Coursera), retos de Cryptopals</td></tr>
<tr><td><b>⚛️ Fundamentos cuánticos</b></td><td>Qubit, superposición, medición; qué rompen <a href="#/m/7/l/3">Shor</a> y <a href="#/m/7/l/4">Grover</a> y qué no; <a href="#/m/8/l/4">BB84</a></td><td>QFT, estimación de fase, <a href="#/m/9">corrección de errores</a> y estimación de recursos</td><td>Este curso: módulos 1–4, 7, 8 y 9</td></tr>
<tr><td><b>🧮 Matemáticas</b></td><td>Aritmética modular, vectores y matrices, probabilidad</td><td>Retículos, LWE y Module-LWE, polinomios, complejidad</td><td><a href="#/m/1">Módulo 1</a> y la demo de <a href="#/postcuantica">LWE de juguete</a></td></tr>
<tr><td><b>🛡️ Criptografía post-cuántica</b></td><td>ML-KEM, ML-DSA, SLH-DSA, esquemas híbridos, tamaños de clave y firma</td><td>Implementación en tiempo constante, canales laterales, FN-DSA, HQC</td><td>Normas FIPS 203, 204 y 205; <a href="#/m/8/l/3">lección 8.3</a></td></tr>
<tr><td><b>💻 Programación</b></td><td>Python y Bash para automatizar</td><td>C, Rust, Go o Java; integración continua; contenedores</td><td>Proyectos propios</td></tr>
<tr><td><b>📋 Normas y gestión</b></td><td>Inventario, análisis de riesgo, teorema de Mosca</td><td>NIST IR 8547, NIST SP 1800-38, CNSA 2.0, hoja de ruta de la UE, ISO 27001</td><td>Las propias normas (son públicas)</td></tr>
<tr><td><b>🗣️ Comunicación</b></td><td>Explicar el riesgo sin exagerar a personas no técnicas</td><td>Escribir planes, informes y artículos</td><td>Escribe un blog con lo que aprendes</td></tr></table>
${box('key', 'Tres ideas que debes saber explicar en una entrevista', '(1) Por qué Shor <b>rompe</b> RSA y las curvas elípticas, mientras que Grover solo <b>debilita</b> AES y los hashes. (2) Qué es <b>"cosechar ahora, descifrar después"</b> y el teorema de Mosca. (3) Por qué se usan <b>esquemas híbridos</b> y <b>agilidad criptográfica</b>, sobre todo después de la noticia de diciembre de 2026.')}
${box('tip', '¿Por dónde empiezo?', 'Haz la <a href="#/nivel">prueba de nivel</a> para saber qué módulos del curso te puedes saltar, y usa el <a href="#/repaso">repaso de hoy</a> para no olvidar los términos (KEM, LWE, PKI…).')}`,
        check: { q: '¿Cuánta física cuántica necesitas para trabajar migrando a la criptografía post-cuántica?', o: ['Un doctorado en física', 'Los fundamentos: qubits, Shor, Grover y qué rompen (módulos 1–8)', 'Ninguna en absoluto', 'Saber construir un criostato'], a: 1, e: 'Necesitas entender el riesgo (qué rompe Shor, qué debilita Grover) para tomar buenas decisiones, pero no la física de laboratorio.' },
      },
      {
        id: '13-3', title: 'El trabajo real: una migración paso a paso', en: 'A post-quantum migration, step by step', minutes: 14, tags: 'migración inventario cbom mosca agilidad criptográfica prioridades',
        html: () => `
<p>Así trabaja un equipo que migra una empresa (un banco, un hospital, una administración) a la criptografía post-cuántica:</p>
<ol>
<li><b>Inventario.</b> Encontrar <i>toda</i> la criptografía: código, bibliotecas, certificados, conexiones TLS/SSH/VPN, HSM, tarjetas, firmware y servicios de proveedores. El resultado es un ${T('inventario criptográfico', 'CBOM, Cryptographic Bill of Materials')}, que el formato CycloneDX (versión 1.6) ya estandariza.</li>
<li><b>Clasificar el riesgo.</b> ¿Qué datos deben seguir secretos muchos años? ¿Qué tráfico se puede grabar hoy y descifrar mañana?</li>
<li><b>Priorizar.</b> Primero el <b>intercambio de claves</b> (se puede "cosechar") → híbrido. Después las <b>firmas de larga vida</b> (firmware, raíces de la PKI). El resto, aprovechando las renovaciones normales.</li>
<li><b>Agilidad criptográfica.</b> Que el algoritmo sea una opción de configuración y no esté escrito a fuego en el código, para poder cambiarlo rápido si aparece un ataque.</li>
<li><b>Pilotos y pruebas.</b> Activar TLS híbrido en un servicio, medir el tamaño del saludo, la latencia y los equipos de red antiguos que fallan cuando el primer mensaje no cabe en un solo paquete.</li>
<li><b>Despliegue y proveedores.</b> Calendario, cláusulas en los contratos y planes de migración exigidos a cada proveedor.</li>
<li><b>Vigilar.</b> Nuevos ataques (como el de diciembre de 2026), nuevas normas y nuevas versiones.</li></ol>
<h2>El teorema de Mosca: ¿llegamos a tiempo?</h2>
${eq('Si &nbsp; X + Y > Z &nbsp; → &nbsp; tienes un problema')}
<p><b>X</b> = años que tus datos deben seguir secretos · <b>Y</b> = años que tardarás en migrar · <b>Z</b> = años hasta que exista un ordenador cuántico capaz de romper el cifrado. Un hospital con historiales que deben protegerse 25 años y una migración de 5 años necesita que Z sea mayor que 30: nadie puede garantizarlo, así que <b>hay que empezar ya</b>.</p>
<h2>Ejemplo de prioridades</h2>
<table><tr><th>Sistema</th><th>Riesgo</th><th>Acción</th><th>Cuándo</th></tr>
<tr><td>Web pública (TLS)</td><td>🔴 Cosechable</td><td>Activar X25519MLKEM768</td><td>Ya</td></tr>
<tr><td>VPN que transporta historiales médicos</td><td>🔴 Cosechable y datos de 25 años</td><td>IKEv2 con intercambio adicional post-cuántico (RFC 9370)</td><td>Este año</td></tr>
<tr><td>Firma del firmware de equipos que duran 15 años</td><td>🟠 Firma de larga vida</td><td>LMS/XMSS, SLH-DSA o ML-DSA</td><td>1–2 años</td></tr>
<tr><td>Certificados de la web</td><td>🟡 Firma de vida corta (no se puede cosechar)</td><td>Probar certificados ML-DSA cuando los navegadores los admitan</td><td>Antes de 2030</td></tr>
<tr><td>Copias de seguridad con AES-256</td><td>🟢 Bajo</td><td>Nada (revisar cómo se protege la clave)</td><td>—</td></tr>
<tr><td>Contraseñas guardadas con Argon2 o bcrypt</td><td>🟢 Bajo</td><td>Nada</td><td>—</td></tr></table>
<h2>Tu primera herramienta: un inventario automático</h2>
<p>Este escáner busca algoritmos en los archivos de un proyecto y clasifica su riesgo. Fíjate en que distingue el híbrido <code>X25519MLKEM768</code> de un X25519 clásico.</p>
${code(`# Mini inventario criptográfico: busca en un proyecto qué algoritmos usa
# y clasifica su riesgo frente a un ordenador cuántico.
import json, pathlib, re, tempfile

REGLAS = [  # (patrón, algoritmo, riesgo, qué hacer)
    (r"\\bRSA\\b|rsa\\.generate", "RSA", "ALTO", "Migrar a ML-KEM (claves) o ML-DSA (firmas)"),
    (r"ECDSA|secp256r1|prime256v1", "ECDSA / curvas NIST", "ALTO", "Migrar a ML-DSA (híbrido mientras tanto)"),
    (r"X25519|ECDH|DiffieHellman|modp", "Intercambio de claves clásico", "ALTO (cosechable)", "Híbrido X25519MLKEM768 ya"),
    (r"Ed25519", "Ed25519", "ALTO", "Migrar a ML-DSA o SLH-DSA"),
    (r"\\bMD5\\b|\\bSHA-?1\\b", "Hash obsoleto", "ALTO (roto sin cuántica)", "SHA-256 o SHA-3"),
    (r"AES-?128", "AES-128", "MEDIO", "Pasar a AES-256"),
    (r"AES-?256", "AES-256", "BAJO", "Nada"),
    (r"ML-?KEM|ML-?DSA|SLH-?DSA", "Post-cuántico (o híbrido)", "OK", "Nada: ya migrado"),
]

def escanear(carpeta):
    hallazgos = []
    for f in sorted(pathlib.Path(carpeta).rglob("*")):
        for n, linea in enumerate(f.read_text(errors="ignore").splitlines(), 1):
            usos = [r for r in REGLAS if re.search(r[0], linea, re.IGNORECASE)]
            if any(r[2] == "OK" for r in usos):  # X25519MLKEM768 es híbrido, no clásico
                usos = [r for r in usos if r[2] != "ALTO (cosechable)"]
            for _, alg, riesgo, accion in usos:
                hallazgos.append({"archivo": f"{f.name}:{n}", "algoritmo": alg, "riesgo": riesgo, "accion": accion})
    return hallazgos

# Un proyecto de ejemplo con cinco archivos
with tempfile.TemporaryDirectory() as d:
    p = pathlib.Path(d)
    (p / "login.py").write_text("clave = rsa.generate_private_key(public_exponent=65537, key_size=2048)\\n")
    (p / "nginx.conf").write_text("ssl_ecdh_curve X25519MLKEM768:X25519;\\n")
    (p / "backup.sh").write_text("openssl enc -aes-256-cbc -pbkdf2 -in datos.tar\\n")
    (p / "legacy.js").write_text("const h = crypto.createHash('md5');\\n")
    (p / "vpn.conf").write_text("ike=aes256-sha256-modp2048\\n")
    hallazgos = escanear(p)

for h in hallazgos:
    print(f"{h['archivo']:<13} {h['algoritmo']:<30} {h['riesgo']:<24} → {h['accion']}")
altos = [h for h in hallazgos if h["riesgo"].startswith("ALTO")]
print(f"\\n{len(hallazgos)} usos de criptografía, {len(altos)} de riesgo alto")
# Un inventario real se guarda en un formato estándar (CBOM de CycloneDX); esto es un resumen:
print(json.dumps({"bomFormat": "CycloneDX", "algoritmos": sorted({h["algoritmo"] for h in hallazgos})}, ensure_ascii=False))`, 'python', 'Python · inventario criptográfico')}
${code(`backup.sh:1   AES-256                        BAJO                     → Nada
legacy.js:1   Hash obsoleto                  ALTO (roto sin cuántica) → SHA-256 o SHA-3
login.py:1    RSA                            ALTO                     → Migrar a ML-KEM (claves) o ML-DSA (firmas)
nginx.conf:1  Post-cuántico (o híbrido)      OK                       → Nada: ya migrado
vpn.conf:1    Intercambio de claves clásico  ALTO (cosechable)        → Híbrido X25519MLKEM768 ya
vpn.conf:1    AES-256                        BAJO                     → Nada

6 usos de criptografía, 3 de riesgo alto`, 'text', 'Salida')}
${box('warn', 'Un escáner no lo ve todo', 'Hay criptografía dentro de programas compilados, de equipos de red y de servicios de terceros, y los patrones dan falsos positivos y negativos. En una empresa real, el escáner se combina con herramientas de análisis de binarios y de tráfico, entrevistas a los equipos y preguntas a los proveedores.')}`,
        check: { q: 'Tus datos deben seguir secretos 15 años (X), migrar te llevará 5 (Y) y calculas que el ordenador cuántico llegará en 12 (Z). Según Mosca…', o: ['No hay problema', 'Hay un problema: 15 + 5 = 20 > 12', 'Solo importa Z', 'Hay que esperar a 2035 para decidir'], a: 1, e: 'X + Y = 20 > Z = 12: los datos cifrados hoy aún deberían ser secretos cuando llegue el ordenador cuántico. Hay que empezar ya y priorizar.' },
      },
      {
        id: '13-4', title: 'Ataques y defensas que debes conocer', en: 'Attacks & defenses', minutes: 13, tags: 'canal lateral kyberslash qkd hacking degradación downgrade ia',
        html: () => `
<h2>1. Un algoritmo seguro mal programado no es seguro</h2>
<table><tr><th>Ataque</th><th>Qué hace</th><th>Defensa</th></tr>
<tr><td><b>${T('Canal lateral', 'side channel')}</b></td><td>Mide el tiempo, el consumo o la radiación del chip mientras trabaja con la clave. En 2024, <b>KyberSlash</b> mostró que varias implementaciones de Kyber (el antecesor de ML-KEM) tardaban distinto según la clave por culpa de una división, y que midiendo tiempos se podía recuperar.</td><td>Código en <b>tiempo constante</b> y bibliotecas auditadas</td></tr>
<tr><td><b>Inyección de fallos</b></td><td>Provoca errores en el chip (picos de voltaje, láser) para que una firma salga mal y filtre información de la clave</td><td>Verificar la firma antes de enviarla y contramedidas en el hardware</td></tr>
<tr><td><b>Errores de uso</b></td><td>Repetir números que deberían ser únicos (nonces), usar mala aleatoriedad, no validar entradas</td><td>Bibliotecas con interfaces difíciles de usar mal, revisión de código</td></tr>
<tr><td><b>${T('Degradación', 'downgrade')}</b></td><td>Forzar a cliente y servidor a usar solo el algoritmo clásico</td><td>TLS 1.3 protege la negociación; no ofrecer algoritmos débiles</td></tr></table>
<h2>2. También se puede "hackear" la criptografía cuántica</h2>
<p>La teoría de BB84 es segura, pero los aparatos reales no son perfectos:</p>
<ul><li><b>Cegado de detectores</b> (2010): un equipo de investigación iluminó con un láser los detectores de sistemas QKD comerciales, los controló a distancia y obtuvo la clave sin provocar errores que delataran al espía.</li>
<li><b>División del número de fotones</b>: si el láser emite a veces dos fotones, el espía se queda con uno. Defensa: los "estados señuelo" (decoy states).</li>
<li><b>Caballo de Troya</b>: inyectar luz en el equipo del emisor para leer su configuración.</li></ul>
${box('info', 'Lo que dicen las agencias', 'La QKD necesita además autenticar el canal con criptografía clásica o post-cuántica, equipos especiales y enlaces punto a punto. Por eso la NSA y, en una posición conjunta de 2024, las agencias de ciberseguridad de Francia, Alemania y Países Bajos junto con las Fuerzas Armadas de Suecia recomiendan dar prioridad a la criptografía post-cuántica y reservar la QKD para casos concretos.')}
<p>Pruébalo en el <a href="#/lab/bb84">laboratorio BB84</a>: un espía que mide en la base equivocada introduce un 25 % de errores y se le detecta.</p>
<h2>3. La IA cambia el ritmo</h2>
<p>En diciembre de 2026, Anthropic mostró que una IA puede encontrar atajos matemáticos (de momento teóricos) contra los nuevos cifrados. Para un especialista eso significa:</p>
<ul><li>Los ataques pueden avanzar más rápido de lo previsto: <b>agilidad criptográfica</b> para poder cambiar de algoritmo.</li>
<li><b>Diversificar</b>: esquemas híbridos y alternativas con otra matemática (SLH-DSA, basada solo en hashes; HQC, en códigos correctores).</li>
<li>Los defensores también usan IA para revisar código criptográfico y encontrar fallos antes que los atacantes.</li></ul>
<p>Lee la historia completa en <a href="#/postcuantica">Criptografía post-cuántica, explicada</a>.</p>
<h2>4. Proteger los ordenadores cuánticos</h2>
<p>Los ordenadores cuánticos se usan desde la nube y los comparten muchos usuarios. Se investiga cómo aislar los trabajos de cada usuario, cómo proteger los circuitos y los resultados, e incluso la ${T('computación cuántica ciega', 'blind quantum computing')}: protocolos en los que el servidor ejecuta tu cálculo sin poder saber qué calcula.</p>`,
        check: { q: '¿Qué enseñó el ataque KyberSlash de 2024?', o: ['Que Kyber estaba roto matemáticamente', 'Que una implementación puede filtrar la clave por el tiempo que tarda, aunque el algoritmo sea seguro', 'Que los ordenadores cuánticos ya rompen Kyber', 'Que hay que volver a RSA'], a: 1, e: 'El algoritmo era sólido; el fallo estaba en el código (una división cuyo tiempo dependía del secreto). Por eso se exige programar en tiempo constante.' },
      },
      {
        id: '13-5', title: 'Herramientas del oficio (práctica)', en: 'Tools of the trade', minutes: 14, tags: 'openssl ssh wireshark liboqs open quantum safe herramientas laboratorio',
        html: () => `
<table><tr><th>Herramienta</th><th>Para qué la usarás</th></tr>
<tr><td><b>OpenSSL 3.5+</b></td><td>Generar claves ML-KEM y ML-DSA, firmar y comprobar qué acepta un servidor</td></tr>
<tr><td><b>OpenSSH 10</b></td><td>SSH con intercambio de claves híbrido (por defecto)</td></tr>
<tr><td><b>Navegador</b> (F12 → Seguridad)</td><td>Ver con qué intercambio de claves se ha conectado a una web</td></tr>
<tr><td><b>Wireshark</b></td><td>Ver el primer mensaje de TLS y qué grupos ofrece el cliente</td></tr>
<tr><td><b>Open Quantum Safe</b> (liboqs, oqs-provider)</td><td>Probar muchos algoritmos post-cuánticos desde C, Python u OpenSSL</td></tr>
<tr><td><b>Python</b>: cryptography, kyber-py, dilithium-py</td><td>Prototipos y pruebas (ejemplos en <a href="#/postcuantica">la guía post-cuántica</a>)</td></tr>
<tr><td><b>CycloneDX (CBOM)</b></td><td>Guardar el inventario criptográfico en un formato estándar</td></tr></table>
<h2>Práctica 1: audita una web en 2 comandos</h2>
${code(`# ¿Qué intercambio de claves acepta? (OpenSSL 3.5 o superior)
openssl s_client -connect google.com:443 -groups X25519MLKEM768:X25519 </dev/null 2>/dev/null \\
  | grep "Negotiated TLS1.3 group"
# Negotiated TLS1.3 group: X25519MLKEM768

# ¿Con qué algoritmo está firmado su certificado?
openssl s_client -connect google.com:443 </dev/null 2>/dev/null \\
  | openssl x509 -noout -text | grep "Public Key Algorithm"
#   Public Key Algorithm: id-ecPublicKey        (curvas elípticas: aún clásico)`, 'bash')}
${box('key', 'La migración va por la mitad', 'Google y Cloudflare ya acuerdan las claves con un método post-cuántico (protege frente a "cosechar ahora, descifrar después"), pero sus certificados siguen firmados con curvas elípticas (comprobado el 4 de diciembre de 2026). Terminar esa segunda mitad es justo el trabajo de esta profesión.')}
<h2>Práctica 2: ¿qué sabe hacer tu equipo?</h2>
${code(`openssl version                                # 3.5 o superior trae ML-KEM, ML-DSA y SLH-DSA
openssl list -kem-algorithms | grep -i mlkem    # ML-KEM-512/768/1024, X25519MLKEM768…
ssh -V                                         # OpenSSH 10 usa el híbrido por defecto
ssh -Q kex | grep -i mlkem                     # mlkem768x25519-sha256
ssh -v usuario@servidor 2>&1 | grep "kex: algorithm"   # ¿cuál se usó de verdad?`, 'bash')}
<h2>Práctica 3: míralo en Wireshark</h2>
<p>Captura el tráfico mientras abres una web con un navegador actual y aplica este filtro. En el <b>ClientHello</b> verás una "key share" de 1 216 bytes: 1 184 de ML-KEM-768 y 32 de X25519.</p>
${code(`tls.handshake.extensions_key_share_group == 0x11ec`, 'text', 'Filtro de Wireshark (0x11ec = X25519MLKEM768)')}
${box('tip', 'Monta tu laboratorio en casa', 'Un servidor nginx compilado con OpenSSL 3.5 (el ejemplo de configuración está en la <a href="#/postcuantica">guía post-cuántica</a>), un cliente con <code>openssl s_client</code> y Wireshark. Mide el tamaño del saludo y el tiempo de conexión con y sin el híbrido: ya tienes un proyecto de portafolio.')}
<p>Para practicar la parte cuántica: el <a href="#/lab/cripto">laboratorio de criptografía</a> (Shor y RSA de juguete) y el <a href="#/lab/bb84">laboratorio BB84</a>.</p>`,
        check: { q: 'Una web negocia X25519MLKEM768, pero su certificado usa curvas elípticas (ECDSA). ¿Qué significa?', o: ['Que está totalmente migrada', 'Que el intercambio de claves ya es post-cuántico, pero las firmas (la autenticación) aún no', 'Que no está cifrada', 'Que se puede romper hoy'], a: 1, e: 'El intercambio de claves protege la confidencialidad frente a la cosecha; la firma del certificado solo hay que romperla en el momento, por eso se migra después.' },
      },
      {
        id: '13-6', title: 'Cómo llegar a serlo: tu plan de 12 meses', en: 'Your 12-month plan', minutes: 14, tags: 'carrera plan certificaciones portafolio empleo comunidad',
        html: () => `
<h2>¿Desde dónde empiezas?</h2>
<table><tr><th>Vienes de…</th><th>Tu ventaja</th><th>Lo que te falta</th><th>Primer objetivo</th></tr>
<tr><td>💻 Programación</td><td>Código, Git, pruebas</td><td>Redes y criptografía aplicada</td><td>Migrar una aplicación propia a TLS híbrido</td></tr>
<tr><td>🖧 Sistemas o DevOps</td><td>Servidores, TLS, automatización</td><td>Fundamentos de criptografía y de lo cuántico</td><td>TLS y SSH híbridos en tu infraestructura</td></tr>
<tr><td>🕵️ Pentesting</td><td>Mentalidad de atacante</td><td>Criptografía post-cuántica y normas</td><td>Auditorías criptográficas</td></tr>
<tr><td>📋 Auditoría o cumplimiento</td><td>Normas y gestión del riesgo</td><td>Base técnica</td><td>Inventario y plan de migración</td></tr>
<tr><td>🎓 Matemáticas o física</td><td>Teoría</td><td>Programación y sistemas</td><td>Implementación o investigación</td></tr>
<tr><td>🌱 Empiezas de cero</td><td>Curiosidad y tiempo</td><td>Todo, paso a paso</td><td>Fundamentos de redes y seguridad</td></tr></table>
<h2>El plan (unas 6–8 horas por semana)</h2>
<table><tr><th>Meses</th><th>Qué estudiar</th><th>Proyecto para el portafolio</th></tr>
<tr><td><b>1–3</b><br>Seguridad</td><td>Redes, Linux y conceptos de seguridad (el temario de CompTIA Security+ es una buena guía). Criptografía aplicada: <i>Cryptography I</i> de Dan Boneh y los primeros retos de Cryptopals.</td><td>"Cómo funciona HTTPS", explicado con capturas de Wireshark</td></tr>
<tr><td><b>4–6</b><br>Lo cuántico</td><td>Módulos <a href="#/m/1">1</a>–<a href="#/m/4">4</a>, <a href="#/m/7">7</a> y <a href="#/m/8">8</a> de este curso, con sus laboratorios y retos. El curso gratuito <i>Practical introduction to quantum-safe cryptography</i> de IBM Quantum Learning.</td><td>Simulación de BB84 con un espía y su tasa de errores</td></tr>
<tr><td><b>7–9</b><br>Post-cuántica práctica</td><td>Las introducciones de FIPS 203 y 204, OpenSSL 3.5, Open Quantum Safe, TLS y SSH híbridos, inventarios. Libros: <i>Serious Cryptography</i> (2.ª ed., Aumasson) y <i>Real-World Cryptography</i> (Wong).</td><td>Escáner de inventario con salida CBOM + laboratorio de TLS híbrido con medidas</td></tr>
<tr><td><b>10–12</b><br>Especialización y empleo</td><td>Elige una rama: implementación, PKI, cumplimiento, pentesting o QKD. Contribuye a un proyecto de código abierto y prepara entrevistas.</td><td>Plan de migración completo de una empresa ficticia</td></tr></table>
<h2>Ideas para tu portafolio</h2>
<ol><li>🟢 <b>Escáner de inventario criptográfico</b> con salida CycloneDX (amplía el de la lección 13.6).</li>
<li>🟢 <b>Laboratorio de TLS híbrido</b>: nginx + OpenSSL 3.5, con medidas de tamaño y latencia frente a X25519.</li>
<li>🟡 <b>LWE o Kyber de juguete</b> desde la especificación, comprobado con los vectores de prueba oficiales.</li>
<li>🟡 <b>BB84 con ataques</b>: interceptar y reenviar, con estadísticas de la tasa de errores.</li>
<li>🔴 <b>Canal lateral de tiempo</b>: un código tuyo vulnerable, el ataque que mide tiempos y la versión corregida en tiempo constante.</li>
<li>🔴 <b>Plan de migración</b> de una empresa ficticia: inventario, Mosca, prioridades, calendario y proveedores.</li></ol>
${box('info', 'Sobre las certificaciones', 'Aún no hay una certificación post-cuántica reconocida como referencia en el sector: desconfía de las que prometen convertirte en "experto cuántico" en un fin de semana. Sí ayudan las certificaciones generales de seguridad (Security+ para empezar; CISSP o CISM con experiencia; OSCP para pentesting) junto con proyectos que demuestren lo que sabes hacer.')}
<h2>Comunidades y fuentes</h2>
<ul><li><b>NIST</b>: proyecto de criptografía post-cuántica y su foro público (pqc-forum).</li>
<li><b>Open Quantum Safe</b> y la <b>Post-Quantum Cryptography Alliance</b> (Linux Foundation): código abierto donde contribuir.</li>
<li><b>IACR ePrint</b>: los artículos de criptografía, gratis.</li>
<li>Conferencias: <b>Real World Crypto</b>, <b>PQCrypto</b>, <b>CHES</b> (canales laterales) y <b>QCrypt</b> (criptografía cuántica). Muchas charlas están en vídeo.</li>
<li>Competiciones CTF: la categoría <i>crypto</i> es un entrenamiento excelente.</li></ul>
<h2>Tu primer empleo</h2>
<p>Busca ofertas con títulos como <i>Post-Quantum Cryptography Engineer</i>, <i>Cryptography Engineer</i>, <i>PKI Engineer</i>, <i>Quantum-Safe Security Consultant</i> o <i>Crypto Agility Analyst</i>, y también puestos de seguridad generales en bancos, telecos y administraciones que mencionen PQC. Publica tus proyectos con un README claro y escribe sobre lo que aprendes: un artículo que explique la noticia de diciembre de 2026 <b>sin exagerar</b> demuestra exactamente lo que buscan las empresas.</p>
${box('key', 'La fórmula', 'Seguridad sólida + criptografía aplicada + lo cuántico justo + práctica post-cuántica + un portafolio público. Si vienes del mundo del software o de sistemas, en un año puedes estar preparado/a para tu primer puesto.')}`,
        check: { q: '¿Qué pesa más para conseguir tu primer trabajo en ciberseguridad cuántica?', o: ['Una certificación cara de "experto cuántico"', 'Proyectos públicos que demuestran que sabes migrar y explicarlo', 'Saberte de memoria los parámetros de ML-KEM', 'Tener un ordenador cuántico en casa'], a: 1, e: 'Las empresas buscan a alguien que sepa hacer el trabajo (inventariar, migrar, medir) y explicarlo sin exagerar.' },
      },
    ],
  });
})();
