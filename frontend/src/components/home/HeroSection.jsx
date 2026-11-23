
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2bNo5k9xkYkFhygpQCQ0CnyliA2AtdcFs-0Fxx1S7INhlok71FKDyabA&s=10",
    tag: "WELCOME TO KAMAL NURSERY",
    title: "Bring Nature Closer",
    highlight: "To Your Home",
    description:
      "Discover beautiful plants, fresh flowers and everything you need to create your dream garden.",
    button: "Explore Our Plants",
    link: "/services",
  },
  {
    image:
      "https://png.pngtree.com/thumb_back/fh260/background/20240108/pngtree-textured-tray-of-nursery-plants-image_13814068.png",
    tag: "MAKE YOUR SPACE GREEN",
    title: "Create Your Own",
    highlight: "Green Paradise",
    description:
      "From indoor plants to outdoor greenery, find the perfect plants for every corner of your home.",
    button: "Explore Services",
    link: "/services",
  },
  {
    image:
      "https://d19r6u3d126ojb.cloudfront.net/flower_farm_uae_368cfc669d.webp",
    tag: "BEAUTY OF NATURAL GARDENS",
    title: "Beautiful Gardens",
    highlight: "Start Right Here",
    description:
      "Professional garden arrangements, lawn grass and topiary work to make your surroundings beautiful.",
    button: "Contact Us",
    link: "/contact",
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[current];

  return (
    <section className="relative w-full h-[480px] md:h-[460px] lg:h-[500px] overflow-hidden bg-green-950">

      {/* Hero animations */}
      <style>{`
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroFadeDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroSlideIn {
          from { opacity: 0; transform: translateX(-40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes heroKenBurns {
          from { transform: scale(1); }
          to   { transform: scale(1.12); }
        }
        @keyframes heroPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.7); }
          50%      { box-shadow: 0 0 0 8px rgba(74, 222, 128, 0); }
        }
        .hero-fade-down { animation: heroFadeDown 0.7s ease-out both; }
        .hero-fade-up { animation: heroFadeUp 0.8s ease-out both; }
        .hero-slide-in { animation: heroSlideIn 0.8s ease-out both; }
        .hero-ken-burns { animation: heroKenBurns 6s ease-out forwards; }
        .hero-pulse { animation: heroPulse 2s ease-in-out infinite; }
        .hero-delay-1 { animation-delay: 0.15s; }
        .hero-delay-2 { animation-delay: 0.3s; }
        .hero-delay-3 { animation-delay: 0.45s; }
        .hero-delay-4 { animation-delay: 0.6s; }
        @media (prefers-reduced-motion: reduce) {
          .hero-fade-down, .hero-fade-up, .hero-slide-in,
          .hero-ken-burns, .hero-pulse { animation: none !important; }
        }
      `}</style>

      {/* Background Slider */}
      {slides.map((item, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={item.image}
            alt="Beautiful Kamal Nursery garden"
            className={`w-full h-full object-cover object-center origin-center ${
              current === index ? "hero-ken-burns" : ""
            }`}
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-6 md:px-14 lg:px-20 flex items-center pt-16 md:pt-20">

        <div key={current} className="max-w-2xl text-white py-6">

          {/* Tag */}
          <div className="hero-fade-down inline-flex items-center gap-2 bg-white/15 border border-white/30 backdrop-blur-md rounded-full px-4 py-2 mb-5">
            <span className="hero-pulse w-2 h-2 rounded-full bg-green-400"></span>
            <span className="text-xs tracking-[2px] font-semibold">
              {slide.tag}
            </span>
          </div>

          {/* Heading */}
          <h1
            className="hero-fade-up hero-delay-1 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-5"
          >
            {slide.title}
            <span className="block text-[#a8d878]">
              {slide.highlight}
            </span>
          </h1>

          {/* Description */}
          <p className="hero-fade-up hero-delay-2 text-gray-200 text-sm md:text-lg leading-7 max-w-xl mb-7">
            {slide.description}
          </p>

          {/* Buttons */}
          <div className="hero-fade-up hero-delay-3 flex flex-wrap gap-4">

            <Link
              to={slide.link}
              className="bg-green-700 hover:bg-green-600 hover:scale-105 px-7 py-3.5 rounded-full font-semibold transition-all duration-300 flex items-center gap-3"
            >
              {slide.button}
              <span>→</span>
            </Link>

            <a
              href="tel:9464416492"
              className="border border-white hover:bg-white hover:text-green-900 hover:scale-105 px-7 py-3.5 rounded-full font-semibold transition-all duration-300"
            >
              ☎ Call Now
            </a>

          </div>

          {/* Slider Dots */}
          <div className="flex items-center gap-4 mt-9">

            <span className="text-sm font-semibold">
              0{current + 1}
            </span>

            <div className="flex items-center gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    current === index
                      ? "w-10 bg-green-400"
                      : "w-5 bg-white/50"
                  }`}
                />
              ))}
            </div>

            <span className="text-white/60 text-sm">
              0{slides.length}
            </span>

          </div>
        </div>
      </div>

      {/* Previous Button */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 md:left-7 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 hover:bg-white hover:text-green-900 text-white backdrop-blur-md transition-all text-2xl"
      >
        ‹
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 md:right-7 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white/20 hover:bg-white hover:text-green-900 text-white backdrop-blur-md transition-all text-2xl"
      >
        ›
      </button>

    </section>
  );
};

export default HeroSection;
