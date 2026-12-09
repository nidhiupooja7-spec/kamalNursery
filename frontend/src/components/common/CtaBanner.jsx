import { Link } from "react-router-dom";
import { ArrowRight, Phone, MessageCircle, Leaf } from "lucide-react";
import Reveal from "./Reveal";

// Closing CTA used on inner pages. Rendered as a deep-green card so it reads
// as its own block instead of merging into the dark footer.
const CtaBanner = ({
  title = "Ready to Make Your Space",
  highlight = "Green & Beautiful?",
  description = "Visit Kamal Nursery or call us today for healthy plants, garden services and expert guidance.",
}) => {
  return (
    <section className="bg-white px-5 md:px-10 lg:px-16 pt-12 md:pt-16 pb-14 md:pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-br from-[#2f5d36] via-[#254b2d] to-[#173D2B] px-6 sm:px-10 lg:px-14 py-10 md:py-14 shadow-xl ring-1 ring-black/5">
          {/* Decorations */}
          <Leaf className="pointer-events-none absolute -top-10 -right-8 w-56 h-56 text-white/[0.05] rotate-45" />
          <Leaf className="pointer-events-none absolute -bottom-12 -left-8 w-48 h-48 text-white/[0.05] -rotate-12" />
          <div className="pointer-events-none absolute -top-24 -left-20 w-72 h-72 rounded-full bg-[#a8d878]/10 blur-3xl" />

          <div className="relative grid lg:grid-cols-[1.4fr_1fr] items-center gap-8 lg:gap-12">
            {/* Text */}
            <Reveal from="left">
              <div className="text-center lg:text-left">
                <p className="uppercase tracking-[3px] text-[#a8d878] text-xs font-bold mb-3">
                  Kamal Nursery, Ludhiana
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.2]">
                  {title}
                  <span className="block text-[#a8d878]">{highlight}</span>
                </h2>
                <p className="text-white/70 text-sm md:text-base leading-7 mt-4 max-w-xl mx-auto lg:mx-0">
                  {description}
                </p>
              </div>
            </Reveal>

            {/* Actions */}
            <Reveal from="right" delay={150}>
              <div className="flex flex-col gap-3 w-full max-w-sm mx-auto lg:ml-auto lg:mr-0">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 bg-[#a8d878] hover:bg-white hover:scale-[1.02] text-[#173D2B] px-7 py-3.5 rounded-full font-semibold transition-all duration-300 shadow-lg"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <a
                  href="https://wa.me/919464416492?text=Hi%20Kamal%20Nursery%2C%20I%20would%20like%20to%20know%20more."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 border border-white/40 hover:bg-white hover:text-[#173D2B] text-white px-7 py-3.5 rounded-full font-semibold transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>

                <a
                  href="tel:9464416492"
                  className="inline-flex items-center justify-center gap-3 text-white/80 hover:text-[#a8d878] px-7 py-2 rounded-full font-semibold transition-colors duration-300"
                >
                  <Phone className="w-5 h-5" />
                  94644-16492
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
