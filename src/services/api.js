const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

const categoryEmojiKeywords = {
  toran: '🚪',
  door: '🚪',
  hanging: '🚪',
  jewelry: '💎',
  jewel: '💎',
  necklace: '💎',
  earring: '💎',
  jhumka: '💎',
  gift: '🎁',
  giveaway: '🎁',
  box: '🎁',
  potli: '🎁',
  card: '💌',
  envelope: '💌',
  invite: '💌',
  rakhi: '🧵',
  thread: '🧵',
  lumba: '🧵',
  diwali: '🪔',
  decor: '🪔',
  diya: '🪔',
  candle: '🪔'
};

function getCategoryIcon(name, slug) {
  const searchStr = `${name} ${slug}`.toLowerCase();
  for (const [keyword, emoji] of Object.entries(categoryEmojiKeywords)) {
    if (searchStr.includes(keyword)) {
      return emoji;
    }
  }
  return '✨'; // default fallback icon
}

function mapCategory(dbCat) {
  return {
    id: dbCat.slug || dbCat.id,
    dbId: dbCat.id,
    name: dbCat.name,
    icon: getCategoryIcon(dbCat.name, dbCat.slug || ''),
    description: dbCat.description || `Explore our curated selection of handcrafted ${dbCat.name}.`
  };
}

export function mapProduct(dbProduct, categories = []) {
  // Try to find category slug by categoryId
  const categoryObj = categories.find(c => c.dbId === dbProduct.categoryId || c.id === dbProduct.categoryId);
  const categorySlug = categoryObj ? categoryObj.id : (dbProduct.category?.slug || 'unknown');

  let priceRange = `₹${dbProduct.price}`;
  if (dbProduct.offerPrice) {
    priceRange = `₹${dbProduct.offerPrice}`;
  }

  return {
    id: dbProduct.id,
    name: dbProduct.title,
    category: categorySlug,
    description: dbProduct.description || 'No description provided.',
    priceRange,
    materials: ['Premium Materials'],
    dimensions: 'Custom Size',
    image: dbProduct.processedImage || dbProduct.originalImage || '',
    featured: dbProduct.featured || false,
    rawPrice: dbProduct.price,
    rawOfferPrice: dbProduct.offerPrice,
    createdAt: dbProduct.createdAt,
    updatedAt: dbProduct.updatedAt,
  };
}

export async function fetchCategories() {
  try {
    const res = await fetch(`${API_URL}/categories`);
    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
    const json = await res.json();
    return (json.data || []).map(mapCategory);
  } catch (error) {
    console.error('fetchCategories failed:', error);
    return [];
  }
}

export async function fetchProducts(categories = []) {
  try {
    const res = await fetch(`${API_URL}/products`);
    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
    const json = await res.json();
    return (json.data || []).map(p => mapProduct(p, categories));
  } catch (error) {
    console.error('fetchProducts failed:', error);
    return [];
  }
}

export async function fetchAllData() {
  const categories = await fetchCategories();
  const products = await fetchProducts(categories);
  return { categories, products };
}
