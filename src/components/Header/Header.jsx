import { useState } from "react";
import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { brand, nav, cta } = siteConfig;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 h-[70px] border-b border-gray-200 bg-white">
      <Container className="flex h-full items-center justify-between">
        <a href="#inicio" className="text-2xl font-bold text-primary">
          {brand}
        </a>

        <nav
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-[70px] flex-col gap-4 border-b border-gray-200 bg-white p-5 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <a
            href={cta.href}
            onClick={closeMenu}
            className="rounded-md bg-primary px-4 py-2 text-center text-white hover:bg-primary-dark"
          >
            {cta.label}
          </a>
        </nav>

        <button
          className="text-2xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </Container>
    </header>
  );
}

export default Header;