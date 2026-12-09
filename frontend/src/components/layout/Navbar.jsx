
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 w-full z-50">

      {/* Top Information Bar */}
      <div className="hidden md:block bg-[#173D2B] text-white">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between text-sm">
          <p>🌿 Bring Nature Closer to Your Home</p>
          <p>📍 ATI Road New janta nagar ETA Wala chowk near paul kirana store &nbsp; | &nbsp; ☎ 94644-16492</p>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-md border-b border-green-100">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="Kamal Nursery"
              className="w-44 md:w-56 h-14 object-contain"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-2 text-[15px] font-semibold transition-colors duration-300
                  ${
                    isActive(item.path)
                      ? "text-green-800"
                      : "text-gray-700 hover:text-green-700"
                  }`}
              >
                {item.name}

                {isActive(item.path) && (
                  <span className="absolute left-0 -bottom-1 w-full h-[3px] rounded-full bg-green-700" />
                )}
              </Link>
            ))}
          </div>

          {/* Call Button */}
          <div className="hidden lg:block">
            <a
              href="tel:9464416492"
              className="flex items-center gap-3 bg-[#173D2B] hover:bg-[#28583B] text-white px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span className="text-xl">☎</span>
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-green-50 text-green-900 text-2xl"
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-green-100 shadow-lg px-6 py-5">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg font-semibold transition-colors
                    ${
                      isActive(item.path)
                        ? "bg-green-50 text-green-800"
                        : "text-gray-700 hover:bg-green-50 hover:text-green-800"
                    }`}
                >
                  {item.name}
                </Link>
              ))}

              <a
                href="tel:9464416492"
                className="mt-3 text-center bg-[#173D2B] text-white py-3 rounded-full font-semibold"
              >
                ☎ Call Now
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
