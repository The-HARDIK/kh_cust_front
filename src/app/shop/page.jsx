'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { fetchCategories, fetchProducts } from '@/services/api';
import ContactModal from '@/components/ContactModal';
import styles from './shop.module.css';

export default function Shop() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItemName, setSelectedItemName] = useState('');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const handleContactClick = (itemName) => {
    setSelectedItemName(itemName);
    setModalOpen(true);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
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

  const filterTabs = [
    { id: 'all', name: 'All Categories' },
    ...categories
  ];

  // Filter logic
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      product.name.toLowerCase().includes(searchLower) ||
      product.description.toLowerCase().includes(searchLower) ||
      (product.materials && product.materials.some(material => material.toLowerCase().includes(searchLower)));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className={styles.container}>
      {/* Header section */}
      <section className={styles.headerSection}>
        <h1 className={styles.title}>
          Browse <em>Our Catalog</em>
        </h1>
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <div className={styles.dividerDot} />
          <div className={styles.dividerLine} />
        </div>
        <p className={styles.subtitle}>
          Explore our full range of handcrafted designs. Every item can be modified in size or color palette. Select "Contact Now" on any product to inquire about customization and prices.
        </p>
      </section>

      {/* Control panel (Search + Filters) */}
      <section className={styles.controlPanel}>
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Search products by name, material, e.g. Pearl, Kundan, Toran..."
            value={searchQuery}
            onChange={handleSearchChange}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.filterRow}>
          <div className={styles.categoryGroup}>
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`${styles.filterBtn} ${selectedCategory === tab.id ? styles.filterBtnActive : ''}`}
              >
                {tab.id === 'all' ? tab.name : tab.name.split(' (')[0]}
              </button>
            ))}
          </div>

          <span className={styles.resultsCount}>
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          </span>
        </div>
      </section>

      {/* Products Grid */}
      <section className={styles.grid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.visualCol} style={{ position: 'relative' }}>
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
                <span className={styles.prodCategory}>
                  {categories.find(c => c.id === product.category)?.name}
                </span>
                <h3 className={styles.prodTitle}>{product.name}</h3>
                <p className={styles.prodDesc}>{product.description}</p>
                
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
          ))
        ) : (
          <div className={styles.emptyState}>
            <h3 className={styles.emptyTitle}>No items matched your search</h3>
            <p className={styles.emptyText}>
              Try refining your query, resetting the category filter, or request a custom order if you have something specific in mind.
            </p>
          </div>
        )}
      </section>

      {/* Global inquiry modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        itemName={selectedItemName}
      />
    </div>
  );
}
