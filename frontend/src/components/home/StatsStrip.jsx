import { Award, Sprout, Smile, Trees } from "lucide-react";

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
      className="relative bg-cover bg-center md:bg-fixed"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1600&q=80)",
      }}
    >
      {/* Green overlay */}
      <div className="absolute inset-0 bg-[#1d3a23]/90" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-14 md:py-16 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14 items-center">
        {/* Left text */}
        <div className="text-center lg:text-left">
          <p className="uppercase tracking-[3px] text-[#a8d878] text-xs font-bold mb-3">
            Kamal Nursery in Numbers
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
            Making Ludhiana Greener,
            <span className="block text-[#a8d878]">One Plant at a Time</span>
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <div
              key={label}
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsStrip;
