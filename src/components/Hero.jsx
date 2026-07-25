'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './Hero.module.css';

function ToranSVG() {
  return (
    <svg
      className={styles.toranSvg}
      viewBox="0 0 1440 80"
      preserveAspectRatio="xMidYMin meet"
      aria-hidden="true"
    >
      <path
        d="M0 10 Q360 22 720 10 Q1080 -2 1440 10"
        stroke="#B8860B"
        strokeWidth="1.8"
        fill="none"
        opacity="0.85"
      />
      {[80, 210, 340, 470, 570, 670, 720, 770, 870, 970, 1100, 1230, 1360].map((x, i) => {
        const isBell = i % 2 === 0;
        const isCenter = i === 6;

        return isBell ? (
          <g key={x} transform={`translate(${x}, 10)`}>
            <line x1="0" y1="0" x2="0" y2={isCenter ? 22 : 17} stroke="#C9A227" strokeWidth={isCenter ? 1.8 : 1.2} />
            <ellipse
              cx="0"
              cy={isCenter ? 34 : 27}
              rx={isCenter ? 9 : 6.5}
              ry={isCenter ? 13 : 9}
              fill="#D4A017"
              opacity="0.92"
            />
            <circle cx="0" cy={isCenter ? 48 : 37} r={isCenter ? 2.8 : 1.8} fill="#8B6914" />
            {isCenter && <circle cx="0" cy="8" r="4" fill="#F0C840" />}
          </g>
        ) : (
          <g key={x} transform={`translate(${x}, 10)`}>
            <line x1="0" y1="0" x2="0" y2="22" stroke="#8B1A3A" strokeWidth="1" />
            <circle cx="0" cy="30" r="8" fill="#C41E3A" opacity="0.82" />
            <circle cx="0" cy="30" r="4" fill="#FFD700" opacity="0.9" />
          </g>
        );
      })}
    </svg>
  );
}

