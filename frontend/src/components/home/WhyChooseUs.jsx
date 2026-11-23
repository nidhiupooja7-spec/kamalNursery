import {
  ShieldCheck,
  IndianRupee,
  HandHelping,
  LayoutGrid,
  Shovel,
  MapPin,
  MessageCircle,
  Phone,
  Leaf,
} from "lucide-react";
import Reveal from "../common/Reveal";

const leftReasons = [
  { icon: ShieldCheck, title: "Healthy Plants" },
  { icon: IndianRupee, title: "Affordable Prices" },
  { icon: HandHelping, title: "Expert Advice" },
];

const rightReasons = [
  { icon: LayoutGrid, title: "All Under One Roof" },
  { icon: Shovel, title: "Garden Setup" },
  { icon: MapPin, title: "Trusted Locally" },
];

// One reason card. `align` decides which edge faces the centre image on desktop.
const Reason = ({ icon: Icon, title, index, align }) => (
  <div
    className={`group relative flex items-center gap-4 w-full sm:w-80 lg:w-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-[#a8d878]/60 rounded-2xl p-4 transition-all duration-300 ${
      align === "left" ? "lg:flex-row-reverse lg:text-right" : ""
    }`}
  >
    <span className="absolute top-3 right-4 text-[10px] font-bold tracking-widest text-white/30">
      0{index + 1}
    </span>
    <div className="w-12 h-12 shrink-0 rounded-xl bg-[#a8d878] text-[#1d3a23] flex items-center justify-center shadow-md group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
      <Icon className="w-5 h-5" />
    </div>
    <h3 className="text-base font-bold text-white pr-6">{title}</h3>
  </div>
);

const WhyChooseUs = () => {
  return (
    <section className="relative bg-[#2f5d36] py-12 md:py-16 px-5 md:px-10 lg:px-16 overflow-hidden">
      {/* Soft glow + leaf decorations */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#6b9e43]/30 blur-3xl" />
      <Leaf className="pointer-events-none absolute -top-6 -left-6 w-40 h-40 text-white/[0.04] -rotate-12" />
      <Leaf className="pointer-events-none absolute -bottom-8 -right-8 w-52 h-52 text-white/[0.04] rotate-45" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-10 h-[2px] bg-[#a8d878]" />
            <span className="uppercase tracking-[3px] text-[#a8d878] text-xs font-bold">
              Why Choose Us
            </span>
            <span className="w-10 h-[2px] bg-[#a8d878]" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-[1.2]">
            Why Plant Lovers Trust
            <span className="text-[#a8d878]"> Kamal Nursery</span>
          </h2>
        </Reveal>

        {/* Reasons around the image */}
        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-10 lg:gap-12 items-center">
          {/* Left reasons: slide in from the left, one by one */}
          <div className="space-y-5 flex flex-col items-center lg:items-end order-2 lg:order-1">
            {leftReasons.map((r, i) => (
              <Reveal key={r.title} from="left" delay={i * 200} className="w-full sm:w-80 lg:w-full flex justify-center lg:justify-end">
                <Reason {...r} index={i} align="left" />
              </Reveal>
            ))}
          </div>

          {/* Center image */}
          <Reveal from="up" className="order-1 lg:order-2 flex justify-center">
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60">
              {/* Rotating dashed ring */}
              <div
                className="absolute -inset-4 rounded-full border-2 border-dashed border-[#a8d878]/40 animate-spin"
                style={{ animationDuration: "40s" }}
              />
              {/* Solid ring */}
              <div className="absolute inset-0 rounded-full p-2 bg-gradient-to-br from-[#a8d878] to-[#477b3d] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=85"
                  alt="Young seedlings growing at Kamal Nursery"
                  loading="lazy"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-full px-4 py-2 shadow-lg flex items-center gap-2 whitespace-nowrap">
                <Leaf className="w-4 h-4 text-[#477b3d]" />
                <span className="text-sm font-bold text-[#203b27]">
                  Grown with Love
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right reasons: slide in from the right, one by one */}
          <div className="space-y-5 flex flex-col items-center lg:items-start order-3">
            {rightReasons.map((r, i) => (
              <Reveal key={r.title} from="right" delay={i * 200} className="w-full sm:w-80 lg:w-full flex justify-center lg:justify-start">
                <Reason {...r} index={i} align="right" />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <Reveal delay={600} className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/919464416492?text=Hi%20Kamal%20Nursery%2C%20I%20need%20some%20plant%20advice."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#a8d878] hover:bg-white hover:scale-105 text-[#1d3a23] px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg"
          >
            <MessageCircle className="w-5 h-5" />
            Ask Us on WhatsApp
          </a>
          <a
            href="tel:9464416492"
            className="inline-flex items-center gap-3 border border-white/40 hover:bg-white hover:text-[#1d3a23] text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
          >
            <Phone className="w-5 h-5" />
            94644-16492
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default WhyChooseUs;
