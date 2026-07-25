'use client';

import { useState } from 'react';
import styles from './custom.module.css';

export default function CustomOrdersPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'torans',
    occasion: 'Wedding',
    needByDate: '',
    specifications: '',
    budget: '₹1,000 - ₹3,000'
  });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e, type) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.specifications) return;

    // Compose formatted text for WhatsApp
    const categoryName = {
      torans: 'Door Hanging (Toran)',
      jewelry: 'Artificial Jewelry',
      gifts: 'Gifting & Giveaways',
      cards: 'Card Decoration',
      rakhi: 'Rakhi Collection',
      diwali: 'Diwali Decor',
      other: 'Other Custom Item'
    }[formData.category] || formData.category;

    const messageText = `Hi Krishna Hands! I would like to inquire about a Custom Order:
- *Name:* ${formData.name}
- *Contact:* ${formData.phone || 'Not provided'}
- *Category:* ${categoryName}
- *Occasion:* ${formData.occasion}
- *Need By Date:* ${formData.needByDate || 'Flexible'}
- *Estimated Budget:* ${formData.budget}
- *Details / Requirements:* ${formData.specifications}`;

    const encodedText = encodeURIComponent(messageText);
    const waUrl = `https://wa.me/919876543210?text=${encodedText}`;

    if (type === 'whatsapp') {
      window.open(waUrl, '_blank');
    } else {
      setWhatsappUrl(waUrl);
      setSubmitted(true);
    }
  };

  return (
    <div className={styles.container}>
      {/* Header Section */}
      <section className={styles.headerSection}>
        <h1 className={styles.title}>
          Custom <em>Orders</em>
        </h1>
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <div className={styles.dividerDot} />
          <div className={styles.dividerLine} />
        </div>
        <p className={styles.subtitle}>
          Tailor-made designs crafted to align with your home size, color theme, and specific celebrations.
        </p>
      </section>

      {/* Step Indicators */}
      <section className={styles.processGrid}>
        <div className={styles.processCard}>
          <span className={styles.stepNum}>01</span>
          <span className={styles.stepIcon}>📝</span>
          <h3 className={styles.stepTitle}>Submit Request</h3>
          <p className={styles.stepText}>
            Fill the form indicating colors, door measurements, or specific items required.
          </p>
        </div>
        <div className={styles.processCard}>
          <span className={styles.stepNum}>02</span>
          <span className={styles.stepIcon}>📞</span>
          <h3 className={styles.stepTitle}>Discuss Design</h3>
          <p className={styles.stepText}>
            We'll connect via WhatsApp or Phone to review sketches, materials, and price quote.
          </p>
        </div>
        <div className={styles.processCard}>
          <span className={styles.stepNum}>03</span>
          <span className={styles.stepIcon}>✨</span>
          <h3 className={styles.stepTitle}>Handcrafting</h3>
          <p className={styles.stepText}>
            Once approved, we handcraft your item with fine focus, sharing work-in-progress snapshots.
          </p>
        </div>
        <div className={styles.processCard}>
          <span className={styles.stepNum}>04</span>
          <span className={styles.stepIcon}>📦</span>
          <h3 className={styles.stepTitle}>Deliver Blessing</h3>
          <p className={styles.stepText}>
            Timely, secure packaging ensures the item arrives at your doorstep in pristine shape.
          </p>
        </div>
      </section>

      {/* Form Columns */}
      <section className={styles.columns}>
        {/* Form Card */}
        <div className={styles.formCard}>
          {submitted ? (
            <div className={styles.successBox}>
              <h3 className={styles.successHeading}>✨ Request Received!</h3>
              <p className={styles.successText}>
                Your website custom request has been recorded. We will contact you at <strong>{formData.email}</strong> shortly.
              </p>
              <p className={styles.successText} style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                You can also instantly forward this structured details report to our designers on WhatsApp for immediate feedback:
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.submitBtn} ${styles.whatsappSubmit}`}
                style={{ textDecoration: 'none' }}
              >
                <span>💬 Forward via WhatsApp</span>
              </a>
              <button
                onClick={() => setSubmitted(false)}
                className={styles.submitBtn}
                style={{ marginTop: '16px', backgroundColor: 'transparent', border: '1px solid rgba(250,243,226,0.3)', color: 'var(--color-text-warm)' }}
              >
                Submit New Request
              </button>
            </div>
          ) : (
            <form>
              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="E.g., Arjun Roy"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="E.g., arjun@example.com"
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number (Optional)</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="E.g., +91 99999 88888"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Required By Date</label>
                  <input
                    type="date"
                    name="needByDate"
                    value={formData.needByDate}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Item Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="torans">Door Hanging (Toran)</option>
                    <option value="jewelry">Artificial Jewelry</option>
                    <option value="gifts">Gifting & Giveaways</option>
                    <option value="cards">Card Decoration</option>
                    <option value="rakhi">Rakhi Collection</option>
                    <option value="diwali">Diwali Decor</option>
                    <option value="other">Other Custom Request</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Occasion Type</label>
                  <select
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="Wedding">Wedding / Marriage</option>
                    <option value="Diwali">Diwali Festival</option>
                    <option value="Rakhi">Raksha Bandhan</option>
                    <option value="Housewarming">Housewarming / Griha Pravesh</option>
                    <option value="Return Gifts">Return Gifting favors</option>
                    <option value="Other">Other Occasions</option>
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Estimated Budget Preference</label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={styles.select}
                >
                  <option value="Under ₹1,000">Under ₹1,000</option>
                  <option value="₹1,000 - ₹3,000">₹1,000 - ₹3,000 (Popular)</option>
                  <option value="₹3,000 - ₹5,000">₹3,000 - ₹5,000</option>
                  <option value="₹5,000+ (Bulk / Luxury)">₹5,000+ (Bulk / Luxury)</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Customization Specifications *</label>
                <textarea
                  name="specifications"
                  required
                  rows="6"
                  value={formData.specifications}
                  onChange={handleChange}
                  className={styles.textarea}
                  placeholder="Detail your requirements: length (e.g. 42 inches door), colors (e.g. red & gold), bead preferences, style, motifs, or bulk package quantities..."
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button
                  type="submit"
                  onClick={(e) => handleFormSubmit(e, 'whatsapp')}
                  className={`${styles.submitBtn} ${styles.whatsappSubmit}`}
                >
                  <span>💬 Submit on WhatsApp</span>
                </button>
                <button
                  type="submit"
                  onClick={(e) => handleFormSubmit(e, 'email')}
                  className={styles.submitBtn}
                  style={{ backgroundColor: 'transparent', border: '1px solid var(--color-gold)', color: 'var(--color-gold)' }}
                >
                  <span>✉️ Submit Website Inquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Portfolio Showcase */}
        <div>
          <h2 className={styles.portfolioTitle}>Custom Highlights</h2>
          <div className={styles.portfolioList}>
            <div className={styles.portfolioCard}>
              <span className={styles.portIcon}>🌸</span>
              <div className={styles.portContent}>
                <h3 className={styles.portTitle}>Bespoke Bridal Toran</h3>
                <p className={styles.portDesc}>
                  Created a 42-inch matching entrance toran for a wedding, styled using customized pink satin ribbons, white pearls, and real brass bells.
                </p>
              </div>
            </div>

            <div className={styles.portfolioCard}>
              <span className={styles.portIcon}>⚜️</span>
              <div className={styles.portContent}>
                <h3 className={styles.portTitle}>Mehendi Floral Sets</h3>
                <p className={styles.portDesc}>
                  Designed 12 identical flower jewelry sets (necklace, maang tikka, rings) for bridesmaids using matching magenta dry gota work.
                </p>
              </div>
            </div>

            <div className={styles.portfolioCard}>
              <span className={styles.portIcon}>🎁</span>
              <div className={styles.portContent}>
                <h3 className={styles.portTitle}>Shagun Return Baskets</h3>
                <p className={styles.portDesc}>
                  Crafted 80 velvet gift boxes hand-painted with standard Rajasthani traditional folk patterns for a Griha Pravesh celebration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
