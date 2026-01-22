import { useState } from "react";
import { Link } from "react-router-dom";
import LogoMinimal from "../../assets/logo-minimal";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: "RESIDENCES", href: "/" },
    { label: "AMENITIES", href: "/amenities" },
    { label: "BUILDING", href: "/building" },
    { label: "COMMUNITY", href: "/community" },
    { label: "VIRTUAL TOURS", href: "/tours" },
    { label: "RESTAURANT", href: "/restaurant" },
  ];

  const footerLinks = [
    { label: "Contact", href: "/contact" },
    { label: "Journal", href: "/journal" },
    { label: "Resident Login", href: "/login" },
    { label: "Apply Now", href: "/apply" },
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gray-100 border-b border-gray-200">
      <div className="relative flex justify-between items-center px-8 py-6">
        <button
          className="absolute cursor-pointer left-8 flex flex-col gap-1.5"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="w-6 h-0.5 bg-gray-800 transition-all"></span>
          <span className="w-6 h-0.5 bg-gray-800 transition-all"></span>
          <span className="w-6 h-0.5 bg-gray-800 transition-all"></span>
        </button>

        <div className="flex-1 flex justify-center">
          <Link to="/" className="flex items-center justify-center">
            <LogoMinimal />
          </Link>
        </div>

        <div className="absolute right-8">
          <Link
            to="/inquire"
            className="text-sm text-gray-600 tracking-widest hover:text-gray-900 transition-colors"
          >
            Inquire
          </Link>
        </div>
      </div>

      <nav
        className={`overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-screen" : "max-h-0"
        }`}
      >
        <div className="flex gap-16 px-8 py-8 bg-gray-100 border-b border-gray-200">
          <div className="flex-1">
            <ul className="space-y-6">
              {menuItems.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-sm text-gray-800 tracking-wider hover:text-gray-500 transition-colors font-mono"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1">
            <ul className="space-y-4">
              {footerLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-sm text-gray-600 tracking-widest hover:text-gray-900 transition-colors font-mono"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
