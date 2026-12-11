import heroImage from "../assets/images/hero.webp";
import aboutImage from "../assets/images/about.webp";
import avatar1 from "../assets/images/avatar-1.webp";
import avatar2 from "../assets/images/avatar-2.webp";
import avatar3 from "../assets/images/avatar-3.webp";

import {
  TrendingUp,
  Wrench,
  Lightbulb,
  Rocket,
  Handshake,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const phone = "56912345678"; // internacional, sin "+" ni espacios
const address = "Av. Ejemplo 1234, Santiago, Región Metropolitana, Chile";

export const siteConfig = {
  brand: "MiMarca",
  nav: [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Preguntas", href: "#faq" },
    { label: "Contacto", href: "#contacto" },
  ],
  cta: { label: "Cotizar", href: "#contacto" },
  hero: {
    title: "Soluciones profesionales para tu negocio",
    subtitle:
      "Un texto breve que explica qué ofreces y por qué el visitante debería confiar en ti.",
    primaryCta: { label: "Cotizar ahora", href: "#contacto" },
    secondaryCta: { label: "Ver servicios", href: "#servicios" },
    image: {
      src: heroImage,
      alt: "Equipo de profesionales trabajando junto a un computador",
    },
  },
  services: {
    title: "Nuestros servicios",
    subtitle: "Una breve descripción de lo que puedes hacer por tus clientes.",
    items: [
      {
        icon: TrendingUp,
        title: "Servicio uno",
        description: "Descripción corta de lo que incluye este servicio.",
      },
      {
        icon: Wrench,
        title: "Servicio dos",
        description: "Descripción corta de lo que incluye este servicio.",
      },
      {
        icon: Lightbulb,
        title: "Servicio tres",
        description: "Descripción corta de lo que incluye este servicio.",
      },
      {
        icon: Rocket,
        title: "Servicio cuatro",
        description: "Descripción corta de lo que incluye este servicio.",
      },
      {
        icon: Handshake,
        title: "Servicio cinco",
        description: "Descripción corta de lo que incluye este servicio.",
      },
      {
        icon: ShieldCheck,
        title: "Servicio seis",
        description: "Descripción corta de lo que incluye este servicio.",
      },
    ],
  },
  about: {
    eyebrow: "Sobre nosotros",
    title: "Un equipo comprometido con tus resultados",
    description:
      "Aquí cuentas brevemente quién eres, cómo trabajas y qué te diferencia de los demás. Mantén el texto claro y directo, de dos o tres líneas.",
    image: {
      src: aboutImage,
      alt: "Consultor estrechando la mano de un cliente en una sala de reuniones",
    },
    highlights: [
      "Atención cercana y personalizada",
      "Procesos claros y transparentes",
      "Resultados medibles y a tiempo",
    ],
    stats: [
      { value: "+10", label: "Años de experiencia" },
      { value: "+200", label: "Clientes atendidos" },
      { value: "98%", label: "Clientes satisfechos" },
      { value: "24/7", label: "Soporte disponible" },
    ],
  },
  testimonials: {
    title: "Lo que dicen nuestros clientes",
    subtitle: "La confianza de quienes ya trabajaron con nosotros.",
    items: [
      {
        quote:
          "Un servicio muy profesional. Cumplieron los plazos y el resultado superó lo que esperábamos.",
        name: "Nombre Apellido",
        role: "Cargo, Empresa",
        rating: 5,
        avatar: avatar1,
      },
      {
        quote:
          "La comunicación fue clara en todo momento y siempre estuvieron atentos a nuestras dudas.",
        name: "Nombre Apellido",
        role: "Cargo, Empresa",
        rating: 5,
        avatar: avatar2,
      },
      {
        quote:
          "Recomendado al 100%. Entendieron lo que necesitábamos desde la primera reunión.",
        name: "Nombre Apellido",
        role: "Cargo, Empresa",
        rating: 5,
        avatar: avatar3,
      },
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    subtitle: "Resolvemos las dudas más comunes antes de que nos escribas.",
    items: [
      {
        question: "¿Cómo puedo solicitar una cotización?",
        answer:
          "Completa el formulario de contacto con los datos de tu proyecto y te responderemos con una propuesta a la brevedad.",
      },
      {
        question: "¿Cuánto tiempo toma comenzar a trabajar?",
        answer:
          "Una vez aprobada la propuesta, coordinamos una reunión inicial y comenzamos en pocos días.",
      },
      {
        question: "¿Qué formas de pago aceptan?",
        answer:
          "Aceptamos transferencia bancaria y otros medios de pago. Te detallamos las opciones en la propuesta.",
      },
      {
        question: "¿Ofrecen soporte después de finalizar el servicio?",
        answer:
          "Sí. Contamos con soporte posterior para resolver dudas y hacer ajustes durante un período acordado.",
      },
    ],
  },
  contact: {
    title: "Hablemos de tu proyecto",
    subtitle:
      "Déjanos tus datos y te responderemos a la brevedad con una propuesta.",
    info: [
      {
        icon: Mail,
        label: "Correo",
        value: "contacto@mimarca.com",
        href: "mailto:contacto@mimarca.com",
      },
      {
        icon: Phone,
        label: "Teléfono",
        value: "+569 1234 5678",
        href: `tel:+${phone}`,
      },
      {
        icon: MapPin,
        label: "Ubicación",
        value: address,
      },
    ],
    submitLabel: "Enviar mensaje",
    sendingLabel: "Enviando...",
    successMessage: "¡Gracias! Recibimos tu mensaje y te contactaremos pronto.",
    errorMessage:
      "No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.",
    accessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "",
    sheetUrl: import.meta.env.VITE_GOOGLE_SHEET_URL ?? "",
  },
  whatsapp: {
    phone,
    message: "Hola, me gustaría cotizar un servicio.",
    label: "Escríbenos por WhatsApp",
  },
  footer: {
    description:
      "Una frase corta que resume lo que haces y a quién ayudas, en una o dos líneas.",
    legal: "Todos los derechos reservados.",
    credit: {
      text: "Diseño y desarrollo por",
      name: "AlconWebSolutions",
      href: "",
    },
    map: {
      title: "Ubicación en Google Maps",
      address,
      embedUrl: "", // Reemplazar con el iframe src del cliente o un embed genérico de Santiago
    },
  },
};