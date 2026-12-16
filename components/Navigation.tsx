"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <>
      <nav
        id="links"
        className={open ? "open" : ""}
        onClick={() => setOpen(false)}
      >
        <a aria-current={path === "/" ? "page" : undefined} href="/">
          Etusivu
        </a>
        <a href="/#palvelut">Palvelut</a>
        <a href="/galleria">Yritys ja referenssit</a>
        <a href="/otayhteytta">Yhteystiedot</a>
      </nav>
      <a className="btn" href="/otayhteytta#lomake">
        Ota yhteyttä <span>→</span>
      </a>
      <button
        className="menu"
        aria-controls="links"
        aria-expanded={open}
        aria-label="Valikko"
        onClick={() => setOpen(!open)}
      >
        {open ? "×" : "☰"}
      </button>
    </>
  );
}
