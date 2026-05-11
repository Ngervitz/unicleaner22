const { useState } = React;

function App() {
  const [input, setInput] = useState("");
  const [visualized, setVisualized] = useState("");
  const [output, setOutput] = useState("");
  const [count, setCount] = useState(0);

  const [showDetected, setShowDetected] = useState(false);
  const [showClean, setShowClean] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const [legalPanel, setLegalPanel] = useState("");

  const MAKE_WEBHOOK_URL =
    "https://hook.eu1.make.com/5xp0lmrbu3s8q8tg27jiz96cph9m5uab";

  const hiddenCharsRegex =
    /[\u0009\u000A\u000D\u00A0\u200B-\u200D\u2028\u2029\u202F\u2060\uFEFF]/g;

  const escapeHtml = (text) => {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  };

  const getUnicodeLabel = (char) => {
    const code = char.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0");
    return `[U+${code}]`;
  };

  const showHiddenCharacters = () => {
    const matches = input.match(hiddenCharsRegex) || [];
    setCount(matches.length);

    const safeText = escapeHtml(input);

    const markedText = safeText.replace(hiddenCharsRegex, (match) => {
      return `<span class="unicodeMark">${getUnicodeLabel(match)}</span>`;
    });

    setVisualized(markedText || "No se detectaron caracteres ocultos.");

    setShowDetected(true);
    setShowClean(false);
    setUnlocked(false);
  };

  const cleanText = () => {
    const cleaned = input
      .replace(hiddenCharsRegex, " ")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    setOutput(cleaned);
    setShowClean(true);
    setUnlocked(false);
  };

  const unlockCopy = async () => {
    if (!name.trim() || !email.trim()) {
      alert("Completá nombre y email");
      return;
    }

    const validEmail = /\S+@\S+\.\S+/.test(email);

    if (!validEmail) {
      alert("Ingresá un email válido");
      return;
    }

    if (!consent) {
      alert("Tenés que aceptar el tratamiento de datos.");
      return;
    }

    try {
      await fetch(MAKE_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim()
        })
      });

      setUnlocked(true);
    } catch (error) {
      alert("Hubo un error enviando los datos.");
    }
  };

  const copyText = async () => {
    await navigator.clipboard.writeText(output);
    alert("Texto copiado");
  };

  const renderLegalPanel = () => {
    if (legalPanel === "terms") {
      return (
        <div className="legalPanel">
          <h3>Términos de uso</h3>
          <p>
            UniCleaner es una herramienta de productividad diseñada para detectar
            y eliminar caracteres invisibles, espacios especiales y problemas de
            formato en textos digitales.
          </p>
          <ul>
            <li>No garantizamos resultados frente a herramientas de detección de IA.</li>
            <li>El usuario es responsable del contenido que procesa y utiliza.</li>
            <li>Está prohibido usar la herramienta para fraude, spam, suplantación, engaño, manipulación maliciosa o actividades académicamente deshonestas.</li>
            <li>El servicio puede cambiar, limitarse o discontinuarse sin aviso previo.</li>
          </ul>
        </div>
      );
    }

    if (legalPanel === "privacy") {
      return (
        <div className="legalPanel">
          <h3>Política de privacidad y protección de datos</h3>
          <p>
            Los textos se procesan localmente en el navegador. No almacenamos,
            leemos ni compartimos el contenido pegado en la herramienta.
          </p>
          <p>
            Los datos personales proporcionados, como nombre y email, podrán ser
            utilizados para enviarte comunicaciones, contenidos, herramientas,
            promociones y ofertas comerciales propias o de terceros vinculadas a
            productividad, inteligencia artificial, escritura, marketing digital,
            automatización y servicios relacionados.
          </p>
          <ul>
            <li>El texto ingresado no se guarda en nuestros servidores.</li>
            <li>El nombre y email pueden usarse para enviar recursos, novedades, promociones y ofertas relacionadas.</li>
            <li>No vendemos el contenido procesado por los usuarios.</li>
            <li>Podés solicitar la baja de comunicaciones comerciales cuando quieras.</li>
            <li>Podés solicitar acceso, rectificación, actualización, inclusión o supresión de tus datos personales.</li>
            <li>El tratamiento de datos personales se realizará conforme a la normativa aplicable de protección de datos personales, incluyendo la Ley N.º 18.331 de Uruguay, cuando corresponda.</li>
          </ul>
        </div>
      );
    }

    if (legalPanel === "acceptable") {
      return (
        <div className="legalPanel">
          <h3>Uso aceptable</h3>
          <p>
            UniCleaner debe usarse para mejorar compatibilidad, limpieza,
            legibilidad y formato de textos digitales.
          </p>
          <ul>
            <li>No debe usarse para evadir controles, políticas de plataformas o sistemas de evaluación.</li>
            <li>No debe usarse para producir spam, phishing, contenido engañoso o suplantación de identidad.</li>
            <li>No debe usarse para infringir normas académicas, laborales o legales.</li>
            <li>La herramienta no reemplaza revisión humana ni asesoramiento profesional.</li>
          </ul>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="page">
      <header className="navbar">
        <div className="logo">
          <span className="logoDot"></span>
          UniCleaner
        </div>

        <button className="topButton">
          100% Gratis
        </button>
      </header>

      <main className="hero">
        <div className="badge">
          AI TEXT SANITIZER
        </div>

        <h1>
          Limpiá texto generado por IA
          <br />
          y evitá <span>errores invisibles</span>
        </h1>

        <p className="subtitle">
          Eliminá caracteres ocultos, símbolos raros y problemas de formato
          que pueden afectar emails, formularios, documentos y plataformas.
        </p>

        <div className="features">
          <div>Texto más limpio y natural</div>
          <div>Sin caracteres ocultos</div>
          <div>Resultado instantáneo</div>
        </div>

        <section className="toolCard">
          <div className="toolHeader">
            <h2>1. Pegá tu texto original</h2>
            <span>Tu texto no se guarda</span>
          </div>

          <textarea
            placeholder="Pegá tu texto acá..."
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setShowDetected(false);
              setShowClean(false);
              setUnlocked(false);
            }}
          />

          <button
            className="secondaryButton"
            onClick={showHiddenCharacters}
          >
            Mostrar caracteres ocultos
          </button>
        </section>

        {showDetected && (
          <section className="toolCard">
            <div className="toolHeader">
              <h2>2. Caracteres ocultos detectados</h2>
              <span>{count} encontrados</span>
            </div>

            <div
              className="unicodePreview"
              dangerouslySetInnerHTML={{
                __html: visualized
              }}
            ></div>

            <button
              className="primaryButton"
              onClick={cleanText}
            >
              Limpiar texto
            </button>
          </section>
        )}

        {showClean && (
          <section className="toolCard cleanResult">
            <div className="toolHeader">
              <h2>3. Texto limpio y formateado</h2>
              <span className="green">
                Listo para copiar
              </span>
            </div>

            <textarea
              value={output}
              readOnly
              placeholder="Tu texto limpio aparecerá acá..."
            />

            {!unlocked ? (
              <div className="leadBox">
                <h3>
                  Completá tus datos para copiar el texto limpio
                </h3>

                <p>
                  Te dejamos copiar la versión limpia después de completar estos datos.
                </p>

                <input
                  type="text"
                  placeholder="Nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <label className="consentBox">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>
                    Acepto el tratamiento de mis datos personales y recibir
                    herramientas, novedades, contenidos, promociones y ofertas
                    comerciales propias o de terceros relacionadas con productividad,
                    inteligencia artificial, escritura, marketing digital,
                    automatización y servicios asociados. Puedo darme de baja cuando quiera.
                  </span>
                </label>

                <button
                  className="unlockButton"
                  onClick={unlockCopy}
                >
                  Enviar y habilitar copia
                </button>

                <div className="unlockNote">
                  Tus datos serán tratados conforme a la normativa aplicable de protección de datos personales, incluyendo la Ley N.º 18.331 de Uruguay, cuando corresponda.
                </div>
              </div>
            ) : (
              <button
                className="copyButton"
                onClick={copyText}
              >
                Copiar texto limpio
              </button>
            )}
          </section>
        )}

        <footer className="legalFooter">
          <p>
            <strong>Aviso importante:</strong> UniCleaner está diseñado para mejorar
            la compatibilidad, legibilidad y formato de textos digitales mediante
            la detección de caracteres invisibles y especiales. No garantizamos
            resultados frente a herramientas de detección de IA y prohibimos el uso
            del servicio para actividades engañosas, fraudulentas, abusivas o
            académicamente deshonestas.
          </p>

          <div className="legalButtons">
            <button onClick={() => setLegalPanel(legalPanel === "terms" ? "" : "terms")}>
              Términos de uso
            </button>

            <button onClick={() => setLegalPanel(legalPanel === "privacy" ? "" : "privacy")}>
              Política de privacidad
            </button>

            <button onClick={() => setLegalPanel(legalPanel === "acceptable" ? "" : "acceptable")}>
              Uso aceptable
            </button>
          </div>

          {renderLegalPanel()}
        </footer>
      </main>
    </div>
  );
}

ReactDOM.createRoot(
  document.getElementById("root")
).render(<App />);
