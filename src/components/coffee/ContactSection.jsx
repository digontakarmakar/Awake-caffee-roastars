import { useState } from "react";
import Foodpanda from "./images/foodpanda.png";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Send,
  CheckCircle2,
} from "lucide-react";

import { useRevealOnce } from "@/lib/useReveal";

const initial = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactSection() {
  const ref = useRevealOnce();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};

    if (!form.name.trim()) e.name = "Please enter your name.";

    if (!form.email.trim()) e.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email.";

    if (!form.subject.trim()) e.subject = "Please add a subject.";
    if (!form.message.trim()) e.message = "Please write your message.";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();

    if (!validate()) return;

    // No backend configured — simulate successful submission.
    setSent(true);
    setForm(initial);

    setTimeout(() => setSent(false), 5000);
  };

  const field = (name, label, type = "text", area = false) => (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-espresso/80 mb-1.5"
      >
        {label}
      </label>

      {area ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          value={form[name]}
          onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          className={`w-full rounded-xl bg-cream border px-4 py-3 text-espresso placeholder:text-espresso/40 outline-none transition-all focus:border-caramel focus:ring-2 focus:ring-caramel/30 ${
            errors[name] ? "border-red-400" : "border-beige"
          }`}
          placeholder="Write your message..."
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={form[name]}
          onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          className={`w-full rounded-xl bg-cream border px-4 py-3 text-espresso placeholder:text-espresso/40 outline-none transition-all focus:border-caramel focus:ring-2 focus:ring-caramel/30 min-h-[48px] ${
            errors[name] ? "border-red-400" : "border-beige"
          }`}
          placeholder={label}
        />
      )}

      {errors[name] && (
        <p className="text-red-500 text-xs mt-1.5">{errors[name]}</p>
      )}
    </div>
  );

  return (
    <section id="contact" ref={ref} className="reveal py-20 sm:py-28 bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-caramel text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            Get in Touch
          </p>

          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-espresso mb-4">
            Come Say Hello
          </h2>

          <p className="text-espresso/70 text-lg">
            We'd love to welcome you. Stop by for a great cup of coffee and a
            little time to slow down.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Info */}
          <div className="space-y-6">
            {[
              {
                icon: MapPin,
                label: "Address",
                value: "House 25, Road 11, Banani, 1213",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+880 1404-460921",
              },
              {
                icon: Mail,
                label: "Email",
                value: "partners.awakeroastery@gmail.com",
              },
              {
                icon: Clock,
                label: "Opening Hours",
                value: "Sat–Fri: 9:00 AM – 12:00 PM",
              },
            ].map((c) => (
              <div key={c.label} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-caramel/15 text-caramel flex items-center justify-center">
                  <c.icon size={20} />
                </div>

                <div>
                  <p className="font-heading font-semibold text-espresso mb-1">
                    {c.label}
                  </p>

                  <p className="text-espresso/70 leading-relaxed whitespace-pre-line">
                    {c.value}
                  </p>
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-2">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/awake.roasters/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-full bg-espresso text-cream flex items-center justify-center transition-all hover:bg-caramel hover:-translate-y-0.5"
              >
                <Instagram size={18} />
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/awakecoffeeroasters/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-11 h-11 rounded-full bg-espresso text-cream flex items-center justify-center transition-all hover:bg-caramel hover:-translate-y-0.5"
              >
                <Facebook size={18} />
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
                  className="w-7 h-7 object-contain rounded-full"
                />
              </a>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={submit}
            noValidate
            className="rounded-3xl bg-white/70 border border-beige/60 p-6 sm:p-8 shadow-[0_24px_60px_-30px_rgba(43,29,23,0.35)] space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              {field("name", "Name")}
              {field("email", "Email", "email")}
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {field("phone", "Phone", "tel")}
              {field("subject", "Subject")}
            </div>

            {field("message", "Message", "text", true)}

            {sent && (
              <div className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                <CheckCircle2 size={18} />

                <span className="text-sm font-medium">
                  Thanks! Your message has been sent. We'll be in touch soon.
                </span>
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-espresso text-cream py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:bg-caramel min-h-[48px]"
            >
              <Send size={16} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
