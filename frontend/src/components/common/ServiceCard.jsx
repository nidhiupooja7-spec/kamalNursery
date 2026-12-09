import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const ServiceCard = ({
  icon: Icon,
  title,
  text,
  image,
  link = "/services",
  actionLabel = "Learn More",
  onAction,
}) => {
  const isExternal = typeof link === "string" && /^https?:\/\//.test(link);

  const ActionInner = (
    <>
      {actionLabel}
      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
    </>
  );

  const actionClass =
    "group/btn inline-flex items-center gap-2 text-[#477b3d] font-semibold text-sm hover:text-[#6b9e43] transition";

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-[#e7f0df] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowRight className="w-5 h-5" />
        </div>
      </div>

      {/* Content */}
      <div className="relative px-6 pb-6 pt-10 flex flex-col flex-1">
        {/* Icon badge overlapping the image */}
        <div className="absolute -top-7 left-6 w-14 h-14 rounded-2xl bg-[#477b3d] text-white flex items-center justify-center shadow-lg border-4 border-white group-hover:bg-[#6b9e43] transition-colors duration-300">
          <Icon className="w-6 h-6" />
        </div>

        <h3 className="text-xl font-bold text-[#203b27] mb-2">{title}</h3>
        <p className="text-gray-500 text-sm leading-6 mb-5 flex-1">{text}</p>

        {onAction ? (
          <button type="button" onClick={onAction} className={actionClass}>
            {ActionInner}
          </button>
        ) : isExternal ? (
          <a href={link} target="_blank" rel="noopener noreferrer" className={actionClass}>
            {ActionInner}
          </a>
        ) : (
          <Link to={link} className={actionClass}>
            {ActionInner}
          </Link>
        )}
      </div>
    </div>
  );
};

export default ServiceCard;

