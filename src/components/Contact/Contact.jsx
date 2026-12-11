import { useState } from "react";
import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";
import Reveal from "../Reveal/Reveal";
import SectionHeading from "../SectionHeading/SectionHeading";

const emptyForm = { name: "", email: "", message: "", botcheck: false };

const inputStyles =
  "w-full rounded-md border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function Contact() {
  const {
    title,
    subtitle,
    info,
    submitLabel,
    sendingLabel,
    successMessage,
    errorMessage,
    accessKey,
    sheetUrl,
  } = siteConfig.contact;

  const [values, setValues] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (status !== "sending") setStatus("idle");
  };

  const sendToEmail = () => {
    if (!accessKey) {
      console.error("Falta VITE_WEB3FORMS_ACCESS_KEY");
      return Promise.resolve(false);
    }

    return fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Nuevo mensaje desde ${siteConfig.brand}`,
        from_name: siteConfig.brand,
        ...values,
      }),
      signal: AbortSignal.timeout(15000),
    })
      .then((response) => response.json())
      .then((data) => Boolean(data.success))
      .catch(() => false);
  };

  const sendToSheet = () => {
    if (!sheetUrl || !sheetUrl.startsWith("https://")) {
      return Promise.resolve(false);
    }

    return fetch(sheetUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...values, source: siteConfig.brand }),
    })
      .then(() => true)
      .catch(() => false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot: si un bot marcó la casilla, simulamos éxito y no enviamos nada
    if (values.botcheck) {
      setStatus("success");
      setValues(emptyForm);
      return;
    }

    setStatus("sending");

    const emailOk = await sendToEmail(); // el correo decide el resultado
    sendToSheet(); // respaldo en Google Sheets; no decide el resultado

    if (emailOk) {
      setStatus("success");
      setValues(emptyForm);
    } else {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="scroll-mt-[70px] py-20">
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />

        <Reveal>
          <div className="grid gap-12 lg:grid-cols-2">
            <ul className="space-y-6">
              {info.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </span>
                    <div>
                      <p className="text-sm text-gray-500">{label}</p>
                      <p className="font-medium text-gray-900">{value}</p>
                    </div>
                  </>
                );

                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="flex items-center gap-4 transition hover:opacity-75"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:p-8"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  className={inputStyles}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={handleChange}
                  placeholder="tucorreo@ejemplo.com"
                  className={inputStyles}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Cuéntanos qué necesitas"
                  className={inputStyles}
                />
              </div>

              {/* Campo trampa anti-spam: las personas no lo ven, los robots sí lo marcan */}
              <input
                type="checkbox"
                name="botcheck"
                checked={values.botcheck}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-md bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? sendingLabel : submitLabel}
              </button>

              {status === "success" && (
                <output className="block rounded-md bg-green-50 px-4 py-3 text-sm text-green-700">
                  {successMessage}
                </output>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {errorMessage}
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default Contact;