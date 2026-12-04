"use client";

import { useState } from "react";
import { ThreeBarsIcon, XIcon } from "@primer/octicons-react";
import { Wordmark } from "./Wordmark";

const LINKS = [
  { href: "#pool", label: "Pool setup" },
  { href: "#reparto", label: "Payout & signing" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-fila">
        <a href="#top" className="no-underline" aria-label="HashPool home" style={{ textDecoration: "none" }}>
          <Wordmark />
        </a>

        <nav className="navbar-links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#pool" className="btn-link caja">
            Open simulator
          </a>
        </nav>

        <button
          type="button"
          className="navbar-boton"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <XIcon size={18} /> : <ThreeBarsIcon size={18} />}
        </button>
      </div>

      <div id="menu-movil" className={`navbar-movil${open ? " abierto" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="enlace" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <div className="accion">
            <a href="#pool" className="btn-link" style={{ width: "100%" }} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              Open simulator
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
