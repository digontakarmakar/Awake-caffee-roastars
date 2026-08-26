import { ArrowRight, MapPin } from "lucide-react";
import ScrollFrameAnimation from "./ScrollFrameAnimation";

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative w-full">
      <ScrollFrameAnimation
        frameCount={280}
        framePath="/frames/ezgif-frame-"
        frameExtension="jpg"
        framePadding={3}
        scrollHeight="300vh"
        smoothing={true}
        smoothingStrength={0.2}
      >
        {/* Steam wisps */}
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 pointer-events-none opacity-40 hidden sm:block z-[2]">
          <div
            className="w-1 h-16 bg-white/30 rounded-full blur-xl animate-steam"
            style={{ animationDelay: "0s" }}
          />
          <div
            className="w-1 h-20 bg-white/20 rounded-full blur-xl animate-steam -ml-4"
            style={{ animationDelay: "1.2s" }}
          />
          <div
            className="w-1 h-14 bg-white/25 rounded-full blur-xl animate-steam ml-4"
            style={{ animationDelay: "2.4s" }}
          />
        </div>

        {/* Hero Content - Exact original text, direction, styling and animations */}
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 w-full pt-28 pb-20 pointer-events-auto">
          <div className="max-w-2xl">
            <p
              className="inline-flex items-center gap-2 text-cream/85 text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-6 opacity-0 translate-y-4"
              style={{ animation: "fadeUp 0.8s 0.2s forwards" }}
            >
              <span className="w-8 h-px bg-caramel" />
              {/* Artisan Coffee • Freshly Roasted */}
            </p>
            <h1
              className="font-heading text-cream text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] mb-6 opacity-0 translate-y-6"
              style={{ animation: "fadeUp 1s 0.4s forwards" }}
            >
              Great Coffee.
              <br />
              <span className="text-caramel italic font-medium">
                Better Moments.
              </span>
            </h1>
            <p
              className="text-cream/85 text-lg sm:text-xl max-w-xl leading-relaxed mb-9 opacity-0 translate-y-4"
              style={{ animation: "fadeUp 0.9s 0.7s forwards" }}
            >
              Handcrafted coffee, fresh pastries, and warm moments served every
              day.
            </p>
            <div
              className="flex flex-col sm:flex-row gap-4 opacity-0 translate-y-4"
              style={{ animation: "fadeUp 0.9s 0.95s forwards" }}
            >
              <button
                onClick={() => scrollTo("#menu")}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-caramel text-cream px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:bg-[#a06a35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
              >
                Explore Our Menu
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
              <button
                onClick={() => scrollTo("#contact")}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/40 text-cream px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-cream hover:text-espresso hover:border-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
              >
                <MapPin size={18} />
                Visit Us
              </button>
            </div>
          </div>
        </div>

        <style>{`@keyframes fadeUp { to { opacity: 1; transform: none; } }`}</style>
      </ScrollFrameAnimation>
    </section>
  );
}
