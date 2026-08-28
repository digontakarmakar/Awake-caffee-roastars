import { MapPin, Navigation, ExternalLink } from "lucide-react";
import { useRevealOnce } from "@/lib/useReveal";

const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/41UaBgBpucvChYbo7";
const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Awake+Coffee+Roasters,+Banani,+Dhaka&t=&z=17&ie=UTF8&iwloc=&output=embed";

export default function LocationSection() {
  const ref = useRevealOnce();

  return (
    <section
      id="location"
      ref={ref}
      className="reveal py-20 sm:py-28 bg-beige/40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-caramel text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            Location
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-espresso mb-3">
            Find Us
          </h2>
          <p className="text-espresso/70 text-lg flex items-center justify-center gap-2">
            <MapPin size={18} className="text-caramel flex-shrink-0" />
            House 25, Road 11, Banani, Dhaka 1213
          </p>
        </div>

        {/* Embedded Interactive Google Map */}
        <div className="relative rounded-3xl overflow-hidden border border-beige/60 shadow-[0_24px_60px_-30px_rgba(43,29,23,0.4)] h-[380px] sm:h-[480px] bg-beige/20">
          <iframe
            title="Awake Coffee Roasters Location"
            src={GOOGLE_MAPS_EMBED_URL}
            className="w-full h-full border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Floating Action Button to open direct Google Maps link */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10">
            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-espresso text-cream px-6 py-3.5 text-sm font-semibold shadow-xl transition-all duration-300 hover:bg-caramel hover:-translate-y-0.5 min-h-[44px] hover:shadow-2xl"
            >
              <Navigation size={16} />
              Get Directions
              <ExternalLink size={14} className="opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
