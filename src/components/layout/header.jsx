import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp, Menu } from "lucide-react";
import LogoMinimal from "../../assets/logo-minimal";
import { layoutConfig } from "../../config/layoutConfig";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleButtonRef = useRef(null);

  const menuItems = [
    { label: "HOME", href: "/" },
    { label: "RESIDENCES", href: "/residence" },
    { label: "AMENITIES", href: "/amenities" },
    { label: "LAYOUTS", href: "/layouts" },
    { label: "CONTACT", href: "/contact" },
  ];

  const footerLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms-and-conditions" },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !toggleButtonRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  const navVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.3, ease: "easeIn" },
    },
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F5F5F1] w-full">
      <div
        className={`relative flex justify-between items-center ${layoutConfig.padding.md} py-6 w-full`}
      >
        <button
          ref={toggleButtonRef}
          className="absolute cursor-pointer left-8 flex flex-col gap-1.5"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <ChevronUp className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>

        <div className="flex-1 flex justify-center">
          <a
            href="/"
            className="flex items-center justify-center"
            title="Aloha Residence - Home"
          >
            <LogoMinimal />
          </a>
        </div>

        <div className="absolute right-6 md:right-8">
          <Link
            to="/contact"
            className="text-sm text-gray-600 tracking-widest hover:text-gray-900 transition-colors"
            title="Contact Aloha Residence"
          >
            Contact
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              style={{ top: "5rem" }}
            />
            <motion.nav
              ref={menuRef}
              className={`absolute top-full left-0 right-0 bg-white border-b border-gray-200 z-40 w-full`}
              variants={navVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div
                className={`flex flex-col lg:flex-row gap-8 lg:gap-20 ${layoutConfig.padding.lg} py-8`}
              >
                {/* Left Half: Menu Items and Footer Links */}
                <div className="w-full lg:w-1/2 flex flex-col md:flex-row gap-8 lg:gap-20">
                  <div className="flex-1 max-w-fit">
                    <ul className="space-y-3">
                      {menuItems.map((item) => (
                        <li className="py-2" key={item.label}>
                          <Link
                            to={item.href}
                            className="text-xs py-2 h-full w-full font-display  text-gray-800 tracking-wider hover:text-green-800  transition-colors "
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <ul className="space-y-4 mt-1">
                      {footerLinks.map((item) => (
                        <li key={item.label}>
                          <Link
                            to={item.href}
                            className="text-xs font-display text-gray-600 tracking-widest hover:text-gray-900 font-light transition-colors "
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Half: Image Section */}
                <div className="w-full lg:w-1/2">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="w-full h-auto"
                  >
                    <img
                      title="menu showcase"
                      src="/menu.jpeg"
                      alt="Menu showcase"
                      className="w-full h-62.5  object-cover "
                    />
                  </motion.div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
