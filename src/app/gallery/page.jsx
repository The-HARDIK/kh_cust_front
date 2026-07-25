'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { fetchCategories, fetchProducts } from '@/services/api';
import ContactModal from '@/components/ContactModal';
import styles from './gallery.module.css';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeItem, setActiveItem] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [contactItemName, setContactItemName] = useState('');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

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

  const filterTabs = [
    { id: 'all', name: 'All Work' },
    ...categories.map(c => ({ id: c.id, name: c.name.split(' (')[0] }))
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const openLightbox = (product) => {
    setActiveItem(product);
  };

  const closeLightbox = () => {
    setActiveItem(null);
  };

  const handleContactClick = (name) => {
    setContactItemName(name);
    setModalOpen(true);
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <section className={styles.headerSection}>
        <h1 className={styles.title}>
          Visual <em>Showroom</em>
        </h1>
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <div className={styles.dividerDot} />
          <div className={styles.dividerLine} />
        </div>
        <p className={styles.subtitle}>
          Browse our high-fidelity designs. Each image highlights the meticulous, hand-crafted detail that goes into our traditional creations.
        </p>
      </section>

      {/* Filter Tabs */}
      <div className={styles.filters}>
        {filterTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setSelectedCategory(tab.id)}
            className={`${styles.filterBtn} ${selectedCategory === tab.id ? styles.filterBtnActive : ''}`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className={styles.grid}>
        {filteredProducts.map((product) => {
          const getAspectClass = (id) => {
            // Safe helper for layout aspect classes
            if (!id) return styles.aspectSquare;
            const str = String(id);
            const charCode = str.charCodeAt(str.length - 1);
            if (charCode % 3 === 0) return styles.aspectTall;
            if (charCode % 3 === 1) return styles.aspectTall;
            return styles.aspectSquare;
          };
          const aspectClass = getAspectClass(product.id);

          return (
            <div
              key={product.id}
              className={`${styles.galleryItem} ${aspectClass}`}
              onClick={() => openLightbox(product)}
              style={{ position: 'relative' }}
            >
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1100px) 33vw, 25vw"
                  className="object-cover"
                  style={{ objectFit: 'cover' }}
                  unoptimized
                />
              ) : (
                <div className={styles.itemIcon}>
                  {(product.category || '').includes('toran') || (product.category || '').includes('door') ? '🚪' : 
                   (product.category || '').includes('jewel') || (product.category || '').includes('neck') ? '💎' : 
                   (product.category || '').includes('gift') || (product.category || '').includes('potli') ? '🎁' : 
                   (product.category || '').includes('card') || (product.category || '').includes('envelope') ? '💌' : 
                   (product.category || '').includes('rakhi') ? '🧵' : '🪔'}
                </div>
              )}
              <div className={styles.overlay}>
                <h3 className={styles.itemName}>{product.name}</h3>
                <span className={styles.itemCategory}>
                  {categories.find(c => c.id === product.category)?.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Overlay */}
      {activeItem && (
        <div className={styles.lightboxOverlay} onClick={(e) => e.target === e.currentTarget && closeLightbox()}>
          <div className={styles.lightbox} role="dialog" aria-modal="true">
            <button className={styles.closeBtn} onClick={closeLightbox} aria-label="Close Lightbox">
              &times;
            </button>
            <div className={styles.lightboxVisual} style={{ position: 'relative' }}>
              {activeItem.image ? (
                <Image
                  src={activeItem.image}
                  alt={activeItem.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                  style={{ objectFit: 'cover' }}
                  unoptimized
                />
              ) : (
                <div className={styles.lightboxIcon}>
                  {(activeItem.category || '').includes('toran') || (activeItem.category || '').includes('door') ? '🚪' : 
                   (activeItem.category || '').includes('jewel') || (activeItem.category || '').includes('neck') ? '💎' : 
                   (activeItem.category || '').includes('gift') || (activeItem.category || '').includes('potli') ? '🎁' : 
                   (activeItem.category || '').includes('card') || (activeItem.category || '').includes('envelope') ? '💌' : 
                   (activeItem.category || '').includes('rakhi') ? '🧵' : '🪔'}
                </div>
              )}
            </div>
            <div className={styles.lightboxInfo}>
              <span className={styles.lightboxCategory}>
                {categories.find(c => c.id === activeItem.category)?.name}
              </span>
              <h2 className={styles.lightboxTitle}>{activeItem.name}</h2>
              <p className={styles.lightboxDesc}>{activeItem.description}</p>

              <div className={styles.metaList}>
                <div className={styles.metaItem}>
                  <strong>Dimensions:</strong> {activeItem.dimensions}
                </div>
                <div className={styles.metaItem}>
                  <strong>Materials:</strong> {activeItem.materials ? activeItem.materials.join(', ') : 'Premium Materials'}
                </div>
                <div className={styles.metaItem}>
                  <strong>Estimate Range:</strong> {activeItem.priceRange}
                </div>
              </div>

              <button
                className={styles.ctaBtn}
                onClick={() => {
                  handleContactClick(activeItem.name);
                  closeLightbox();
                }}
              >
                Contact Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Inquiry modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        itemName={contactItemName}
      />
    </div>
  );
}
