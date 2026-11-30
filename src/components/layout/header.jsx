import { contactDetails } from "../../config/contact";
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import LogoMinimal from "../../assets/logo-minimal";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Residences", to: "/residence/" },
  { label: "Amenities", to: "/amenities/" },
  { label: "Floor plans", to: "/layouts/" },
];

function MobileNavigation() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button className="menu-toggle" aria-label="Open navigation" aria-expanded={open}>
          <Menu size={24} aria-hidden="true" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="menu-overlay" />
        <Dialog.Content className="mobile-menu" aria-describedby={undefined}>
          <div className="mobile-menu-heading">
            <Dialog.Title>Explore Aloha</Dialog.Title>
            <Dialog.Close className="menu-toggle" aria-label="Close navigation">
              <X size={24} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile navigation">
            {[...navigation, { label: "Contact", to: "/contact/" }].map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mobile-menu-contact">
            <p>Jawalakhel, Lalitpur, Nepal</p>
            <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
            <Link to="/privacy-policy/" onClick={() => setOpen(false)}>Privacy policy</Link>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link to="/" className="brand-link" aria-label="Aloha Residence home">
          <LogoMinimal />
        </Link>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"}>{item.label}</NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <Link to="/contact/" className="site-button header-enquiry">Enquire</Link>
          <MobileNavigation key={pathname} />
        </div>
      </div>
    </header>
  );
}
