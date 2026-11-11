import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import PlantCard from "../common/PlantCard";

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

const categories = ["All", "Indoor", "Flowering", "Succulents"];

const plants = [
  {
    name: "Snake Plant",
    category: "Indoor",
    tag: "Air Purifier",
    light: "Low light",
    water: "Weekly",
    image: img("photo-1593482892290-f54927ae1bb6"),
  },
  {
    name: "Monstera",
    category: "Indoor",
    tag: "Best Seller",
    light: "Indirect",
    water: "Weekly",
    image: img("photo-1614594975525-e45190c55d0b"),
  },
  {
    name: "Money Plant",
    category: "Indoor",
    tag: "Lucky Plant",
    light: "Indirect",
    water: "2x a week",
    image: img("photo-1600411833196-7c1f6b1a8b90"),
  },
  {
    name: "Red Rose",
    category: "Flowering",
    tag: "Best Seller",
    light: "Full sun",
    water: "Daily",
    image: img("photo-1496062031456-07b8f162a322"),
  },
  {
    name: "Anthurium",
    category: "Flowering",
    light: "Indirect",
    water: "Weekly",
    image: img("photo-1567748157439-651aca2ff064"),
  },
  {
    name: "Aloe Vera",
    category: "Succulents",
    tag: "Low Care",
    light: "Bright",
    water: "2 weeks",
    image: img("photo-1596547609652-9cf5d8d76921"),
  },
  {
    name: "Zebra Haworthia",
    category: "Succulents",
    light: "Bright",
    water: "2 weeks",
    image: img("photo-1509423350716-97f9360b4e09"),
  },
  {
    name: "Sunflower",
    category: "Flowering",
    tag: "Seasonal",
    light: "Full sun",
    water: "Daily",
    image: img("photo-1597848212624-a19eb35e2651"),
  },
  {
    name: "Spider Plant",
    category: "Indoor",
    tag: "Air Purifier",
    light: "Indirect",
    water: "Weekly",
    image: img("photo-1572688484438-313a6e50c333"),
  },
  {
    name: "Cactus",
    category: "Succulents",
    tag: "Low Care",
    light: "Full sun",
    water: "Monthly",
    image: img("photo-1459411552884-841db9b3cc2a"),
  },
];

const FeaturedPlants = () => {
  const [active, setActive] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filteredPlants =
    active === "All"
      ? plants
      : plants.filter((plant) => plant.category === active);

  // 1 row (4 plants) by default, max 2 rows (8 plants) after "View More"
  const visiblePlants = filteredPlants.slice(0, showAll ? 8 : 4);
  const hasMore = filteredPlants.length > 4;

  const changeCategory = (cat) => {
    setActive(cat);
    setShowAll(false);
  };

  return (
    <section className="bg-[#f8faf5] pt-10 md:pt-14 pb-10 md:pb-14 px-5 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Featured Plants"
          title="Our Most Loved"
          highlight="Green Friends"
          description="Handpicked, healthy plants that are perfect for homes, offices and gardens. Ask us on WhatsApp for availability."
        />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 -mt-8 md:-mt-10 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => changeCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === cat
                  ? "bg-[#477b3d] text-white shadow-md"
                  : "bg-white text-[#315e2c] border border-[#dfe9d6] hover:border-[#477b3d]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Plants grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visiblePlants.map((plant) => (
            <PlantCard key={plant.name} {...plant} />
          ))}
        </div>

        {/* View More / Show Less */}
        {hasMore && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-3 bg-[#477b3d] hover:bg-[#315e2c] text-white px-7 py-3.5 rounded-full font-semibold transition-all duration-300 shadow-md"
            >
              {showAll ? "Show Less" : "View More Plants"}
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-300 ${
                  showAll ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedPlants;
