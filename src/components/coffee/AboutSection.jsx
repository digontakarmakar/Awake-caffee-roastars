import { useEffect, useRef, useState } from "react";
import { useRevealGroup } from "@/lib/useReveal";

const stats = [
  { value: 8, suffix: "+", label: "Years of Experience" },
  { value: 50, suffix: "K+", label: "Happy Customers" },
  { value: 15, suffix: "+", label: "Coffee Varieties" },
  { value: 4.9, suffix: "/5", label: "Customer Rating", decimals: 1 },
];

function Counter({ value, suffix, decimals = 0 }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !done.current) {
            done.current = true;
            const duration = 1600;
            const start = performance.now();
            const tick = (now) => {
              const p = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              setN(value * eased);
              if (p < 1) requestAnimationFrame(tick);
              else setN(value);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  const ref = useRevealGroup();
  return (
    <section id="about" className="py-20 sm:py-28 bg-beige/40">
      <div
        ref={ref}
        className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
      >
        <div className="reveal relative">
          <div className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_-30px_rgba(43,29,23,0.45)]">
            <img
              src="https://media.base44.com/images/public/6a834e79dd0cafd3167f7778/bffcf4e3b_generated_ce15882f.png"
              alt="Warm interior of the Brew & Bean café with morning light"
              loading="lazy"
              className="w-full h-[420px] sm:h-[520px] object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-3 sm:-right-6 bg-cream rounded-2xl shadow-xl px-6 py-5 border border-beige/60">
            <p className="font-heading text-3xl font-bold text-caramel leading-none">
              Since 2018
            </p>
            <p className="text-espresso/60 text-xs mt-1 tracking-wide">
              Crafting moments
            </p>
          </div>
        </div>

        <div className="reveal" style={{ transitionDelay: "500ms" }}>
          <p className="text-caramel text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            Our Story
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-espresso mb-6 leading-tight">
            More Than Just Coffee
          </h2>
          <p className="text-espresso/75 text-lg leading-relaxed mb-5">
            At Awake Coffee &amp; Roster, we believe coffee is more than a
            drink. It's a reason to slow down, connect, create, and enjoy the
            moment.
          </p>
          <p className="text-espresso/65 leading-relaxed mb-8">
            We obsess over every step — sourcing single-origin beans, roasting
            in small batches to coax out their true character, and training our
            baristas to pour each cup with intention. Pair that with pastries
            baked fresh every morning and a space designed for lingering, and
            you have a café built around warmth, craft, and genuine hospitality.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-heading text-3xl sm:text-4xl font-bold text-espresso">
                  <Counter
                    value={s.value}
                    suffix={s.suffix}
                    decimals={s.decimals || 0}
                  />
                </p>
                <p className="text-espresso/60 text-xs sm:text-sm mt-1 leading-tight">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
