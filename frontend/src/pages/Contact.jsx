import { useState } from "react";
import { MapPin, Phone, MessageCircle, Clock, Send } from "lucide-react";
import PageHero from "../components/common/PageHero";
import Reveal from "../components/common/Reveal";

const WHATSAPP_NUMBER = "919464416492";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["Near Paul Karyan Store, ATI Road,", "Ittan Wala Chowk, Ludhiana, Punjab"],
    href: "https://maps.google.com/?q=Kamal+Nursery+ATI+Road+Ludhiana",
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["94644-16492", "94786-46492"],
    href: "tel:9464416492",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    lines: ["Chat with us for quick enquiry"],
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  {
    icon: Clock,
    title: "Open Hours",
    lines: ["Mon – Sun", "7:00 AM – 8:00 PM"],
  },
];

const interests = [
  "Garden Arrangement",
  "Nursery Arrangement",
  "Plant Ground",
  "Plant & Flower",
  "Floage Plants",
  "Loan Grass",
  "Topiary Work",
  "silking claver topari",
  "flintwar",
  "Something else",
];

const inputClass =
  "w-full bg-[#f8faf5] border border-[#dfe9d6] rounded-xl px-4 py-2.5 text-sm text-[#203b27] placeholder:text-gray-400 focus:outline-none focus:border-[#477b3d] focus:ring-2 focus:ring-[#477b3d]/15 transition";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    interest: interests[0],
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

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
    <main>
      <PageHero
        tag="CONTACT US"
        title="Let’s Grow Something"
        highlight="Beautiful Together"
        description="Call, WhatsApp or visit Kamal Nursery for plants, flowers, lawn grass and garden services."
        image="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1600&q=85"
      />

      <section className="bg-[#f8faf5] pt-10 md:pt-14 pb-10 md:pb-14 px-5 md:px-10 lg:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-10 h-[2px] bg-[#6b9e43]" />
              <span className="uppercase tracking-[3px] text-[#6b9e43] text-xs font-bold">
                Get in Touch
              </span>
              <span className="w-10 h-[2px] bg-[#6b9e43]" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#203b27] leading-[1.2]">
              We’d Love to
              <span className="block text-[#6b9e43]">Hear From You</span>
            </h2>
            <p className="text-gray-600 text-base leading-7 mt-4">
              Reach out for plant enquiries, garden work, or any help choosing the right greenery for your space.
            </p>
          </div>

          <div className="grid lg:grid-cols-[2fr_3fr] gap-5 lg:gap-6">
            <Reveal from="left">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 h-full">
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
                      className="group flex items-start gap-4 bg-white rounded-2xl p-5 border border-[#e7f0df] hover:border-[#6b9e43]/40 hover:shadow-md transition-all duration-300"
                    >
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-[#e7f0df] text-[#477b3d] flex items-center justify-center group-hover:bg-[#477b3d] group-hover:text-white transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#203b27]">{title}</h3>
                        {lines.map((line) => (
                          <p key={line} className="text-gray-500 text-sm mt-1 leading-6">
                            {line}
                          </p>
                        ))}
                      </div>
                    </Wrapper>
                  );
                })}
              </div>
            </Reveal>

            <Reveal from="right" delay={120}>
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-[#e7f0df] shadow-sm h-full"
              >
                <h3 className="text-xl font-bold text-[#203b27]">Send an Enquiry</h3>
                <p className="text-gray-500 text-sm mt-1 mb-4">
                  Fill in your details and we’ll reply on WhatsApp.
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
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us what you're looking for..."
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
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="mt-8 bg-white rounded-3xl border border-[#e7f0df] overflow-hidden shadow-sm">
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#e7f0df]">
                <div>
                  <p className="uppercase tracking-[3px] text-[#6b9e43] text-xs font-bold mb-2">Find Us</p>
                  <h3 className="text-2xl font-bold text-[#203b27]">Visit Kamal Nursery</h3>
                  <p className="text-gray-500 text-sm mt-1">Near Paul Karyan Store, ATI Road, Ittan Wala Chowk, Ludhiana</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Kamal+Nursery+ATI+Road+Ludhiana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#477b3d] hover:bg-[#315e2c] text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
                >
                  <MapPin className="w-5 h-5" />
                  Open in Google Maps
                </a>
              </div>
              <div className="bg-[#e7f0df] h-[280px] sm:h-[340px]">
                <iframe
                  title="Kamal Nursery location"
                  src="https://www.google.com/maps?q=Kamal%20Nursery%20ATI%20Road%20Ittan%20Wala%20Chowk%20Ludhiana&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default Contact;
