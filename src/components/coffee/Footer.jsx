import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import Foodpanda from "./images/foodpanda.png";
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const go = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-espresso text-cream overflow-hidden">
      {/* Oversized ghost logo as structural base */}
      <div
        aria-hidden
        className="absolute -bottom-10 sm:-bottom-16 left-1/2 -translate-x-1/2 font-heading font-bold text-cream/[0.04] text-[26vw] leading-none whitespace-nowrap pointer-events-none select-none"
      >
        Awake Caffee &amp; Roaster
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-16 sm:pt-20 pb-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-heading text-2xl font-bold tracking-[0.18em] mb-4">
              Awake Caffee <span className="text-caramel">&amp;</span> Roaster
            </p>
            <p className="text-cream/65 leading-relaxed max-w-xs">
              Crafting great coffee and better moments.
            </p>
            {/* <div className="flex gap-3 mt-5">
              {[Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social media"
                  className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center transition-all hover:bg-caramel hover:-translate-y-0.5"
                >
                  <Icon size={17} />
                </a>
              ))}
              <a
                href="#"
                aria-label="TikTok"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center transition-all hover:bg-caramel hover:-translate-y-0.5 text-xs font-bold"
              >
                TT
              </a>
            </div> */}
            <div className="flex gap-3 pt-2">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/awake.roasters/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center transition-all hover:bg-caramel hover:-translate-y-0.5"
              >
                <Instagram size={17} />
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/awakecoffeeroasters/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-espresso text-cream flex items-center justify-center transition-all hover:bg-caramel hover:-translate-y-0.5"
              >
                <Facebook size={17} />
              </a>

              {/* Foodpanda */}
              <a
                href="https://www.foodpanda.com.bd/restaurant/av6m/awake-coffee-roasters-banani"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on Foodpanda"
                className="w-11 h-11 rounded-full bg-espresso text-cream flex items-center justify-center transition-all hover:bg-caramel hover:-translate-y-0.5 overflow-hidden"
              >
                <img
                  src={Foodpanda}
                  alt="Foodpanda"
                  className="w-6 h-6 object-contain rounded-full"
                />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-caramel">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(l.href);
                    }}
                    className="text-cream/65 hover:text-caramel transition-colors text-sm"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-caramel">
              Opening Hours
            </h4>
            <ul className="space-y-2.5 text-sm text-cream/65">
              <li>Sat–Fri: 9:00 AM – 12:00 PM</li>
            </ul>
            <div className="mt-5 space-y-2.5 text-sm text-cream/65">
              <p className="flex items-center gap-2">
                <MapPin size={15} className="text-caramel" /> House 25, Road 11,
                Banani, 1213
              </p>
              <p className="flex items-center gap-2">
                <Phone size={15} className="text-caramel" /> +880 1404-460921
              </p>
              <p className="flex items-center gap-2">
                <Mail size={15} className="text-caramel" />{" "}
                partners.awakeroastery@gmail.com
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-caramel">
              Legal
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#"
                  className="text-cream/65 hover:text-caramel transition-colors text-sm"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-cream/65 hover:text-caramel transition-colors text-sm"
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-5"
              aria-label="Newsletter signup"
            >
              <p className="text-cream/65 text-sm mb-3">
                Get our brew updates.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  aria-label="Email for newsletter"
                  className="flex-1 min-w-0 rounded-full bg-cream/10 border border-cream/20 px-4 py-2.5 text-sm text-cream placeholder:text-cream/40 outline-none focus:border-caramel min-h-[44px]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-caramel text-cream px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-[#a06a35] min-h-[44px]"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 text-center text-cream/50 text-sm">
          © {new Date().getFullYear()} Awake Caffee &amp; Roaster. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
