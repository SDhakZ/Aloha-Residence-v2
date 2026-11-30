import { contactDetails } from "../../config/contact";
import { useCallback, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import ContactCaptcha from "../../components/common/ContactCaptcha";
import { Loader2 } from "lucide-react";
import SEO from "../../components/seo/SEO";
import { trackEnquiry } from "../../utils/analytics";
import { Link } from "react-router-dom";

function ContactForm() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [errors, setErrors] = useState({});
  const inFlight = useRef(false);
  const verification = useRef(null);
  const [verificationRequested, setVerificationRequested] = useState(false);
  const onVerified = useCallback(() => setErrors(previous => {
    const next = { ...previous };
    delete next.captcha;
    return next;
  }), []);

  const sendEmail = async (event) => {
    event.preventDefault();
    if (inFlight.current) return;
    const currentForm = form.current;
    setMessage(null);
    const values = Object.fromEntries(new FormData(currentForm));
    if (values.website) return;
    const fields = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };
    const newErrors = {};
    if (fields.fullName.length < 2 || fields.fullName.length > 100) {
      newErrors.fullName = "Please enter your name (2–100 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) || fields.email.length > 254) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (fields.message.length < 10 || fields.message.length > 5000) {
      newErrors.message = "Message must be between 10 and 5000 characters.";
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length) {
      currentForm.elements.namedItem(Object.keys(newErrors)[0]).focus();
      return;
    }
    const token = verification.current?.getToken();
    if (!token) {
      setVerificationRequested(true);
      setErrors({ captcha: 'Please complete the “I’m not a robot” checkbox before sending.' });
      return;
    }
    inFlight.current = true;
    setLoading(true);
    let sending = false;
    try {
      // A detached form preserves the submitted values without mutating the
      // visitor's inputs or leaving token elements behind after a failed send.
      const submission = document.createElement("form");
      for (const [name, value] of Object.entries({ ...fields, 'g-recaptcha-response': token })) {
        const input = document.createElement("input");
        input.name = name;
        input.value = value;
        submission.appendChild(input);
      }
      sending = true;
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAIL_SERVICE_KEY,
        import.meta.env.VITE_APP_EMAIL_TEMPLATE_KEY,
        submission,
        { publicKey: import.meta.env.VITE_APP_EMAIL_SECRET_KEY },
      );
      setMessage({ type: "success", text: "Thank you. Your enquiry has been sent." });
      trackEnquiry();
      currentForm.reset();
    } catch {
      setMessage({
        type: "error",
        text: sending
          ? "We couldn’t confirm delivery. Your message is still here. Please try again later or email us directly."
          : "Verification couldn’t complete. Your message is still here. Please try again or email us directly.",
      });
    } finally {
      verification.current?.reset();
      inFlight.current = false;
      setLoading(false);
    }
  };

  return (
    <section className="site-container contact-page">
      <header className="contact-intro">
        <h1>Let’s plan your stay.</h1>
        <p>Contact Aloha Residence for serviced stays and long-term rentals in Jawalakhel, Lalitpur. Tell us what you have in mind.</p>
      </header>

      <div className="contact-layout">
        <aside className="contact-details" aria-labelledby="contact-team-title">
          <h2 id="contact-team-title">Talk to our team</h2>
          <a className="contact-email" href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          <div className="contact-phones">
            {contactDetails.phones.map(phone => <a key={phone.href} href={phone.href}>{phone.label}</a>)}
          </div>
          <p className="contact-fax">Fax <a href={contactDetails.fax.href}>{contactDetails.fax.label}</a></p>
          <p className="contact-details-note">Prefer to write? Send us an enquiry using the form.</p>
        </aside>

        <div className="contact-form-panel">
          <h2>Send an enquiry</h2>
          <p className="contact-form-note">Share your dates, preferred layout and any questions. All fields are required.</p>
          <form ref={form} onSubmit={sendEmail} onFocusCapture={() => setVerificationRequested(true)} noValidate aria-busy={loading}>
            <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" />
            <div className="contact-fields">
              <div className="contact-field-group">
                <label htmlFor="contact-fullName">Full name</label>
                <input className="contact-field" type="text" name="fullName" id="contact-fullName" autoComplete="name" maxLength={100}
                  disabled={loading} required placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined} />
                {errors.fullName && <p id="contact-fullName-error" className="contact-error">{errors.fullName}</p>}
              </div>
              <div className="contact-field-group">
                <label htmlFor="contact-email">Email address</label>
                <input className="contact-field" type="email" name="email" id="contact-email" autoComplete="email" maxLength={254}
                  disabled={loading} required placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'contact-email-error' : undefined} />
                {errors.email && <p id="contact-email-error" className="contact-error">{errors.email}</p>}
              </div>
              <div className="contact-field-group contact-message-field">
                <label htmlFor="contact-message">Message</label>
                <textarea className="contact-field" name="message" id="contact-message" maxLength={5000} rows={5}
                  disabled={loading} required placeholder="Your dates, preferred apartment layout and anything you’d like to know…"
                  aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : undefined} />
                {errors.message && <p id="contact-message-error" className="contact-error">{errors.message}</p>}
              </div>
            </div>

            <div className="contact-verification" aria-label="Human verification">
              <p className="contact-verification-label">Verification</p>
              {verificationRequested ? <ContactCaptcha ref={verification} onVerified={onVerified} /> : <p className="contact-verification-hint">Complete the checkbox before sending your enquiry.</p>}
              {errors.captcha && <p role="alert" className="contact-error">{errors.captcha}</p>}
            </div>

            {message && <div role={message.type === 'error' ? 'alert' : 'status'} className={`contact-feedback contact-feedback-${message.type}`}>
              <p>{message.text}</p>
              {message.type === 'error' && <a href={`mailto:${contactDetails.email}`}>Email {contactDetails.email}</a>}
            </div>}

            <button type="submit" disabled={loading} className="site-button contact-submit">
              {loading ? <><Loader2 aria-hidden="true" className="animate-spin" size={18} /> Sending…</> : 'Send enquiry'}
            </button>
            <p className="contact-privacy">We’ll use your details to respond to your enquiry. <Link to="/privacy-policy/">Privacy policy</Link></p>
            <p className="contact-captcha-notice">Protected by reCAPTCHA. Google’s <a href="https://policies.google.com/privacy">Privacy Policy</a> and <a href="https://policies.google.com/terms">Terms of Service</a> apply.</p>

          </form>
        </div>

        <section className="contact-location" aria-labelledby="contact-location-title">
          <div className="contact-location-copy">
            <h2 id="contact-location-title">Visit Aloha Residence</h2>
            <address>Jawalakhel, Lalitpur, Nepal<span>P.O. Box 7348, Kathmandu</span></address>
            <a className="site-text-link" href="https://maps.app.goo.gl/tU7tyWEoLYehp4ZX7" target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a>
          </div>
          <div className="contact-map-frame"><iframe title="Aloha Residence location in Jawalakhel, Lalitpur" width="100%" height="100%" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.4618739679786!2d85.31138867616707!3d27.672116227043315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19cd31a754c5%3A0x879dbc41050f35e!2sAloha%20Residence!5e0!3m2!1sen!2snp!4v1686888697060!5m2!1sen!2snp" /></div>
        </section>
      </div>
    </section>
  );
}

export default function Contact() {
  return <><SEO page="/contact/" /><ContactForm /></>;
}
