import { Link } from "react-router-dom";
import { Sprout, Trees, Flower2, Leaf, Phone, ArrowRight } from "lucide-react";
import Reveal from "../common/Reveal";

const features = [
  { icon: Sprout, title: "Healthy Plants", text: "Nursery-grown & well cared" },
  { icon: Trees, title: "Garden Solutions", text: "Lawn, landscaping & topiary" },
  { icon: Flower2, title: "Fresh Flowers", text: "Seasonal colour for every space" },
  { icon: Leaf, title: "Expert Advice", text: "Help to keep plants thriving" },
];

const AboutSection = () => {
  return (
    <section className="bg-[#f8faf5] pt-10 md:pt-14 pb-10 md:pb-14 px-5 md:px-10 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* ---------- Left: Image Collage (slides in from left) ---------- */}
        <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[380px] sm:h-[480px] lg:h-[520px]">

          {/* Tall main image */}
          <Reveal from="left" className="row-span-2">
            <div className="h-full rounded-3xl overflow-hidden shadow-lg group">
              <img
                src="https://plantinthebox.com/cdn/shop/articles/AdobeStock_15384461.jpg?v=1692308306"
                alt="Plants growing inside Kamal Nursery"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </Reveal>

          {/* Experience tile */}
          <Reveal from="left" delay={200}>
            <div className="h-full rounded-3xl bg-[#254b2d] text-white p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden">
              <Leaf
                aria-hidden="true"
                className="absolute -right-4 -bottom-4 w-28 h-28 text-white/10 rotate-12"
              />
              <div className="w-11 h-11 rounded-full bg-[#a8d878]/20 flex items-center justify-center">
                <Sprout className="w-6 h-6 text-[#a8d878]" />
              </div>
              <div>
                {/* TODO: update with real number of years */}
                <p className="text-4xl sm:text-5xl font-bold text-[#a8d878] leading-none">
                  10+
                </p>
                <p className="text-sm sm:text-base text-white/85 mt-2">
                  Years of growing green in Ludhiana
                </p>
              </div>
            </div>
          </Reveal>

          {/* Second image */}
          <Reveal from="left" delay={400}>
            <div className="h-full rounded-3xl overflow-hidden shadow-lg group">
              <img
                src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=700&q=85"
                alt="Planting fresh seedlings"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </Reveal>
        </div>

        {/* ---------- Right: Content (slides in from right) ---------- */}
        <div>
          {/* Section Label */}
          <Reveal from="right">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[2px] bg-[#6b9e43]" />
              <span className="uppercase tracking-[3px] text-[#6b9e43] text-xs font-bold">
                About Kamal Nursery
              </span>
            </div>
          </Reveal>

          {/* Heading */}
          <Reveal from="right" delay={150}>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#203b27] leading-[1.2] mb-5">
              Bringing Nature
              <span className="block text-[#6b9e43]">Closer to Your Life</span>
            </h2>
          </Reveal>

          {/* Description */}
          <Reveal from="right" delay={300}>
            <p className="text-gray-600 text-base leading-8 mb-8 max-w-xl">
              Welcome to Kamal Nursery, your destination for beautiful plants and
              greener surroundings. Whether you want indoor plants for your home,
              a beautiful garden or a complete outdoor makeover, we are here to
              bring your green dreams to life.
            </p>
          </Reveal>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-6 mb-9">
            {features.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} from="right" delay={400 + index * 120}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#e7f0df] text-[#477b3d] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#254b2d]">{title}</h3>
                    <p className="text-gray-500 text-sm mt-1">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="h-px bg-[#dfe9d6] mb-8" />

          {/* CTA */}
          <Reveal from="right" delay={900}>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 bg-[#477b3d] hover:bg-[#315e2c] hover:scale-105 text-white px-7 py-3.5 rounded-full font-semibold transition-all duration-300 shadow-md"
              >
                Discover More
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a href="tel:9464416492" className="group flex items-center gap-3">
                <span className="w-12 h-12 rounded-full bg-white shadow-sm border border-[#dfe9d6] flex items-center justify-center text-[#477b3d] group-hover:bg-[#477b3d] group-hover:text-white transition-all duration-300">
                  <Phone className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-xs text-gray-500">Call Us Anytime</span>
                  <span className="block text-[#203b27] font-bold group-hover:text-[#6b9e43] transition">
                    94644-16492
                  </span>
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
