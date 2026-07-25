'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchCategories, fetchProducts } from '@/services/api';
import ContactModal from '@/components/ContactModal';
import styles from './collections.module.css';

export default function CollectionsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState('');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  useEffect(() => {
    if (categories.length > 0 && typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash;
      const elementId = decodeURIComponent(hash.substring(1));
      if (categories.some(c => c.id === elementId)) {
        setSelectedCategory(elementId);
        
        // Scroll to it smoothly once filtered
        const timer = setTimeout(() => {
          const element = document.getElementById(elementId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, [categories, products]);

  const displayedCategories = categories.filter(
    (c) => selectedCategory === 'all' || c.id === selectedCategory
  );

  return (
    <div className={styles.container}>
      {/* Header section */}
      <section className={styles.headerSection}>
        <h1 className={styles.title}>
          Our <em>Collections</em>
        </h1>
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <div className={styles.dividerDot} />
          <div className={styles.dividerLine} />
        </div>
        <p className={styles.subtitle}>
          Browse our traditional handmade products organized by category. Each piece represents a unique design made to order.
        </p>
      </section>

      {/* Category Filters */}
      <nav className={styles.anchorNav} aria-label="Collections categories filter">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`${styles.anchorBtn} ${selectedCategory === 'all' ? styles.anchorBtnActive : ''}`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`${styles.anchorBtn} ${selectedCategory === category.id ? styles.anchorBtnActive : ''}`}
          >
            {category.name.split(' (')[0]}
          </button>
        ))}
      </nav>

      {/* Categories Sections */}
      {displayedCategories.map((category) => {
        const categoryProducts = products.filter(p => p.category === category.id);
        return (
          <section key={category.id} id={category.id} className={styles.catSection}>
            <div className={styles.catHeader}>
              <h2 className={styles.catTitle}>{category.name}</h2>
            </div>
            
            {categoryProducts.length > 0 ? (
              <div className={styles.grid}>
                {categoryProducts.map((product) => (
                  <div key={product.id} className={styles.productCard}>
                    <div className={styles.visualCol} style={{ position: 'relative' }}>
                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 350px"
                          className="object-cover"
                          style={{ objectFit: 'cover' }}
                          unoptimized
                        />
                      ) : (
                        <span className={styles.visualIcon}>
                          {(product.category || '').includes('toran') || (product.category || '').includes('door') ? '🚪' : 
                           (product.category || '').includes('jewel') || (product.category || '').includes('neck') ? '💎' : 
                           (product.category || '').includes('gift') || (product.category || '').includes('potli') ? '🎁' : 
                           (product.category || '').includes('card') || (product.category || '').includes('envelope') ? '💌' : 
                           (product.category || '').includes('rakhi') ? '🧵' : '🪔'}
                        </span>
                      )}
                    </div>
                    <div className={styles.cardInfo}>
                      <h3 className={styles.prodTitle}>{product.name}</h3>
                      <p className={styles.prodDesc}>{product.description}</p>
                      
                      <div className={styles.metaList}>
                        <div className={styles.metaItem}>
                          <strong>Dimensions:</strong> {product.dimensions}
                        </div>
                        <div className={styles.metaItem}>
                          <strong>Materials:</strong> {product.materials ? product.materials.join(', ') : 'Premium Materials'}
                        </div>
                      </div>

                      <div className={styles.priceRow}>
                        <span className={styles.price}>{product.priceRange}</span>
                        <button
                          className={styles.ctaBtn}
                          onClick={() => handleContactClick(product.name)}
                        >
                          Contact Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontFamily: 'var(--font-body)', fontStyle: 'italic', opacity: 0.6, paddingLeft: '8px' }}>
                Items in this category are custom-made on order. Contact us to inquire or review design templates.
              </p>
            )}
          </section>
        );
      })}

      {/* Global inquiry modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        itemName={selectedItem}
      />
    </div>
  );
}
