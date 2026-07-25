import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandCol}>
          <span className={styles.logoText}>Krishna Hands</span>
          <p className={styles.desc}>
            Dedicated to creating beautiful, handcrafted items that add a divine touch to every celebration. From vibrant torans to elegant artificial jewelry and bespoke rakhis, every piece is made with love and devotion.
          </p>
          <div className={styles.socials}>
            <a href="https://www.instagram.com/krishna.hands?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">📸 Instagram</a>
            {/* <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook">👥 Facebook</a> */}
            {/* <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Pinterest">📌 Pinterest</a> */}
          </div>
        </div>

        <div>
          <h3 className={styles.title}>Quick Links</h3>
          <ul className={styles.linksList}>
            <li><Link href="/shop">Shop Catalog</Link></li>
            <li><Link href="/occasions">Occasions</Link></li>
            <li><Link href="/collections">Collections</Link></li>
            <li><Link href="/custom">Custom Orders</Link></li>
            <li><Link href="/gallery">Gallery Showroom</Link></li>
          </ul>
        </div>

        <div>
          <h3 className={styles.title}>Contact Info</h3>
          <ul className={styles.infoList}>
            {/* <li className={styles.infoItem}>📞 +91 98765</li> */}
            <li className={styles.infoItem}>💬 WhatsApp: +91 8209577914</li>
            <li className={styles.infoItem}>✉️ hardikagency20@gmail.com</li>
            <li className={styles.infoItem}>📍 Jaipur,Rajasthan, India</li>
          </ul>
        </div>

        <div>
          <h3 className={styles.title}>Hours</h3>
          <ul className={styles.infoList}>
            <li className={styles.infoItem}>Monday - Saturday:</li>
            <li className={styles.infoItem} style={{ color: 'var(--color-gold-light)' }}>10:00 AM - 6:00 PM IST</li>
            <li className={styles.infoItem} style={{ marginTop: '8px' }}>Sunday:</li>
            <li className={styles.infoItem} style={{ color: 'var(--color-text-muted)' }}>Closed </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <span className={styles.copy}>
          &copy; {new Date().getFullYear()} Krishna Hands. All rights reserved.
        </span>
        <span className={styles.madeWith}>
          Handcrafted with ❤️ in India
        </span>
      </div>
    </footer>
  );
}
