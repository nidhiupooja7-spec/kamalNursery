import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";

// Shared inner-page hero. Same colours, type scale and buttons as the home hero,
// but tall enough that the fixed navbar never covers the content.
const PageHero = ({ tag, title, highlight, description, image, imageAlt }) => {
  return (
    <section className="relative w-full overflow-hidden bg-[#173D2B]">
      <img
        src={image}
        alt={imageAlt || title || "Kamal Nursery"}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Readability overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-32 pb-14 md:pb-16 min-h-[520px] sm:min-h-[560px] lg:min-h-[600px] flex items-center">
        <div className="max-w-2xl text-white">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/30 backdrop-blur-md rounded-full px-4 py-2 mb-5">
            <span className="w-2 h-2 rounded-full bg-[#a8d878]" />
            <span className="text-[11px] md:text-xs tracking-[2px] font-semibold uppercase">
              {tag}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.15] mb-5">
            {title}
            <span className="block text-[#a8d878]">{highlight}</span>
          </h1>

          {/* Description */}
          <p className="text-gray-200 text-sm md:text-lg leading-7 max-w-xl mb-8">
            {description}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="bg-[#477b3d] hover:bg-[#5b924c] hover:scale-105 px-7 py-3.5 rounded-full font-semibold transition-all duration-300 flex items-center gap-3 shadow-lg"
            >
              Enquire Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:9464416492"
              className="border border-white/70 hover:bg-white hover:text-[#173D2B] hover:scale-105 px-7 py-3.5 rounded-full font-semibold transition-all duration-300 flex items-center gap-3"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
