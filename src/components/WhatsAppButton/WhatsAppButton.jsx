import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "../../data/siteConfig";

function WhatsAppButton() {
  const { phone, message, label } = siteConfig.whatsapp;

  if (!phone) return null;

  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 hover:shadow-xl focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
    >
      <FaWhatsapp aria-hidden="true" className="h-8 w-8" />
    </a>
  );
}

export default WhatsAppButton;