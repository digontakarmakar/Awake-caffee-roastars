import { useEffect, useState } from "react";

import { Menu, X, Coffee, Instagram, Facebook, Twitter } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

const FOODPANDA_URL =
  "https://www.foodpanda.com.bd/restaurant/av6m/awake-coffee-roasters-banani?utm_campaign=google_reserve_place_order_action_CH-SEO_";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // ------------------------------------------
  // Navbar scroll effect
  // ------------------------------------------
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // ------------------------------------------
  // Detect active section
  // ------------------------------------------
  useEffect(() => {
    const ids = links.map((link) => link.href.slice(1));

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-45% 0px -50% 0px",
      },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // ------------------------------------------
  // Disable body scroll when mobile menu opens
  // ------------------------------------------
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // ------------------------------------------
  // Escape key closes mobile menu
  // ------------------------------------------
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // ------------------------------------------
  // Smooth navigation
  // ------------------------------------------
  const handleNav = (href) => {
    setOpen(false);

    setTimeout(() => {
      const element = document.querySelector(href);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 50);
  };

  // ------------------------------------------
  // Foodpanda order
  // ------------------------------------------
  const handleOrder = () => {
    setOpen(false);

    window.open(FOODPANDA_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* =====================================================
          MAIN NAVBAR
      ====================================================== */}

      <header
        className={`fixed top-0 inset-x-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "bg-cream/95 backdrop-blur-md shadow-[0_4px_30px_-12px_rgba(43,29,23,0.25)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between">
          {/* LOGO */}

          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              handleNav("#home");
            }}
            className="font-heading text-xl sm:text-2xl font-bold tracking-[0.18em] text-espresso"
            style={{ letterSpacing: "0.18em" }}
          >
            Awake Coffee <span className="text-caramel">&</span> Roasters
          </a>

          {/* =================================================
              DESKTOP LINKS
          ================================================= */}

          <ul className="hidden lg:flex items-center gap-9">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNav(link.href);
                  }}
                  className={`nav-underline relative text-sm font-medium tracking-wide transition-colors hover:text-caramel ${
                    active === link.href.slice(1)
                      ? "text-caramel active"
                      : "text-espresso/80"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* =================================================
              DESKTOP ORDER BUTTON
          ================================================= */}

          <button
            type="button"
            onClick={handleOrder}
            className="hidden lg:block rounded-full bg-espresso text-cream px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:bg-caramel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
          >
            Order Now
          </button>

          {/* =================================================
              MOBILE MENU BUTTON
          ================================================= */}

          <button
            type="button"
            onClick={() => setOpen((previous) => !previous)}
            className="lg:hidden relative z-[110] inline-flex items-center justify-center w-11 h-11 rounded-full text-espresso hover:bg-beige/60 transition-colors focus-visible:outline-2 focus-visible:outline-caramel"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {/* =====================================================
          MOBILE MENU
          IMPORTANT:
          This is OUTSIDE the header.
      ====================================================== */}

      <div
        className={`lg:hidden fixed inset-0 z-[90] ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* -----------------------------------------------
            BACKDROP
        ------------------------------------------------ */}

        <div
          className={`absolute inset-0 bg-espresso/50 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />

        {/* -----------------------------------------------
            MOBILE PANEL
        ------------------------------------------------ */}

        <div
          className={`absolute right-0 top-0 h-[100dvh] w-[84%] max-w-sm bg-cream shadow-2xl flex flex-col overflow-hidden transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Top accent */}

          <div className="h-1.5 flex-shrink-0 bg-gradient-to-r from-caramel to-[#a06a35]" />

          {/* ---------------------------------------------
              PANEL HEADER
          ---------------------------------------------- */}

          <div className="flex-shrink-0 flex items-center justify-between px-7 pt-6 pb-4">
            <span className="font-heading text-lg font-bold tracking-[0.18em] text-espresso">
              AWAKE COFFEE<span className="text-caramel">&</span> ROASTERS
            </span>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-espresso bg-beige/60 hover:bg-caramel hover:text-cream transition-colors"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          {/* ---------------------------------------------
              WELCOME
          ---------------------------------------------- */}

          <div className="flex-shrink-0 px-7 pb-5">
            <p className="text-espresso/55 text-xs tracking-[0.25em] uppercase">
              Welcome
            </p>

            <p className="font-heading text-xl text-espresso/90 mt-1">
              Brewed with care ☕
            </p>
          </div>

          {/* =================================================
              THE IMPORTANT PART — MOBILE LINKS
          ================================================= */}

          <div className="flex-1 overflow-y-auto px-7">
            <nav>
              <ul className="flex flex-col">
                {links.map((link) => (
                  <li key={link.href}>
                    <button
                      type="button"
                      onClick={() => handleNav(link.href)}
                      className={`w-full flex items-center gap-4 py-5 border-b border-beige/70 text-left transition-colors ${
                        active === link.href.slice(1)
                          ? "text-caramel"
                          : "text-espresso hover:text-caramel"
                      }`}
                    >
                      {/* Dot */}

                      <span
                        className={`flex-shrink-0 w-2.5 h-2.5 rounded-full ${
                          active === link.href.slice(1)
                            ? "bg-caramel"
                            : "bg-beige"
                        }`}
                      />

                      {/* Text */}

                      <span className="font-heading text-2xl font-semibold">
                        {link.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* ---------------------------------------------
                ORDER BUTTON
            ---------------------------------------------- */}

            <button
              type="button"
              onClick={handleOrder}
              className="mt-8 mb-8 w-full inline-flex items-center justify-center gap-2 rounded-full bg-espresso text-cream py-4 text-base font-semibold tracking-wide hover:bg-caramel transition-colors shadow-lg"
            >
              <Coffee size={18} />
              Order Now
            </button>
          </div>

          {/* ---------------------------------------------
              FOOTER / SOCIAL
          ---------------------------------------------- */}

          <div className="flex-shrink-0 px-7 pb-7 pt-5 border-t border-beige/70 bg-cream">
            <p className="text-espresso/60 text-sm mb-3">Follow us</p>

            <div className="flex items-center gap-3">
              {/* Instagram */}

              <a
                href="https://www.instagram.com/awake.roasters/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-beige text-espresso hover:bg-caramel hover:text-cream transition-colors"
              >
                <Instagram size={18} />
              </a>

              {/* Facebook */}

              <a
                href="https://www.facebook.com/awakecoffeeroasters/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-beige text-espresso hover:bg-caramel hover:text-cream transition-colors"
              >
                <Facebook size={18} />
              </a>

              {/* Twitter */}

              <a
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                }}
                aria-label="Twitter"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-beige text-espresso hover:bg-caramel hover:text-cream transition-colors"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Decorative coffee icon */}

          <Coffee
            className="pointer-events-none absolute -bottom-10 -right-10 text-beige/30"
            size={180}
            strokeWidth={1}
          />
        </div>
      </div>
    </>
  );
}
