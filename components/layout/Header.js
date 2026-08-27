"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Servicios", href: "/servicios" },
  { label: "Soluciones", href: "/soluciones" },
  { label: "Blog", href: "/blog" },
];

export default function Header() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);

  const [headerState, setHeaderState] = useState("top");

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const isHome = pathname === "/";

  /* ======================================================
     CLOSE MOBILE MENU WHEN ROUTE CHANGES
  ====================================================== */

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  /* ======================================================
     MOBILE BODY LOCK
  ====================================================== */

  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;

    if (menuOpen) {
      body.classList.add("mobile-menu-open");
      html.classList.add("mobile-menu-open");
    } else {
      body.classList.remove("mobile-menu-open");
      html.classList.remove("mobile-menu-open");
    }

    return () => {
      body.classList.remove("mobile-menu-open");
      html.classList.remove("mobile-menu-open");
    };
  }, [menuOpen]);

  /* ======================================================
     HOME HEADER SCROLL BEHAVIOUR

     TOP:
     transparent over hero

     SCROLL DOWN:
     hide

     SCROLL UP:
     reveal with glass background
  ====================================================== */

  useEffect(() => {
    if (!isHome) {
      setHeaderState("default");
      return;
    }

    lastScrollY.current = window.scrollY;

    const updateHeader = () => {
      const currentY = Math.max(window.scrollY, 0);

      /*
       * Very top of the page.
       */
      if (currentY <= 24) {
        setHeaderState("top");
        lastScrollY.current = currentY;
        ticking.current = false;
        return;
      }

      const difference =
        currentY - lastScrollY.current;

      /*
       * Ignore tiny scroll movements.
       * Prevents header flickering on trackpads.
       */
      if (Math.abs(difference) < 5) {
        ticking.current = false;
        return;
      }

      /*
       * DOWN
       */
      if (difference > 0) {
        setHeaderState("hidden");
      }

      /*
       * UP
       */
      if (difference < 0) {
        setHeaderState("visible");
      }

      lastScrollY.current = currentY;
      ticking.current = false;
    };

    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(
          updateHeader
        );

        ticking.current = true;
      }
    };

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      }
    );

    updateHeader();

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      ticking.current = false;
    };
  }, [isHome]);

  /* ======================================================
     KEEP HEADER VISIBLE WHEN MENU IS OPEN
  ====================================================== */

  useEffect(() => {
    if (
      isHome &&
      menuOpen &&
      window.scrollY > 24
    ) {
      setHeaderState("visible");
    }
  }, [menuOpen, isHome]);

  const toggleMenu = () => {
    setMenuOpen(
      (previous) => !previous
    );
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={[
          "site-header",
          isHome ? "site-header-home" : "",
          isHome
            ? `site-header-${headerState}`
            : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="container-main">
          <div className="header-inner">

            {/* =========================================
                BRAND
            ========================================== */}

            <a
              href="/"
              className="brand-mark"
              aria-label="RTSEC Perú"
              onClick={closeMenu}
            >
              <Image
                src="/images/rtsec-logo.svg"
                alt="RTSEC Perú"
                width={260}
                height={74}
                className="brand-logo"
                priority
              />
            </a>

            {/* =========================================
                DESKTOP NAV
            ========================================== */}

            <nav
              className="main-nav"
              aria-label="Principal"
            >
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(
                        item.href
                      );

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`nav-link ${
                      isActive
                        ? "is-active"
                        : ""
                    }`}
                  >
                    <span>
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* =========================================
                ACTIONS
            ========================================== */}

            <div className="header-actions">

              <a
                href="/contacto"
                className="contact-cta desktop-contact-cta"
                aria-label="Contáctanos"
              >
                <span className="contact-cta-outline" />

                <span className="contact-cta-inner">

                  <span className="contact-cta-icon">
                    →
                  </span>

                  <span className="contact-cta-text">
                    <span style={{ "--i": 0 }}>
                      C
                    </span>
                    <span style={{ "--i": 1 }}>
                      o
                    </span>
                    <span style={{ "--i": 2 }}>
                      n
                    </span>
                    <span style={{ "--i": 3 }}>
                      t
                    </span>
                    <span style={{ "--i": 4 }}>
                      á
                    </span>
                    <span style={{ "--i": 5 }}>
                      c
                    </span>
                    <span style={{ "--i": 6 }}>
                      t
                    </span>
                    <span style={{ "--i": 7 }}>
                      a
                    </span>
                    <span style={{ "--i": 8 }}>
                      n
                    </span>
                    <span style={{ "--i": 9 }}>
                      o
                    </span>
                    <span style={{ "--i": 10 }}>
                      s
                    </span>
                  </span>

                </span>
              </a>

              <button
                type="button"
                className={`mobile-menu-toggle ${
                  menuOpen
                    ? "is-open"
                    : ""
                }`}
                aria-label={
                  menuOpen
                    ? "Cerrar menú"
                    : "Abrir menú"
                }
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                onClick={toggleMenu}
              >
                <span />
                <span />
                <span />
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* ====================================================
          MOBILE NAVIGATION
      ===================================================== */}

      <div
        className={`mobile-nav-overlay ${
          menuOpen
            ? "is-open"
            : ""
        }`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      >
        <aside
          id="mobile-navigation"
          className={`mobile-nav-panel ${
            menuOpen
              ? "is-open"
              : ""
          }`}
          onClick={(event) =>
            event.stopPropagation()
          }
        >
          <div className="mobile-nav-top">

            <a
              href="/"
              className="mobile-nav-brand"
              aria-label="RTSEC Perú"
              onClick={closeMenu}
            >
              <Image
                src="/images/rtsec-logo.svg"
                alt="RTSEC Perú"
                width={260}
                height={74}
                className="mobile-nav-logo"
              />
            </a>

            <button
              type="button"
              className="mobile-nav-close"
              aria-label="Cerrar menú"
              onClick={closeMenu}
            >
              <span />
              <span />
            </button>

          </div>

          <nav
            className="mobile-nav-links"
            aria-label="Menú móvil"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(
                      item.href
                    );

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`mobile-nav-link ${
                    isActive
                      ? "is-active"
                      : ""
                  }`}
                  onClick={closeMenu}
                >
                  <span>
                    {item.label}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mobile-nav-bottom">

            <a
              href="/contacto"
              className="mobile-nav-cta"
              onClick={closeMenu}
            >
              Contáctanos
            </a>

          </div>
        </aside>
      </div>
    </>
  );
}