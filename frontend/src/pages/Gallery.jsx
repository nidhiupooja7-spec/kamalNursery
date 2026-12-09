import { useState, useEffect } from "react";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import CtaBanner from "../components/common/CtaBanner";
import Reveal from "../components/common/Reveal";

const img = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const categories = [
  "All",
  "Nursery photographs",
  "Garden designs",
  "Flower arrangements",
  "Landscaping projects",
];

const photos = [
  { id: "photo-1416879595882-3373a0480b5b", title: "Healthy Nursery Plants", category: "Nursery photographs" },
  { id: "photo-1593482892290-f54927ae1bb6", title: "Nursery Plant Collection", category: "Nursery photographs" },
  { id: "photo-1466692476868-aef1dfb1e735", title: "Seedlings Ready to Grow", category: "Nursery photographs" },
  { id: "photo-1585320806297-9794b3e4eeae", title: "Garden Design Work", category: "Garden designs" },
  { id: "photo-1598902108854-10e335adac99", title: "Beautiful Garden Layout", category: "Garden designs" },
  { id: "photo-1604762524889-3e2fcc145683", title: "Green Garden Corner", category: "Garden designs" },
  { id: "photo-1490750967868-88aa4486c946", title: "Fresh Flower Arrangement", category: "Flower arrangements" },
  { id: "photo-1487530811176-3780de880c2d", title: "Seasonal Flowers", category: "Flower arrangements" },
  { id: "photo-1496062031456-07b8f162a322", title: "Rose Arrangement", category: "Flower arrangements" },
  { id: "photo-1558904541-efa843a96f01", title: "Fresh Lawn Project", category: "Landscaping projects" },
  { id: "photo-1584479898061-15742e14f50d", title: "Landscaping Project", category: "Landscaping projects" },
  { id: "photo-1455659817273-f96807779a8a", title: "Landscaped Green Space", category: "Landscaping projects" },
];

const Gallery = () => {
  const [active, setActive] = useState("All");
  const [openIndex, setOpenIndex] = useState(null);

  const filtered =
    active === "All"
      ? photos
      : photos.filter((photo) => photo.category === active);

  const isOpen = openIndex !== null;

  const showPrev = () =>
    setOpenIndex((i) => (i - 1 + filtered.length) % filtered.length);
  const showNext = () => setOpenIndex((i) => (i + 1) % filtered.length);

  const changeCategory = (cat) => {
    setActive(cat);
    setOpenIndex(null);
  };

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowLeft")
        setOpenIndex((i) => (i - 1 + filtered.length) % filtered.length);
      if (e.key === "ArrowRight")
        setOpenIndex((i) => (i + 1) % filtered.length);
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, filtered.length]);

  return (
    <main>
      <PageHero
        tag="OUR GALLERY"
        title="A Glimpse of Our"
        highlight="Green Work"
        description="Browse our nursery photographs, garden designs, flower arrangements and landscaping projects."
        image="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1600&q=85"
      />

      <section className="bg-[#f8faf5] pt-10 md:pt-14 pb-10 md:pb-14 px-5 md:px-10 lg:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              label="Our Gallery"
              title="Moments from"
              highlight="Kamal Nursery"
              description="A look at the plants, flowers and gardens we create for our customers."
            />
          </Reveal>

          <div className="flex flex-wrap justify-center gap-3 -mt-7 md:-mt-9 mb-10">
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

          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[160px] sm:auto-rows-[200px] lg:auto-rows-[220px] gap-4">
            {filtered.map((photo, i) => (
              <button
                key={`${active}-${photo.id}`}
                onClick={() => setOpenIndex(i)}
                aria-label={`Open ${photo.title}`}
                className={`group relative rounded-3xl overflow-hidden text-left shadow-sm hover:shadow-xl transition-shadow duration-300 ${
                  i === 0 ? "col-span-2 row-span-2" : ""
                }`}
              >
                <img
                  src={img(photo.id, i === 0 ? 1100 : 600)}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1d3a23]/85 via-[#1d3a23]/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                    {photo.category}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                  <div>
                    <p className={`text-white font-bold ${i === 0 ? "text-xl sm:text-2xl" : "text-sm sm:text-base"}`}>
                      {photo.title}
                    </p>
                    <p className="text-white/70 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Tap to view full image
                    </p>
                  </div>
                  <span className="w-10 h-10 shrink-0 rounded-full bg-[#a8d878] text-[#173D2B] flex items-center justify-center shadow-lg translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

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
              src={img(filtered[openIndex].id, 1600)}
              alt={filtered[openIndex].title}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
            <figcaption className="text-center text-white/90 mt-4 font-semibold">
              {filtered[openIndex].title}
              <span className="text-white/50 font-normal ml-2">
                {openIndex + 1} / {filtered.length}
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

      <CtaBanner
        title="Want Your Garden to Look"
        highlight="Like These Photos?"
        description="Contact Kamal Nursery for garden designs, flower arrangements and complete landscaping work."
      />
    </main>
  );
};

export default Gallery;
