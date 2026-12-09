import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Expand, X, ChevronLeft, ChevronRight } from "lucide-react";

import {
  nurseryGardenImg,
  succulentsImg,
  shadeNetNurseryImg,
  flowerBedsImg,
  ceramicPlantersImg,
} from "../../assets/images/gallery";

// First item is shown large
const photos = [
  { id: "nursery-garden", image: nurseryGardenImg, title: "Outdoor Nursery & Flower Beds" },
  { id: "succulents-corner", image: succulentsImg, title: "Succulent Collection" },
  { id: "shade-net-nursery", image: shadeNetNurseryImg, title: "Greenhouse & Foliage Plants" },
  { id: "flower-beds", image: flowerBedsImg, title: "Seasonal Flowering Plants" },
  { id: "ceramic-planters", image: ceramicPlantersImg, title: "Ceramic & Decorative Pots" },
];

const GallerySection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const isOpen = openIndex !== null;

  const showPrev = () =>
    setOpenIndex((i) => (i - 1 + photos.length) % photos.length);
  const showNext = () => setOpenIndex((i) => (i + 1) % photos.length);

  // Keyboard controls for the lightbox
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <section className="bg-white pt-10 md:pt-14 pb-10 md:pb-14 px-5 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-[2px] bg-[#6b9e43]" />
              <span className="uppercase tracking-[3px] text-[#6b9e43] text-xs font-bold">
                Our Gallery
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#203b27] leading-tight">
              A Glimpse of <span className="text-[#6b9e43]">Our Nursery</span>
            </h2>
          </div>

          <Link
            to="/gallery"
            className="group self-start md:self-auto inline-flex items-center gap-3 border-2 border-[#477b3d] text-[#477b3d] hover:bg-[#477b3d] hover:text-white px-6 py-2.5 rounded-full font-semibold transition-all duration-300"
          >
            View Full Gallery
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[160px] sm:auto-rows-[200px] lg:auto-rows-[220px] gap-4">
          {photos.map((photo, i) => (
            <button
              key={photo.id}
              onClick={() => setOpenIndex(i)}
              aria-label={`Open ${photo.title}`}
              className={`group relative rounded-3xl overflow-hidden text-left ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <img
                src={photo.image}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1d3a23]/85 via-[#1d3a23]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className={`text-white font-bold ${i === 0 ? "text-xl" : "text-sm sm:text-base"}`}>
                  {photo.title}
                </p>
                <span className="w-10 h-10 shrink-0 rounded-full bg-white text-[#315e2c] flex items-center justify-center">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setOpenIndex(null)}
        >
          <button
            onClick={() => setOpenIndex(null)}
            aria-label="Close"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white hover:text-[#1d3a23] text-white flex items-center justify-center transition"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photo"
            className="absolute left-3 md:left-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white hover:text-[#1d3a23] text-white flex items-center justify-center transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <figure className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[openIndex].image}
              alt={photos[openIndex].title}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
            <figcaption className="text-center text-white/90 mt-4 font-semibold">
              {photos[openIndex].title}
              <span className="text-white/50 font-normal ml-2">
                {openIndex + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
            className="absolute right-3 md:right-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white hover:text-[#1d3a23] text-white flex items-center justify-center transition"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
