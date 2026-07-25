'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/samples';
import { fetchCategories, fetchProducts } from '@/services/api';
import ContactModal from '@/components/ContactModal';
import styles from './occasions.module.css';

const OCC_TO_CATEGORY_KEYWORDS = {
  wedding: ['jewelry', 'jewel', 'necklace', 'earring', 'jhumka'],
  diwali: ['toran', 'door', 'hanging'],
  rakhi: ['rakhi', 'thread', 'lumba'],
  housewarming: ['diwali', 'decor', 'diya', 'candle', 'bandewall', 'medallion'],
  gifts: ['gift', 'giveaway', 'box', 'potli', 'bag']
};

export default function OccasionsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState('');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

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

  const occasions = [
    {
      id: 'wedding',
      name: 'Wedding Celebrations',
      description: 'Make your big day unforgettable with handmade details. From customized floral Haldi & Mehendi jewelry to calligraphed card envelopes and premium velvet gift bags.',
      itemIds: ['jewel-01', 'jewel-02', 'gift-01', 'card-02']
    },
    {
      id: 'diwali',
      name: 'Diwali Festive Decor',
      description: 'Welcome prosperity with light. Intricately hand-painted clay diyas, floating lotus wax candle sets, and bright traditional door borders.',
      itemIds: ['diwali-01', 'diwali-02', 'toran-01']
    },
    {
      id: 'rakhi',
      name: 'Raksha Bandhan',
      description: 'Honor the brother-sister bond with artisan rakhis. Made with sandalwood beads, pearl accents, silk threads, and matching bhaiya-bhabhi lumba set tassels.',
      itemIds: ['rakhi-01', 'rakhi-02']
    },
    {
      id: 'housewarming',
      name: 'Housewarming / Griha Pravesh',
      description: 'Bless your new space. Auspicious Shubh-Labh medallions, mango-leaf pearl torans, and vertical lotus hangings for pooja rooms.',
      itemIds: ['toran-01', 'toran-02', 'toran-03']
    },
    {
      id: 'gifts',
      name: 'Return Gifts & Giveaways',
      description: 'Express gratitude to guests with custom favors. Traditional potli bag sets, calligraphed cash sleeves, and hand-painted dry fruit boxes.',
      itemIds: ['gift-01', 'gift-02', 'card-01']
    }
  ];

  const getOccProducts = (occ) => {
    const keywords = OCC_TO_CATEGORY_KEYWORDS[occ.id] || [];
    const matchedCategory = categories.find(c => {
      const searchStr = `${c.name} ${c.id}`.toLowerCase();
      return keywords.some(kw => searchStr.includes(kw));
    });

    let displayProducts = [];
    let showMoreUrl = '';

    if (matchedCategory) {
      const categoryProducts = products.filter(p => p.category === matchedCategory.id);
      if (categoryProducts.length > 0) {
        displayProducts = [...categoryProducts]
          .sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0))
          .slice(0, 3);
        showMoreUrl = `/collections#${matchedCategory.id}`;
      } else {
        displayProducts = PRODUCTS.filter(p => occ.itemIds.includes(p.id));
        showMoreUrl = `/collections#${matchedCategory.id}`;
      }
    } else {
      displayProducts = PRODUCTS.filter(p => occ.itemIds.includes(p.id));
    }

    return { displayProducts, showMoreUrl };
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <section className={styles.headerSection}>
        <h1 className={styles.title}>
          Festive <em>Occasions</em>
        </h1>
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <div className={styles.dividerDot} />
          <div className={styles.dividerLine} />
        </div>
        <p className={styles.subtitle}>
          We craft custom pieces specialized for key milestones. Browse our curated catalogs designed to add a divine touch to each celebration.
        </p>
      </section>

      {/* Occasions List */}
      {occasions.map((occ) => {
        const { displayProducts, showMoreUrl } = getOccProducts(occ);
        return (
          <section key={occ.id} className={styles.occSection}>
            <div className={styles.occHeader}>
              <h2 className={styles.occTitle}>{occ.name}</h2>
              <p className={styles.occDesc}>{occ.description}</p>
            </div>

            <div className={styles.productGrid}>
              {displayProducts.map((product) => (
                <div key={product.id} className={styles.productCard}>
                  <h3 className={styles.prodTitle}>{product.name}</h3>
                  <p className={styles.prodDesc}>{product.description}</p>
                  <span className={styles.prodMeta}>
                    <strong>Materials:</strong> {product.materials && product.materials.length > 0 ? product.materials.slice(0, 3).join(', ') : 'Premium materials'}
                  </span>
                  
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
              ))}
            </div>

            {showMoreUrl && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
                <Link href={showMoreUrl} className={styles.showMoreBtn}>
                  Show More
                </Link>
              </div>
            )}
          </section>
        );
      })}

      {/* Global Inquire Modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        itemName={selectedItem}
      />
    </div>
  );
}
