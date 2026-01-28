import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#f6f6f4] ">
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start text-center md:text-left">
          {/* Logo */}
          <div className="h-full flex justify-center items-center">
            <img
              title="Logo"
              src="./logo-classic.png"
              alt="Aloha Residence"
              className="w-26 md:w-32 mb-6"
            />
          </div>

          {/* Navigation */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold mb-5">Navigations</h3>
            <ul className="space-y-3 text-base text-gray-600">
              <li>
                <a
                  className="hover:text-accent-green transition-colors"
                  href="/"
                  title="Home - Aloha Residence"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  className="hover:text-accent-green transition-colors"
                  href="/residence"
                  title="Luxury Residences & Penthouses"
                >
                  Residence
                </a>
              </li>
              <li>
                <a
                  className="hover:text-accent-green transition-colors"
                  href="/amenities"
                  title="Luxury Amenities & Facilities"
                >
                  Amenities
                </a>
              </li>
              <li>
                <a
                  className="hover:text-accent-green transition-colors"
                  href="/layouts"
                  title="Apartment Layouts & Floor Plans"
                >
                  Layouts
                </a>
              </li>
              <li>
                <a
                  className="hover:text-accent-green transition-colors"
                  href="/contact"
                  title="Contact Aloha Residence"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Address + Contact */}
          <div className="flex flex-col gap-5 items-center md:items-start">
            <div>
              <h3 className="text-lg font-semibold mb-5">Address</h3>
              <ul className="space-y-3 text-gray-600 text-base">
                <li className="cursor-pointer hover:text-accent-green transition-colors">
                  <a
                    rel="noopener noreferrer"
                    target="_blank"
                    href="https://maps.app.goo.gl/tU7tyWEoLYehp4ZX7"
                    title="Aloha Residence Location - Jawalakhel, Lalitpur"
                  >
                    Jawalakhel, Lalitpur
                  </a>
                </li>
                <li>P.O.Box-7348, Kathmandu, Nepal</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Contacts</h3>
              <ul className="space-y-3 text-gray-600 text-base">
                <li>
                  Email:{" "}
                  <a
                    className="cursor-pointer hover:text-accent-green transition-colors"
                    href="mailto:info@alohainn.com"
                    title="Email Aloha Residence"
                  >
                    info@alohainn.com
                  </a>
                </li>
                <li>
                  Tel:{" "}
                  <a
                    className="cursor-pointer hover:text-accent-green transition-colors"
                    href="tel:+9755422796"
                    title="Call Aloha Residence - 5422796"
                  >
                    5422796
                  </a>
                  ,{" "}
                  <a
                    className="cursor-pointer hover:text-accent-green transition-colors"
                    href="tel:+9755426414"
                    title="Call Aloha Residence - 5426414"
                  >
                    5426414
                  </a>{" "}
                </li>
              </ul>
            </div>
          </div>

          {/* Legals */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold mb-5">Legals</h3>
            <ul className="space-y-3 text-gray-600 text-base">
              <li>
                <a
                  title="Privacy Policy - Aloha Residence"
                  href="/privacy-policy"
                  className="hover:text-accent-green transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  title="Terms & Conditions - Aloha Residence"
                  href="/terms-and-conditions"
                  className="hover:text-accent-green transition-colors"
                >
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t mt-16 pt-6 text-center text-xs text-gray-500">
          © Copyright Aloha Residence {new Date().getFullYear()}. All Rights
          Reserved.
        </div>
      </div>
    </footer>
  );
}
