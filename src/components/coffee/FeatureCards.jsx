import { Flame, HandHeart, Coffee, Sparkles } from "lucide-react";
import { useRevealGroup } from "@/lib/useReveal";

const features = [
  {
    icon: Flame,
    title: "Freshly Roasted",
    text: "Premium beans roasted for rich, balanced flavor.",
  },
  {
    icon: HandHeart,
    title: "Handcrafted",
    text: "Every cup is prepared by skilled baristas.",
  },
  {
    icon: Coffee,
    title: "Cozy Atmosphere",
    text: "A relaxing space for work, conversation, and connection.",
  },
  {
    icon: Sparkles,
    title: "Fresh Daily",
    text: "Fresh pastries and delicious treats prepared every day.",
  },
];

export default function FeatureCards() {
  const ref = useRevealGroup();
  return (
    <section className="py-16 sm:py-24 bg-cream">
      <div
        ref={ref}
        className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
      >
        {features.map((f, i) => (
          <div
            key={f.title}
            className="reveal group rounded-2xl bg-white/60 border border-beige/60 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-20px_rgba(43,29,23,0.35)] hover:border-caramel/40"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <div className="w-12 h-12 rounded-xl bg-caramel/15 flex items-center justify-center mb-5 transition-colors duration-500 group-hover:bg-caramel">
              <f.icon
                className="text-caramel transition-colors duration-500 group-hover:text-cream"
                size={22}
              />
            </div>
            <h3 className="font-heading text-xl font-semibold text-espresso mb-2">
              {f.title}
            </h3>
            <p className="text-espresso/70 text-[15px] leading-relaxed">
              {f.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
