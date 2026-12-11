import { useEffect, useRef, useState } from "react";
import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const headerRef = useRef(null);
  const { brand, nav, cta } = siteConfig;

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    const updateActiveSection = () => {
      const offset = window.innerHeight * 0.35;
      let current = sections[0]?.id ?? "";

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) {
          current = section.id;
        }
      }

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 h-[70px] border-b border-gray-200 bg-white"
    >
      <Container className="flex h-full items-center justify-between">
        <a href="#inicio" className="text-2xl font-bold text-primary">
          {brand}
        </a>

        <nav
          id="main-nav"
          aria-label="Navegación principal"
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-[70px] flex-col gap-4 border-b border-gray-200 bg-white p-5 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
        >
          {nav.map((item) => {
            const isActive = item.href === `#${activeId}`;

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={isActive ? "location" : undefined}
                className={`py-1 transition-colors hover:text-primary md:border-b-2 ${
                  isActive
                    ? "text-primary md:border-primary"
                    : "md:border-transparent"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={cta.href}
            onClick={closeMenu}
            className="rounded-md bg-primary px-4 py-2 text-center text-white transition-colors hover:bg-primary-dark"
          >
            {cta.label}
          </a>
        </nav>

        <button
          type="button"
          className="text-2xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
        </button>
      </Container>
    </header>
  );
}

export default Header;