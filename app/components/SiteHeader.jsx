"use client";

import { useEffect, useState } from "react";

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("nav-open", isOpen);

    return () => {
      document.body.classList.remove("nav-open");
    };
  }, [isOpen]);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Ir al inicio de Café Alba">
        <span className="brand-mark">A</span>
        <span>Café Alba</span>
      </a>

      <button
        className="nav-toggle"
        type="button"
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span></span>
        <span></span>
      </button>

      <nav className="site-nav" aria-label="Navegación principal">
        <a href="#menu" onClick={() => setIsOpen(false)}>
          Menú
        </a>
        <a href="#ambiente" onClick={() => setIsOpen(false)}>
          Ambiente
        </a>
        <a href="#visitanos" onClick={() => setIsOpen(false)}>
          Visítanos
        </a>
      </nav>
    </header>
  );
}
