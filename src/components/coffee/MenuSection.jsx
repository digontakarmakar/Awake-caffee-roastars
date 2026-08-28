// import { useState } from "react";
// import { Plus, Star, ArrowUpRight } from "lucide-react";
// import { menuCategories, menuItems } from "./menuData";

// export default function MenuSection() {
//   const [active, setActive] = useState("Coffee");

//   const items = menuItems.filter((item) => item.category === active);

//   return (
//     <section id="menu" className="py-16 sm:py-24 bg-beige/40">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
//           <p className="text-caramel text-xs font-semibold tracking-[0.3em] uppercase mb-2 sm:mb-3">
//             Our Menu
//           </p>

//           <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso mb-3 sm:mb-4 leading-tight">
//             Simple ingredients. Exceptional coffee.
//           </h2>

//           <p className="text-espresso/75 text-base sm:text-lg">
//             Explore our curated selection of handcrafted drinks and freshly
//             baked treats.
//           </p>
//         </div>

//         {/* Category tabs */}
//         <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-10 sm:mb-12">
//           {menuCategories.map((cat) => {
//             const count = menuItems.filter((i) => i.category === cat).length;
//             const isActive = active === cat;
//             return (
//               <button
//                 key={cat}
//                 onClick={() => setActive(cat)}
//                 className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 min-h-[40px] sm:min-h-[44px] flex items-center gap-2 ${
//                   isActive
//                     ? "bg-espresso text-cream shadow-md shadow-espresso/20 scale-[1.02]"
//                     : "bg-white/80 text-espresso/80 hover:bg-caramel/15 hover:text-caramel border border-beige/60"
//                 }`}
//               >
//                 <span>{cat}</span>
//                 <span
//                   className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
//                     isActive
//                       ? "bg-caramel text-cream"
//                       : "bg-espresso/10 text-espresso/60"
//                   }`}
//                 >
//                   {count}
//                 </span>
//               </button>
//             );
//           })}
//         </div>

//         {/* Menu Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
//           {items.map((item) => (
//             <article
//               key={`${active}-${item.id}`}
//               className="group flex flex-col h-full rounded-2xl overflow-hidden bg-cream/90 border border-beige/70 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(43,29,23,0.25)] hover:border-caramel/40"
//             >
//               {/* Image Container with consistent aspect ratio */}
//               <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#ebe2d5]/60 flex items-center justify-center">
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   loading="lazy"
//                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 menu-image-clean"
//                 />

//                 {/* Subtle bottom gradient to enhance depth */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/5 pointer-events-none" />

//                 {item.popular && (
//                   <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-caramel text-cream text-[11px] font-semibold px-3 py-1 rounded-full shadow-md z-10 backdrop-blur-sm">
//                     <Star size={11} fill="currentColor" />
//                     Popular
//                   </span>
//                 )}
//               </div>

//               {/* Content */}
//               <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
//                 <div>
//                   <div className="flex items-start justify-between gap-3 mb-2">
//                     <h3 className="font-heading text-lg sm:text-xl font-bold text-espresso leading-snug group-hover:text-caramel transition-colors">
//                       {item.name}
//                     </h3>

//                     <span className="font-heading text-base sm:text-lg font-bold text-caramel whitespace-nowrap">
//                       ৳{item.price.toFixed(2)}
//                     </span>
//                   </div>

//                   <p className="text-espresso/70 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2 sm:line-clamp-3">
//                     {item.description}
//                   </p>
//                 </div>

//                 <div className="pt-3 border-t border-beige/50 flex items-center justify-between mt-auto">
//                   <button
//                     onClick={() =>
//                       window.open(
//                         "https://www.foodpanda.com.bd/restaurant/av6m/awake-coffee-roasters-banani?utm_campaign=google_reserve_place_order_action_CH-SEO_",
//                         "_blank",
//                       )
//                     }
//                     className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-espresso hover:text-white bg-espresso/5 hover:bg-espresso px-3.5 py-1.5 sm:py-2 rounded-full transition-all duration-300 min-h-[36px]"
//                   >
//                     <Plus size={15} />
//                     <span>Order Now</span>
//                   </button>

//                   <span className="text-[11px] font-medium text-espresso/45 tracking-wide">
//                     via Foodpanda
//                   </span>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>

