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
    { label: "BUILDING", href: "/building" },
    { label: "COMMUNITY", href: "/community" },
  ];

  const footerLinks = [{ label: "Contact", href: "/contact" }];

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
    <header className="sticky top-0 z-50 bg-[#F5F5F1]">
      <div
        className={`relative flex justify-between items-center ${layoutConfig.padding.md} py-6`}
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
          <a href="/" className="flex items-center justify-center">
            <LogoMinimal />
          </a>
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

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.nav
              ref={menuRef}
              className={`fixed top-20 left-0 right-0 bg-white border-b border-gray-200 z-50`}
              variants={navVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className={`flex gap-16 ${layoutConfig.padding.lg} py-8`}>
                <div className="flex-1">
                  <ul className="space-y-6">
                    {menuItems.map((item) => (
                      <li key={item.label}>
                        <Link
                          to={item.href}
                          className="text-xs font-display  text-gray-800 tracking-wider hover:text-green-800  transition-colors "
                          onClick={() => setIsMenuOpen(false)}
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
                          className="text-xs font-display text-gray-600 tracking-widest hover:text-gray-900 transition-colors "
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
