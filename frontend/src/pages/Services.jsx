import { useState, useEffect } from "react";
import {
  Trees,
  Sprout,
  Flower2,
  Leaf,
  Fence,
  Scissors,
  Shovel,
  LayoutGrid,
  X,
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import ServiceCard from "../components/common/ServiceCard";
import Reveal from "../components/common/Reveal";
import CtaBanner from "../components/common/CtaBanner";
import { servicesData } from "../data/servicesData";

const serviceIcons = [
  Trees,
  Sprout,
  Shovel,
  Flower2,
  Leaf,
  Fence,
  Scissors,
  LayoutGrid,
  Flower2,
];

const steps = [
  {
    icon: MessageCircle,
    title: "Share Your Need",
    text: "Tell us what you are looking for — plants, lawn, garden work or topiary.",
  },
  {
    icon: Sprout,
    title: "Get the Right Suggestion",
    text: "We guide you with the best options for your space and budget.",
  },
  {
    icon: CheckCircle2,
    title: "We Make It Green",
    text: "Our team delivers healthy plants and neat garden work you can trust.",
  },
];

const Services = () => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const whatsappLink = (title) =>
    `https://wa.me/919464416492?text=${encodeURIComponent(
      `Hi Kamal Nursery, I am interested in ${title}. Please share more details.`
    )}`;

  return (
    <main>
      <PageHero
        tag="OUR SERVICES"
        title="Everything Your Garden"
        highlight="Needs"
        description="From garden arrangements to lawn grass and topiary work, we provide complete plant and landscaping services in Ludhiana."
        image="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1600&q=85"
      />

      <section className="bg-[#f8faf5] pt-10 md:pt-14 pb-10 md:pb-14 px-5 md:px-10 lg:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              label="Our Services"
              title="What We"
              highlight="Offer"
              description="We take care of every part of your green space, from the first plant to the final garden finish."
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {servicesData.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <Reveal key={service.title} from="down" delay={(index % 3) * 120}>
                  <div className="relative h-full">
                    <span className="absolute -top-3 -right-2 z-10 w-9 h-9 rounded-full bg-[#173D2B] text-[#a8d878] text-xs font-bold flex items-center justify-center shadow-md border-2 border-[#f8faf5]">
                      0{index + 1}
                    </span>
                    <ServiceCard
                      {...service}
                      icon={Icon}
                      actionLabel="View Details"
                      onAction={() => setSelected({ ...service, icon: Icon, index })}
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16 px-5 md:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="w-10 h-[2px] bg-[#6b9e43]" />
                <span className="uppercase tracking-[3px] text-[#6b9e43] text-xs font-bold">
                  How It Works
                </span>
                <span className="w-10 h-[2px] bg-[#6b9e43]" />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#203b27] leading-[1.2]">
                Simple Steps to a
                <span className="text-[#6b9e43]"> Greener Space</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} from="down" delay={index * 150}>
                <div className="relative bg-[#f8faf5] rounded-3xl p-7 border border-[#e7f0df] h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-[#477b3d] text-white flex items-center justify-center shadow-md">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-4xl font-bold text-[#dfe9d6]">0{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#203b27] mb-2">{title}</h3>
                  <p className="text-gray-600 text-sm leading-7">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need Help Choosing the Right"
        highlight="Garden Service?"
        description="Tell us what you have in mind and we will guide you with the best plants, layout and care."
      />

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#e7f0df]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2">
              <div className="relative min-h-[260px] md:min-h-full">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#173D2B]/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="inline-flex items-center gap-2 bg-white/15 border border-white/30 backdrop-blur-md rounded-full px-4 py-2 text-white text-xs font-semibold tracking-[2px] uppercase">
                    <span className="w-2 h-2 rounded-full bg-[#a8d878]" />
                    Kamal Nursery Service
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#477b3d] text-white flex items-center justify-center shadow-md shrink-0">
                      <selected.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-[#6b9e43] text-xs font-bold tracking-[2px] uppercase mb-1">
                        Service 0{selected.index + 1}
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-bold text-[#203b27] leading-tight">
                        {selected.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    aria-label="Close"
                    className="w-10 h-10 rounded-full bg-[#f8faf5] border border-[#dfe9d6] text-[#203b27] hover:bg-[#477b3d] hover:text-white flex items-center justify-center transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-gray-600 text-base leading-8 mb-6">
                  {selected.text} At Kamal Nursery, we provide this service with proper care, quality plants and local experience so your space looks fresh, green and well maintained.
                </p>

                <div className="bg-[#f8faf5] rounded-2xl p-4 border border-[#e7f0df] mb-6">
                  <p className="text-sm font-semibold text-[#254b2d] mb-2">What you get</p>
                  <ul className="space-y-2">
                    {["Quality plants & materials", "Helpful local guidance", "Neat and reliable service"].map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-[#6b9e43] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappLink(selected.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#477b3d] hover:bg-[#315e2c] text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Enquire on WhatsApp
                  </a>
                  <a
                    href="tel:9464416492"
                    className="inline-flex items-center gap-2 border border-[#dfe9d6] hover:border-[#477b3d] text-[#254b2d] px-6 py-3 rounded-full font-semibold transition-all duration-300"
                  >
                    <Phone className="w-5 h-5" />
                    Call Now
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-[#477b3d] font-semibold px-2 py-3 hover:text-[#315e2c] transition"
                  >
                    Contact Page
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Services;
