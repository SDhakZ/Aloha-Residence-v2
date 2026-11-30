import { Link } from "react-router-dom";
import React from "react";
import SEO from "../../components/seo/SEO";
import { motion as Motion, MotionConfig } from "motion/react";
import { layoutConfig } from "@/config/layoutConfig";

export default function TermsInfo() {
  const sections = [
    {
      title: "1. Introduction",
      content:
        "Aloha Residence ('we', 'us', 'our', or 'Company') operates the website. This page informs you of our policies regarding the collection, use, and disclosure of information when you use our Service and the choices you have associated with that information.",
    },
    {
      title: "2. Information Collection and Use",
      content:
        "We gather several different types of information for various purposes to provide and improve our Service to you.",
      subsections: [
        {
          title: "2.1 Personal Information",
          content:
            "While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you. This may include, but is not limited to:\n• Email address\n• First name and last name\n• Phone number\n• Address, State, Province, ZIP/Postal code, City\n• Browser information and usage patterns",
        },
        {
          title: "2.2 Usage Information",
          content:
            "Our hosting provider processes requests to serve this website. If you allow optional analytics, Google Analytics measures visits to known website pages and successful enquiry submissions. We do not send your name, email address or message to Analytics. The Analytics tag is not loaded until you choose Allow analytics.",
        },
        {
          title: "2.3 Your Analytics Choice",
          content: "You can choose Essential only to browse without optional Analytics cookies. Reopen Cookie settings in the footer to change your choice. Withdrawing consent clears this site's Google Analytics cookies and reloads the page. Your preference is stored in this browser. Advertising storage and personalization are not enabled by this website.",
        },
        {
          title: "2.4 Enquiries and Embedded Services",
          content: "The enquiry form sends the name, email address and message you provide through EmailJS and our email provider so we can respond. Google reCAPTCHA loads when you interact with the enquiry form for verification. The Contact page also embeds a Google map, which may send connection information to Google when it loads. These services operate separately from optional Analytics.",
        },
      ],
    },
    {
      title: "3. Use of Information",
      content:
        "Aloha Residence uses the gathered information for various purposes:\n• To provide and maintain our Service\n• To notify you about changes to our Service\n• To allow you to participate in interactive features of our Service\n• To provide customer support\n• To gather insights so that we can improve our Service\n• To monitor the usage of our Service\n• To detect, prevent and address technical issues",
    },
    {
      title: "4. Security of Information",
      content:
        "The security of your information is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee its absolute security.",
    },
    {
      title: "5. Changes to This Privacy Policy",
      content:
        "We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the 'effective date' at the bottom of this Privacy Policy.",
    },
    {
      title: "6. Contact Us",
      content:
        "If you have questions about this Privacy Policy, please use the contact page to reach the Aloha Residence team.",
      contactLink: true,
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
    <section className={`${layoutConfig.padding.md} bg-white py-16 md:py-20`}>
      <SEO page="/privacy-policy/" />
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="text-2xl md:text-5xl font-display font-light text-heading mb-6">
            Privacy Policy
          </h1>
          <p className="text-base md:text-lg text-body font-light leading-relaxed">
            Last updated: November 30, 2026
          </p>
        </Motion.div>

        {/* Content */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <Motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="space-y-4"
            >
              <h2 className="text-2xl md:text-3xl font-display font-light text-heading">
                {section.title}
              </h2>
              <p className="text-base md:text-lg text-body font-light leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
              {section.contactLink && <Link to="/contact/" className="site-text-link">Contact Aloha Residence</Link>}

              {section.subsections && (
                <div className="ml-4 md:ml-8 space-y-6">
                  {section.subsections.map((subsection, subIndex) => (
                    <div key={subIndex} className="space-y-3">
                      <h3 className="text-lg md:text-xl font-display font-light text-heading">
                        {subsection.title}
                      </h3>
                      <p className="text-base text-body font-light leading-relaxed whitespace-pre-line">
                        {subsection.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
    </MotionConfig>
  );
}
