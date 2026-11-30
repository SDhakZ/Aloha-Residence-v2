import React from "react";
import SEO from "../../components/seo/SEO";
import { motion as Motion, MotionConfig } from "motion/react";
import { layoutConfig } from "@/config/layoutConfig";

export default function TermsAndConditions() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content:
        "By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.",
    },
    {
      title: "2. Use License",
      content:
        "Permission is granted to temporarily download one copy of the materials (information or software) on Aloha Residence website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:\n• Modify or copy the materials\n• Use the materials for any commercial purpose or for any public display (commercial or non-commercial)\n• Attempt to decompile or reverse engineer any software contained on the website\n• Remove any copyright or other proprietary notations from the materials\n• Transfer the materials to another person or 'mirror' the materials on any other server",
    },
    {
      title: "3. Disclaimer",
      content:
        "The materials on Aloha Residence website are provided on an 'as is' basis. Aloha Residence makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.",
    },
    {
      title: "4. Limitations",
      content:
        "In no event shall Aloha Residence or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Aloha Residence website, even if Aloha Residence or an authorized representative has been notified orally or in writing of the possibility of such damage.",
    },
    {
      title: "5. Accuracy of Materials",
      content:
        "The materials appearing on Aloha Residence website could include technical, typographical, or photographic errors. Aloha Residence does not warrant that any of the materials on its website are accurate, complete, or current. Aloha Residence may make changes to the materials contained on its website at any time without notice.",
    },
    {
      title: "6. Links",
      content:
        "Aloha Residence has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Aloha Residence of the site. Use of any such linked website is at the user's own risk.",
    },
    {
      title: "7. Modifications",
      content:
        "Aloha Residence may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.",
    },
    {
      title: "8. Governing Law",
      content:
        "These terms and conditions are governed by and construed in accordance with the laws of Nepal, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.",
    },
    {
      title: "9. Contact Information",
      content:
        "If you have any questions about these Terms and Conditions, please contact us at:\n• Email: info@aloharesidence.net\n• Address: Jawalakhel, Lalitpur, P.O.Box-7348, Kathmandu, Nepal\n• Phone: +977-01-5422796, 5426414",
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
    <section className={`${layoutConfig.padding.md} bg-white py-16 md:py-20`}>
      <SEO title="Terms & Conditions | Aloha Residence" description="Read the terms and conditions for using Aloha Residence website and services." canonical="https://aloharesidence.net/terms-and-conditions" />
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="text-2xl md:text-5xl font-display font-light text-heading mb-6">
            Terms and Conditions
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
            </Motion.div>
          ))}
        </div>

        {/* Agreement */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 p-8 bg-gray-50 rounded-lg border border-gray-200"
        >
          <p className="text-base text-body font-light leading-relaxed">
            By accessing and using Aloha Residence website, you acknowledge that
            you have read, understood, and agree to be bound by all of the terms
            and conditions in this Terms and Conditions agreement.
          </p>
        </Motion.div>
      </div>
    </section>
    </MotionConfig>
  );
}
