import { useState } from "react";
import { Plus, Star, ArrowUpRight } from "lucide-react";
import { menuCategories, menuItems } from "./menuData";

export default function MenuSection() {
  const [active, setActive] = useState("Coffee");

  const items = menuItems.filter((item) => item.category === active);

  return (
    <section id="menu" className="py-16 sm:py-24 bg-beige/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <p className="text-caramel text-xs font-semibold tracking-[0.3em] uppercase mb-2 sm:mb-3">
            Our Menu
          </p>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso mb-3 sm:mb-4 leading-tight">
            Simple ingredients. Exceptional coffee.
          </h2>

          <p className="text-espresso/75 text-base sm:text-lg">
            Explore our curated selection of handcrafted drinks and freshly
            baked treats.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-10 sm:mb-12">
          {menuCategories.map((cat) => {
            const count = menuItems.filter((i) => i.category === cat).length;
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 min-h-[40px] sm:min-h-[44px] flex items-center gap-2 ${
                  isActive
                    ? "bg-espresso text-cream shadow-md shadow-espresso/20 scale-[1.02]"
                    : "bg-white/80 text-espresso/80 hover:bg-caramel/15 hover:text-caramel border border-beige/60"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                    isActive
                      ? "bg-caramel text-cream"
                      : "bg-espresso/10 text-espresso/60"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
          {items.map((item) => (
            <article
              key={`${active}-${item.id}`}
              className="group flex flex-col h-full rounded-2xl overflow-hidden bg-cream/90 border border-beige/70 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(43,29,23,0.25)] hover:border-caramel/40"
            >
              {/* Image Container with consistent aspect ratio */}
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#ebe2d5]/60 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 menu-image-clean"
                />

                {/* Subtle bottom gradient to enhance depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/5 pointer-events-none" />

                {item.popular && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-caramel text-cream text-[11px] font-semibold px-3 py-1 rounded-full shadow-md z-10 backdrop-blur-sm">
                    <Star size={11} fill="currentColor" />
                    Popular
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-espresso leading-snug group-hover:text-caramel transition-colors">
                      {item.name}
                    </h3>

                    <span className="font-heading text-base sm:text-lg font-bold text-caramel whitespace-nowrap">
                      ৳{item.price.toFixed(2)}
                    </span>
                  </div>

                  <p className="text-espresso/70 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2 sm:line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-beige/50 flex items-center justify-between mt-auto">
                  <button
                    onClick={() =>
                      window.open(
                        "https://www.foodpanda.com.bd/restaurant/av6m/awake-coffee-roasters-banani?utm_campaign=google_reserve_place_order_action_CH-SEO_",
                        "_blank",
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-espresso hover:text-white bg-espresso/5 hover:bg-espresso px-3.5 py-1.5 sm:py-2 rounded-full transition-all duration-300 min-h-[36px]"
                  >
                    <Plus size={15} />
                    <span>Order Now</span>
                  </button>

                  <span className="text-[11px] font-medium text-espresso/45 tracking-wide">
                    via Foodpanda
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full menu button */}
        <div className="text-center mt-12 sm:mt-16">
          <button
            onClick={() => {
              window.open(
                "https://www.foodpanda.com.bd/restaurant/av6m/awake-coffee-roasters-banani?utm_campaign=google_reserve_place_order_action_CH-SEO_",
                "_blank",
              );
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-espresso text-espresso hover:bg-espresso hover:text-cream px-8 py-3.5 sm:py-4 text-sm font-semibold tracking-wide transition-all duration-300 min-h-[44px] shadow-sm hover:shadow-md"
          >
            <span>View Full Menu on Foodpanda</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
