import { Link } from "react-router-dom";
import { MapPin, Phone, MessageCircle, Clock, ChevronRight, Leaf } from "lucide-react";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const FooterHeading = ({ children }) => (
  <h3 className="text-white font-bold text-base mb-4 relative pb-2">
    {children}
    <span className="absolute left-0 bottom-0 w-10 h-[2px] bg-[#a8d878]" />
  </h3>
);

const year = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="relative bg-[#173D2B] text-white/70 overflow-hidden px-5 md:px-10 lg:px-16">
      {/* Decorative leaves */}
      <Leaf className="pointer-events-none absolute -top-8 -right-8 w-48 h-48 text-white/[0.03] rotate-45" />
      <Leaf className="pointer-events-none absolute bottom-10 -left-10 w-40 h-40 text-white/[0.03] -rotate-12" />

      <div className="relative max-w-7xl mx-auto pt-8 md:pt-10 pb-5">
        <div className="grid md:grid-cols-[1.5fr_1fr_1.2fr] gap-8 lg:gap-12">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-block bg-white rounded-xl px-3 py-1.5 mb-3">
              <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Kamal Nursery" className="h-10 w-auto object-contain" />
            </Link>
            <p className="text-sm leading-6 max-w-xs">
              Healthy plants, fresh flowers, lawn grass and
              complete garden solutions in Ludhiana.
            </p>
            <a
              href="https://wa.me/919464416492"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-[#a8d878] hover:bg-white text-[#173D2B] px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm hover:text-[#a8d878] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 text-[#a8d878] group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <FooterHeading>Get in Touch</FooterHeading>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://maps.google.com/?q=Kamal+Nursery+ATI+Road+Ludhiana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-[#a8d878] transition-colors"
                >
                  <MapPin className="w-5 h-5 text-[#a8d878] shrink-0 mt-0.5" />
                 ATI Road New janta nagar ETA Wala chowk near paul kirana store
                </a>
              </li>
              <li>
                <a
                  href="tel:9464416492"
                  className="flex items-start gap-3 hover:text-[#a8d878] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#a8d878] shrink-0 mt-0.5" />
                  94644-16492
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#a8d878] shrink-0 mt-0.5" />
                {/* TODO: replace with the nursery's real timings (also in ContactSection) */}
                <span>
                  Mon – Sun
                  <br />
                  7:00 AM – 8:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
          <p>© {year} Kamal Nursery. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Growing green in Ludhiana
            <Leaf className="w-4 h-4 text-[#a8d878]" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
