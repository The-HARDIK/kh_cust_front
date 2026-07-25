'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from './contact.module.css';

function ContactForm() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const itemParam = searchParams.get('item');
    if (itemParam) {
      setFormData(prev => ({
        ...prev,
        subject: `Inquiry regarding: ${itemParam}`,
        message: `Hello! I would like to inquire about the pricing, customization, and lead times for the "${itemParam}".`
      }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className={styles.formCard}>
      {submitted ? (
        <div className={styles.successMsg}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '500' }}>✨ Thank you for reaching out!</h3>
          <p style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--color-text-warm)' }}>
            Your message has been sent successfully. We will get back to you within 24 hours.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
            }}
            className={styles.submitBtn}
            style={{ marginTop: '20px', backgroundColor: 'transparent', border: '1px solid var(--color-gold)', color: 'var(--color-gold)' }}
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Full Name *</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
              placeholder="Your name"
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Email Address (Optional)</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
              placeholder="Your email address"
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Contact Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={styles.input}
              placeholder="Your phone number"
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className={styles.input}
              placeholder="E.g., Custom Wedding Toran, Bulk Gift inquiry"
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Inquiry / Details *</label>
            <textarea
              name="message"
              required
              rows="6"
              value={formData.message}
              onChange={handleChange}
              className={styles.textarea}
              placeholder="Tell us what you are looking for, including color preferences, dimensions, quantity, or specific occasion dates..."
            />
          </div>
          <button type="submit" className={styles.submitBtn}>
            Send Inquiry
          </button>
        </form>
      )}
    </div>
  );
}

function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "How long does it take to fulfill custom orders?",
      a: "Depending on the complexity and volume of items, custom orders usually take between 7 to 15 business days. During peak festive seasons (like Diwali, Rakhi, and wedding season), we advise booking 4-5 weeks in advance."
    },
    {
      q: "Can I choose my own colors and sizes for a Toran?",
      a: "Yes! Every single door hanging (Toran) is custom-made. When requesting a quote, please specify your exact door width (standard is 36-38 inches) and desired color palette. We can customize to match your door color or wedding themes."
    },
    {
      q: "Do you offer shipping outside India?",
      a: "Currently, we ship across India through reliable courier partners. For international orders, please contact us directly on WhatsApp or Email, and we will check custom shipping rates based on your country and package weight."
    },
    {
      q: "What is your return policy for handmade items?",
      a: "As each piece is individually crafted to order, we do not accept returns or exchanges. However, if your item is damaged during transit, please take a video while opening the package and notify us within 24 hours. We will replace or fix the item immediately."
    },
    {
      q: "Do you take bulk corporate gifting orders?",
      a: "Yes, we customize return gift hampers, premium shagun potlis, and painted diyas in bulk. We offer special tiered pricing for bulk orders of 30+ units."
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={styles.accordion}>
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className={styles.accordionItem}>
            <button className={styles.accordionHeader} onClick={() => toggleAccordion(index)}>
              <span>{faq.q}</span>
              <span className={`${styles.accordionIcon} ${isOpen ? styles.accordionIconActive : ''}`}>▼</span>
            </button>
            {isOpen && <div className={styles.accordionContent}>{faq.a}</div>}
          </div>
        );
      })}
    </div>
  );
}

export default function Contact() {
  return (
    <div className={styles.container}>
      <section className={styles.headerSection}>
        <h1 className={styles.title}>
          Contact <em>Us</em>
        </h1>
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <div className={styles.dividerDot} />
          <div className={styles.dividerLine} />
        </div>
        <p className={styles.subtitle}>
          Have an inquiry, custom design dream, or bulk order question? Get in touch with us using the form below, or chat with us directly.
        </p>
      </section>

      <section className={styles.splitLayout}>
        {/* Left Form */}
        <Suspense fallback={<div className={styles.formCard} style={{ textAlign: 'center', padding: '60px' }}>Loading form parameters...</div>}>
          <ContactForm />
        </Suspense>

        {/* Right Info */}
        <div className={styles.infoCol}>
          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>💬</span>
            <div className={styles.infoContent}>
              <h3 className={styles.infoTitle}>WhatsApp Support</h3>
              <p className={styles.infoText}>
                The fastest way to get answers, share reference pictures, or check order progress.
              </p>
              <p className={styles.infoText} style={{ marginTop: '8px' }}>
                <a
                  href="https://wa.me/918209577914?text=Hi%20Krishna%20Hands,%20I'd%20like%20to%20chat%20about%20your%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.waLink}
                >
                  Message +91 8209577914
                </a>
              </p>
            </div>
          </div>

          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>✉️</span>
            <div className={styles.infoContent}>
              <h3 className={styles.infoTitle}>Email Inquiries</h3>
              <p className={styles.infoText}>
                For official partnerships, wholesale queries, or detailed customization requirements.
              </p>
              <p className={styles.infoText} style={{ color: 'var(--color-gold-light)', marginTop: '8px', fontWeight: '500' }}>
                hardikagency20.gmail.com
              </p>
            </div>
          </div>

          {/* <div className={styles.infoCard}>
            <span className={styles.infoIcon}>📍</span>
            <div className={styles.infoContent}>
              <h3 className={styles.infoTitle}>Our Workshop</h3>
              <p className={styles.infoText}>
                Based in Sector 62, Noida, Uttar Pradesh, India.
              </p>
              <p className={styles.infoText} style={{ fontSize: '0.8rem', marginTop: '4px' }}>
                *Visits are by prior appointment only, as it is a private residential workshop.
              </p>
            </div>
          </div> */}
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <h2 className={styles.faqHeading}>Frequently Asked Questions</h2>
        <FAQAccordion />
      </section>
    </div>
  );
}
