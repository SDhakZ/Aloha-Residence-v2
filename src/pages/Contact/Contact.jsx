import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { layoutConfig } from "@/config/layoutConfig";
import { Loader2 } from "lucide-react";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

function ContactForm() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [errors, setErrors] = useState({});
  const { executeRecaptcha } = useGoogleReCaptcha();

  // Sanitize input to prevent XSS attacks
  const sanitizeInput = (input) => {
    return input
      .trim()
      .replace(/[<>]/g, "") // Remove angle brackets
      .slice(0, 500); // Limit length
  };

  // Validate email format
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 254;
  };

  // Validate full name
  const isValidName = (name) => {
    const nameRegex = /^[a-zA-Z\s'-]+$/;
    return nameRegex.test(name) && name.length >= 2 && name.length <= 100;
  };

  // Validate message
  const isValidMessage = (msg) => {
    return msg.trim().length >= 10 && msg.length <= 5000;
  };

  // Validate form before submission
  const validateForm = () => {
    const newErrors = {};
    const fullName = form.current.querySelector('input[name="fullName"]').value;
    const email = form.current.querySelector('input[name="email"]').value;
    const message = form.current.querySelector(
      'textarea[name="message"]',
    ).value;

    if (!isValidName(fullName)) {
      newErrors.fullName =
        "Please enter a valid name (letters, spaces, hyphens, apostrophes only)";
    }

    if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!isValidMessage(message)) {
      newErrors.message = "Message must be between 10 and 5000 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setErrors({});

    // Honeypot check - if hidden field is filled, it's likely a bot
    const honeypot = form.current.querySelector('input[name="website"]');
    if (honeypot && honeypot.value) {
      // Show success message but don't send - silently reject bot
      setMessage("Form submitted successfully.");
      form.current.reset();
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    // Validate form before submission
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    // Execute reCAPTCHA v3
    if (!executeRecaptcha) {
      console.log("reCAPTCHA not yet available");
      setLoading(false);
      return;
    }

    executeRecaptcha("submit").then((token) => {
      // Sanitize form inputs before sending
      const fullNameField = form.current.querySelector(
        'input[name="fullName"]',
      );
      const emailField = form.current.querySelector('input[name="email"]');
      const messageField = form.current.querySelector(
        'textarea[name="message"]',
      );

      fullNameField.value = sanitizeInput(fullNameField.value);
      emailField.value = sanitizeInput(emailField.value);
      messageField.value = sanitizeInput(messageField.value);

      // Add reCAPTCHA token to form
      const recaptchaInput = document.createElement("input");
      recaptchaInput.type = "hidden";
      recaptchaInput.name = "recaptcha_token";
      recaptchaInput.value = token;
      form.current.appendChild(recaptchaInput);

      emailjs
        .sendForm(
          import.meta.env.VITE_APP_EMAIL_SERVICE_KEY,
          import.meta.env.VITE_APP_EMAIL_TEMPLATE_KEY,
          form.current,
          import.meta.env.VITE_APP_EMAIL_SECRET_KEY,
        )
        .then(
          (result) => {
            console.log("Email sent successfully:", result.text);
            setLoading(false);
            setMessage("Form submitted successfully.");
            form.current.reset();
            // Remove reCAPTCHA token input
            recaptchaInput.remove();
            // Popup will disappear after 3 seconds
            setTimeout(() => setMessage(null), 3000);
          },
          (error) => {
            console.log("Email send error:", error.text);
            setLoading(false);
            setMessage("Something went wrong. Please try again later.");
            // Remove reCAPTCHA token input
            recaptchaInput.remove();
            // Popup will disappear after 3 seconds
            setTimeout(() => setMessage(null), 3000);
          },
        );
    });
  };

  return (
    <section className={`${layoutConfig.padding.md} bg-white py-16 md:py-20`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h1 className="text-4xl md:text-4xl font-display font-light text-heading mb-8">
                CONTACT
              </h1>
              <p className="text-base md:text-lg text-body font-light leading-relaxed max-w-2xl">
                Whether you're looking for more details or planning a visit, our
                team is ready to assist you with anything you need. Reach out to
                us anytime.
              </p>
            </motion.div>
            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              {/* Honeypot field - hidden from users, catches bots */}
              <input
                type="text"
                name="website"
                style={{ display: "none" }}
                tabIndex="-1"
                autoComplete="off"
              />

              {/* Full Name */}
              <div>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  required
                  className={`w-full border-b-2 ${
                    errors.fullName ? "border-red-500" : "border-gray-300"
                  } bg-transparent px-0 py-3 text-base font-light placeholder-gray-400 focus:outline-none focus:border-accent-green transition-colors`}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1 font-light">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  className={`w-full border-b-2 ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  } bg-transparent px-0 py-3 text-base font-light placeholder-gray-400 focus:outline-none focus:border-accent-green transition-colors`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1 font-light">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <textarea
                  name="message"
                  placeholder="Message"
                  required
                  rows="4"
                  className={`w-full border-b-2 ${
                    errors.message ? "border-red-500" : "border-gray-300"
                  } bg-transparent px-0 py-3 text-base font-light placeholder-gray-400 focus:outline-none focus:border-accent-green transition-colors resize-none`}
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1 font-light">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ backgroundColor: "#1f3a32" }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full bg-gray-900 text-white py-4 font-medium tracking-wider transition-colors mt-4 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="animate-spin mx-auto" />
                ) : (
                  "SUBMIT"
                )}
              </motion.button>

              {/* Success Message */}
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-green-50 border border-green-200 text-green-700 p-4 rounded text-sm font-light flex items-center gap-2"
                >
                  <i className="fas fa-check-circle"></i>
                  {message}
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Right: Map & Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* Google Map */}
            <div className="w-full h-80 rounded overflow-hidden shadow-lg">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen=""
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.4618739679786!2d85.31138867616707!3d27.672116227043315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19cd31a754c5%3A0x879dbc41050f35e!2sAloha%20Residence!5e0!3m2!1sen!2snp!4v1686888697060!5m2!1sen!2snp"
              />
            </div>

            {/* Contact Info */}
            <div className="bg-[#9B8B6F] text-white p-8 ">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Address */}
                <div>
                  <h3 className="text-base font-display font-light mb-4">
                    Address
                  </h3>
                  <p className="text-sm font-light leading-relaxed">
                    Jawalakhel, Lalitpur
                    <br />
                    P.O.Box-7348, Kathmandu, Nepal
                  </p>
                </div>

                {/* Contacts */}
                <div>
                  <h3 className="text-base font-display font-light mb-4">
                    Contacts
                  </h3>
                  <p className="text-sm font-light leading-relaxed">
                    E-mail:{" "}
                    <a
                      href="mailto:info@alohainn.com"
                      className="hover:underline"
                      title="Email Aloha Residence"
                    >
                      info@alohainn.com
                    </a>
                    <br />
                    Tel:{" "}
                    <a
                      href="tel:+97755422796"
                      className="hover:underline"
                      title="Call Aloha Residence - 5422796"
                    >
                      5422796
                    </a>
                    ,{" "}
                    <a
                      href="tel:+97755426414"
                      className="hover:underline"
                      title="Call Aloha Residence - 5426414"
                    >
                      5426414
                    </a>{" "}
                    <br /> Fax:{" "}
                    <a
                      href="fax:+9775524571"
                      className="hover:underline"
                      title="Fax Aloha Residence - 5524571"
                    >
                      5524571
                    </a>
                    <br />
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Aloha Residence",
    url: "https://aloharesidence.net",
    telephone: "+97755522796",
    email: "info@alohainn.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jawalakhel",
      addressLocality: "Lalitpur",
      postalCode: "7348",
      addressCountry: "NP",
    },
    description:
      "Contact Aloha Residence for inquiries about luxury apartments, penthouses, and amenities. Get in touch with our sales team.",
    priceRange: "Luxury",
  };

  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY}
    >
      <head>
        <title>Contact Aloha Residence | Luxury Apartments in Nepal</title>
        <meta
          name="description"
          content="Get in touch with Aloha Residence. Contact us for inquiries about luxury apartments, penthouses, and exclusive amenities in Kathmandu, Nepal."
        />
        <meta
          name="keywords"
          content="contact aloha residence, luxury apartments contact, penthouse inquiry, real estate kathmandu, contact nepal real estate"
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Aloha Residence" />
        <meta property="og:title" content="Contact Aloha Residence" />
        <meta
          property="og:description"
          content="Reach out to Aloha Residence for luxury apartment inquiries and information about our premium residential spaces."
        />
        <meta property="og:image" content="/og-image.png" />
        <meta property="og:url" content="https://aloharesidence.net/contact" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Aloha Residence" />
        <meta
          name="twitter:description"
          content="Reach out to Aloha Residence for luxury apartment inquiries and information about our premium residential spaces."
        />
        <meta name="twitter:image" content="/og-image.png" />
        <link rel="canonical" href="https://aloharesidence.net/contact" />
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
      </head>
      <ContactForm />
    </GoogleReCaptchaProvider>
  );
}
