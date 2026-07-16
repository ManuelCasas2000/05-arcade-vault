"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <nav className="av-nav">
        <Link href="/" className="logo" onClick={() => setMobileOpen(false)}>
          <div className="logo-mark"></div>
          <div className="logo-text neon-cyan">
            ARCADE <span className="neon-magenta">VAULT</span>
          </div>
        </Link>

        <div className="links">
          <Link
            href="/"
            className={isActive("/") ? "active" : ""}
            onClick={() => setMobileOpen(false)}
          >
            Inicio
          </Link>
          <Link
            href="/sala"
            className={isActive("/sala") ? "active" : ""}
            onClick={() => setMobileOpen(false)}
          >
            Juegos
          </Link>
          <Link
            href="/salon"
            className={isActive("/salon") ? "active" : ""}
            onClick={() => setMobileOpen(false)}
          >
            Salón de la Fama
          </Link>
          <Link
            href="/about"
            className={isActive("/about") ? "active" : ""}
            onClick={() => setMobileOpen(false)}
          >
            Acerca de
          </Link>
        </div>

        <div className="spacer"></div>

        <div className="coin-counter">
          <span className="coin"></span>
          <span>CRÉDITOS · 03</span>
        </div>

        <Link href="/auth" className="btn auth-btn" onClick={() => setMobileOpen(false)}>
          Iniciar Sesión
        </Link>

        <button
          className="btn ghost hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menú"
        >
          ≡
        </button>
      </nav>

      {/* Mobile Backdrop */}
      <div
        className={`av-mobile-backdrop${mobileOpen ? " open" : ""}`}
        onClick={() => setMobileOpen(false)}
      ></div>

      {/* Mobile Panel */}
      <aside className={`av-mobile-panel${mobileOpen ? " open" : ""}`}>
        <div className="pixel neon-cyan" style={{ fontSize: 11, marginBottom: 16 }}>
          MENÚ
        </div>
        <Link href="/" onClick={() => setMobileOpen(false)}>
          Inicio
        </Link>
        <Link
          href="/biblioteca"
          className={isActive("/biblioteca") ? "active" : ""}
          onClick={() => setMobileOpen(false)}
        >
          Biblioteca
        </Link>
        <Link
          href="/salon"
          className={isActive("/salon") ? "active" : ""}
          onClick={() => setMobileOpen(false)}
        >
          Salón de la Fama
        </Link>
        <Link
          href="/about"
          className={isActive("/about") ? "active" : ""}
          onClick={() => setMobileOpen(false)}
        >
          Acerca de
        </Link>
        <Link href="/auth" onClick={() => setMobileOpen(false)}>
          Iniciar Sesión
        </Link>
        <div style={{ flex: 1 }}></div>
        <div
          className="pixel"
          style={{
            fontSize: 9,
            color: "var(--ink-faint)",
            letterSpacing: "0.16em",
          }}
        >
          CRÉDITOS · 03
        </div>
      </aside>
    </>
  );
}
