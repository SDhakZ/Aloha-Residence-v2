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
            "We may also gather information on how the Service is accessed and used. This may include information such as your computer's Internet Protocol address (e.g. IP address), browser type, browser version, the pages you visit, the time and date of your visit, the time spent on those pages, and other diagnostic data.",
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
        "If you have any questions about this Privacy Policy, please contact us at:\n• Email: info@aloharesidence.net\n• Address: Jawalakhel, Lalitpur, P.O.Box-7348, Kathmandu, Nepal\n• Phone: +977-01-5422796, 5426414",
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
    <section className={`${layoutConfig.padding.md} bg-white py-16 md:py-20`}>
      <SEO title="Privacy Policy | Aloha Residence" description="Read Aloha Residence's privacy policy to learn how we collect, use, and protect your personal information." canonical="https://aloharesidence.net/privacy-policy" />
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
            Last updated: January 25, 2026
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
