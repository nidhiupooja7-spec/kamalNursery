import { Award, Sprout, Smile, Trees } from "lucide-react";
import Reveal from "../common/Reveal";

// TODO: replace these with Kamal Nursery's real numbers
const stats = [
  { icon: Award, value: "10+", label: "Years of Experience" },
  { icon: Sprout, value: "500+", label: "Plant Varieties" },
  { icon: Smile, value: "2000+", label: "Happy Customers" },
  { icon: Trees, value: "150+", label: "Gardens Designed" },
];

const StatsStrip = () => {
  return (
    <section
      className="stats-strip relative overflow-hidden bg-cover bg-center md:bg-fixed"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1600&q=80)",
      }}
    >
      <style>{`
        @keyframes statsSweep {
          from { transform: translateX(-100%); }
          to   { transform: translateX(300%); }
        }
        .stats-strip .stats-sweep {
          animation: statsSweep 6s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .stats-strip .stats-sweep { animation: none; display: none; }
        }
      `}</style>

      {/* Green overlay */}
      <div className="absolute inset-0 bg-[#1d3a23]/90" />

      {/* Continuous light sweep moving left to right */}
      <div className="stats-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#a8d878]/15 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-14 md:py-16 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14 items-center">
        {/* Left text */}
        <Reveal from="left">
          <div className="text-center lg:text-left">
            <p className="uppercase tracking-[3px] text-[#a8d878] text-xs font-bold mb-3">
              Kamal Nursery in Numbers
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              Making Ludhiana Greener,
              <span className="block text-[#a8d878]">One Plant at a Time</span>
            </h2>
          </div>
        </Reveal>

        {/* Stats: slide in from left, one after another */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <Reveal key={label} from="left" delay={i * 150}>
              <div
                className={`text-center px-3 ${
                  i !== 0 ? "md:border-l md:border-white/15" : ""
                } ${i % 2 === 1 ? "border-l border-white/15" : ""}`}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#a8d878]" />
                </div>
                <p className="text-3xl md:text-4xl font-bold text-white">{value}</p>
                <p className="text-white/70 text-sm mt-1">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsStrip;
