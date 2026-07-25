'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: 'Shop', path: '/shop' },
    { name: 'Occasions', path: '/occasions' },
    { name: 'Collections', path: '/collections' },
    { name: 'Custom Orders', path: '/custom' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          <div className={styles.logoFrame}>
            <Image
              src="/brand-img.png"
              alt="Krishna Hands Logo"
              fill
              sizes="40px"
              className={styles.logoImage}
            />
          </div>
          <span className={styles.logoText}>Krishna Hands</span>
        </Link>

        <button
          className={`${styles.hamburger} ${isOpen ? styles.hamburgerActive : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu navigation"
        >
          <span className={`${styles.line1}`}></span>
          <span className={`${styles.line2}`}></span>
          <span className={`${styles.line3}`}></span>
        </button>

        <ul className={`${styles.menuList} ${isOpen ? styles.menuListActive : ''}`}>
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <li
                key={link.path}
                className={`${styles.menuItem} ${isActive ? styles.menuItemActive : ''}`}
              >
                <Link href={link.path} onClick={closeMenu}>
                  {link.name}
                </Link>
              </li>
            );
          })}
          {isOpen && (
            <li className={styles.menuItem} style={{ width: '100%' }}>
              <Link
                href="/contact"
                className={`${styles.navCta} ${styles.mobileCta}`}
                onClick={closeMenu}
              >
                Contact Us
              </Link>
            </li>
          )}
        </ul>

        <Link href="/contact" className={styles.navCta}>
          Contact Us
        </Link>
      </nav>
    </header>
  );
}
