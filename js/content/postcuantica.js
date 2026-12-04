/* =====================================================================
 * postcuantica.js — Guía "Criptografía post-cuántica explicada" (#/postcuantica)
 * y la noticia de diciembre de 2026 (Anthropic, NSA y la declaración conjunta).
 * Hechos contrastados con las fuentes de QC.pqc.fuentes (actualizado el 4-dic-2026).
 * Los comandos y el código se han ejecutado con OpenSSL 3.5.7, kyber-py, dilithium-py y cryptography 51.
 * ===================================================================== */
(function () {
  const QC = window.QC;

  QC.pqc = {
    updated: '4 de diciembre de 2026',

    // ------------------------------------------------------------ La noticia
    noticia: {
      titular: 'Una IA de Anthropic encuentra un atajo teórico contra los nuevos cifrados "a prueba de cuánticos", y gobierno y grandes tecnológicas piden acelerar el cambio',
      corto: 'No: ninguna computadora cuántica está descifrando contraseñas. Lo que pasó es que una IA ayudó a encontrar un ataque <b>teórico</b> (imposible de ejecutar en la práctica) contra la matemática de los cifrados post-cuánticos, y eso ha servido de "toque de atención" para acelerar la migración.',
      timeline: [
        { d: 'Finales de noviembre', tipo: 'rumor', t: 'Rumores sin pruebas',
          x: 'Durante varios días circulan rumores de que una IA había roto un cifrado antiguo de los que protegen el correo y la banca. Nunca se confirmaron.' },
        { d: '30 de noviembre', tipo: 'hecho', t: 'Anthropic publica cuatro artículos de investigación',
          x: 'Con versiones no publicadas de sus modelos Claude, Anthropic encuentra un <b>algoritmo cuántico teórico</b> que resuelve ciertos problemas de <b>retículos estructurados</b> (la matemática de ML-KEM y ML-DSA, dos estándares post-cuánticos del NIST) asintóticamente más rápido que los métodos conocidos. Lo compartió antes con criptógrafos independientes y con el gobierno de EE. UU.' },
        { d: '30 de noviembre', tipo: 'hecho', t: 'Lo que dice la propia Anthropic',
          x: 'Que los resultados <b>no tienen consecuencias prácticas</b> para los sistemas de seguridad actuales, que sigue considerando ML-KEM y ML-DSA de lo más fuerte disponible y que no hace falta cambiar sus parámetros. Pero ha bajado su confianza <b>a largo plazo</b> en los retículos estructurados y lo llama un "disparo de advertencia". No afecta a RSA. Sus otros tres artículos refuerzan la confianza en los retículos "no estructurados" (como FrodoKEM).' },
        { d: '1–2 de diciembre', tipo: 'hecho', t: 'Los expertos lo ponen en su sitio',
          x: 'Chris Peikert (Universidad de Michigan): para romper así el cifrado haría falta un ordenador "perfectamente eficiente" <b>del tamaño de una galaxia</b>. Daniele Micciancio (UC San Diego): no hay amenaza inminente, y el mayor error sería frenar la migración, porque RSA es mucho más fácil de romper para un futuro ordenador cuántico. Damien Stehlé (PQShield) criticó que se comunicara de forma "caótica".' },
        { d: '2 de diciembre', tipo: 'hecho', t: 'La NSA pide acelerar la migración',
          x: 'La NSA pide a las organizaciones acelerar el paso a la criptografía post-cuántica y menciona descubrimientos recientes comunicados por empresas de IA, sin detallar cuáles. La declaración del gobierno de EE. UU. (ONCD, NSA y CISA) aclara que estos avances <b>no suponen una amenaza inmediata y generalizada</b>.' },
        { d: '3 de diciembre', tipo: 'hecho', t: 'Declaración conjunta de ocho empresas',
          x: 'Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI y Oracle apoyan la guía del gobierno: adoptar los estándares post-cuánticos del NIST y acelerar la migración "lo antes posible". Rob Joyce, exdirector de ciberseguridad de la NSA, lo resume así: "es una llamada estratégica a las armas, no una emergencia táctica".' },
      ],
      porQueAlarma: [
        ['🤖', 'La IA acelera la investigación', 'Si una IA encuentra en semanas atajos matemáticos que a los humanos les llevarían años, los algoritmos criptográficos pueden envejecer más rápido de lo previsto. Por eso se pide revisar los algoritmos con IA y estar preparados para cambiarlos.'],
        ['🐢', 'Migrar lleva años', 'Cambiar el cifrado de bancos, gobiernos, móviles y servidores no se hace en un día: hay que encontrar dónde se usa, actualizar software y hardware y probarlo todo. Las empresas que empiecen tarde no llegarán a tiempo.'],
        ['📼', '"Cosechar ahora, descifrar después"', 'Alguien puede grabar hoy tráfico cifrado con RSA o curvas elípticas y descifrarlo dentro de unos años, cuando exista un ordenador cuántico grande. Los secretos que deban durar 10 o 20 años (historiales médicos, secretos industriales o de Estado) ya están en riesgo.'],
      ],
    },

    // ------------------------------------------------------------ Mitos frente a realidad
    mitos: [
      { q: '¿Las computadoras cuánticas ya están descifrando contraseñas?', a: 'No.',
        x: 'Para romper RSA o las curvas elípticas hace falta un ordenador cuántico grande y tolerante a fallos. Las estimaciones han bajado mucho: de <b>menos de un millón de qubits físicos</b> (Gidney, 2025) a <b>decenas de miles</b> en 2026 con arquitecturas nuevas (qubits de gato, átomos neutros), y las curvas elípticas resultan aún más baratas de romper que RSA. Pero los chips actuales tienen como mucho unos pocos miles de qubits, con demasiado ruido, y las máquinas propuestas no existen todavía (<a href="#/novedades">ver novedades de 2026</a>). Nadie ha demostrado romper un cifrado real con un ordenador cuántico.' },
      { q: '¿La noticia de Anthropic significa que la IA rompió el cifrado?', a: 'No.',
        x: 'Es un resultado <b>teórico</b> sobre los cifrados <b>post-cuánticos</b> (los nuevos), no sobre RSA ni sobre tus contraseñas. El ataque necesitaría un ordenador cuántico absurdamente grande ("galáctico"). Su importancia es que reduce la confianza a largo plazo en un tipo de matemática y demuestra que la IA ya hace investigación criptográfica seria.' },
      { q: '¿Mis contraseñas están cifradas con RSA?', a: 'Normalmente no.',
        x: 'Una web bien hecha no guarda tu contraseña cifrada, sino su <b>hash</b> (una "huella" que no se puede invertir) con funciones como bcrypt, scrypt o Argon2. Contra un hash, un ordenador cuántico solo ayuda con Grover (una aceleración de raíz cuadrada), así que una contraseña larga y única sigue siendo segura. El peligro real para tus contraseñas sigue siendo el de siempre: reutilizarlas, el phishing y las filtraciones.' },
      { q: '¿Entonces no hay ningún riesgo para mí?', a: 'Hoy, casi ninguno; mañana, depende de que se migre.',
        x: 'Tu contraseña viaja dentro de una conexión HTTPS. Si esa conexión usa solo curvas elípticas y alguien la graba, en el futuro podría descifrarla ("cosechar ahora, descifrar después"). Por eso los navegadores y las webs grandes ya usan intercambio de claves <b>híbrido</b> con ML-KEM. Lo que tienes que hacer: mantener todo actualizado.' },
      { q: '¿Post-cuántico quiere decir que funciona con física cuántica?', a: 'No.',
        x: 'La criptografía <b>post-cuántica</b> son matemáticas nuevas que funcionan en ordenadores y móviles normales. "Post" significa "preparada para cuando existan ordenadores cuánticos". Lo que usa física cuántica de verdad es la <b>distribución cuántica de claves</b> (QKD, como BB84), que necesita fibra óptica o satélites especiales.' },
      { q: '¿Los cifrados post-cuánticos ya no sirven tras la noticia?', a: 'Sí sirven.',
        x: 'Anthropic, el NIST y los criptógrafos coinciden: ML-KEM y ML-DSA siguen siendo seguros con sus parámetros actuales. La lección es otra: usar <b>esquemas híbridos</b> (clásico + post-cuántico: hay que romper los dos), tener <b>agilidad criptográfica</b> (poder cambiar de algoritmo sin rehacer todo) y diversificar (SLH-DSA y HQC usan otras matemáticas).' },
    ],

    // ------------------------------------------------------------ Las piezas del cifrado
    piezas: [
      { ico: '🤝', t: 'Acordar una clave secreta', ej: 'Tu navegador y el banco se ponen de acuerdo en una clave sin que nadie que escuche pueda saberla.',
        hoy: 'RSA, Diffie-Hellman, curvas elípticas (X25519)', riesgo: 'Shor la rompe por completo', nuevo: '<b>ML-KEM</b> (FIPS 203), mejor en modo híbrido: X25519MLKEM768', estado: 'ya' },
      { ico: '✍️', t: 'Firmar (demostrar quién eres)', ej: 'El candado del navegador, las actualizaciones de tu móvil o una transferencia firmada.',
        hoy: 'RSA, ECDSA, Ed25519', riesgo: 'Shor la rompe por completo', nuevo: '<b>ML-DSA</b> (FIPS 204), <b>SLH-DSA</b> (FIPS 205, basada en hashes), FN-DSA (Falcon, en preparación)', estado: 'curso' },
      { ico: '🗄️', t: 'Cifrar los datos', ej: 'Una vez acordada la clave, todo lo que envías y guardas se cifra con ella.',
        hoy: 'AES-128, AES-256, ChaCha20', riesgo: 'Grover solo divide los bits a la mitad', nuevo: 'Basta con <b>AES-256</b> (equivale a 128 bits frente a un cuántico)', estado: 'ok' },
      { ico: '🔑', t: 'Guardar contraseñas (hash)', ej: 'La web guarda una "huella" de tu contraseña, no la contraseña.',
        hoy: 'bcrypt, scrypt, Argon2, SHA-256', riesgo: 'Grover: aceleración de raíz cuadrada', nuevo: 'Nada que cambiar. Contraseñas largas y únicas; mejor aún, passkeys y doble factor', estado: 'ok' },
    ],

    // ------------------------------------------------------------ Estándares y tamaños
    estandares: [
      ['ML-KEM', 'FIPS 203 · 2024', 'CRYSTALS-Kyber', 'Acordar claves', 'Retículos estructurados (Module-LWE)'],
      ['ML-DSA', 'FIPS 204 · 2024', 'CRYSTALS-Dilithium', 'Firmas', 'Retículos estructurados'],
      ['SLH-DSA', 'FIPS 205 · 2024', 'SPHINCS+', 'Firmas', 'Solo funciones hash (muy conservador)'],
      ['FN-DSA', 'FIPS 206 · en preparación', 'Falcon', 'Firmas compactas', 'Retículos NTRU'],
      ['HQC', 'Seleccionado en 2025', 'HQC', 'Acordar claves (respaldo)', 'Códigos correctores (otra matemática)'],
    ],
    // bytes medidos con OpenSSL 3.5 / kyber-py / dilithium-py
    tamanos: [
      ['Clave pública para acordar claves', 'X25519: 32 B', 'ML-KEM-768: 1 184 B'],
      ['Mensaje para acordar la clave', 'X25519: 32 B', 'ML-KEM-768: 1 088 B'],
      ['Firma', 'Ed25519: 64 B · RSA-2048: 256 B', 'ML-DSA-65: 3 309 B · SLH-DSA-128s: 7 856 B'],
      ['Clave pública de firma', 'Ed25519: 32 B', 'ML-DSA-65: 1 952 B'],
    ],

    // ------------------------------------------------------------ En aplicaciones y páginas
    // estado: ya (funciona hoy) · curso (en despliegue) · futuro · ok (no hace falta cambiar)
    apps: [
      { ico: '🌐', t: 'Navegador y páginas web (HTTPS)', estado: 'ya', antes: 'X25519 (curvas elípticas)', ahora: 'X25519MLKEM768 (híbrido)',
        que: 'Al abrir una web con candado, el navegador y el servidor acuerdan la clave combinando X25519 y ML-KEM-768. Un atacante tendría que romper <b>los dos</b>.',
        quien: 'Chrome y Edge lo usan por defecto desde finales de 2024; Firefox también; Apple lo anunció para iOS 26 y macOS 26. Comprobado el 4-dic-2026: <code>cloudflare.com</code> y <code>google.com</code> lo negocian.',
        ves: 'Nada: es invisible. En Chrome puedes verlo con F12 → pestaña <i>Seguridad</i> (o <i>Privacy and security</i>): "Key exchange: X25519MLKEM768".' },
      { ico: '💬', t: 'Mensajería cifrada', estado: 'ya', antes: 'X3DH con curvas elípticas', ahora: 'PQXDH (Signal) · PQ3 (iMessage)',
        que: 'El primer intercambio de claves entre dos personas incluye un KEM post-cuántico, así que una conversación grabada hoy no se podrá abrir con un ordenador cuántico futuro.',
        quien: 'Signal desde 2023 (PQXDH) y iMessage desde 2024 (PQ3).',
        ves: 'Nada: llega con las actualizaciones de la app.' },
      { ico: '🖥️', t: 'Servidores por SSH', estado: 'ya', antes: 'curve25519-sha256', ahora: 'mlkem768x25519-sha256',
        que: 'Las conexiones de administración a servidores usan un intercambio de claves híbrido.',
        quien: 'OpenSSH 10 (2025) lo usa por defecto; desde OpenSSH 9.0 (2022) ya había otro híbrido (sntrup761x25519).',
        ves: 'Con <code>ssh -v servidor</code> aparece "kex: algorithm: mlkem768x25519-sha256".' },
      { ico: '🏦', t: 'Banca y apps móviles', estado: 'curso', antes: 'TLS clásico + firmas RSA/ECDSA', ahora: 'TLS híbrido + firmas ML-DSA',
        que: 'Dentro de la app cambian tres cosas: (1) la conexión con el servidor pasa a TLS híbrido; (2) el certificado del servidor y las actualizaciones de la app se firman con algoritmos post-cuánticos; (3) las operaciones (una transferencia) se firman con claves post-cuánticas guardadas en el chip seguro del móvil o en el HSM del banco.',
        quien: 'Depende de cada banco: la conexión es lo primero (es "cosechable"); las firmas y el hardware seguro tardan más.',
        ves: 'Nada, salvo actualizar la app y el sistema.' },
      { ico: '🔒', t: 'El candado del navegador (certificados)', estado: 'curso', antes: 'Certificados RSA / ECDSA', ahora: 'Certificados ML-DSA (y combinaciones)',
        que: 'El certificado demuestra que hablas con el banco de verdad. Con firmas de 3 kB en lugar de 64 B, la cadena de certificados pesa mucho más; se están probando soluciones para que la web no se haga lenta.',
        quien: 'En estandarización y pruebas. Una firma no se puede "cosechar" (solo sirve romperla en el momento), por eso va después que el intercambio de claves.',
        ves: 'Nada.' },
      { ico: '🔑', t: 'Contraseñas guardadas en una web', estado: 'ok', antes: 'Hash bcrypt / scrypt / Argon2', ahora: 'El mismo hash',
        que: 'La web compara la huella de lo que escribes con la guardada. Grover solo da una aceleración de raíz cuadrada, así que no hace falta cambiar nada.',
        quien: 'Lo que sí importa: contraseñas largas y únicas, gestor de contraseñas y doble factor.',
        ves: 'Nada.' },
      { ico: '🪪', t: 'Passkeys y llaves de seguridad', estado: 'futuro', antes: 'Firmas ECDSA / Ed25519', ahora: 'Firmas post-cuánticas (en preparación)',
        que: 'Una passkey es una firma digital: el móvil firma un desafío con su clave privada. Hoy son mucho más seguras que una contraseña frente al phishing, pero en el futuro sus firmas tendrán que migrar.',
        quien: 'Los estándares (FIDO2 / WebAuthn) aún están preparando la versión post-cuántica.',
        ves: 'Nada por ahora: sigue usándolas.' },
      { ico: '📦', t: 'Actualizaciones de software y firmware', estado: 'curso', antes: 'Firmas RSA / ECDSA', ahora: 'LMS/XMSS, SLH-DSA o ML-DSA',
        que: 'Tu móvil o tu router solo instala una actualización si la firma es válida. Si un atacante pudiera falsificar esa firma, podría instalar software malicioso.',
        quien: 'La guía CNSA 2.0 de la NSA pide firmas post-cuánticas para software y firmware; los fabricantes están migrando.',
        ves: 'Nada.' },
      { ico: '🛰️', t: 'VPN y redes de empresa', estado: 'curso', antes: 'IKEv2 / WireGuard clásicos', ahora: 'IKEv2 con varios intercambios (RFC 9370) · claves precompartidas',
        que: 'Las VPN añaden un intercambio post-cuántico además del clásico.',
        quien: 'Depende del proveedor: pregunta si ofrece modo post-cuántico o híbrido.',
        ves: 'Una opción en la configuración de la VPN.' },
      { ico: '💾', t: 'Discos y copias de seguridad', estado: 'ok', antes: 'AES-256', ahora: 'AES-256',
        que: 'El cifrado simétrico con claves de 256 bits ya resiste a un ordenador cuántico. Lo que hay que revisar son las claves que "envuelven" esa clave si usan RSA.',
        quien: '—',
        ves: 'Nada.' },
    ],

    // ------------------------------------------------------------ Cómo se ve en código (todo probado)
    codigo: [
      { id: 'tls', t: '¿Esta web ya usa criptografía post-cuántica?', d: 'Con OpenSSL 3.5 o superior puedes preguntárselo a cualquier servidor.',
        code: { lang: 'bash', src: `# Pide el intercambio híbrido y mira cuál acepta el servidor
openssl s_client -connect cloudflare.com:443 -groups X25519MLKEM768:X25519 </dev/null 2>/dev/null \\
  | grep "Negotiated TLS1.3 group"
# Salida (4-dic-2026):  Negotiated TLS1.3 group: X25519MLKEM768` } },
      { id: 'kem-openssl', t: 'Acordar una clave con ML-KEM (OpenSSL)', d: 'Bob publica su clave; Alice "encapsula" un secreto con ella; Bob lo "desencapsula". Los dos acaban con los mismos 32 bytes.',
        code: { lang: 'bash', src: `openssl genpkey -algorithm ML-KEM-768 -out bob.pem          # clave privada de Bob
openssl pkey -in bob.pem -pubout -out bob_pub.pem            # clave pública (1 184 bytes)
openssl pkeyutl -encap -pubin -inkey bob_pub.pem -out ct.bin -secret secreto_alice.bin
openssl pkeyutl -decap -inkey bob.pem -in ct.bin -secret secreto_bob.bin
cmp secreto_alice.bin secreto_bob.bin && echo "¡Mismo secreto!"` } },
      { id: 'dsa-openssl', t: 'Firmar una transferencia con ML-DSA (OpenSSL)', d: 'Si alguien cambia un solo carácter del mensaje, la firma deja de valer.',
        code: { lang: 'bash', src: `openssl genpkey -algorithm ML-DSA-65 -out banco.pem
openssl pkey -in banco.pem -pubout -out banco_pub.pem
printf 'Transferencia: 100 EUR a la cuenta ES12' > orden.txt
openssl pkeyutl -sign -inkey banco.pem -in orden.txt -out orden.sig     # firma de 3 309 bytes
openssl pkeyutl -verify -pubin -inkey banco_pub.pem -in orden.txt -sigfile orden.sig
# Signature Verified Successfully   (con "900 EUR" daría: Signature Verification Failure)` } },
      { id: 'nginx', t: 'Tu propia web con TLS híbrido (nginx)', d: 'Con nginx compilado sobre OpenSSL 3.5+, basta con ofrecer el grupo híbrido primero.',
        code: { lang: 'nginx', src: `server {
    listen 443 ssl;
    server_name mi-web.example;
    ssl_certificate     /etc/ssl/mi-web.crt;
    ssl_certificate_key /etc/ssl/mi-web.key;
    ssl_protocols TLSv1.3;
    ssl_ecdh_curve X25519MLKEM768:X25519;   # primero el híbrido; X25519 para clientes antiguos
}` } },
      { id: 'ssh', t: 'SSH post-cuántico', d: 'En OpenSSH 10 ya viene por defecto; en versiones anteriores puedes pedirlo en ~/.ssh/config.',
        code: { lang: 'text', src: `Host *
    KexAlgorithms mlkem768x25519-sha256,sntrup761x25519-sha512@openssh.com,curve25519-sha256` } },
      { id: 'kem-py', t: 'Python: Alice y Bob acuerdan una clave con ML-KEM', d: 'Con kyber-py (Python puro, para aprender). Es lo que hace tu navegador en cada conexión.',
        code: { lang: 'python', src: `# pip install kyber-py
from kyber_py.ml_kem import ML_KEM_768

ek, dk = ML_KEM_768.keygen()               # Bob: clave pública (ek) y privada (dk)
clave_alice, ct = ML_KEM_768.encaps(ek)    # Alice: secreto de 32 bytes + "cápsula" para Bob
clave_bob = ML_KEM_768.decaps(dk, ct)      # Bob abre la cápsula con su clave privada

print("Clave pública:", len(ek), "bytes · cápsula:", len(ct), "bytes")
print("¿Misma clave?", clave_alice == clave_bob)` } },
      { id: 'dsa-py', t: 'Python: firmar y verificar con ML-DSA', d: 'Con dilithium-py. Así se firmaría una orden de transferencia en una app.',
        code: { lang: 'python', src: `# pip install dilithium-py
from dilithium_py.ml_dsa import ML_DSA_65

pk, sk = ML_DSA_65.keygen()
orden = "Transferencia: 100 EUR a la cuenta ES12".encode()
firma = ML_DSA_65.sign(sk, orden)

print("Firma de", len(firma), "bytes")
print("¿Orden original válida?", ML_DSA_65.verify(pk, orden, firma))
print("¿Orden manipulada válida?", ML_DSA_65.verify(pk, b"Transferencia: 900 EUR a la cuenta ES12", firma))` } },
      { id: 'hibrido-py', t: 'Python: cifrado híbrido completo (X25519 + ML-KEM + AES)', d: 'La misma idea que X25519MLKEM768: se juntan los dos secretos y de ahí sale la clave AES. Probado con cryptography 51.',
        code: { lang: 'python', src: `# pip install cryptography   (versión con ML-KEM)
import os
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey
from cryptography.hazmat.primitives.asymmetric.mlkem import MLKEM768PrivateKey
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

# Claves de Bob: una clásica y una post-cuántica
bob_x, bob_kem = X25519PrivateKey.generate(), MLKEM768PrivateKey.generate()

# Alice: secreto clásico (X25519) + secreto post-cuántico (ML-KEM)
alice_x = X25519PrivateKey.generate()
s_clasico = alice_x.exchange(bob_x.public_key())
s_pq, capsula = bob_kem.public_key().encapsulate()

derivar = lambda s: HKDF(hashes.SHA256(), 32, None, b"demo hibrida").derive(s)
clave_alice = derivar(s_clasico + s_pq)          # para romperla hay que romper LOS DOS

# Bob obtiene la misma clave con sus claves privadas
clave_bob = derivar(bob_x.exchange(alice_x.public_key()) + bob_kem.decapsulate(capsula))

nonce = os.urandom(12)
cifrado = AESGCM(clave_alice).encrypt(nonce, "Mi contraseña viaja segura".encode(), None)
print("¿Misma clave?", clave_alice == clave_bob)
print("Bob lee:", AESGCM(clave_bob).decrypt(nonce, cifrado, None).decode())` } },
      { id: 'hash-py', t: 'Python: así se guarda bien una contraseña', d: 'Con la biblioteca estándar. Este método no necesita cambiar por los ordenadores cuánticos.',
        code: { lang: 'python', src: `import hashlib, hmac, os

def guardar(password):
    sal = os.urandom(16)                                  # distinta para cada usuario
    huella = hashlib.scrypt(password.encode(), salt=sal, n=2**14, r=8, p=1)
    return sal, huella                                    # se guarda esto, nunca la contraseña

def comprobar(password, sal, huella):
    nueva = hashlib.scrypt(password.encode(), salt=sal, n=2**14, r=8, p=1)
    return hmac.compare_digest(nueva, huella)

sal, huella = guardar("caballo-bateria-grapa-correcto")
print(comprobar("caballo-bateria-grapa-correcto", sal, huella))   # True
print(comprobar("123456", sal, huella))                           # False` } },
    ],
    lenguajes: 'También viene de serie en <b>OpenSSL 3.5</b> (2025), <b>Go 1.24</b> (paquete <code>crypto/mlkem</code> y TLS híbrido por defecto) y <b>Java 24</b> (ML-KEM y ML-DSA en el JDK). Para C y otros lenguajes existe <b>liboqs</b> (Open Quantum Safe).',

    // ------------------------------------------------------------ Qué hacer
    plan: [
      ['🙋', 'Si usas internet', [
        'Mantén actualizados el navegador, el sistema y las apps: así recibes la protección post-cuántica sin hacer nada.',
        'Usa contraseñas largas y distintas en cada sitio, con un gestor de contraseñas, y activa el doble factor o las passkeys.',
        'Ante titulares alarmistas, busca la fuente original. Desconfía de quien venda "protección cuántica" milagrosa.',
      ]],
      ['👩‍💻', 'Si programas', [
        'Usa TLS 1.3 y bibliotecas al día (OpenSSL 3.5+, Go 1.24+, Java 24+) y ofrece el grupo X25519MLKEM768.',
        'No fijes el algoritmo en el código: hazlo configurable (agilidad criptográfica).',
        'Para datos, AES-256; para contraseñas, Argon2id, scrypt o bcrypt. Nunca inventes tu propio cifrado.',
      ]],
      ['🏢', 'Si diriges una organización', [
        'Haz un inventario criptográfico: dónde usas RSA y curvas elípticas, y qué datos deben seguir secretos más de 10 años.',
        'Prioriza lo "cosechable" (conexiones y datos de larga vida) y pide a tus proveedores un plan post-cuántico.',
        'Usa esquemas híbridos y prepárate para cambiar de algoritmo si los expertos lo recomiendan.',
      ]],
    ],
    plazos: [
      ['2016', 'El NIST abre el concurso de criptografía post-cuántica.'],
      ['2024', 'Se publican los estándares FIPS 203 (ML-KEM), 204 (ML-DSA) y 205 (SLH-DSA). Chrome activa X25519MLKEM768.'],
      ['2025', 'El NIST elige HQC como respaldo. OpenSSL 3.5 y OpenSSH 10 traen criptografía post-cuántica por defecto.'],
      ['Mar 2026', 'Google y Oratomic rebajan los recursos para romper curvas elípticas de 256 bits; Cloudflare adelanta a 2029 su meta post-cuántica.'],
      ['Jun 2026', 'Orden Ejecutiva 14412 de EE. UU.: plazos de 2030 (intercambio de claves) y 2031 (autenticación) para sus sistemas más sensibles.'],
      ['Oct 2026', 'El NIST publica la versión final de IR 8547 y confirma las fechas de 2030 y 2035.'],
      ['Dic 2026', 'Artículos de Anthropic, aviso de la NSA y declaración conjunta: acelerar la migración.'],
      ['2030', 'NIST (IR 8547 final): RSA y curvas elípticas pasan a estar obsoletos. Fin de 2030: sistemas federales sensibles de EE. UU. y sus contratistas con intercambio de claves post-cuántico. La UE quiere migradas para entonces las infraestructuras críticas.'],
      ['2031', 'Fecha límite de EE. UU. para la autenticación (firmas) post-cuántica en sus sistemas más sensibles.'],
      ['2035', 'RSA y curvas elípticas no permitidos en los estándares del NIST; objetivo de la UE para completar la migración.'],
    ],

    fuentes: [
      { n: 'CNBC (2-dic-2026): Anthropic y la seguridad post-cuántica', u: 'https://www.cnbc.com/2026/12/02/anthropic-cryptography-post-quantum-security.html' },
      { n: 'Al Jazeera (1-dic-2026): el algoritmo teórico y las reacciones de expertos', u: 'https://www.aljazeera.com/economy/2026/12/1/anthropic-unveils-algorithm-that-could-theoretically-break-post-quantum-enc' },
      { n: 'Tenable: preguntas frecuentes sobre los artículos de retículos', u: 'https://www.tenable.com/blog/anthropics-lattice-cryptography-papers-what-they-mean-for-post-quantum-security' },
      { n: 'Nextgov/FCW (1-dic-2026): reacciones del sector', u: 'https://www.nextgov.com/cybersecurity/2026/12/anthropic-research-raises-questions-about-security-post-quantum-encryption/417476/' },
      { n: 'CNBC (3-dic-2026): declaración conjunta tras el aviso de la NSA', u: 'https://www.cnbc.com/2026/12/03/tech-microsoft-anthropic-quantum-crypto-nsa-warning.html' },
      { n: 'CBC/Reuters: las empresas piden adoptar la criptografía post-cuántica', u: 'https://www.cbc.ca/news/world/us-ai-tech-cryptography-joint-warning-9.7446062' },
      { n: 'Help Net Security (28-oct-2026): NIST IR 8547 final', u: 'https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/' },
      { n: 'Cloudflare: la Orden Ejecutiva 14412 y sus plazos', u: 'https://blog.cloudflare.com/post-quantum-eo-2026' },
      { n: 'NIST: proyecto de criptografía post-cuántica (estándares oficiales)', u: 'https://csrc.nist.gov/projects/post-quantum-cryptography' },
      { n: 'Open Quantum Safe (liboqs)', u: 'https://openquantumsafe.org' },
    ],
  };

  // Hito en la historia (etapa "La carrera por la ventaja…")
  const era = (QC.eras || []).find((e) => e.id === 'ventaja');
  if (era && !era.events.some((v) => v.y === '2026')) {
    era.events.push({ y: '2026', t: 'La IA entra en la criptografía: alarma post-cuántica',
      que: 'El 30 de noviembre, Anthropic publica cuatro artículos: con ayuda de sus modelos Claude encuentra un ataque cuántico <b>teórico</b> contra la matemática de ML-KEM y ML-DSA. Es inviable en la práctica (haría falta un ordenador "del tamaño de una galaxia") y no afecta a RSA. Aun así, la NSA pide acelerar la migración y Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI y Oracle firman una declaración conjunta a favor de adoptar ya los estándares post-cuánticos.',
      importa: 'Ningún ordenador cuántico descifra contraseñas hoy. La alarma es estratégica: la IA puede acelerar los descubrimientos criptográficos y migrar lleva años, así que hay que empezar ya y poder cambiar de algoritmo rápido.',
      link: ['Entiende la noticia y qué es lo post-cuántico', '#/postcuantica'] });
  }
})();