//         {/* Full menu button */}
//         <div className="text-center mt-12 sm:mt-16">
//           <button
//             onClick={() => {
//               window.open(
//                 "https://www.foodpanda.com.bd/restaurant/av6m/awake-coffee-roasters-banani?utm_campaign=google_reserve_place_order_action_CH-SEO_",
//                 "_blank",
//               );
//             }}
//             className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-espresso text-espresso hover:bg-espresso hover:text-cream px-8 py-3.5 sm:py-4 text-sm font-semibold tracking-wide transition-all duration-300 min-h-[44px] shadow-sm hover:shadow-md"
//           >
//             <span>View Full Menu on Foodpanda</span>
//             <ArrowUpRight size={16} />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }
import { useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import {
  Plus,
  Star,
  // ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Rotate3D,
  X,
} from "lucide-react";

import { menuCategories, menuItems } from "./menuData";

import GLBViewer from "./GLBViewer";

const FOODPANDA_URL =
  "https://www.foodpanda.com.bd/restaurant/av6m/awake-coffee-roasters-banani?utm_campaign=google_reserve_place_order_action_CH-SEO_";

export default function MenuSection() {
  const [active, setActive] = useState("Coffee");

  const [currentIndex, setCurrentIndex] = useState(0);

  const [selectedItem, setSelectedItem] = useState(null);

  const items = menuItems.filter((item) => item.category === active);

  const currentItem = items[currentIndex];

  const nextItem = () => {
    if (!items.length) return;

    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const previousItem = () => {
    if (!items.length) return;

    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const changeCategory = (category) => {
    setActive(category);
    setCurrentIndex(0);
  };

  const openFoodpanda = () => {
    window.open(FOODPANDA_URL, "_blank", "noopener,noreferrer");
  };

  if (!currentItem) {
    return null;
  }

  return (
    <>
      {/* =====================================================
          MENU SECTION
      ====================================================== */}

      <section
        id="menu"
        className="
          relative
          overflow-hidden
          bg-beige/40
          py-16
          sm:py-24
        "
      >
        <div
          className="
            mx-auto
            max-w-7xl
            px-4
            sm:px-6
            lg:px-8
          "
        >
          {/* =================================================
              HEADER
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              mx-auto
              mb-8
              max-w-2xl
              text-center
              sm:mb-12
            "
          >
            <p
              className="
                mb-2
                text-xs
                font-semibold
                uppercase
                tracking-[0.3em]
                text-caramel
                sm:mb-3
              "
            >
              Our Menu
            </p>

            <h2
              className="
                mb-3
                font-heading
                text-3xl
                font-bold
                leading-tight
                text-espresso
                sm:mb-4
                sm:text-4xl
                lg:text-5xl
              "
            >
              Simple ingredients.
              <br />
              Exceptional coffee.
            </h2>

            <p
              className="
                text-base
                text-espresso/75
                sm:text-lg
              "
            >
              Explore our curated selection of handcrafted drinks and freshly
              baked treats.
            </p>
          </motion.div>

          {/* =================================================
              CATEGORY TABS
          ================================================== */}

          <div
            className="
              mb-10
              flex
              flex-wrap
              items-center
              justify-center
              gap-2
              sm:mb-12
              sm:gap-3
            "
          >
            {menuCategories.map((cat) => {
              const count = menuItems.filter(
                (item) => item.category === cat,
              ).length;

              const isActive = active === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => changeCategory(cat)}
                  className={`
                      flex
                      min-h-[40px]
                      items-center
                      gap-2
                      rounded-full
                      px-4
                      py-2
                      text-xs
                      font-semibold
                      tracking-wide
                      transition-all
                      duration-300
                      sm:min-h-[44px]
                      sm:px-6
                      sm:py-2.5
                      sm:text-sm
                      ${
                        isActive
                          ? "scale-[1.02] bg-espresso text-cream shadow-md shadow-espresso/20"
                          : "border border-beige/60 bg-white/80 text-espresso/80 hover:bg-caramel/15 hover:text-caramel"
                      }
                    `}
                >
                  <span>{cat}</span>

                  <span
                    className={`
                        rounded-full
                        px-1.5
                        py-0.5
                        text-[10px]
                        font-medium
                        ${
                          isActive
                            ? "bg-caramel text-cream"
                            : "bg-espresso/10 text-espresso/60"
                        }
                      `}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* =================================================
              MENU CARD
          ================================================== */}

          <div
            className="
              mx-auto
              max-w-3xl
            "
          >
            <div
              className="relative"
              style={{
                perspective: "1400px",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.article
                  key={`${active}-${currentItem.id}`}
                  initial={{
                    opacity: 0,
                    rotateY: 18,
                    rotateX: 4,
                    scale: 0.94,
                    x: 70,
                  }}
                  animate={{
                    opacity: 1,
                    rotateY: 0,
                    rotateX: 0,
                    scale: 1,
                    x: 0,
                  }}
                  exit={{
                    opacity: 0,
                    rotateY: -18,
                    rotateX: 4,
                    scale: 0.94,
                    x: -70,
                  }}
                  transition={{
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="
                    relative
                    mx-auto
                    w-full
                  "
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div
                    className="
                      overflow-hidden
                      rounded-[1.75rem]
                      border
                      border-beige/70
                      bg-cream
                      shadow-[0_25px_65px_-25px_rgba(43,29,23,0.32)]
                    "
                  >
                    <div
                      className="
                        grid
                        md:grid-cols-2
                      "
                    >
                      {/* ===================================
                          IMAGE
                      ==================================== */}

                      <button
                        type="button"
                        onClick={() => setSelectedItem(currentItem)}
                        className="
                          group
                          relative
                          aspect-[4/3]
                          w-full
                          overflow-hidden
                          bg-[#ebe2d5]
                          text-left
                          focus:outline-none
                          focus-visible:ring-2
                          focus-visible:ring-caramel
                          md:aspect-auto
                          md:min-h-[360px]
                        "
                      >
                        <motion.img
                          src={currentItem.image}
                          alt={currentItem.name}
                          loading="lazy"
                          className="
                            h-full
                            w-full
                            object-cover
                            menu-image-clean
                          "
                          whileHover={{
                            scale: 1.06,
                          }}
                          transition={{
                            duration: 0.65,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        />

                        <div
                          className="
                            pointer-events-none
                            absolute
                            inset-0
                            bg-gradient-to-t
                            from-black/40
                            via-transparent
                            to-black/5
                          "
                        />

                        {currentItem.popular && (
                          <span
                            className="
                              absolute
                              left-4
                              top-4
                              inline-flex
                              items-center
                              gap-1
                              rounded-full
                              bg-caramel
                              px-3
                              py-1.5
                              text-[10px]
                              font-semibold
                              text-cream
                              shadow-md
                              sm:left-5
                              sm:top-5
                            "
                          >
                            <Star size={11} fill="currentColor" />
                            Popular
                          </span>
                        )}

                        <div
                          className="
                            absolute
                            bottom-4
                            left-1/2
                            flex
                            -translate-x-1/2
                            items-center
                            gap-2
                            rounded-full
                            border
                            border-white/20
                            bg-black/40
                            px-4
                            py-2
                            text-[10px]
                            font-semibold
                            text-white
                            backdrop-blur-md
                            opacity-0
                            transition-all
                            duration-300
                            group-hover:opacity-100
                          "
                        >
                          {currentItem.model ? (
                            <>
                              <Rotate3D size={14} />
                              View 3D
                            </>
                          ) : (
                            "View image"
                          )}
                        </div>
                      </button>

                      {/* ===================================
                          CONTENT
                      ==================================== */}

                      <div
                        className="
                          flex
                          flex-col
                          justify-between
                          p-5
                          sm:p-6
                          lg:p-7
                        "
                      >
                        <div>
                          <p
                            className="
                              mb-2
                              text-[10px]
                              font-semibold
                              uppercase
                              tracking-[0.25em]
                              text-caramel
                              sm:text-xs
                            "
                          >
                            {currentItem.category}
                          </p>

                          <div
                            className="
                              mb-3
                              flex
                              items-start
                              justify-between
                              gap-3
                            "
                          >
                            <h3
                              className="
                                font-heading
                                text-2xl
                                font-bold
                                leading-tight
                                text-espresso
                                sm:text-3xl
                              "
                            >
                              {currentItem.name}
                            </h3>

                            <span
                              className="
                                whitespace-nowrap
                                font-heading
                                text-lg
                                font-bold
                                text-caramel
                                sm:text-xl
                              "
                            >
                              ৳{Number(currentItem.price).toFixed(2)}
                            </span>
                          </div>

                          <p
                            className="
                              max-w-md
                              text-xs
                              leading-6
                              text-espresso/70
                              sm:text-sm
                              sm:leading-7
                            "
                          >
                            {currentItem.description}
                          </p>
                        </div>

                        {/* CONTROLS */}

                        <div className="mt-6">
                          <div
                            className="
                              mb-4
                              flex
                              items-center
                              justify-between
                            "
                          >
                            <span
                              className="
                                text-[10px]
                                font-semibold
                                uppercase
                                tracking-[0.2em]
                                text-espresso/40
                              "
                            >
                              Menu Item
                            </span>

                            <span
                              className="
                                font-heading
                                text-sm
                                font-bold
                                text-espresso
                              "
                            >
                              {String(currentIndex + 1).padStart(2, "0")}

                              {" / "}

                              {String(items.length).padStart(2, "0")}
                            </span>
                          </div>

                          <div
                            className="
                              flex
                              items-center
                              gap-2
                              border-t
                              border-beige/60
                              pt-4
                            "
                          >
                            <button
                              type="button"
                              onClick={previousItem}
                              className="
                                flex
                                h-10
                                w-10
                                shrink-0
                                items-center
                                justify-center
                                rounded-full
                                border
                                border-espresso/20
                                text-espresso
                                transition-all
                                hover:border-espresso
                                hover:bg-espresso
                                hover:text-cream
                                sm:h-11
                                sm:w-11
                              "
                            >
                              <ChevronLeft size={18} />
                            </button>

                            <button
                              type="button"
                              onClick={nextItem}
                              className="
                                flex
                                h-10
                                w-10
                                shrink-0
                                items-center
                                justify-center
                                rounded-full
                                bg-espresso
                                text-cream
                                shadow-md
                                transition-all
                                hover:bg-caramel
                                sm:h-11
                                sm:w-11
                              "
                            >
                              <ChevronRight size={18} />
                            </button>

                            <button
                              type="button"
                              onClick={openFoodpanda}
                              className="
                                ml-auto
                                inline-flex
                                min-h-10
                                items-center
                                gap-1.5
                                rounded-full
                                bg-caramel
                                px-4
                                text-xs
                                font-semibold
                                text-cream
                                transition-all
                                hover:bg-coffee
                                sm:min-h-11
                                sm:px-5
                                sm:text-sm
                              "
                            >
                              <Plus size={15} />
                              Order Now
                            </button>
                          </div>

                          <p
                            className="
                              mt-3
                              text-right
                              text-[10px]
                              font-medium
                              tracking-wide
                              text-espresso/40
                            "
                          >
                            via Foodpanda
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>

              {/* Decorative cards */}

              <div
                className="
                  pointer-events-none
                  absolute
                  -bottom-3
                  left-1/2
                  -z-10
                  h-full
                  w-[92%]
                  -translate-x-1/2
                  rounded-[1.75rem]
                  bg-coffee/10
                "
              />

              <div
                className="
                  pointer-events-none
                  absolute
                  -bottom-5
                  left-1/2
                  -z-20
                  h-full
                  w-[86%]
                  -translate-x-1/2
                  rounded-[1.75rem]
                  bg-caramel/10
                "
              />
            </div>

            {/* NEXT */}

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={nextItem}
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  rounded-full
                  border
                  border-espresso/20
                  bg-cream
                  px-5
                  py-2.5
                  text-xs
                  font-semibold
                  text-espresso
                  shadow-sm
                  transition-all
                  hover:border-caramel
                  hover:text-caramel
                  sm:px-6
                  sm:py-3
                  sm:text-sm
                "
              >
                Next item
                <span
                  className="
                    flex
                    h-7
                    w-7
                    items-center
                    justify-center
                    rounded-full
                    bg-espresso
                    text-cream
                    transition
                    group-hover:bg-caramel
                  "
                >
                  <ChevronRight size={15} />
                </span>
              </button>
            </div>
          </div>

          {/* FULL MENU */}

          {/* <div className="mt-10 text-center sm:mt-14">
            <button
              type="button"
              onClick={openFoodpanda}
              className="
                inline-flex
                min-h-[44px]
                items-center
                justify-center
                gap-2
                rounded-full
                border-2
                border-espresso
                px-7
                py-3
                text-xs
                font-semibold
                tracking-wide
                text-espresso
                transition-all
                hover:bg-espresso
                hover:text-cream
                sm:px-8
                sm:py-3.5
                sm:text-sm
              "
            >
              View Full Menu on Foodpanda
              <ArrowUpRight size={16} />
            </button>
          </div> */}
        </div>
      </section>

      {/* =====================================================
          3D MODAL
      ====================================================== */}

      <AnimatePresence>
        {selectedItem && (
          <ThreeDModal
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ============================================================
   3D MODAL
============================================================ */

function ThreeDModal({ item, onClose }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      className="
        fixed
        inset-0
        z-[9999]
        flex
        items-center
        justify-center
        bg-black/90
        p-2
        backdrop-blur-sm
        sm:p-4
      "
      onClick={onClose}
    >
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.85,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          scale: 0.85,
        }}
        transition={{
          duration: 0.4,
          ease: [0.16, 1, 0.3, 1],
        }}
        onClick={(event) => event.stopPropagation()}
        className="
          relative
          h-[90vh]
          w-full
          max-w-5xl
          overflow-hidden
          rounded-[1.75rem]
          bg-cream
          shadow-2xl
        "
      >
        {/* Close button */}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close 3D viewer"
          className="
            absolute
            right-4
            top-4
            z-[50]
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-espresso
            text-cream
            shadow-lg
            transition
            hover:bg-caramel
          "
        >
          <X size={20} />
        </button>

        {/* 3D */}

        <GLBViewer modelUrl={item.model} />

        {/* Hint */}

        <div
          className="
            pointer-events-none
            absolute
            bottom-4
            left-1/2
            -translate-x-1/2
            rounded-full
            bg-espresso/80
            px-4
            py-2
            text-xs
            font-medium
            text-cream
            backdrop-blur-md
          "
        >
          Drag to rotate • Scroll to zoom
        </div>
      </motion.div>
    </motion.div>
  );
}
