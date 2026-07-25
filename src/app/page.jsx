'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Hero from '@/components/Hero';
import ContactModal from '@/components/ContactModal';
import { CATEGORIES, PRODUCTS, TESTIMONIALS } from '@/data/samples';
import { fetchCategories, fetchProducts } from '@/services/api';
import styles from './Home.module.css';

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState('');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const categorySliderRef = useRef(null);
  const productSliderRef = useRef(null);
  const testimonialSliderRef = useRef(null);

  const handleContactClick = (itemName) => {
    setSelectedItem(itemName);
    setModalOpen(true);
  };

  useEffect(() => {
    async function loadData() {
      try {
        const fetchedCats = await fetchCategories();
        setCategories(fetchedCats);
        const fetchedProds = await fetchProducts(fetchedCats);
        setProducts(fetchedProds);
      } catch (err) {
        console.error("Failed to load backend data:", err);
      }
    }
    loadData();
  }, []);

  const featuredProducts = [...products]
    .sort((a, b) => {
      const dateA = new Date(a.updatedAt || a.createdAt || 0);
      const dateB = new Date(b.updatedAt || b.createdAt || 0);
      return dateB - dateA;
    })
    .slice(0, 3);

  useEffect(() => {
    const setupAutoScroll = (sliderRef, cardSelector) => {
      const slider = sliderRef.current;
      if (!slider) return () => { };

      let intervalId;

      const startAutoScroll = () => {
        intervalId = setInterval(() => {
          // Only scroll automatically on mobile and tablets
          if (window.innerWidth > 1024) return;

          const card = slider.querySelector(cardSelector);
          if (!card) return;

          const cardWidth = card.offsetWidth + 20; // card width + gap
          const maxScrollLeft = slider.scrollWidth - slider.clientWidth;

          if (slider.scrollLeft >= maxScrollLeft - 10) {
            slider.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            slider.scrollBy({ left: cardWidth, behavior: 'smooth' });
          }
        }, 3500);
      };

      startAutoScroll();

      const handleMouseEnter = () => clearInterval(intervalId);
      const handleMouseLeave = () => startAutoScroll();
      const handleTouchStart = () => clearInterval(intervalId);

      slider.addEventListener('mouseenter', handleMouseEnter);
      slider.addEventListener('mouseleave', handleMouseLeave);
      slider.addEventListener('touchstart', handleTouchStart);

      return () => {
        clearInterval(intervalId);
        slider.removeEventListener('mouseenter', handleMouseEnter);
        slider.removeEventListener('mouseleave', handleMouseLeave);
        slider.removeEventListener('touchstart', handleTouchStart);
      };
    };

    const cleanupCategory = setupAutoScroll(categorySliderRef, `.${styles.categoryCard}`);
    const cleanupProduct = setupAutoScroll(productSliderRef, `.${styles.productCard}`);
    const cleanupTestimonial = setupAutoScroll(testimonialSliderRef, `.${styles.testimonialCard}`);

    return () => {
      cleanupCategory();
      cleanupProduct();
      cleanupTestimonial();
    };
  }, []);

  return (
    <main>
      <Hero />

      {/* Featured Products Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>
            Bespoke <em>Highlights</em>
          </h2>
          <div className={styles.divider}>
            <div className={styles.dividerLine} />
            <div className={styles.dividerDot} />
            <div className={styles.dividerLine} />
          </div>
          <p className={styles.subtitle}>
            A showcase of our most popular signature items, representing a blend of beauty, festivity, and cultural heritage.
          </p>

          <div ref={productSliderRef} className={styles.productGrid}>
            {featuredProducts.map((product) => (
              <div key={product.id} className={styles.productCard}>
                <div className={styles.imageWrapper}>
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover"
                      style={{ objectFit: 'cover' }}
                      unoptimized
                    />
                  ) : (
                    <div style={{
                      fontSize: '4.5rem',
                      opacity: 0.85,
                      filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.4))'
                    }}>
                      {(product.category || '').includes('toran') || (product.category || '').includes('door') ? '🚪' :
                        (product.category || '').includes('jewel') || (product.category || '').includes('neck') ? '💎' :
                          (product.category || '').includes('gift') || (product.category || '').includes('potli') ? '🎁' :
                            (product.category || '').includes('card') || (product.category || '').includes('envelope') ? '💌' :
                              (product.category || '').includes('rakhi') ? '🧵' : '🪔'}
                    </div>
                  )}
                </div>
                <div className={styles.productInfo}>
                  <span className={styles.productCategory}>
                    {categories.find(c => c.id === product.category)?.name}
                  </span>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <p className={styles.productDesc}>{product.description}</p>
                  <div className={styles.priceRow}>
                    <span className={styles.price}>{product.priceRange}</span>
                    <button
                      className={styles.btnContact}
                      onClick={() => handleContactClick(product.name)}
                    >
                      Contact Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship & Values Section */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>
            Our <em>Craftsmanship</em>
          </h2>
          <div className={styles.divider}>
            <div className={styles.dividerLine} />
            <div className={styles.dividerDot} />
            <div className={styles.dividerLine} />
          </div>
          <p className={styles.subtitle}>
            Every design at Krishna Hands is born from an art-first approach, ensuring the highest devotion to traditional styling.
          </p>

          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <h3 className={styles.valueTitle}>100% Handcrafted</h3>
              <p className={styles.valueText}>
                No machinery or automated templates. Every bead is hand-threaded, every leaf hand-drawn, and every knot hand-tied.
              </p>
            </div>
            <div className={styles.valueCard}>
              <h3 className={styles.valueTitle}>Fully Customizable</h3>
              <p className={styles.valueText}>
                Need a specific length, colour scheme, or floral assortment? We work closely with you to customise designs for your precise space.
              </p>
            </div>
            <div className={styles.valueCard}>
              <h3 className={styles.valueTitle}>Premium Heritage Materials</h3>
              <p className={styles.valueText}>
                We source top-grade velvet fabrics, high-sheen beads, natural clay diyas, and authentic silk threads to make sure your items last.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections Section */}
      <section className={`${styles.section} ${styles.collectionsSection}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>
            Explore Our <em>Collections</em>
          </h2>
          <div className={styles.divider}>
            <div className={styles.dividerLine} />
            <div className={styles.dividerDot} />
            <div className={styles.dividerLine} />
          </div>
          <p className={styles.subtitle}>
            Explore our curated categories of authentic handmade creations, tailored to enrich your home, wedding, and festive environments.
          </p>

          <div ref={categorySliderRef} className={styles.categoryGrid}>
            {categories.map((category) => (
              <div key={category.id} className={styles.categoryCard}>
                <h3 className={styles.categoryName}>{category.name}</h3>
                <p className={styles.categoryDesc}>{category.description}</p>
                <Link href={`/collections#${category.id}`} className={styles.categoryLink}>
                  View Collection
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>
            Customer <em>Stories</em>
          </h2>
          <div className={styles.divider}>
            <div className={styles.dividerLine} />
            <div className={styles.dividerDot} />
            <div className={styles.dividerLine} />
          </div>
          <p className={styles.subtitle}>
            Hear what our patrons say about the divine touch we bring to their festive events.
          </p>

          <div ref={testimonialSliderRef} className={styles.testimonialGrid}>
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className={styles.testimonialCard}>
                <p className={styles.quote}>"{testimonial.quote}"</p>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{testimonial.name}</span>
                  <span className={styles.authorLocation}>{testimonial.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box Section */}
      {/* <section className={styles.section} style={{ paddingBottom: '100px' }}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <h2 className={styles.ctaTitle}>Have a Custom Vision?</h2>
            <p className={styles.ctaText}>
              We specialise in bringing bespoke designs to life. Share your requirements, material choices, and color theme, and we'll create the perfect custom piece for you.
            </p>
            <Link href="/custom" className={styles.ctaButton}>
              Request Custom Order
            </Link>
          </div>
        </div>
      </section> */}

      {/* Global Inquire Modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        itemName={selectedItem}
      />
    </main>
  );
}