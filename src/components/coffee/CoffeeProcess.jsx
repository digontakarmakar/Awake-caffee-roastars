import { useRevealGroup } from "@/lib/useReveal";

const steps = [
  {
    num: "01",
    title: "Select",
    text: "We carefully source quality coffee beans from trusted growers.",
  },
  {
    num: "02",
    title: "Roast",
    text: "Our beans are roasted to bring out their unique character.",
  },
  {
    num: "03",
    title: "Brew",
    text: "Our baristas craft every cup with precision and care.",
  },
];

export default function CoffeeProcess() {
  const ref = useRevealGroup();
  return (
    <section className="py-20 sm:py-28 bg-espresso text-cream overflow-hidden">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-caramel text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            The Process
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold">
            Crafted With Care
          </h2>
        </div>

        {/* Desktop horizontal timeline */}
        <div className="hidden md:grid grid-cols-3 gap-0 relative">
          <div className="absolute top-12 left-[16.66%] right-[16.66%] h-px bg-caramel/30" />
          {steps.map((s, i) => (
            <div
              key={s.num}
              className="reveal relative px-6 text-center"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="mx-auto w-24 h-24 rounded-full border border-caramel/40 bg-espresso flex items-center justify-center mb-7 relative z-10">
                <span className="font-heading text-3xl font-bold text-caramel">
                  {s.num}
                </span>
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-3">
                {s.title}
              </h3>
              <p className="text-cream/70 leading-relaxed max-w-xs mx-auto">
                {s.text}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile vertical timeline */}
        <div className="md:hidden relative pl-8">
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-caramel/30" />
          {steps.map((s, i) => (
            <div
              key={s.num}
              className="reveal relative mb-10 last:mb-0"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="absolute -left-8 top-0 w-6 h-6 rounded-full border border-caramel/50 bg-espresso flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-caramel" />
              </div>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-heading text-2xl font-bold text-caramel">
                  {s.num}
                </span>
                <h3 className="font-heading text-2xl font-semibold">
                  {s.title}
                </h3>
              </div>
              <p className="text-cream/70 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
