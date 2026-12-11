import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";

const currentYear = new Date().getFullYear();

function Footer() {
  const { brand, nav, contact, footer } = siteConfig;
  const { credit, map } = footer;
  const year = currentYear;
  const hasMap = Boolean(map?.embedUrl);

  const gridCols = hasMap ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";

  return (
    <footer className="bg-gray-900 text-gray-300">
      <Container className="py-14">
        <div className={`grid gap-10 ${gridCols}`}>
          <div>
            <p className="text-2xl font-bold text-white">{brand}</p>
            <p className="mt-4 max-w-xs text-sm text-gray-400">
              {footer.description}
            </p>
          </div>

          <div>
            <p className="font-semibold text-white">Navegación</p>
            <ul className="mt-4 space-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white">Contacto</p>
            <ul className="mt-4 space-y-3 text-sm">
              {contact.info.map(({ icon: Icon, label, value }) => (
                <li key={`${label}-${value}`} className="flex items-start gap-3">
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>

          {hasMap && (
            <div>
              <p className="font-semibold text-white">Ubicación</p>
              <iframe
                src={map.embedUrl}
                title={map.title}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="mt-4 h-48 w-full rounded-lg border-0"
              />
              {map.address && (
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(map.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm text-gray-300 underline hover:text-white"
                >
                  Cómo llegar
                </a>
              )}
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-gray-800 pt-6 text-sm text-gray-400 md:flex-row">
          <p>
            © {year} {brand}. {footer.legal}
          </p>

          {credit && (
            <p>
              {credit.text}{" "}
              {credit.href ? (
                <a
                  href={credit.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-gray-300 hover:text-white"
                >
                  {credit.name}
                </a>
              ) : (
                <span className="font-medium text-gray-300">{credit.name}</span>
              )}
            </p>
          )}
        </div>
      </Container>
    </footer>
  );
}

export default Footer;