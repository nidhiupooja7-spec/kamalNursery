import { Leaf, Target, HeartHandshake, Sprout, Flower2, Trees, Fence } from "lucide-react";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/common/Reveal";
import CtaBanner from "../components/common/CtaBanner";

const values = [
  {
    icon: Sprout,
    title: "Healthy Plants",
    text: "We grow and supply plants that are well cared for and ready to thrive in your space.",
  },
  {
    icon: HeartHandshake,
    title: "Honest Guidance",
    text: "We help you choose the right plants and services based on your space and needs.",
  },
  {
    icon: Trees,
    title: "Complete Green Solutions",
    text: "From nursery plants to garden setup and lawn work, we handle it all with care.",
  },
];

const highlights = [
  { icon: Leaf, label: "Quality Plants" },
  { icon: Flower2, label: "Fresh Flowers" },
  { icon: Fence, label: "Lawn & Garden Work" },
  { icon: Target, label: "Trusted Local Service" },
];

const About = () => {
  return (
    <main>
      <PageHero
        tag="ABOUT KAMAL NURSERY"
        title="Growing Green Spaces"
        highlight="With Care"
        description="Kamal Nursery is your local destination for healthy plants, beautiful flowers and complete garden solutions in Ludhiana."
        image="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1600&q=85"
      />

      <section className="bg-[#f8faf5] pt-10 md:pt-14 pb-10 md:pb-14 px-5 md:px-10 lg:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[380px] sm:h-[480px] lg:h-[520px]">
            <Reveal from="left" className="row-span-2">
              <div className="h-full rounded-3xl overflow-hidden shadow-lg group">
                <img
                  src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=85"
                  alt="Plants at Kamal Nursery"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </Reveal>

            <Reveal from="left" delay={150}>
              <div className="h-full rounded-3xl bg-[#254b2d] text-white p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden">
                <Leaf
                  aria-hidden="true"
                  className="absolute -right-4 -bottom-4 w-28 h-28 text-white/10 rotate-12"
                />
                <div className="w-11 h-11 rounded-full bg-[#a8d878]/20 flex items-center justify-center">
                  <Sprout className="w-6 h-6 text-[#a8d878]" />
                </div>
                <div>
                  <p className="text-4xl sm:text-5xl font-bold text-[#a8d878] leading-none">10+</p>
                  <p className="text-sm sm:text-base text-white/85 mt-2">
                    Years of growing green in Ludhiana
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal from="left" delay={300}>
              <div className="h-full rounded-3xl overflow-hidden shadow-lg group">
                <img
                  src="https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=900&q=85"
                  alt="Fresh plants and flowers"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal from="right">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-[2px] bg-[#6b9e43]" />
                <span className="uppercase tracking-[3px] text-[#6b9e43] text-xs font-bold">
                  Who We Are
                </span>
              </div>
            </Reveal>

            <Reveal from="right" delay={120}>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#203b27] leading-[1.2] mb-5">
                A Nursery Built on
                <span className="block text-[#6b9e43]">Care & Trust</span>
              </h2>
            </Reveal>

            <Reveal from="right" delay={220}>
              <p className="text-gray-600 text-base leading-8 mb-5 max-w-xl">
                Welcome to Kamal Nursery, led by Ram Nath Yadav. We are passionate about bringing nature closer to your home and surroundings with healthy plants, fresh flowers and practical garden services.
              </p>
            </Reveal>

            <Reveal from="right" delay={300}>
              <p className="text-gray-600 text-base leading-8 mb-8 max-w-xl">
                Whether you need plants for your home, lawn grass for your outdoor space, or a complete garden arrangement, our team is here to help you create a greener and more beautiful place.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, label }, index) => (
                <Reveal key={label} from="right" delay={380 + index * 100}>
                  <div className="flex items-center gap-3 bg-white rounded-2xl p-4 border border-[#e7f0df] shadow-sm">
                    <div className="w-11 h-11 shrink-0 rounded-xl bg-[#e7f0df] text-[#477b3d] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-semibold text-[#254b2d]">{label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white pt-10 md:pt-14 pb-10 md:pb-14 px-5 md:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              label="Our Values"
              title="What Makes Us"
              highlight="Different"
              description="We believe every space deserves the beauty of nature, and we work with care to make that happen."
            />
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {values.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} from="down" delay={index * 150}>
                <div className="bg-[#f8faf5] rounded-3xl p-7 border border-[#e7f0df] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-[#477b3d] text-white flex items-center justify-center shadow-md mb-5">
                    <Icon className="w-7 h-7" />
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
        title="Let’s Bring More Green"
        highlight="Into Your Life"
        description="Visit Kamal Nursery in Ludhiana or get in touch for plants, flowers and garden services."
      />
    </main>
  );
};

export default About;