function Curtain({ onComplete }) {
  const folds = [
    { shadow: 'M122 0 C162 170, 95 388, 148 900 L268 900 C204 650, 238 290, 210 0 Z', light: 'M208 0 C248 176, 192 404, 236 900' },
    { shadow: 'M376 0 C422 170, 352 388, 404 900 L532 900 C470 652, 503 296, 470 0 Z', light: 'M462 0 C503 176, 450 404, 492 900' },
    { shadow: 'M628 0 C672 170, 608 388, 655 900 L785 900 C724 652, 755 296, 720 0 Z', light: 'M716 0 C756 176, 706 404, 745 900' },
    { shadow: 'M894 0 C938 170, 874 388, 920 900 L1050 900 C989 652, 1020 296, 985 0 Z', light: 'M980 0 C1020 176, 968 404, 1010 900' },
    { shadow: 'M1148 0 C1192 170, 1132 388, 1176 900 L1314 900 C1248 652, 1285 296, 1245 0 Z', light: 'M1238 0 C1278 176, 1224 404, 1266 900' },
  ];

  return (
    <div className={styles.curtainWrap}>
      <motion.div
        className={styles.curtainFlow}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="fabricMain" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2B0A05" />
              <stop offset="18%" stopColor="#672014" />
              <stop offset="34%" stopColor="#8D311D" />
              <stop offset="50%" stopColor="#B34B2E" />
              <stop offset="64%" stopColor="#973724" />
              <stop offset="82%" stopColor="#641C12" />
              <stop offset="100%" stopColor="#260904" />
            </linearGradient>
            <linearGradient id="fabricSheen" x1="0%" y1="0%" x2="100%" y2="24%">
              <stop offset="0%" stopColor="rgba(245, 214, 127, 0)" />
              <stop offset="26%" stopColor="rgba(245, 214, 127, 0.03)" />
              <stop offset="50%" stopColor="rgba(245, 214, 127, 0.12)" />
              <stop offset="70%" stopColor="rgba(245, 214, 127, 0.045)" />
              <stop offset="100%" stopColor="rgba(245, 214, 127, 0)" />
            </linearGradient>
            <radialGradient id="topGlow" cx="50%" cy="0%" r="75%">
              <stop offset="0%" stopColor="rgba(255, 231, 165, 0.16)" />
              <stop offset="55%" stopColor="rgba(255, 231, 165, 0.04)" />
              <stop offset="100%" stopColor="rgba(255, 231, 165, 0)" />
            </radialGradient>
            <linearGradient id="goldBar" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7A4F0D" />
              <stop offset="22%" stopColor="#C9A227" />
              <stop offset="50%" stopColor="#F0C840" />
              <stop offset="78%" stopColor="#C9A227" />
              <stop offset="100%" stopColor="#7A4F0D" />
            </linearGradient>
            <clipPath id="silkDrop">
              <motion.path
                initial={{ d: "M0,-20 Q720,-20 1440,-20 L1440,920 L0,920 Z" }}
                animate={{ d: "M0,950 Q720,1400 1440,950 L1440,1800 L0,1800 Z" }}
                transition={{
                  duration: 2.8,
                  delay: 0.1,
                  ease: [0.65, 0.02, 0.2, 0.99]
                }}
                onAnimationComplete={onComplete}
              />
            </clipPath>
          </defs>

          <g clipPath="url(#silkDrop)">

            <rect x="0" y="0" width="1440" height="900" fill="url(#fabricMain)" />
            <rect x="0" y="0" width="1440" height="220" fill="url(#topGlow)" />

            {folds.map((fold) => (
              <g key={fold.light}>
                <path d={fold.shadow} fill="rgba(0, 0, 0, 0.18)" />
                <path
                  d={fold.light}
                  stroke="rgba(255, 252, 240, 0.075)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            ))}

            <path
              d="M-20 140 C230 78, 390 210, 630 148 C882 82, 1068 208, 1460 110 L1460 318 C1114 368, 882 302, 648 350 C416 398, 200 330, -20 384 Z"
              fill="url(#fabricSheen)"
            />
            <rect x="0" y="0" width="1440" height="6" fill="url(#goldBar)" />
            <path
              d="M0 854 C120 884, 242 836, 362 865 C486 895, 598 840, 722 870 C846 900, 952 844, 1084 872 C1216 900, 1328 846, 1440 864 L1440 900 L0 900 Z"
              fill="rgba(0, 0, 0, 0.24)"
            />
            <path
              d="M0 892 Q180 882 360 892 Q540 902 720 892 Q900 882 1080 892 Q1260 902 1440 892 L1440 900 L0 900 Z"
              fill="#C9A227"
              opacity="0.58"
            />

          </g>
        </svg>
      </motion.div>
    </div>
  );
}

function Particles() {
  const particles = Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    bottom: `${Math.random() * 40}%`,
    size: Math.random() * 3.5 + 1,
    duration: Math.random() * 9 + 7,
    delay: Math.random() * 6,
  }));

  return (
    <div className={styles.particles} aria-hidden="true">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={styles.particle}
          style={{
            left: particle.left,
            bottom: particle.bottom,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: ['0vh', '-115vh'],
            opacity: [0, 0.7, 0.4, 0],
            scale: [1, 0.4],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const [curtainDone, setCurtainDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;

    if (!section || !bg) {
      return undefined;
    }

    const state = {
      currentX: 0,
      currentY: -10,
      currentScale: 1.02,
      targetX: 0,
      targetY: -10,
      targetScale: 1.02,
    };

    const minScale = 1.0;
    const maxScale = 1.02;
    const baseY = -10;
    const start = performance.now();
    let rafId = 0;

    const setTargetFromPointer = (clientX, clientY) => {
      const rect = section.getBoundingClientRect();
      const relativeX = (clientX - rect.left) / rect.width;
      const relativeY = (clientY - rect.top) / rect.height;
      const offsetX = relativeX - 0.5;
      const offsetY = relativeY - 0.5;
      const desiredScale = 1.01 - Math.abs(offsetX) * 0.01 - Math.abs(offsetY) * 0.01;
      const clampedScale = Math.max(minScale, Math.min(maxScale, desiredScale));
      const zoomOutLocked = desiredScale <= minScale + 0.001;

      state.targetScale = clampedScale;
      state.targetX = offsetX * 18;
      state.targetY = baseY + offsetY * 11 - (zoomOutLocked ? Math.max(0, relativeY - 0.28) * 14 : 0);
    };

    const handlePointerMove = (event) => setTargetFromPointer(event.clientX, event.clientY);
    const handlePointerLeave = () => {
      state.targetX = 0;
      state.targetY = baseY;
      state.targetScale = 1.0;
    };

    const frame = (now) => {
      const elapsed = (now - start) / 1000;
      state.currentX += (state.targetX - state.currentX) * 0.07;
      state.currentY += (state.targetY - state.currentY) * 0.07;
      state.currentScale += (state.targetScale - state.currentScale) * 0.06;

      const idleX = Math.sin(elapsed * 0.55) * 2.4;
      const idleY = Math.cos(elapsed * 0.4) * 1.8;

      bg.style.transform = `translate3d(${(state.currentX + idleX).toFixed(2)}px, ${(state.currentY + idleY).toFixed(2)}px, 0) scale(${state.currentScale.toFixed(4)})`;
      rafId = window.requestAnimationFrame(frame);
    };

    section.addEventListener('pointermove', handlePointerMove);
    section.addEventListener('pointerleave', handlePointerLeave);
    rafId = window.requestAnimationFrame(frame);

    return () => {
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.hero}>
      <div className={styles.bgImage}>
        <img
          ref={bgRef}
          src="/hero-bg.png"
          alt="Handcrafted festive celebration space"
          className={styles.bgPhoto}
        />
      </div>

      <div className={styles.warmOverlay} />
      <div className={styles.vignette} />

      {curtainDone && <Particles />}

      <Curtain onComplete={() => setCurtainDone(true)} />

      <AnimatePresence>
        {curtainDone && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <div className={styles.toranBar} />
            <ToranSVG />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {curtainDone && (
          <motion.nav
            className={styles.nav}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          >
            <Link href="/" className={styles.navLogo} aria-label="Krishna Hands home">
              <span className={styles.navLogoFrame}>
                <Image
                  src="/brand-img.png"
                  alt="Krishna Hands Logo Graphic"
                  fill
                  sizes="48px"
                  className={styles.navLogoImage}
                  priority
                />
              </span>
              <span className={styles.navLogoText}>Krishna Hands</span>
            </Link>

            <button
              className={`${styles.hamburger} ${menuOpen ? styles.hamburgerActive : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu navigation"
            >
              <span className={styles.line1}></span>
              <span className={styles.line2}></span>
              <span className={styles.line3}></span>
            </button>

            <ul className={`${styles.navLinks} ${menuOpen ? styles.navLinksActive : ''}`}>
              <li><Link href="/occasions" onClick={() => setMenuOpen(false)}>Occasions</Link></li>
              <li><Link href="/collections" onClick={() => setMenuOpen(false)}>Collections</Link></li>
              <li><Link href="/custom" onClick={() => setMenuOpen(false)}>Custom Orders</Link></li>
              <li><Link href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</Link></li>
              {menuOpen && (
                <li style={{ marginTop: '12px', width: '100%' }}>
                  <Link
                    href="/contact"
                    className={styles.navCta}
                    style={{ display: 'inline-block', width: '100%', textAlign: 'center' }}
                    onClick={() => setMenuOpen(false)}
                  >
                    Contact Us
                  </Link>
                </li>
              )}
            </ul>
            <Link href="/contact" className={styles.navCta}>Contact Us</Link>
          </motion.nav>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {curtainDone && (
          <div className={styles.content}>
            <motion.div
              className={styles.heroBrand}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.12}
            >
              <span className={styles.heroBrandFrame}>
                <Image
                  src="/brand-img.png"
                  alt="Krishna Hands brand artwork"
                  fill
                  sizes="180px"
                  className={styles.heroBrandImage}
                  priority
                />
              </span>
            </motion.div>

            <motion.p
              className={styles.eyebrow}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.2}
            >
              Handmade with love | Divine Touch to Every Celebration
            </motion.p>

            <motion.h1
              className={styles.mainHeading}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.38}
            >
              Crafted For
              <br />
              <em>Beautiful Celebrations</em>
            </motion.h1>

            <motion.p
              className={styles.subHeading}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.54}
            >
              Handmade details for every occasion
            </motion.p>

            <motion.div
              className={styles.divider}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.66}
            >
              <div className={styles.dividerLine} />
              <div className={styles.dividerDot} />
              <div className={styles.dividerDotSm} />
              <div className={styles.dividerDot} />
              <div className={styles.dividerLine} />
            </motion.div>

            <motion.div
              className={styles.occasions}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.78}
            >
              {['Wedding', 'Diwali', 'Rakhi', 'Housewarming', 'Return Gifts'].map((occasion) => (
                <span key={occasion} className={styles.pill}>{occasion}</span>
              ))}
            </motion.div>

            <motion.div
              className={styles.ctaRow}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.92}
            >
              <Link href="/collections">
                <button className={styles.ctaPrimary}>Explore Collections</button>
              </Link>

              <Link href="/custom">
                <button className={styles.ctaSecondary}>Custom Order</button>
              </Link>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {curtainDone && (
          <motion.div
            className={styles.scrollHint}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
          >
            <span className={styles.scrollText}></span>
            <motion.div
              className={styles.scrollLine}
              animate={{ scaleY: [1, 0.5, 1], opacity: [0.55, 0.18, 0.55] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
