import { Sun, Droplets, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "919464416492";

const PlantCard = ({ name, category, image, tag, light, water }) => {
  const enquiryLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Kamal Nursery, I am interested in the ${name}. Is it available?`
  )}`;

  return (
    <div className="group bg-white rounded-3xl p-3 border border-[#e7f0df] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-60 rounded-2xl overflow-hidden bg-[#eef4e8]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {tag && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-[#315e2c] text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
            {tag}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="px-2 pt-4 pb-1 flex flex-col flex-1">
        <p className="text-[#6b9e43] text-xs font-bold uppercase tracking-[2px]">
          {category}
        </p>
        <h3 className="text-lg font-bold text-[#203b27] mt-1">{name}</h3>

        {/* Care info */}
        <div className="flex items-center gap-4 text-gray-500 text-xs mt-3 mb-4">
          <span className="flex items-center gap-1.5">
            <Sun className="w-4 h-4 text-amber-500" />
            {light}
          </span>
          <span className="flex items-center gap-1.5">
            <Droplets className="w-4 h-4 text-sky-500" />
            {water}
          </span>
        </div>

        <a
          href={enquiryLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex items-center justify-center gap-2 w-full bg-[#e7f0df] text-[#315e2c] group-hover:bg-[#477b3d] group-hover:text-white py-3 rounded-full font-semibold text-sm transition-colors duration-300"
        >
          <MessageCircle className="w-4 h-4" />
          Enquire on WhatsApp
        </a>
      </div>
    </div>
  );
};

export default PlantCard;
