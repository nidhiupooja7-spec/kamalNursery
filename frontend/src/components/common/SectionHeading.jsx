// Reusable heading for home page sections.
// align="center" (default) or "left"
const SectionHeading = ({ label, title, highlight, description, align = "center" }) => {
  const centered = align === "center";

  return (
    <div className={`mb-12 md:mb-14 ${centered ? "text-center max-w-2xl mx-auto" : "max-w-xl"}`}>
      {label && (
        <div className={`flex items-center gap-3 mb-4 ${centered ? "justify-center" : ""}`}>
          <span className="w-10 h-[2px] bg-[#6b9e43]" />
          <span className="uppercase tracking-[3px] text-[#6b9e43] text-xs font-bold">
            {label}
          </span>
          {centered && <span className="w-10 h-[2px] bg-[#6b9e43]" />}
        </div>
      )}

      <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#203b27] leading-[1.2]">
        {title}{" "}
        {highlight && <span className="text-[#6b9e43]">{highlight}</span>}
      </h2>

      {description && (
        <p className="text-gray-600 text-base leading-7 mt-4">{description}</p>
      )}
    </div>
  );
};

export default SectionHeading;
