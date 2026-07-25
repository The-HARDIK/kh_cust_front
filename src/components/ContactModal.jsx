'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './ContactModal.module.css';

export default function ContactModal({ isOpen, onClose, itemName }) {
  const router = useRouter();

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const whatsappNumber = '8209577914';
  const encodedText = encodeURIComponent(`Hi Krishna Hands, I am interested in inquiring about the "${itemName}". Please share details regarding customization and pricing.`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

  const handleFormRedirect = () => {
    onClose();
    router.push(`/contact?item=${encodeURIComponent(itemName)}`);
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className={styles.closeButton} onClick={onClose} aria-label="Close modal">
          &times;
        </button>
        <h2 id="modal-title" className={styles.title}>
          Inquire Now
          <span className={styles.productName}>{itemName}</span>
        </h2>
        <p className={styles.subtitle}>
          Every piece is handcrafted to order. Select how you would like to connect with us:
        </p>
        <div className={styles.optionsList}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btnOption} ${styles.btnWhatsApp}`}
          >
            <span>💬 Chat on WhatsApp</span>
          </a>
          <button
            onClick={handleFormRedirect}
            className={`${styles.btnOption} ${styles.btnForm}`}
          >
            <span>✉️ Send Website Inquiry</span>
          </button>
          {/* <a
            href="tel:+919876543210"
            className={`${styles.btnOption} ${styles.btnCall}`}
          >
            <span>📞 Call +91 98765 43210</span>
          </a> */}
        </div>
      </div>
    </div>
  );
}
