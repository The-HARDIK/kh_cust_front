import Link from 'next/link';
import styles from './about.module.css';

export default function About() {
  return (
    <div className={styles.container}>
      {/* Header Section */}
      <section className={styles.headerSection}>
        <h1 className={styles.title}>
          About <em>Krishna Hands</em>
        </h1>
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <div className={styles.dividerDot} />
          <div className={styles.dividerLine} />
        </div>
        <p className={styles.tagline}>
          Bringing a divine, handcrafted touch of traditional elegance to every celebration.
        </p>
      </section>

      {/* Main Story Grid */}
      <section className={styles.grid}>
        <div className={styles.contentCol}>
          <h2 className={styles.heading}>Our Origin</h2>
          <p className={styles.text}>
            Krishna Hands was founded with a simple, singular vision: to preserve the beauty of traditional Indian craftsmanship and weave it seamlessly into modern celebrations. The name reflects our philosophy—every piece is shaped by hands dedicated to divine artistry and premium perfection.
          </p>
          <p className={styles.text}>
            What started as a passionate hobby of creating colorful door hangings (Torans) for friends and family has evolved into a bespoke design studio. Today, we craft a wide array of festive decor, custom shagun cards, exquisite rakhis, and artificial floral jewelry.
          </p>
        </div>
        <div className={styles.visualCol}>
          <div className={styles.visualIcon}>🎨</div>
        </div>
      </section>

      {/* Philosophy Quote Banner */}
      <section className={styles.banner}>
        <p className={styles.bannerQuote}>
          "Craft is not just about assembly. It is a meditation. When we knot a thread or paint a pattern, we embed a blessing of joy and welcome into that home."
        </p>
        <span className={styles.bannerAuthor}>— The Artisan Philosophy</span>
      </section>

      {/* Materials & Detail Grid */}
      <section className={styles.gridAlt}>
        <div className={styles.visualCol} style={{ order: 2 }}>
          <div className={styles.visualIcon}>🪔</div>
        </div>
        <div className={styles.contentCol} style={{ order: 1 }}>
          <h2 className={styles.heading}>Material Authenticity</h2>
          <p className={styles.text}>
            A handmade item is only as good as the raw elements used. We consciously select materials that offer both visual richness and durability:
          </p>
          <ul className={styles.text} style={{ paddingLeft: '20px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong>Premium Velvet & Silk:</strong> Heavy fabrics that hang beautifully and retain color vibrancy.</li>
            <li><strong>Faux Pearls & Gota Patti:</strong> Curated laces, beads, and stone settings that catch light elegantly.</li>
            <li><strong>Eco-friendly clay:</strong> Sourced locally and hand-painted with lead-free, non-toxic colors.</li>
            <li><strong>Sustainably sourced paper:</strong> Heavy cardstock (300+ GSM) that feels premium to hold.</li>
          </ul>
        </div>
      </section>

      {/* Three Pillars */}
      <section style={{ marginTop: '80px' }}>
        <h2 className={styles.heading} style={{ textCombineUpright: 'center', textAlign: 'center', marginBottom: '40px' }}>Our Core Pillars</h2>
        <div className={styles.pillars}>
          <div className={styles.pillarCard}>
            <span className={styles.pillarIcon}>❤️</span>
            <h3 className={styles.pillarTitle}>Artisan Devotion</h3>
            <p className={styles.pillarText}>
              Every item is created step-by-step with patient focus. We treat each order not as a product, but as a unique art piece.
            </p>
          </div>
          <div className={styles.pillarCard}>
            <span className={styles.pillarIcon}>✨</span>
            <h3 className={styles.pillarTitle}>Bespoke Adaptation</h3>
            <p className={styles.pillarText}>
              We believe decor should match the home. We accommodate sizing, palette, and floral preference variations on all designs.
            </p>
          </div>
          <div className={styles.pillarCard}>
            <span className={styles.pillarIcon}>📦</span>
            <h3 className={styles.pillarTitle}>Reliable Delivery</h3>
            <p className={styles.pillarText}>
              We handle fragile hand-painted clay and soft threads with care, ensuring safe, secure packing and timely shipment.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
