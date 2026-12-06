import { useState } from "react";
import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";
import Reveal from "../Reveal/Reveal";
import SectionHeading from "../SectionHeading/SectionHeading";

const emptyForm = { name: "", email: "", message: "" };

const inputStyles =
  "w-full rounded-md border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

function Contact() {
  const { title, subtitle, info, submitLabel, successMessage } =
    siteConfig.contact;

  const [values, setValues] = useState(emptyForm);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí se conectará el backend más adelante.
    console.log("Datos del formulario:", values);
    setSent(true);
    setValues(emptyForm);
  };

  return (
    <section id="contacto" className="scroll-mt-[70px] py-20">
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />

        <Reveal>
          <div className="grid gap-12 lg:grid-cols-2">
            <ul className="space-y-6">
              {info.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </span>
                  <div>
                    <p className="text-sm text-gray-500">{label}</p>
                    <p className="font-medium text-gray-900">{value}</p>
                  </div>
                </li>
              ))}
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

              <button
                type="submit"
                className="w-full rounded-md bg-primary px-6 py-3 font-medium text-white hover:bg-primary-dark"
              >
                {submitLabel}
              </button>

              {sent && (
                <p className="rounded-md bg-green-50 px-4 py-3 text-sm text-green-700">
                  {successMessage}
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