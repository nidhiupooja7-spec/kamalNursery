import { useState } from "react";
import { Armchair, Trees, Flower2, Fence, Scissors, Shovel, ChevronDown } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import ServiceCard from "../common/ServiceCard";
import Reveal from "../common/Reveal";

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`;

const services = [
  {
    icon: Armchair,
    title: "Indoor Plants",
    text: "Air-purifying and decorative plants that bring freshness to your home and office.",
    image: img("photo-1545241047-6083a3684587"),
  },
  {
    icon: Trees,
    title: "Outdoor Plants",
    text: "Hardy shrubs, trees and climbers suited to the local weather for your garden.",
    image: img("photo-1598902108854-10e335adac99"),
  },
  {
    icon: Flower2,
    title: "Flowering Plants",
    text: "Seasonal and evergreen flowering plants to add colour to every corner.",
    image: img("photo-1490750967868-88aa4486c946"),
  },
  {
    icon: Fence,
    title: "Lawn Grass",
    text: "Fresh lawn grass supply and installation for a soft, green lawn.",
    image: img("photo-1558904541-efa843a96f01"),
  },
  {
    icon: Scissors,
    title: "Topiary & Landscaping",
    text: "Professional garden arrangement, hedges and topiary shaping by our team.",
    image: img("photo-1585320806297-9794b3e4eeae"),
  },
  {
    icon: Shovel,
    title: "Pots, Soil & Seeds",
    text: "Quality pots, potting mix, manure and seeds — everything your plants need.",
    image: img("photo-1416879595882-3373a0480b5b"),
  },
];

const ServicesSection = () => {
  const [showAll, setShowAll] = useState(false);

  // Show only one row (3 services) until "View More" is clicked
  const visibleServices = showAll ? services : services.slice(0, 3);

  return (
    <section className="bg-white pt-10 md:pt-14 pb-10 md:pb-14 px-5 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <SectionHeading
            label="Our Services"
            title="Everything Your Garden"
            highlight="Needs"
            description="From a single indoor plant to a complete garden makeover — we offer plants, supplies and expert services under one roof."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleServices.map((service, index) => (
            // Each card reveals as it scrolls into view; within a row they stagger slightly
            <Reveal key={service.title} from="down" delay={(index % 3) * 180}>
              <ServiceCard {...service} />
            </Reveal>
          ))}
        </div>

        {/* View More / Show Less */}
        {services.length > 3 && (
          <Reveal className="text-center mt-12">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-3 border-2 border-[#477b3d] text-[#477b3d] hover:bg-[#477b3d] hover:text-white hover:scale-105 px-7 py-3 rounded-full font-semibold transition-all duration-300"
            >
              {showAll ? "Show Less" : "View More Services"}
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-300 ${
                  showAll ? "rotate-180" : ""
                }`}
              />
            </button>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
