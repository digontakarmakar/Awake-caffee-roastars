import { useRevealOnce } from "@/lib/useReveal";

export default function PromoBanner() {
  const ref = useRevealOnce();
  return (
    <section
      ref={ref}
      className="reveal relative py-24 sm:py-32 overflow-hidden"
    >
      <div className="absolute inset-0" style={{ transform: "translateZ(0)" }}>
        <img
          src="https://media.base44.com/images/public/6a834e79dd0cafd3167f7778/bcce7cfed_generated_c758f6e6.png"
          alt="Coffee and butter croissant morning pairing"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-espresso/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/85 via-espresso/60 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl text-cream">
          <p className="text-caramel text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            Special Offer
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Coffee &amp; Croissant
          </h2>
          <p className="text-cream/85 text-lg sm:text-xl mb-3">
            Start your morning right.
          </p>
          <p className="text-cream/70 text-base mb-8 max-w-md leading-relaxed">
            Get a freshly brewed coffee and buttery croissant for{" "}
            <span className="text-caramel font-semibold">$7.50</span> — every
            weekday before 11am.
          </p>
          <button
            onClick={() => {
              const el = document.getElementById("menu");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center justify-center rounded-full bg-caramel text-cream px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:bg-[#a06a35] min-h-[44px]"
          >
            Get the Offer
          </button>
        </div>
      </div>
    </section>
  );
}
