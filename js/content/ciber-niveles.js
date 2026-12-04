/* =====================================================================
 * ciber-niveles.js — Convierte el módulo 13 en una ruta de ciberseguridad
 * cuántica DE CERO A AVANZADO, centrada solo en lo que cambia por la
 * computación cuántica:
 *   Nivel 0 · Desde cero        13-0
 *   Nivel 1 · Básico            13-1, 13-7
 *   Nivel 2 · Intermedio        13-8 (grandes empresas), 13-9 (recetas), 13-3, 13-5
 *   Nivel 3 · Avanzado          13-10 (arquitectura), 13-4
 *   Carrera                     13-2, 13-6
 * Se carga después de modulos-4.js y resumenes.js. Los IDs antiguos se
 * conservan para no perder el progreso guardado.
 * Código probado el 4-dic-2026: Python (cryptography 51), Go 1.24,
 * Java (API KEM, JEP 496/497) y JavaScript (@noble/post-quantum 0.7).
 * El de C# sigue la documentación oficial de .NET 10.
 * ===================================================================== */
(function () {
  const QC = window.QC;
  const { code } = UI;
  const box = (type, title, body) => `<div class="callout ${type}"><b>${title}</b>${body}</div>`;
  const T = (es, en) => `<b>${es}</b> <span class="en">(${en})</span>`;
  const mod = (QC.modules || []).find((m) => m.id === 13);
  if (!mod) return;

  // ------------------------------------------------------------------ Nivel 0
  const L0 = {
    id: '13-0', title: 'Nivel 0 · Desde cero: candados, llaves y la amenaza cuántica', en: 'From zero: locks, keys and the quantum threat', minutes: 12,
    tags: 'desde cero principiante cifrado clave pública simétrica asimétrica rsa aes shor grover cosechar ahora descifrar después',
    html: () => `
<p>Esta ruta te lleva de <b>cero a avanzado</b> en una sola cosa: cómo cambia la ciberseguridad por culpa (y gracias) de la computación cuántica. No necesitas saber de criptografía para empezar.</p>
<table><tr><th>Nivel</th><th>Lecciones</th><th>Al terminar sabrás…</th></tr>
<tr><td>🟢 0 · Desde cero</td><td>Esta lección</td><td>Qué protege la criptografía y qué rompe un ordenador cuántico</td></tr>
<tr><td>🔵 1 · Básico</td><td><a href="#/m/13/l/2">13.2</a> y <a href="#/m/13/l/3">13.3</a></td><td>Los frentes de la ciberseguridad cuántica y los nuevos algoritmos</td></tr>
<tr><td>🟠 2 · Intermedio</td><td><a href="#/m/13/l/4">13.4</a> a <a href="#/m/13/l/7">13.7</a></td><td>Cómo lo hacen Google, Apple, AWS o Microsoft y cómo agregarlo a tus sistemas</td></tr>
<tr><td>🔴 3 · Avanzado</td><td><a href="#/m/13/l/8">13.8</a> y <a href="#/m/13/l/9">13.9</a></td><td>Agilidad criptográfica, PKI post-cuántica, rendimiento y ataques</td></tr>
<tr><td>🎓 Carrera</td><td><a href="#/m/13/l/10">13.10</a> y <a href="#/m/13/l/11">13.11</a></td><td>Qué estudiar y cómo conseguir trabajo</td></tr></table>

<h2>1. Para qué sirve la criptografía</h2>
<p>Cada vez que ves el candado del navegador, pagas con el celular, mandas un WhatsApp o tu teléfono instala una actualización, la criptografía hace tres trabajos:</p>
<div class="grid g3">
<div class="card"><h3>🔒 Confidencialidad</h3><p class="small">Que nadie más pueda <b>leer</b> lo que envías (tu número de tarjeta, tus mensajes).</p></div>
<div class="card"><h3>✍️ Autenticidad</h3><p class="small">Saber <b>quién</b> te habla: que la web del banco es de verdad el banco y que la actualización la firmó el fabricante.</p></div>
<div class="card"><h3>🧾 Integridad</h3><p class="small">Que nadie haya <b>cambiado</b> los datos por el camino (el monto de una transferencia, una factura).</p></div></div>

<h2>2. Dos tipos de llaves</h2>
<table><tr><th>Aspecto</th><th>${T('Simétrica', 'symmetric')}</th><th>${T('Asimétrica o de clave pública', 'public-key')}</th></tr>
<tr><td><b>La idea</b></td><td>Una sola llave que abre y cierra, como la de tu casa</td><td>Un candado abierto que cualquiera puede cerrar, pero solo tú tienes la llave que lo abre</td></tr>
<tr><td><b>Ejemplos</b></td><td>AES (cifra el contenido de casi todo)</td><td>RSA y curvas elípticas (ECDH, ECDSA, X25519, Ed25519)</td></tr>
<tr><td><b>Para qué</b></td><td>Cifrar mucha información rápido</td><td>Acordar la llave simétrica con un desconocido y <b>firmar</b></td></tr>
<tr><td><b>Dónde la ves</b></td><td>Discos cifrados, copias de seguridad, el contenido de HTTPS</td><td>El "saludo" de HTTPS, certificados, la e.firma del SAT, firmas de apps y actualizaciones</td></tr></table>
<p>En la práctica se usan <b>juntas</b>: la asimétrica sirve para que dos partes que no se conocen acuerden una llave secreta, y con esa llave simétrica se cifra todo lo demás.</p>

<h2>3. ¿Qué rompe un ordenador cuántico?</h2>
<table><tr><th>Algoritmo</th><th>Algoritmo cuántico que lo ataca</th><th>Efecto</th><th>Qué hacer</th></tr>
<tr><td>RSA, curvas elípticas (ECDH, ECDSA, X25519…)</td><td><a href="#/m/7/l/3">Shor</a></td><td>🔴 <b>Roto</b>: la llave privada se calcula a partir de la pública</td><td>Cambiar por criptografía post-cuántica</td></tr>
<tr><td>AES-128</td><td><a href="#/m/7/l/4">Grover</a></td><td>🟠 Debilitado (de 128 a unos 64 bits de seguridad)</td><td>Usar AES-256</td></tr>
<tr><td>AES-256, SHA-256, SHA-3</td><td>Grover</td><td>🟢 Siguen seguros en la práctica</td><td>Nada</td></tr>
<tr><td>Contraseñas guardadas con bcrypt o Argon2</td><td>Grover</td><td>🟢 Siguen seguras si son largas</td><td>Nada nuevo</td></tr></table>
${box('key', 'La frase que debes recordar', 'Shor <b>rompe</b> la criptografía de clave pública; Grover solo <b>debilita</b> la simétrica. Por eso casi todo el trabajo de la ciberseguridad cuántica consiste en reemplazar RSA y las curvas elípticas.')}

<h2>4. ¿Por qué preocuparse hoy si el ordenador cuántico aún no existe?</h2>
<p>Por el ataque ${T('"cosechar ahora, descifrar después"', 'harvest now, decrypt later')}: alguien graba hoy tu tráfico cifrado y lo guarda hasta tener un ordenador cuántico. Si esos datos deben seguir secretos 10 o 20 años (historiales médicos, secretos industriales, datos de clientes), el riesgo empieza <b>ahora</b>. Apple, Google, AWS y la Casa Blanca usan exactamente este argumento para justificar su migración.</p>
<p>Las firmas son distintas: una firma falsa solo sirve en el momento en que alguien la verifica, así que no se pueden "cosechar". Por eso todas las grandes empresas protegen primero la <b>confidencialidad</b> y después la <b>autenticación</b>.</p>

<h2>5. Lo que NO es</h2>
<ul><li>❌ "Los ordenadores cuánticos ya descifran contraseñas": no, ninguno puede hoy (mira las <a href="#/novedades">novedades de 2026</a>).</li>
<li>❌ "Para protegerme necesito un ordenador cuántico": no. La ${T('criptografía post-cuántica', 'post-quantum cryptography, PQC')} son algoritmos nuevos que corren en tu laptop y en tu celular.</li>
<li>❌ "La criptografía cuántica (QKD) es lo mismo": no. La QKD usa física (fotones) y necesita equipos especiales; es un nicho. Lo masivo es la PQC.</li></ul>
${box('tip', 'Pruébalo', 'En el <a href="#/lab/cripto">laboratorio de criptografía</a> puedes romper un RSA de juguete con la idea de Shor, y en la <a href="#/postcuantica">guía post-cuántica</a> ver cómo funciona un cifrado de retículos.')}`,
    check: { q: 'Tu empresa cifra sus copias de seguridad con AES-256 y su web usa RSA para el saludo de HTTPS. ¿Qué preocupa más frente a un ordenador cuántico?', o: ['Las copias con AES-256', 'El saludo con RSA, porque Shor lo rompe y el tráfico se puede grabar hoy', 'Ninguna de las dos', 'Las dos por igual'], a: 1, e: 'AES-256 resiste a Grover en la práctica. RSA cae ante Shor, y lo que se graba hoy se podría descifrar mañana.' },
  };

  // ------------------------------------------------------------------ Nivel 1
  const L7 = {
    id: '13-7', title: 'Nivel 1 · Los nuevos candados: ML-KEM, ML-DSA, SLH-DSA e híbridos', en: 'The new locks: ML-KEM, ML-DSA, SLH-DSA and hybrids', minutes: 14,
    tags: 'ml-kem ml-dsa slh-dsa fn-dsa hqc kyber dilithium sphincs falcon kem híbrido x25519mlkem768 tamaños nist fips 203 204 205',
    html: () => `
<p>En 2024 el NIST publicó los primeros estándares post-cuánticos. Estos son los que vas a encontrar en todos los sistemas modernos:</p>
<table><tr><th>Nombre oficial</th><th>Antes se llamaba</th><th>Sirve para</th><th>Reemplaza a</th><th>Matemática</th></tr>
<tr><td><b>ML-KEM</b> (FIPS 203)</td><td>Kyber</td><td>Acordar claves</td><td>ECDH, X25519, intercambio RSA</td><td>Retículos</td></tr>
<tr><td><b>ML-DSA</b> (FIPS 204)</td><td>Dilithium</td><td>Firmar</td><td>RSA, ECDSA, Ed25519</td><td>Retículos</td></tr>
<tr><td><b>SLH-DSA</b> (FIPS 205)</td><td>SPHINCS+</td><td>Firmar (de respaldo)</td><td>Firmas de larga vida</td><td>Solo funciones hash</td></tr>
<tr><td><b>FN-DSA</b> (FIPS 206, borrador)</td><td>Falcon</td><td>Firmas compactas</td><td>Donde el tamaño importa</td><td>Retículos NTRU</td></tr>
<tr><td><b>HQC</b> (en preparación)</td><td>HQC</td><td>Acordar claves (de respaldo)</td><td>Alternativa a ML-KEM</td><td>Códigos correctores</td></tr></table>

<h2>Un KEM no es un Diffie-Hellman</h2>
<p>Con ECDH, las dos partes mezclan sus claves y llegan al mismo secreto. Un ${T('KEM', 'Key Encapsulation Mechanism')} funciona como una <b>caja con candado</b>: el servidor publica su candado abierto (la clave pública), el cliente mete un secreto aleatorio en la caja, la cierra (el <i>ciphertext</i>) y la envía; solo el servidor puede abrirla. Resultado: los dos comparten un secreto de 32 bytes, igual que antes.</p>

<h2>El precio: tamaños más grandes</h2>
<table><tr><th>Algoritmo</th><th>Clave pública</th><th>Ciphertext / firma</th><th>Nivel NIST</th></tr>
<tr><td>X25519 (clásico)</td><td>32 B</td><td>32 B</td><td>— (lo rompe Shor)</td></tr>
<tr><td>ML-KEM-512</td><td>800 B</td><td>768 B</td><td>1</td></tr>
<tr><td><b>ML-KEM-768</b> (el más usado)</td><td>1 184 B</td><td>1 088 B</td><td>3</td></tr>
<tr><td>ML-KEM-1024 (exigido por la NSA, CNSA 2.0)</td><td>1 568 B</td><td>1 568 B</td><td>5</td></tr>
<tr><td>ECDSA P-256 (clásico)</td><td>64 B</td><td>~64 B</td><td>— (lo rompe Shor)</td></tr>
<tr><td>ML-DSA-44</td><td>1 312 B</td><td>2 420 B</td><td>2</td></tr>
<tr><td><b>ML-DSA-65</b></td><td>1 952 B</td><td>3 309 B</td><td>3</td></tr>
<tr><td>ML-DSA-87</td><td>2 592 B</td><td>4 627 B</td><td>5</td></tr>
<tr><td>SLH-DSA-128s</td><td>32 B</td><td>7 856 B</td><td>1</td></tr></table>
<p>Las claves y firmas son decenas de veces más grandes. Esto es lo que más dolores de cabeza da en la práctica: paquetes que ya no caben en uno solo, equipos de red antiguos que fallan y certificados más pesados (lo verás en el nivel avanzado).</p>

<h2>Híbrido: cinturón y tirantes</h2>
<p>Los algoritmos post-cuánticos son jóvenes. Para no apostarlo todo a ellos, la industria combina un algoritmo clásico y uno post-cuántico: el secreto final se deriva de <b>los dos</b>, así que un atacante tendría que romper ambos. El más extendido es <code>X25519MLKEM768</code> (X25519 + ML-KEM-768), que ya usan por defecto Chrome, Firefox, Edge, Safari en iOS 26, Cloudflare, Go y OpenSSL 3.5. Después de la noticia de diciembre de 2026 sobre los retículos, el híbrido es todavía más importante.</p>
${code(`# ML-KEM-768 + ML-DSA-65 con la biblioteca "cryptography" (pip install "cryptography>=48")
from cryptography.hazmat.primitives.asymmetric import mlkem, mldsa, x25519
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes

# 1) Intercambio de claves HÍBRIDO, como X25519MLKEM768 en TLS
srv_kem, srv_ecdh = mlkem.MLKEM768PrivateKey.generate(), x25519.X25519PrivateKey.generate()
# El cliente recibe las dos claves públicas del servidor:
cli_ecdh = x25519.X25519PrivateKey.generate()
ss_pq, ciphertext = srv_kem.public_key().encapsulate()          # parte post-cuántica
ss_cl = cli_ecdh.exchange(srv_ecdh.public_key())                 # parte clásica
clave_cli = HKDF(hashes.SHA256(), 32, None, b"demo hibrido").derive(ss_pq + ss_cl)
# El servidor recibe el ciphertext y la clave pública X25519 del cliente:
ss_pq2 = srv_kem.decapsulate(ciphertext)
ss_cl2 = srv_ecdh.exchange(cli_ecdh.public_key())
clave_srv = HKDF(hashes.SHA256(), 32, None, b"demo hibrido").derive(ss_pq2 + ss_cl2)
print("Misma clave en ambos lados:", clave_cli == clave_srv)
print("Bytes enviados: clave pública ML-KEM =", len(srv_kem.public_key().public_bytes_raw()),
      "| ciphertext =", len(ciphertext), "| X25519 = 32")

# 2) Firma post-cuántica de un archivo (p. ej. una actualización de firmware)
firmante = mldsa.MLDSA65PrivateKey.generate()
firmware = b"firmware v2.1"
firma = firmante.sign(firmware)
firmante.public_key().verify(firma, firmware)                     # lanza excepción si no es válida
print("Firma ML-DSA-65 válida ·", len(firma), "bytes (ECDSA P-256: ~64)")
try:
    firmante.public_key().verify(firma, b"firmware v2.1 MODIFICADO")
except Exception:
    print("Firmware modificado → firma RECHAZADA")`, 'python', 'Python · híbrido y firma')}
${code(`Misma clave en ambos lados: True
Bytes enviados: clave pública ML-KEM = 1184 | ciphertext = 1088 | X25519 = 32
Firma ML-DSA-65 válida · 3309 bytes (ECDSA P-256: ~64)
Firmware modificado → firma RECHAZADA`, 'text', 'Salida')}
${box('info', '¿Cuál elijo?', 'Para acordar claves: <b>ML-KEM-768 en híbrido</b> (ML-KEM-1024 si trabajas con sistemas de seguridad nacional de EE. UU.). Para firmar: <b>ML-DSA-65</b>; SLH-DSA si quieres una matemática distinta para algo que debe durar décadas (raíces de confianza, firmware). Y nunca programes tú los algoritmos: usa las bibliotecas del sistema.')}`,
    check: { q: '¿Por qué los navegadores usan X25519MLKEM768 y no ML-KEM solo?', o: ['Porque ML-KEM es más lento que RSA', 'Porque si se descubre un fallo en uno de los dos, el otro sigue protegiendo la conexión', 'Porque X25519 resiste a Shor', 'Porque lo exige el SAT'], a: 1, e: 'El secreto final depende de los dos algoritmos: hay que romper ambos. Es la forma prudente de adoptar algoritmos jóvenes.' },
  };

  // ------------------------------------------------------------------ Nivel 2
  const L8 = {
    id: '13-8', title: 'Nivel 2 · Cómo lo hacen las grandes empresas', en: 'How big tech does it', minutes: 16,
    tags: 'google chrome cloudflare apple imessage pq3 signal spqr aws kms microsoft windows meta openssh bbva santander casos reales',
    html: () => `
<p>La mejor forma de aprender a migrar es ver cómo lo han hecho quienes protegen a miles de millones de personas. Estos son los casos más documentados (revisado el 4 de diciembre de 2026):</p>
<table><tr><th>Empresa</th><th>Qué protegió primero</th><th>Cómo</th><th>Lección para ti</th></tr>
<tr><td><b>Google (Chrome)</b></td><td>Conexiones HTTPS de los usuarios</td><td>Híbrido Kyber en Chrome 124 (2024); cambio a <code>X25519MLKEM768</code> estándar en Chrome 131</td><td>Mide la latencia y prepárate para equipos de red que fallan</td></tr>
<tr><td><b>Cloudflare</b></td><td>Todas las webs que pasan por su red</td><td>Post-cuántico para todos sus clientes desde 2022; meta de autenticación post-cuántica completa en 2029</td><td>Publica tus métricas: % de conexiones protegidas</td></tr>
<tr><td><b>Apple</b></td><td>iMessage, luego todo el sistema</td><td>iMessage PQ3 (2024); en iOS 26, TLS híbrido por defecto en URLSession, VPN IKEv2, SSH en macOS y ML-KEM/ML-DSA en CryptoKit</td><td>Actívalo en la biblioteca del sistema y todas las apps lo heredan</td></tr>
<tr><td><b>Signal</b></td><td>Mensajes de extremo a extremo</td><td>PQXDH (2023) y el "triple ratchet" SPQR (2025)</td><td>Híbrido siempre: si cae un algoritmo, queda el otro</td></tr>
<tr><td><b>AWS</b></td><td>Conexiones a sus servicios (KMS, ACM, Secrets Manager…)</td><td>TLS híbrido con ML-KEM; claves ML-DSA en KMS y certificados ML-DSA en Private CA</td><td>Confidencialidad primero, firmas después; actualiza tus SDK</td></tr>
<tr><td><b>Microsoft</b></td><td>Windows, .NET y su nube</td><td>ML-KEM y ML-DSA en Windows 11, Windows Server 2025 y .NET 10 (nov. 2025); TLS 1.3 híbrido en Schannel y certificados ML-DSA en AD CS (2026)</td><td>La migración empieza por actualizar el sistema operativo</td></tr>
<tr><td><b>Meta</b></td><td>Tráfico interno entre sus centros de datos</td><td>TLS híbrido con su biblioteca Fizz (2024); en 2026 publicó su marco de migración con niveles de madurez</td><td>Empieza por lo interno, que controlas de punta a punta</td></tr>
<tr><td><b>OpenSSH</b></td><td>Acceso remoto a servidores</td><td>Post-cuántico por defecto desde la 9.0 (2022); <code>mlkem768x25519-sha256</code> por defecto en la 10.0</td><td>Actualizar ya es migrar</td></tr>
<tr><td><b>BBVA y Santander</b></td><td>Banca (también en México)</td><td>Programas propios de transformación criptográfica y de amenaza cuántica</td><td>Los bancos planifican con el teorema de Mosca</td></tr></table>

<h2>🌐 Google: el pionero que encontró los problemas</h2>
<p>Cuando Chrome activó el híbrido en escritorio, el primer mensaje del saludo TLS dejó de caber en un solo paquete. Google midió un <b>aumento del 4 % en la latencia mediana</b> y descubrió equipos intermedios (firewalls, proxies) que rompían la conexión. Cuando el NIST publicó ML-KEM, cambiaron de Kyber al estándar sin mantener los dos, porque dos claves post-cuánticas a la vez no caben. En febrero de 2026 anunció su plan para los certificados: en vez de meter firmas post-cuánticas enormes en los certificados de siempre, impulsa los <b>Merkle Tree Certificates</b> (los verás en el nivel avanzado) y adelantó su meta a 2029.</p>

<h2>☁️ Cloudflare: la red como laboratorio</h2>
<p>Empezó a prepararse en 2019 y activó el cifrado post-cuántico para todas las webs en 2022. El 1 de diciembre de 2026, alrededor del <b>73 % del tráfico humano</b> que pasa por su red ya era post-cuántico (menos del 3 % a principios de 2024). Lo que falta depende de clientes viejos que no se actualizan. Su siguiente paso: autenticación post-cuántica hacia los servidores de sus clientes, con la meta de estar completo en 2029. Puedes ver el porcentaje en vivo en <i>Cloudflare Radar</i>.</p>

<h2>🍎 Apple: de una app a todo el sistema</h2>
<p>Primero blindó iMessage con PQ3 (2024). En iOS 26 y macOS 26 dio el gran paso: las conexiones TLS hechas con <code>URLSession</code> o <code>Network.framework</code> anuncian <code>X25519MLKEM768</code> automáticamente, así que <b>cualquier app que use esas API lo obtiene sin cambiar código</b>. También lo añadió a su VPN, a SSH en macOS y entre el iPhone y el Apple Watch, y ofrece ML-KEM y ML-DSA en CryptoKit para protocolos propios. Apple publicó incluso una guía para que las empresas comprueben si sus servidores están listos.</p>

<h2>💬 Signal: híbrido de verdad</h2>
<p>Signal añadió ML-KEM al inicio de cada conversación (PQXDH, 2023) y en octubre de 2025 una tercera "trinquete" (<i>ratchet</i>) post-cuántica que renueva claves durante toda la conversación. La idea: aunque se rompa uno de los mecanismos (por un ordenador cuántico o por un fallo en el algoritmo nuevo), el otro sigue protegiendo los mensajes. Muchas apps de mensajería se basan en el protocolo de Signal, así que esto se propaga.</p>

<h2>📦 AWS: prioridades claras</h2>
<p>AWS ordenó su migración por riesgo: primero la <b>confidencialidad</b> de las conexiones a sus servicios (TLS híbrido con ML-KEM en KMS, ACM y Secrets Manager) y después la <b>autenticación</b>, porque una firma no se puede romper retroactivamente. Midió el coste: unos <b>1 600 bytes más</b> por saludo TLS y entre 80 y 150 microsegundos de cálculo. Hoy puedes crear claves ML-DSA en KMS dentro de HSM certificados FIPS 140-3 nivel 3 y emitir certificados ML-DSA con su Private CA. Ojo: es <b>responsabilidad compartida</b>; el servidor ya está listo, pero tu cliente (el SDK) debe ser una versión que ofrezca ML-KEM.</p>

<h2>🪟 Microsoft: la base para millones de empresas</h2>
<p>En noviembre de 2025 llevó ML-KEM y ML-DSA a Windows 11, Windows Server 2025 (a través de CNG) y a <b>.NET 10</b> con las clases <code>MLKem</code>, <code>MLDsa</code> y <code>SlhDsa</code>. En 2026 añadió el intercambio híbrido en TLS 1.3 de Windows (Schannel) y la emisión de certificados ML-DSA desde Active Directory Certificate Services. Todo forma parte de su <i>Quantum Safe Program</i>. Si tu empresa usa Windows y .NET, como muchas en México, tu migración empieza con <b>Windows Update y la versión de .NET</b>.</p>

<h2>📘 Meta: la migración interna y sus trampas</h2>
<p>Meta empezó por el tráfico entre sus propios servidores, donde controla cliente y servidor. Usó Kyber-768 por defecto, pero pasó a Kyber-512 donde la clave de 768 no cabía bien. También descubrió una trampa sutil: un cliente que reanudaba una sesión clásica anunciaba el algoritmo híbrido pero solo enviaba la clave clásica, y el servidor tenía que pedirle otra vez la clave (un viaje de red extra). En 2026 publicó un marco con <b>niveles de madurez</b> para que cualquier organización evalúe qué tan preparada está.</p>

<h2>🏦 La banca</h2>
<p>BBVA lanzó su plan <i>Cryptography Transformation Journey</i> (proyecto Quantum Safe) y Santander tiene un programa global de amenaza cuántica que planifica con una versión ampliada del <a href="#/m/13/l/6">teorema de Mosca</a>. Los dos operan en México, así que las apps bancarias que usas están en ese proceso.</p>
${box('key', 'Lo que todas tienen en común', '(1) <b>Inventario</b> antes de tocar nada. (2) <b>Confidencialidad primero</b> (cosechar ahora, descifrar después) y firmas después. (3) <b>Híbrido</b> siempre. (4) <b>Medir</b> tamaño y latencia antes de activarlo para todos. (5) Cambiar en <b>bibliotecas y sistemas operativos</b> para que miles de apps lo hereden. (6) <b>Agilidad</b> para poder cambiar otra vez.')}`,
    check: { q: '¿Por qué AWS, Google y Cloudflare migraron antes el intercambio de claves que las firmas?', o: ['Porque las firmas no se usan', 'Porque el tráfico cifrado se puede grabar hoy y descifrar mañana, y una firma falsa solo sirve en el momento', 'Porque ML-DSA no existe', 'Porque las firmas son más rápidas'], a: 1, e: 'La confidencialidad tiene riesgo retroactivo ("cosechar ahora, descifrar después"); la autenticación no.' },
  };

  const L9 = {
    id: '13-9', title: 'Nivel 2 · Agrégalo a tus sistemas: recetas por tecnología', en: 'Add it to your systems: recipes', minutes: 18,
    tags: 'nginx openssl 3.5 windows schannel .net 10 c# mlkem mldsa java 24 go 1.24 python javascript ios android aws kms ssh vpn wireguard rosenpass recetas',
    html: () => `
<p>Buena noticia: en la mayoría de los sistemas modernos agregar protección post-cuántica es cuestión de <b>actualizar</b> y, a veces, cambiar una línea de configuración. Busca tu tecnología:</p>
<table><tr><th>Si usas…</th><th>Para tener intercambio de claves post-cuántico</th><th>Para firmar con ML-DSA</th></tr>
<tr><td>Linux + nginx, Apache, curl, PostgreSQL…</td><td><b>OpenSSL 3.5+</b> ya ofrece <code>X25519MLKEM768</code> por defecto en TLS 1.3</td><td><code>openssl genpkey -algorithm ML-DSA-65</code></td></tr>
<tr><td>Windows / IIS / .NET</td><td>Windows 11 o Server 2025 actualizados: TLS 1.3 híbrido en Schannel (2026)</td><td>.NET 10: <code>MLDsa</code>; certificados con AD CS</td></tr>
<tr><td>Java</td><td>Según tu versión de JDK y proveedor TLS (compruébalo)</td><td>Java 24+: <code>Signature.getInstance("ML-DSA")</code></td></tr>
<tr><td>Go</td><td><b>Go 1.24+</b>: <code>crypto/tls</code> lo ofrece por defecto</td><td>Bibliotecas externas (la estándar trae ML-KEM)</td></tr>
<tr><td>Python</td><td>Depende del OpenSSL del sistema (3.5+)</td><td><code>cryptography</code> ≥ 48</td></tr>
<tr><td>Navegador / Node</td><td>Chrome, Edge, Firefox y Safari (iOS/macOS 26) ya lo hacen</td><td><code>@noble/post-quantum</code></td></tr>
<tr><td>iPhone / Mac</td><td>iOS/macOS 26: automático con <code>URLSession</code></td><td>CryptoKit (ML-DSA-65 y 87)</td></tr>
<tr><td>SSH</td><td>OpenSSH 10: por defecto</td><td>—</td></tr>
<tr><td>AWS</td><td>Actualiza el SDK para que ofrezca ML-KEM</td><td>KMS con claves <code>ML_DSA_65</code></td></tr>
<tr><td>VPN</td><td>IKEv2 con intercambio adicional (RFC 9370); WireGuard + Rosenpass</td><td>—</td></tr></table>

<h2>1. Servidor web (nginx + OpenSSL 3.5)</h2>
${code(`# /etc/nginx/conf.d/mi-sitio.conf  (nginx compilado con OpenSSL 3.5 o superior)
server {
    listen 443 ssl;
    ssl_protocols TLSv1.3 TLSv1.2;          # el post-cuántico solo existe en TLS 1.3
    ssl_ecdh_curve X25519MLKEM768:X25519;   # primero el híbrido; X25519 para clientes antiguos
    ...
}

# Compruébalo desde otra máquina:
openssl s_client -connect mi-sitio.mx:443 -groups X25519MLKEM768 </dev/null 2>/dev/null \\
  | grep "Negotiated TLS1.3 group"
# Negotiated TLS1.3 group: X25519MLKEM768`, 'bash', 'nginx')}

<h2>2. C# y .NET 10 (Windows, Linux)</h2>
<p>Funciona en Windows 11 y Windows Server 2025 actualizados, y en Linux con OpenSSL 3.5 o superior. En .NET 10 aún no está disponible en macOS. Comprueba siempre <code>IsSupported</code>.</p>
${code(`// .NET 10 · System.Security.Cryptography (según la documentación oficial de Microsoft)
using System.Security.Cryptography;
using System.Text;

if (!MLKem.IsSupported || !MLDsa.IsSupported)
{
    Console.WriteLine("Este sistema aún no tiene ML-KEM/ML-DSA: actualiza Windows u OpenSSL.");
    return;
}

// 1) Intercambio de claves con ML-KEM-768
using MLKem servidor = MLKem.GenerateKey(MLKemAlgorithm.MLKem768);
byte[] clavePublica = servidor.ExportEncapsulationKey();          // se envía al cliente

using MLKem cliente = MLKem.ImportEncapsulationKey(MLKemAlgorithm.MLKem768, clavePublica);
cliente.Encapsulate(out byte[] ciphertext, out byte[] secretoCliente);
byte[] secretoServidor = servidor.Decapsulate(ciphertext);
Console.WriteLine($"Mismo secreto: {secretoCliente.AsSpan().SequenceEqual(secretoServidor)}");

// 2) Firma de un documento con ML-DSA-65
using MLDsa firmante = MLDsa.GenerateKey(MLDsaAlgorithm.MLDsa65);
byte[] documento = Encoding.UTF8.GetBytes("Orden de compra 1042 · total 1160.00 MXN");
byte[] firma = firmante.SignData(documento);
Console.WriteLine($"Firma válida: {firmante.VerifyData(documento, firma)} · {firma.Length} bytes");`, 'csharp', 'C# · .NET 10')}
${box('info', 'Detalles de .NET 10', '<code>MLKem</code> es estable. Algunas funciones de importación/exportación en formatos PKCS#8 y las clases <code>SlhDsa</code> y <code>CompositeMLDsa</code> siguen marcadas como experimentales (aviso SYSLIB5006). Si usas ASP.NET Core, Kestrel negocia el híbrido cuando el sistema operativo lo soporta.')}

<h2>3. Java 24+</h2>
${code(`import javax.crypto.KEM;
import javax.crypto.SecretKey;
import java.security.*;
import java.util.Arrays;

public class PQ {
    public static void main(String[] args) throws Exception {
        // Intercambio de claves con ML-KEM (768 por defecto)
        KeyPair servidor = KeyPairGenerator.getInstance("ML-KEM").generateKeyPair();
        KEM.Encapsulated enc = KEM.getInstance("ML-KEM").newEncapsulator(servidor.getPublic()).encapsulate();
        byte[] ciphertext = enc.encapsulation();                 // viaja al servidor
        SecretKey secretoCliente = enc.key();
        SecretKey secretoServidor = KEM.getInstance("ML-KEM")
                .newDecapsulator(servidor.getPrivate()).decapsulate(ciphertext);
        System.out.println("Mismo secreto: " + Arrays.equals(secretoCliente.getEncoded(), secretoServidor.getEncoded()));

        // Firma con ML-DSA (65 por defecto)
        byte[] datos = "pedido 1042".getBytes();
        KeyPair firmante = KeyPairGenerator.getInstance("ML-DSA").generateKeyPair();
        Signature s = Signature.getInstance("ML-DSA");
        s.initSign(firmante.getPrivate());
        s.update(datos);
        byte[] firma = s.sign();
        s.initVerify(firmante.getPublic());
        s.update(datos);
        System.out.println("Firma válida: " + s.verify(firma) + " · " + firma.length + " bytes");
    }
}
// Mismo secreto: true
// Firma válida: true · 3309 bytes`, 'java', 'Java · API KEM (JEP 496 y 497)')}

<h2>4. Go 1.24+</h2>
<p>El cliente y el servidor TLS de la biblioteca estándar ya ofrecen <code>X25519MLKEM768</code> sin configurar nada. Para protocolos propios tienes <code>crypto/mlkem</code>:</p>
${code(`package main

import (
	"bytes"
	"crypto/mlkem"
	"fmt"
)

func main() {
	// Servidor: genera su clave y publica la parte pública (encapsulation key)
	dk, err := mlkem.GenerateKey768()
	if err != nil {
		panic(err)
	}
	ekBytes := dk.EncapsulationKey().Bytes() // 1184 bytes que viajan por la red

	// Cliente: reconstruye la clave pública y encapsula un secreto
	ek, err := mlkem.NewEncapsulationKey768(ekBytes)
	if err != nil {
		panic(err)
	}
	secretoCliente, ciphertext := ek.Encapsulate()

	// Servidor: recupera el mismo secreto con su clave privada
	secretoServidor, err := dk.Decapsulate(ciphertext)
	if err != nil {
		panic(err)
	}
	fmt.Println("Mismo secreto:", bytes.Equal(secretoCliente, secretoServidor))
	fmt.Println("Clave pública:", len(ekBytes), "bytes · ciphertext:", len(ciphertext), "bytes")
}
// Mismo secreto: true
// Clave pública: 1184 bytes · ciphertext: 1088 bytes`, 'go', 'Go · crypto/mlkem')}

<h2>5. JavaScript (navegador o Node)</h2>
${code(`// npm install @noble/post-quantum
import { ml_kem768 } from '@noble/post-quantum/ml-kem.js';
import { ml_dsa65 } from '@noble/post-quantum/ml-dsa.js';

// Intercambio de claves
const servidor = ml_kem768.keygen();                                   // { publicKey, secretKey }
const { cipherText, sharedSecret } = ml_kem768.encapsulate(servidor.publicKey);   // cliente
const secretoServidor = ml_kem768.decapsulate(cipherText, servidor.secretKey);
console.log('Mismo secreto:', Buffer.from(sharedSecret).equals(Buffer.from(secretoServidor)));

// Firma
const firmante = ml_dsa65.keygen();
const msg = new TextEncoder().encode('pedido #1042: 3 piezas');
const firma = ml_dsa65.sign(msg, firmante.secretKey);
console.log('Firma válida:', ml_dsa65.verify(firma, msg, firmante.publicKey), '·', firma.length, 'bytes');
// Mismo secreto: true
// Firma válida: true · 3309 bytes`, 'javascript', 'JavaScript · @noble/post-quantum')}
${box('warn', 'En el navegador, no reinventes HTTPS', 'Estas bibliotecas sirven para protocolos propios (cifrado de extremo a extremo, firmar documentos). Para proteger la conexión con tu servidor basta con que el servidor acepte <code>X25519MLKEM768</code>: el navegador ya lo ofrece.')}

<h2>6. Nube (AWS) y firma de software</h2>
${code(`# Clave de firma post-cuántica dentro de un HSM gestionado (AWS KMS)
aws kms create-key --key-spec ML_DSA_65 --key-usage SIGN_VERIFY --description "firma de releases"

# Firmar el instalador de tu app (la clave privada nunca sale del HSM)
aws kms sign --key-id alias/firma-releases --message fileb://app-v2.1.zip.sha256 \\
  --message-type RAW --signing-algorithm ML_DSA_SHAKE_256 --output text --query Signature`, 'bash', 'AWS CLI · KMS con ML-DSA')}

<h2>7. SSH, VPN y redes internas</h2>
${code(`# SSH: con OpenSSH 10 el híbrido ya es el predeterminado. Para exigirlo en el servidor:
# /etc/ssh/sshd_config
KexAlgorithms mlkem768x25519-sha256,sntrup761x25519-sha512

# ¿Qué se negoció de verdad?
ssh -v usuario@servidor 2>&1 | grep "kex: algorithm"
# debug1: kex: algorithm: mlkem768x25519-sha256`, 'bash', 'OpenSSH 10')}
<p>Para VPN: IKEv2/IPsec admite intercambios adicionales post-cuánticos (RFC 9370), y la VPN nativa de iOS/macOS 26 ya los usa. Si usas WireGuard, el proyecto de código abierto <b>Rosenpass</b> añade una clave precompartida post-cuántica que se renueva sola.</p>

<h2>Caso práctico: una empresa mediana de León</h2>
<p>Imagina una empresa con un ERP en ASP.NET, una app móvil en .NET MAUI, una API en la nube, una VPN entre sucursales y facturación electrónica. Así quedaría su plan:</p>
<table><tr><th>Sistema</th><th>Acción</th><th>Esfuerzo</th></tr>
<tr><td>Servidores Windows del ERP</td><td>Actualizar Windows Server 2025 y migrar a .NET 10; habilitar TLS 1.3</td><td>🟢 Bajo</td></tr>
<tr><td>Web pública y API en Linux</td><td>OpenSSL 3.5 + <code>X25519MLKEM768</code> en nginx; comprobar con <code>openssl s_client</code></td><td>🟢 Bajo</td></tr>
<tr><td>App móvil</td><td>iOS 26 lo hace solo con <code>HttpClient</code>/URLSession; en Android, probar contra el servidor de pruebas</td><td>🟡 Medio</td></tr>
<tr><td>VPN entre sucursales</td><td>Equipo y firmware que soporten RFC 9370 (pedir plan al proveedor)</td><td>🟠 Medio-alto</td></tr>
<tr><td>Firma de instaladores y actualizaciones</td><td>Clave ML-DSA en un HSM o KMS</td><td>🟡 Medio</td></tr>
<tr><td>Facturación electrónica y e.firma</td><td>Dependen de los certificados del SAT: seguir sus anuncios, no hay nada que hacer por tu cuenta</td><td>⚪ Externo</td></tr></table>
${box('tip', 'Practica', 'Monta el servidor nginx de la receta 1, conéctate con un navegador actual y míralo en Wireshark (filtro en la <a href="#/m/13/l/7">lección 13.7</a>). Luego activa y desactiva el híbrido y compara tamaños y tiempos.')}`,
    check: { q: 'Tu servidor Linux tiene nginx enlazado con OpenSSL 3.5 y TLS 1.3 activado. ¿Qué necesitas para que los navegadores modernos usen X25519MLKEM768?', o: ['Comprar un ordenador cuántico', 'Nada o casi nada: OpenSSL 3.5 lo ofrece por defecto (o con ssl_ecdh_curve)', 'Instalar QKD', 'Volver a TLS 1.2'], a: 1, e: 'OpenSSL 3.5 incluye y prefiere los grupos híbridos por defecto, y los navegadores ya los ofrecen. TLS 1.2 no tiene post-cuántico.' },
  };

  // ------------------------------------------------------------------ Nivel 3
  const L10 = {
    id: '13-10', title: 'Nivel 3 · Arquitectura avanzada: agilidad, PKI post-cuántica y rendimiento', en: 'Advanced architecture: agility, PQ PKI and performance', minutes: 18,
    tags: 'agilidad criptográfica pki certificados merkle tree certificates composite lms xmss firmware hsm rendimiento mtu middlebox hello retry request cnsa 2.0',
    html: () => `
<h2>1. Agilidad criptográfica: el algoritmo es configuración</h2>
<p>La lección más importante de 2026 (con la noticia de los retículos de diciembre) es que <b>tendremos que cambiar de algoritmo otra vez</b>. Un sistema ágil cumple tres reglas: el algoritmo se elige por configuración, cada dato cifrado o firmado guarda <b>qué algoritmo usó</b>, y existe un proceso para re-cifrar o re-firmar lo antiguo.</p>
${code(`# Agilidad criptográfica: el algoritmo es CONFIGURACIÓN, no código.
# Cada mensaje cifrado guarda qué KEM se usó, así puedes cambiar de algoritmo
# (o añadir HQC mañana) sin romper lo que ya está guardado.
import json, os
from cryptography.hazmat.primitives.asymmetric import mlkem, x25519
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes

def kdf(*secretos):
    return HKDF(hashes.SHA256(), 32, None, b"sobre-v1").derive(b"".join(secretos))

class X25519Clasico:                       # lo de siempre (vulnerable a Shor)
    id = "x25519"
    def generar(self): return x25519.X25519PrivateKey.generate()
    def encapsular(self, pub):
        efimera = x25519.X25519PrivateKey.generate()
        return kdf(efimera.exchange(pub)), efimera.public_key().public_bytes_raw()
    def decapsular(self, priv, ct):
        return kdf(priv.exchange(x25519.X25519PublicKey.from_public_bytes(ct)))

class HibridoX25519MLKEM768:               # clásico + post-cuántico (como TLS hoy)
    id = "x25519+mlkem768"
    def generar(self): return (x25519.X25519PrivateKey.generate(), mlkem.MLKEM768PrivateKey.generate())
    def encapsular(self, pub):
        pub_x, pub_k = pub
        efimera = x25519.X25519PrivateKey.generate()
        ss_k, ct_k = pub_k.encapsulate()
        return kdf(ss_k, efimera.exchange(pub_x)), efimera.public_key().public_bytes_raw() + ct_k
    def decapsular(self, priv, ct):
        priv_x, priv_k = priv
        ss_x = priv_x.exchange(x25519.X25519PublicKey.from_public_bytes(ct[:32]))
        return kdf(priv_k.decapsulate(ct[32:]), ss_x)

REGISTRO = {k.id: k for k in (X25519Clasico(), HibridoX25519MLKEM768())}
CONFIG = {"kem_actual": "x25519+mlkem768"}          # ← cambiar de algoritmo = cambiar esta línea

def publica(alg, priv):
    return priv.public_key() if alg.id == "x25519" else (priv[0].public_key(), priv[1].public_key())

def cifrar(texto, claves_pub):
    alg = REGISTRO[CONFIG["kem_actual"]]
    clave, ct = alg.encapsular(claves_pub[alg.id])
    nonce = os.urandom(12)
    return {"v": 1, "kem": alg.id, "ct": ct.hex(), "nonce": nonce.hex(),
            "datos": AESGCM(clave).encrypt(nonce, texto.encode(), None).hex()}

def descifrar(sobre, claves_priv):
    alg = REGISTRO[sobre["kem"]]                     # el sobre dice cómo abrirlo
    clave = alg.decapsular(claves_priv[alg.id], bytes.fromhex(sobre["ct"]))
    return AESGCM(clave).decrypt(bytes.fromhex(sobre["nonce"]), bytes.fromhex(sobre["datos"]), None).decode()

priv = {a.id: a.generar() for a in REGISTRO.values()}
pub = {i: publica(REGISTRO[i], p) for i, p in priv.items()}

CONFIG["kem_actual"] = "x25519"
viejo = cifrar("expediente 2019", pub)                 # dato guardado antes de migrar
CONFIG["kem_actual"] = "x25519+mlkem768"
nuevo = cifrar("expediente 2026", pub)                 # dato nuevo, ya híbrido

for s in (viejo, nuevo):
    print(f"{s['kem']:<16} → {descifrar(s, priv)}  (ct: {len(s['ct']) // 2} bytes)")
pendientes = [s for s in (viejo, nuevo) if s["kem"] == "x25519"]
print("Sobres por re-cifrar con el algoritmo nuevo:", len(pendientes))`, 'python', 'Python · agilidad criptográfica')}
${code(`x25519           → expediente 2019  (ct: 32 bytes)
x25519+mlkem768  → expediente 2026  (ct: 1120 bytes)
Sobres por re-cifrar con el algoritmo nuevo: 1`, 'text', 'Salida')}
<p>En C# el mismo patrón se hace con una interfaz (<code>IKem</code>) registrada en la inyección de dependencias y el nombre del algoritmo en <code>appsettings.json</code>. Lo importante no es el lenguaje, sino que <b>el formato guardado lleve la etiqueta del algoritmo</b>.</p>

<h2>2. La PKI post-cuántica: el problema más difícil</h2>
<p>Un saludo TLS lleva varias firmas (la cadena de certificados, las pruebas de transparencia). Con ML-DSA, cada una pasa de ~64 bytes a ~3 300, y el saludo puede crecer más de 10 KB. Hay tres caminos:</p>
<table><tr><th>Enfoque</th><th>Idea</th><th>Quién lo impulsa</th></tr>
<tr><td><b>Certificados ML-DSA "puros"</b></td><td>Igual que hoy, pero con ML-DSA</td><td>PKI internas: AD CS (Microsoft), AWS Private CA</td></tr>
<tr><td><b>Certificados compuestos</b></td><td>Una firma clásica + una post-cuántica en el mismo certificado (borrador del IETF)</td><td>.NET 10 (<code>CompositeMLDsa</code>, experimental), Microsoft recomienda el enfoque compuesto en la transición</td></tr>
<tr><td><b>Merkle Tree Certificates</b></td><td>La autoridad firma un solo "árbol" con millones de certificados; al navegador le llega solo una prueba pequeña de pertenencia</td><td>Google Chrome y Cloudflare (experimento desde 2026, grupo PLANTS del IETF)</td></tr></table>
<p>Chrome dijo que no tiene planes inmediatos de aceptar certificados X.509 post-cuánticos tradicionales en su almacén de raíces para la web: apuesta por los Merkle Tree Certificates. En redes internas (tu empresa, IoT, VPN) sí puedes empezar ya con ML-DSA porque controlas los dos extremos.</p>

<h2>3. Firmas de larga vida: firmware y raíces de confianza</h2>
<ul><li>Para firmware y arranque seguro, la NSA (CNSA 2.0) recomienda firmas basadas en hash con estado: <b>LMS</b> y <b>XMSS</b>. Son muy confiables, pero tienen una trampa: <b>nunca</b> puedes reutilizar un estado (si restauras una copia de seguridad del HSM y firmas dos veces con el mismo índice, la seguridad se rompe).</li>
<li>SLH-DSA no tiene estado, a cambio de firmas grandes (desde ~7,8 KB).</li>
<li>Las claves de raíz viven décadas: guárdalas en <b>HSM</b> que ya soporten ML-DSA y planifica su rotación.</li></ul>

<h2>4. Rendimiento y redes: lo que rompe en producción</h2>
<table><tr><th>Problema real</th><th>Quién lo vivió</th><th>Solución</th></tr>
<tr><td>El primer mensaje TLS no cabe en un paquete → +4 % de latencia mediana</td><td>Google Chrome</td><td>Aceptarlo y medir; mejoras en TCP/QUIC</td></tr>
<tr><td>Firewalls y proxies que cortan mensajes grandes</td><td>Google Chrome, Postfix</td><td>Actualizar equipos; mantener X25519 como respaldo</td></tr>
<tr><td>Viaje extra (HelloRetryRequest) por anunciar un grupo y enviar la clave de otro</td><td>Meta</td><td>Separar sesiones clásicas e híbridas; enviar la clave híbrida desde el inicio</td></tr>
<tr><td>Servidor que no elegía el híbrido al usar la palabra <code>DEFAULT</code> en su lista de grupos</td><td>OpenSSL 3.5/3.6 (aviso de seguridad, marzo de 2026)</td><td>Actualizar OpenSSL y probar qué grupo se negocia de verdad</td></tr>
<tr><td>+1 600 bytes y 80–150 µs por conexión</td><td>AWS</td><td>Reutilizar conexiones; el coste suele ser aceptable</td></tr></table>
${box('key', 'Regla de oro', 'No basta con "activarlo": <b>registra en tus logs qué grupo se negoció</b> en cada conexión y mide el porcentaje post-cuántico, como hace Cloudflare. Lo que no se mide, no está migrado.')}

<h2>5. Lista de comprobación de un despliegue avanzado</h2>
<ol><li>Inventario (CBOM) automático y actualizado en cada versión.</li>
<li>Formatos con etiqueta de algoritmo y procedimiento de re-cifrado.</li>
<li>Híbrido por defecto; post-cuántico puro solo donde lo exija una norma.</li>
<li>Pruebas de interoperabilidad con clientes viejos y equipos de red.</li>
<li>Métricas de negociación y alertas si el porcentaje baja (señal de degradación).</li>
<li>HSM/KMS con ML-DSA para claves de larga vida; LMS/XMSS con control estricto de estado.</li>
<li>Contratos que obliguen a los proveedores a tener un plan post-cuántico con fechas.</li></ol>`,
    check: { q: 'Restauras una copia de seguridad del HSM que firma tu firmware con XMSS y sigues firmando. ¿Cuál es el riesgo?', o: ['Ninguno', 'Reutilizar un estado (índice) ya usado, lo que rompe la seguridad de las firmas con estado', 'Que las firmas salgan más pequeñas', 'Que el firmware deje de funcionar'], a: 1, e: 'LMS y XMSS son firmas con estado: cada índice se usa una sola vez. Restaurar un estado antiguo puede llevar a firmar dos veces con el mismo índice.' },
  };

  // ------------------------------------------------------------------ Reorganizar el módulo
  const byId = Object.fromEntries(mod.lessons.map((l) => [l.id, l]));
  [L0, L7, L8, L9, L10].forEach((l) => (byId[l.id] = l));
  const rename = {
    '13-1': 'Nivel 1 · ¿Qué es la ciberseguridad cuántica?',
    '13-3': 'Nivel 2 · Una migración real, paso a paso',
    '13-5': 'Nivel 2 · Herramientas para auditar (práctica)',
    '13-4': 'Nivel 3 · Ataques y defensas que debes conocer',
    '13-2': 'Carrera · Lo que necesitas saber: el mapa',
    '13-6': 'Carrera · Cómo llegar a serlo: tu plan de 12 meses',
  };
  Object.entries(rename).forEach(([id, t]) => { if (byId[id]) byId[id].title = t; });
  const ORDEN = ['13-0', '13-1', '13-7', '13-8', '13-9', '13-3', '13-5', '13-10', '13-4', '13-2', '13-6'];
  mod.lessons = ORDEN.map((id) => byId[id]).filter(Boolean);
  mod.title = 'Ciberseguridad cuántica: de cero a avanzado';
  mod.en = 'Quantum cybersecurity: from zero to advanced';
  mod.level = 1;
  mod.desc = 'Una ruta completa, solo sobre lo que cambia por la computación cuántica: desde qué es una llave pública hasta cómo migran Google, Apple, AWS o Microsoft, recetas para agregar criptografía post-cuántica a sistemas modernos (.NET, Java, Go, Python, nginx, SSH, nube) y arquitectura avanzada. Termina con la carrera profesional.';
  mod.goals = ['Entender desde cero qué rompe un ordenador cuántico y por qué hay que actuar hoy.', 'Conocer los nuevos algoritmos y cómo los adoptaron las grandes empresas.', 'Saber agregar criptografía post-cuántica a sistemas reales y diseñarlos con agilidad criptográfica.', 'Tener un plan de estudio y de carrera.'];

  // ------------------------------------------------------------------ Resúmenes "En 30 segundos"
  const S = QC.summaries || (QC.summaries = {});
  Object.assign(S, {
    '13-0': { simple: 'La criptografía protege lo que envías, quién eres y que nada cambie. Un ordenador cuántico rompería la parte de clave pública (RSA, curvas elípticas) y solo debilitaría la simétrica (AES).',
      ideas: ['Shor rompe RSA y curvas elípticas; Grover solo debilita AES-128.', '"Cosechar ahora, descifrar después": el riesgo empieza hoy.', 'La defensa es software nuevo (post-cuántico) que corre en equipos normales.'],
      analogia: 'Es como si alguien inventara una llave maestra para todos los candados de un modelo: no la tiene todavía, pero ya está fotografiando las cajas que quiere abrir.' },
    '13-7': { simple: 'ML-KEM sustituye al intercambio de claves y ML-DSA a las firmas. Son más grandes que los clásicos, así que se usan en modo híbrido mientras ganan confianza.',
      ideas: ['ML-KEM-768: 1 184 B de clave pública y 1 088 B de ciphertext.', 'ML-DSA-65: firmas de 3 309 B (ECDSA: ~64 B).', 'X25519MLKEM768 combina lo clásico y lo post-cuántico: hay que romper los dos.'] },
    '13-8': { simple: 'Google, Cloudflare, Apple, Signal, AWS, Microsoft y Meta ya migraron el intercambio de claves y ahora van por las firmas. Todos siguieron el mismo patrón.',
      ideas: ['Inventario → confidencialidad primero → híbrido → medir → cambiar en bibliotecas y SO.', 'Cloudflare: ~73 % del tráfico humano post-cuántico (dic. 2026).', 'iOS 26, Windows 11, .NET 10, OpenSSH 10 y OpenSSL 3.5 ya lo traen.'] },
    '13-9': { simple: 'En la mayoría de los sistemas modernos, proteger las conexiones es cuestión de actualizar (OpenSSL 3.5, Windows, Go 1.24, iOS 26) y comprobar que se negocia X25519MLKEM768.',
      ideas: ['nginx: ssl_ecdh_curve X25519MLKEM768:X25519.', '.NET 10 (MLKem/MLDsa), Java 24, Go crypto/mlkem y Python cryptography ≥ 48.', 'Firmas en la nube: AWS KMS con claves ML_DSA_65.'] },
    '13-10': { simple: 'Lo avanzado es diseñar para cambiar de algoritmo, resolver los certificados post-cuánticos y medir el impacto real en la red.',
      ideas: ['Cada dato guarda qué algoritmo usó (agilidad).', 'Certificados: ML-DSA puro, compuestos o Merkle Tree Certificates.', 'Registra qué grupo se negocia: lo que no se mide no está migrado.'] },
  });

  // ------------------------------------------------------------------ Preguntas nuevas para el test del módulo
  const Z = QC.quizzes && QC.quizzes[13];
  if (Z && !Z.some((x) => x.q.startsWith('¿Qué rompe el algoritmo de Shor'))) {
    const q = (q, o, a, e) => ({ q, o, a, e });
    Z.unshift(
      q('¿Qué rompe el algoritmo de Shor?', ['AES-256', 'RSA y la criptografía de curva elíptica', 'Las contraseñas con Argon2', 'SHA-3'], 1, 'Shor resuelve la factorización y el logaritmo discreto; la criptografía simétrica y los hashes solo sufren la aceleración de Grover.'),
      q('¿Qué algoritmo estándar reemplaza a ECDH/X25519 para acordar claves?', ['ML-DSA', 'ML-KEM', 'SLH-DSA', 'SHA-256'], 1, 'ML-KEM (FIPS 203, antes Kyber) es un mecanismo de encapsulación de claves. ML-DSA y SLH-DSA son de firma.'),
      q('¿Qué tamaño tiene una firma ML-DSA-65?', ['64 bytes', '3 309 bytes', '32 bytes', '1 MB'], 1, 'Unas 50 veces más que ECDSA P-256: por eso los certificados post-cuánticos son un reto.'),
      q('En iOS 26, ¿qué necesita hacer una app que usa URLSession para tener TLS post-cuántico?', ['Reescribir su red', 'Nada: URLSession anuncia X25519MLKEM768 por defecto', 'Instalar una VPN', 'Usar QKD'], 1, 'Apple lo activó en las API del sistema, así que todas las apps que las usan lo heredan.'),
      q('Según AWS, ¿cuánto añade el TLS híbrido con ML-KEM a cada saludo?', ['Nada', 'Unos 1 600 bytes y 80–150 µs de cálculo', '1 segundo', '10 MB'], 1, 'Es un coste pequeño comparado con el beneficio frente a "cosechar ahora, descifrar después".'),
      q('¿Qué propone Google Chrome para los certificados web post-cuánticos?', ['Certificados RSA de 16 384 bits', 'Merkle Tree Certificates: una prueba pequeña de pertenencia a un árbol firmado', 'Eliminar HTTPS', 'Usar solo QKD'], 1, 'Así evita que cada conexión cargue varias firmas post-cuánticas grandes.'),
      q('¿Cuál es la clave de la agilidad criptográfica en los datos guardados?', ['Usar siempre el mismo algoritmo', 'Que cada dato cifrado o firmado lleve la etiqueta del algoritmo que usó', 'Cifrar dos veces todo', 'No guardar nada'], 1, 'Con la etiqueta puedes descifrar lo antiguo, cifrar lo nuevo con otro algoritmo y saber qué falta migrar.'),
    );
  }
})();
