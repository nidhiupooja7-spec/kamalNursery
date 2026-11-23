import { useState } from "react";
import { MapPin, Phone, MessageCircle, Clock, Send } from "lucide-react";

const WHATSAPP_NUMBER = "919464416492";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["Near Paul Karyan store, ATI Road, Ittan wala Chowk Ludhiana", "Punjab"],
    href: "https://maps.google.com/?q=Kamal+Nursery+ATI+Road+Ludhiana",
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["94644-16492"],
    href: "tel:9464416492",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    lines: ["Chat with us", "Quick replies"],
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  {
    icon: Clock,
    title: "Open Hours",
    // TODO: replace with the nursery's real timings
    lines: ["Mon – Sun", "7:00 AM – 8:00 PM"],
  },
];

const interests = [
  "Indoor Plants",
  "Outdoor Plants",
  "Flowering Plants",
  "Lawn Grass",
  "Topiary & Landscaping",
  "Pots, Soil & Seeds",
  "Something else",
];

const inputClass =
  "w-full bg-[#f8faf5] border border-[#dfe9d6] rounded-xl px-4 py-2.5 text-sm text-[#203b27] placeholder:text-gray-400 focus:outline-none focus:border-[#477b3d] focus:ring-2 focus:ring-[#477b3d]/15 transition";

const ContactSection = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    interest: interests[0],
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // No backend needed: the enquiry opens in WhatsApp, ready to send
  const handleSubmit = (e) => {
    e.preventDefault();
    const text = [
      "Hi Kamal Nursery, I have an enquiry.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Interested in: ${form.interest}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="bg-[#f8faf5] pt-10 md:pt-14 pb-10 md:pb-14 px-5 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-6 md:mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-10 h-[2px] bg-[#6b9e43]" />
            <span className="uppercase tracking-[3px] text-[#6b9e43] text-xs font-bold">
              Contact Us
            </span>
            <span className="w-10 h-[2px] bg-[#6b9e43]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#203b27] leading-tight">
            Let's Grow Something
            <span className="block text-[#6b9e43]">Beautiful Together</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-[2fr_3fr] gap-5 lg:gap-6">
          {/* ---------- Left: Contact Info ---------- */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:auto-rows-fr gap-3 h-full">
              {contactInfo.map(({ icon: Icon, title, lines, href }) => {
                const Wrapper = href ? "a" : "div";
                return (
                  <Wrapper
                    key={title}
                    {...(href && {
                      href,
                      target: href.startsWith("http") ? "_blank" : undefined,
                      rel: "noopener noreferrer",
                    })}
                    className="group flex items-center gap-4 bg-white rounded-2xl p-4 border border-[#e7f0df] hover:border-[#6b9e43]/40 hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-11 h-11 shrink-0 rounded-xl bg-[#e7f0df] text-[#477b3d] flex items-center justify-center group-hover:bg-[#477b3d] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#203b27]">{title}</h3>
                      {lines.map((line) => (
                        <p key={line} className="text-gray-500 text-sm mt-0.5">
                          {line}
                        </p>
                      ))}
                    </div>
                  </Wrapper>
                );
              })}
            </div>
          </div>

          {/* ---------- Right: Enquiry Form ---------- */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-5 sm:p-6 border border-[#e7f0df] shadow-sm"
          >
            <h3 className="text-xl font-bold text-[#203b27]">Send an Enquiry</h3>
            <p className="text-gray-500 text-sm mt-1 mb-4">
              Fill in your details and we'll reply on WhatsApp.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-[#254b2d] mb-1.5">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-[#254b2d] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  pattern="[0-9+\- ]{10,15}"
                  title="Enter a valid phone number"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-3">
              <label htmlFor="interest" className="block text-sm font-semibold text-[#254b2d] mb-1.5">
                Interested In
              </label>
              <select
                id="interest"
                name="interest"
                value={form.interest}
                onChange={handleChange}
                className={inputClass}
              >
                {interests.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="mt-3">
              <label htmlFor="message" className="block text-sm font-semibold text-[#254b2d] mb-1.5">
                Message <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us what you're looking for…"
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="group mt-5 w-full inline-flex items-center justify-center gap-3 bg-[#477b3d] hover:bg-[#315e2c] text-white py-3.5 rounded-full font-semibold transition-all duration-300 shadow-md"
            >
              Send on WhatsApp
              <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
