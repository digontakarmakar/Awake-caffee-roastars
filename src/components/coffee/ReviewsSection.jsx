import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { reviews } from "./menuData";
import { useRevealOnce } from "@/lib/useReveal";

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

// function ReviewCard({ r }) {
//   return (
//     <div className="h-full rounded-2xl bg-cream border border-beige/60 p-7 shadow-sm flex flex-col">
//       <div className="flex gap-1 mb-4">
//         {Array.from({ length: r.rating }).map((_, i) => (
//           <Star
//             key={i}
//             size={16}
//             className="text-caramel"
//             fill="currentColor"
//           />
//         ))}
//       </div>
//       <p className="text-espresso/85 text-[15px] leading-relaxed italic flex-1">
//         “{r.text}”
//       </p>
//       <div className="flex items-center gap-3 mt-6 pt-5 border-t border-beige/50">
//         <div className="w-11 h-11 rounded-full bg-caramel/20 text-caramel font-semibold flex items-center justify-center text-sm">
//           {initials(r.name)}
//         </div>
//         <div>
//           <p className="font-heading font-semibold text-espresso leading-tight">
//             {r.name}
//           </p>
//           <p className="text-espresso/55 text-xs">{r.date}</p>
//         </div>
//       </div>
//     </div>
//   );
// }
function ReviewCard({ r }) {
  return (
    <div className="h-full rounded-2xl bg-cream border border-beige/60 p-7 shadow-sm flex flex-col">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: r.rating }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className="text-caramel"
            fill="currentColor"
          />
        ))}
      </div>

      <p className="text-espresso/85 text-[15px] leading-relaxed italic flex-1">
        “{r.text}”
      </p>

      <div className="flex items-center gap-3 mt-6 pt-5 border-t border-beige/50">
        {/* Customer Image */}
        <div className="w-11 h-11 rounded-full overflow-hidden bg-caramel/20 flex-shrink-0">
          <img
            src={r.image}
            alt={r.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <p className="font-heading font-semibold text-espresso leading-tight">
            {r.name}
          </p>

          <p className="text-espresso/55 text-xs">{r.date}</p>
        </div>
      </div>
    </div>
  );
}
export default function ReviewsSection() {
  const ref = useRevealOnce();
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      setPerView(w < 640 ? 1 : w < 1024 ? 2 : 3);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const maxIndex = Math.max(0, reviews.length - perView);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [maxIndex, index]);

  const next = useCallback(
    () => setIndex((i) => Math.min(i + 1, maxIndex)),
    [maxIndex],
  );
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, 6000);
    return () => clearInterval(id);
  }, [maxIndex]);

  return (
    <section
      id="reviews"
      ref={ref}
      className="reveal py-20 sm:py-28 bg-beige/70"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-caramel text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            Testimonials
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-espresso">
            What Our Customers Say
          </h2>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `translateX(-${index * (100 / perView)}%)` }}
            >
              {reviews.map((r) => (
                <div
                  key={r.id}
                  className="flex-shrink-0 px-3"
                  style={{ width: `${100 / perView}%` }}
                >
                  <ReviewCard r={r} />
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              disabled={index === 0}
              aria-label="Previous reviews"
              className="w-11 h-11 rounded-full border border-beige bg-cream text-espresso flex items-center justify-center transition-all hover:bg-caramel hover:text-cream hover:border-caramel disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-7 bg-caramel"
                      : "w-2 bg-beige hover:bg-caramel/50"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              disabled={index === maxIndex}
              aria-label="Next reviews"
              className="w-11 h-11 rounded-full border border-beige bg-cream text-espresso flex items-center justify-center transition-all hover:bg-caramel hover:text-cream hover:border-caramel disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
