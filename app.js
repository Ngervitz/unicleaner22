const { useState } = React;

function App() {
  const [input, setInput] = useState("");
  const [visualized, setVisualized] = useState("");
  const [output, setOutput] = useState("");
  const [count, setCount] = useState(0);

  const [showDetected, setShowDetected] = useState(false);
  const [showCleanForm, setShowCleanForm] = useState(false);
  const [sent, setSent] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);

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
    setShowCleanForm(false);
    setSent(false);
  };

  const prepareCleanText = () => {
    const cleaned = input
      .replace(hiddenCharsRegex, " ")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    setOutput(cleaned);
    setShowCleanForm(true);
    setSent(false);
  };

  const sendCleanTextByEmail = async () => {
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
          email: email.trim(),
          cleanedText: output
        })
      });

      setSent(true);
    } catch (error) {
      alert("Hubo un error enviando el texto. Probá de nuevo.");
    }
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
            <li>Está prohibido usar la herramienta para fraude, spam, suplantación, engaño o actividades académicamente deshonestas.</li>
          </ul>
        </div>
      );
    }

    if (legalPanel === "privacy") {
      return (
        <div className="legalPanel">
          <h3>Política de privacidad y protección de datos</h3>
          <p>
            El texto se procesa en el navegador y se envía únicamente para poder
            entregar la versión limpia al email indicado.
          </p>
          <p>
            Nombre y email podrán usarse para enviar contenidos, herramientas,
            novedades, promociones y ofertas relacionadas con productividad,
            inteligencia artificial, escritura, marketing digital y automatización.
          </p>
          <ul>
            <li>No vendemos el contenido procesado por los usuarios.</li>
            <li>Podés solicitar baja de comunicaciones comerciales cuando quieras.</li>
            <li>El tratamiento de datos se realizará conforme a la normativa aplicable, incluyendo la Ley N.º 18.331 de Uruguay cuando corresponda.</li>
          </ul>
        </div>
      );
    }

    if (legalPanel === "acceptable") {
      return (
        <div className="legalPanel">
          <h3>Uso aceptable</h3>
          <ul>
            <li>No usar para fraude, spam, phishing o suplantación.</li>
            <li>No usar para evadir políticas de plataformas o sistemas de evaluación.</li>
            <li>No usar para actividades académicamente deshonestas.</li>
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
            <span>Tu texto no se guarda públicamente</span>
          </div>

          <textarea
            placeholder="Pegá tu texto acá..."
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setShowDetected(false);
              setShowCleanForm(false);
              setSent(false);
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
              onClick={prepareCleanText}
            >
              Limpiar texto
            </button>
          </section>
        )}

        {showCleanForm && (
          <section className="toolCard cleanResult">
            <div className="toolHeader">
              <h2>3. Recibí tu texto limpio por email</h2>
              <span className="green">
                Texto procesado
              </span>
            </div>

            {!sent ? (
              <div className="leadBox">
                <h3>
                  Te enviamos la versión limpia a tu email
                </h3>

                <p>
                  Así verificamos que el correo sea real y podés guardar el resultado.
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
                  onClick={sendCleanTextByEmail}
                >
                  Recibir texto limpio por email
                </button>

                <div className="unlockNote">
                  Tus datos serán tratados conforme a la normativa aplicable de protección de datos personales.
                </div>
              </div>
            ) : (
              <div className="leadBox">
                <h3>Listo. Te enviamos el texto limpio.</h3>
                <p>
                  Revisá tu bandeja de entrada. Si no aparece, mirá spam o promociones.
                </p>
              </div>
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
