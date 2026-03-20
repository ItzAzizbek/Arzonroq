// Comprehensive mock data for Arzonroq — all in Uzbek

export const CATEGORIES = [
  { id: 'smartphones', name: 'Smartfonlar', icon: 'smartphone', color: '#E88B68' },
  { id: 'laptops', name: 'Noutbuklar', icon: 'laptop', color: '#6B8EE8' },
  { id: 'tablets', name: 'Planshetlar', icon: 'tablet', color: '#68C5E8' },
  { id: 'accessories', name: 'Aksessuarlar', icon: 'headphones', color: '#A068E8' },
  { id: 'smartwatches', name: 'Smart soatlar', icon: 'watch', color: '#E8C568' },
  { id: 'audio', name: 'Audio', icon: 'speaker', color: '#68E8A0' },
];

export const STORES = [
  {
    id: 'store_1',
    name: 'Mediapark',
    type: 'online',
    website: 'mediapark.uz',
    logo: null,
    address: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 'store_2',
    name: 'Texnomart',
    type: 'online',
    website: 'texnomart.uz',
    logo: null,
    address: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 'store_3',
    name: 'Olx.uz',
    type: 'online',
    website: 'olx.uz',
    logo: null,
    address: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 'store_4',
    name: 'Malika Bozori — 1A',
    type: 'offline',
    website: null,
    logo: null,
    address: 'Malika savdo markazi, 1-qavat, 1A do\'kon',
    latitude: 41.3111,
    longitude: 69.2797,
  },
  {
    id: 'store_5',
    name: 'Malika Bozori — 24B',
    type: 'offline',
    website: null,
    logo: null,
    address: 'Malika savdo markazi, 2-qavat, 24B do\'kon',
    latitude: 41.3113,
    longitude: 69.2800,
  },
  {
    id: 'store_6',
    name: 'Sergeli Elektron',
    type: 'offline',
    website: null,
    logo: null,
    address: 'Sergeli tumani, Yangi bozor, 15-do\'kon',
    latitude: 41.2340,
    longitude: 69.2240,
  },
  {
    id: 'store_7',
    name: 'Qo\'yliq Tech',
    type: 'offline',
    website: null,
    logo: null,
    address: 'Qo\'yliq bozori, 3-qavat, 7-do\'kon',
    latitude: 41.3500,
    longitude: 69.3400,
  },
  {
    id: 'store_8',
    name: 'Asaxiy.uz',
    type: 'online',
    website: 'asaxiy.uz',
    logo: null,
    address: null,
    latitude: null,
    longitude: null,
  },
  {
    id: 'store_9',
    name: 'Beruniy Tech Plaza',
    type: 'offline',
    website: null,
    logo: null,
    address: 'Beruniy ko\'chasi, 14-uy',
    latitude: 41.3180,
    longitude: 69.2650,
  },
  {
    id: 'store_10',
    name: 'Yunusobod Gadgets',
    type: 'offline',
    website: null,
    logo: null,
    address: 'Yunusobod tumani, Amir Temur ko\'chasi, 92',
    latitude: 41.3650,
    longitude: 69.2850,
  },
];

export const PRODUCTS = [
  // === SMARTPHONES ===
  {
    id: 'prod_1',
    name: 'iPhone 16 Pro Max',
    brand: 'Apple',
    category: 'smartphones',
    image: 'https://picsum.photos/seed/iphone16pm/400/400',
    description: '256 GB, Titanium Desert, A18 Pro chip, 48 MP kamera tizimi, Super Retina XDR OLED 6.9"',
    specs: {
      'Xotira': '256 GB',
      'Rang': 'Titanium Desert',
      'Protsessor': 'A18 Pro',
      'Kamera': '48 MP + 48 MP + 12 MP',
      'Ekran': '6.9" Super Retina XDR OLED',
      'Batareya': '4685 mAh',
    },
    trending: true,
    newArrival: false,
  },
  {
    id: 'prod_2',
    name: 'Samsung Galaxy S25 Ultra',
    brand: 'Samsung',
    category: 'smartphones',
    image: 'https://picsum.photos/seed/s25ultra/400/400',
    description: '512 GB, Titanium Black, Snapdragon 8 Elite, 200 MP kamera, Dynamic AMOLED 2X 6.9"',
    specs: {
      'Xotira': '512 GB',
      'Rang': 'Titanium Black',
      'Protsessor': 'Snapdragon 8 Elite',
      'Kamera': '200 MP + 50 MP + 10 MP + 50 MP',
      'Ekran': '6.9" Dynamic AMOLED 2X',
      'Batareya': '5000 mAh',
    },
    trending: true,
    newArrival: true,
  },
  {
    id: 'prod_3',
    name: 'Xiaomi 15 Pro',
    brand: 'Xiaomi',
    category: 'smartphones',
    image: 'https://picsum.photos/seed/xiaomi15pro/400/400',
    description: '256 GB, Qora, Snapdragon 8 Elite, 50 MP Leica kamera, LTPO AMOLED 6.73"',
    specs: {
      'Xotira': '256 GB',
      'Rang': 'Qora',
      'Protsessor': 'Snapdragon 8 Elite',
      'Kamera': '50 MP + 50 MP + 50 MP',
      'Ekran': '6.73" LTPO AMOLED',
      'Batareya': '6100 mAh',
    },
    trending: true,
    newArrival: true,
  },
  {
    id: 'prod_4',
    name: 'iPhone 16',
    brand: 'Apple',
    category: 'smartphones',
    image: 'https://picsum.photos/seed/iphone16/400/400',
    description: '128 GB, Ko\'k, A18 chip, 48 MP kamera, Super Retina XDR OLED 6.1"',
    specs: {
      'Xotira': '128 GB',
      'Rang': 'Ko\'k',
      'Protsessor': 'A18',
      'Kamera': '48 MP + 12 MP',
      'Ekran': '6.1" Super Retina XDR OLED',
      'Batareya': '3561 mAh',
    },
    trending: false,
    newArrival: false,
  },
  {
    id: 'prod_5',
    name: 'Samsung Galaxy A55',
    brand: 'Samsung',
    category: 'smartphones',
    image: 'https://picsum.photos/seed/a55/400/400',
    description: '128 GB, Awesome Iceblue, Exynos 1480, 50 MP kamera, Super AMOLED 6.6"',
    specs: {
      'Xotira': '128 GB',
      'Rang': 'Awesome Iceblue',
      'Protsessor': 'Exynos 1480',
      'Kamera': '50 MP + 12 MP + 5 MP',
      'Ekran': '6.6" Super AMOLED',
      'Batareya': '5000 mAh',
    },
    trending: false,
    newArrival: false,
  },

  // === LAPTOPS ===
  {
    id: 'prod_6',
    name: 'MacBook Air M3',
    brand: 'Apple',
    category: 'laptops',
    image: 'https://picsum.photos/seed/macbookairm3/400/400',
    description: '8 GB RAM, 256 GB SSD, M3 chip, 15.3" Liquid Retina, Midnight',
    specs: {
      'RAM': '8 GB',
      'Xotira': '256 GB SSD',
      'Protsessor': 'Apple M3',
      'Ekran': '15.3" Liquid Retina',
      'Rang': 'Midnight',
      'Batareya': '18 soat',
    },
    trending: true,
    newArrival: false,
  },
  {
    id: 'prod_7',
    name: 'Lenovo IdeaPad Slim 5',
    brand: 'Lenovo',
    category: 'laptops',
    image: 'https://picsum.photos/seed/ideapad5/400/400',
    description: '16 GB RAM, 512 GB SSD, AMD Ryzen 7 7730U, 16" IPS, Cloud Grey',
    specs: {
      'RAM': '16 GB',
      'Xotira': '512 GB SSD',
      'Protsessor': 'AMD Ryzen 7 7730U',
      'Ekran': '16" IPS',
      'Rang': 'Cloud Grey',
      'Batareya': '12 soat',
    },
    trending: false,
    newArrival: true,
  },
  {
    id: 'prod_8',
    name: 'HP Pavilion 15',
    brand: 'HP',
    category: 'laptops',
    image: 'https://picsum.photos/seed/hppav15/400/400',
    description: '8 GB RAM, 512 GB SSD, Intel Core i5-1335U, 15.6" FHD IPS, Kumush',
    specs: {
      'RAM': '8 GB',
      'Xotira': '512 GB SSD',
      'Protsessor': 'Intel Core i5-1335U',
      'Ekran': '15.6" FHD IPS',
      'Rang': 'Kumush',
      'Batareya': '8 soat',
    },
    trending: false,
    newArrival: false,
  },

  // === TABLETS ===
  {
    id: 'prod_9',
    name: 'iPad Air M2',
    brand: 'Apple',
    category: 'tablets',
    image: 'https://picsum.photos/seed/ipadairm2/400/400',
    description: '128 GB, WiFi, Space Grey, M2 chip, 11" Liquid Retina',
    specs: {
      'Xotira': '128 GB',
      'Aloqa': 'WiFi',
      'Protsessor': 'Apple M2',
      'Ekran': '11" Liquid Retina',
      'Rang': 'Space Grey',
    },
    trending: false,
    newArrival: true,
  },
  {
    id: 'prod_10',
    name: 'Samsung Galaxy Tab S9 FE',
    brand: 'Samsung',
    category: 'tablets',
    image: 'https://picsum.photos/seed/tabs9fe/400/400',
    description: '128 GB, WiFi, Kulrang, Exynos 1380, 10.9" TFT',
    specs: {
      'Xotira': '128 GB',
      'Aloqa': 'WiFi',
      'Protsessor': 'Exynos 1380',
      'Ekran': '10.9" TFT',
      'Rang': 'Kulrang',
    },
    trending: false,
    newArrival: false,
  },

  // === ACCESSORIES ===
  {
    id: 'prod_11',
    name: 'AirPods Pro 2',
    brand: 'Apple',
    category: 'accessories',
    image: 'https://picsum.photos/seed/airpodspro2/400/400',
    description: 'USB-C, Shovqinni bekor qilish, Adaptive Audio, MagSafe qutisi',
    specs: {
      'Ulanish': 'Bluetooth 5.3',
      'Shovqin bekor qilish': 'Ha',
      'Batareya': '6 soat (30 soat quti bilan)',
      'Zaryadlash': 'USB-C, MagSafe',
    },
    trending: true,
    newArrival: false,
  },
  {
    id: 'prod_12',
    name: 'Samsung Galaxy Buds3 Pro',
    brand: 'Samsung',
    category: 'accessories',
    image: 'https://picsum.photos/seed/buds3pro/400/400',
    description: 'Shovqinni bekor qilash, 360 Audio, IP57, Kumush',
    specs: {
      'Ulanish': 'Bluetooth 5.4',
      'Shovqin bekor qilish': 'Ha',
      'Batareya': '7 soat (30 soat quti bilan)',
      'Suv himoyasi': 'IP57',
    },
    trending: false,
    newArrival: true,
  },

  // === SMARTWATCHES ===
  {
    id: 'prod_13',
    name: 'Apple Watch Ultra 2',
    brand: 'Apple',
    category: 'smartwatches',
    image: 'https://picsum.photos/seed/awultra2/400/400',
    description: '49mm, Titanium, GPS + Cellular, Always-On Retina LTPO OLED',
    specs: {
      'O\'lcham': '49 mm',
      'Materiali': 'Titanium',
      'Aloqa': 'GPS + Cellular',
      'Ekran': 'Always-On Retina LTPO OLED',
      'Suv himoyasi': '100 m',
      'Batareya': '36 soat',
    },
    trending: true,
    newArrival: false,
  },
  {
    id: 'prod_14',
    name: 'Samsung Galaxy Watch 7',
    brand: 'Samsung',
    category: 'smartwatches',
    image: 'https://picsum.photos/seed/gw7/400/400',
    description: '44mm, Yashil, GPS, Super AMOLED, Exynos W1000',
    specs: {
      'O\'lcham': '44 mm',
      'Materiali': 'Alyuminiy',
      'Aloqa': 'GPS + Bluetooth',
      'Ekran': 'Super AMOLED',
      'Suv himoyasi': '50 m',
      'Batareya': '30 soat',
    },
    trending: false,
    newArrival: true,
  },

  // === AUDIO ===
  {
    id: 'prod_15',
    name: 'JBL Charge 5',
    brand: 'JBL',
    category: 'audio',
    image: 'https://picsum.photos/seed/jblcharge5/400/400',
    description: 'Portativ kolonka, IP67, 20 soat batareya, PartyBoost, Qora',
    specs: {
      'Quvvat': '30 W',
      'Batareya': '20 soat',
      'Suv himoyasi': 'IP67',
      'Bluetooth': '5.1',
      'Rang': 'Qora',
    },
    trending: false,
    newArrival: false,
  },
  {
    id: 'prod_16',
    name: 'Sony WH-1000XM5',
    brand: 'Sony',
    category: 'audio',
    image: 'https://picsum.photos/seed/sonywh1000xm5/400/400',
    description: 'Shovqinni bekor qilish naushnik, 30 soat batareya, LDAC, Qora',
    specs: {
      'Turi': 'Quloq ustidagi',
      'Shovqin bekor qilish': 'Ha',
      'Batareya': '30 soat',
      'Bluetooth': '5.2, LDAC',
      'Rang': 'Qora',
    },
    trending: true,
    newArrival: false,
  },
];

// Prices: random realistic Uzbek sum prices (in UZS)
export const PRICES = [
  // iPhone 16 Pro Max
  { productId: 'prod_1', storeId: 'store_1', price: 18990000 },
  { productId: 'prod_1', storeId: 'store_2', price: 19200000 },
  { productId: 'prod_1', storeId: 'store_4', price: 17800000 },
  { productId: 'prod_1', storeId: 'store_5', price: 18100000 },
  { productId: 'prod_1', storeId: 'store_8', price: 19500000 },
  { productId: 'prod_1', storeId: 'store_9', price: 17500000 },

  // Samsung Galaxy S25 Ultra
  { productId: 'prod_2', storeId: 'store_1', price: 17500000 },
  { productId: 'prod_2', storeId: 'store_2', price: 17200000 },
  { productId: 'prod_2', storeId: 'store_3', price: 16800000 },
  { productId: 'prod_2', storeId: 'store_4', price: 16200000 },
  { productId: 'prod_2', storeId: 'store_7', price: 16500000 },
  { productId: 'prod_2', storeId: 'store_10', price: 16900000 },

  // Xiaomi 15 Pro
  { productId: 'prod_3', storeId: 'store_1', price: 8990000 },
  { productId: 'prod_3', storeId: 'store_2', price: 9200000 },
  { productId: 'prod_3', storeId: 'store_3', price: 8500000 },
  { productId: 'prod_3', storeId: 'store_5', price: 8200000 },
  { productId: 'prod_3', storeId: 'store_6', price: 8100000 },
  { productId: 'prod_3', storeId: 'store_9', price: 8700000 },

  // iPhone 16
  { productId: 'prod_4', storeId: 'store_1', price: 14500000 },
  { productId: 'prod_4', storeId: 'store_2', price: 14800000 },
  { productId: 'prod_4', storeId: 'store_8', price: 14200000 },
  { productId: 'prod_4', storeId: 'store_4', price: 13800000 },
  { productId: 'prod_4', storeId: 'store_10', price: 14100000 },

  // Samsung Galaxy A55
  { productId: 'prod_5', storeId: 'store_1', price: 4200000 },
  { productId: 'prod_5', storeId: 'store_2', price: 4100000 },
  { productId: 'prod_5', storeId: 'store_3', price: 3900000 },
  { productId: 'prod_5', storeId: 'store_6', price: 3800000 },
  { productId: 'prod_5', storeId: 'store_7', price: 3950000 },

  // MacBook Air M3
  { productId: 'prod_6', storeId: 'store_1', price: 19800000 },
  { productId: 'prod_6', storeId: 'store_2', price: 20500000 },
  { productId: 'prod_6', storeId: 'store_8', price: 19500000 },
  { productId: 'prod_6', storeId: 'store_4', price: 18900000 },
  { productId: 'prod_6', storeId: 'store_9', price: 19200000 },

  // Lenovo IdeaPad Slim 5
  { productId: 'prod_7', storeId: 'store_1', price: 9500000 },
  { productId: 'prod_7', storeId: 'store_2', price: 9800000 },
  { productId: 'prod_7', storeId: 'store_5', price: 8900000 },
  { productId: 'prod_7', storeId: 'store_6', price: 9100000 },

  // HP Pavilion 15
  { productId: 'prod_8', storeId: 'store_1', price: 7800000 },
  { productId: 'prod_8', storeId: 'store_2', price: 8100000 },
  { productId: 'prod_8', storeId: 'store_3', price: 7500000 },
  { productId: 'prod_8', storeId: 'store_7', price: 7200000 },

  // iPad Air M2
  { productId: 'prod_9', storeId: 'store_1', price: 10500000 },
  { productId: 'prod_9', storeId: 'store_2', price: 10800000 },
  { productId: 'prod_9', storeId: 'store_8', price: 10200000 },
  { productId: 'prod_9', storeId: 'store_4', price: 9900000 },

  // Samsung Galaxy Tab S9 FE
  { productId: 'prod_10', storeId: 'store_1', price: 5200000 },
  { productId: 'prod_10', storeId: 'store_2', price: 5400000 },
  { productId: 'prod_10', storeId: 'store_6', price: 4900000 },
  { productId: 'prod_10', storeId: 'store_10', price: 5100000 },

  // AirPods Pro 2
  { productId: 'prod_11', storeId: 'store_1', price: 3800000 },
  { productId: 'prod_11', storeId: 'store_2', price: 3900000 },
  { productId: 'prod_11', storeId: 'store_8', price: 3700000 },
  { productId: 'prod_11', storeId: 'store_4', price: 3400000 },
  { productId: 'prod_11', storeId: 'store_5', price: 3500000 },

  // Samsung Galaxy Buds3 Pro
  { productId: 'prod_12', storeId: 'store_1', price: 2800000 },
  { productId: 'prod_12', storeId: 'store_2', price: 2900000 },
  { productId: 'prod_12', storeId: 'store_3', price: 2600000 },
  { productId: 'prod_12', storeId: 'store_7', price: 2500000 },

  // Apple Watch Ultra 2
  { productId: 'prod_13', storeId: 'store_1', price: 12500000 },
  { productId: 'prod_13', storeId: 'store_8', price: 12200000 },
  { productId: 'prod_13', storeId: 'store_4', price: 11800000 },
  { productId: 'prod_13', storeId: 'store_9', price: 12000000 },

  // Samsung Galaxy Watch 7
  { productId: 'prod_14', storeId: 'store_1', price: 4500000 },
  { productId: 'prod_14', storeId: 'store_2', price: 4600000 },
  { productId: 'prod_14', storeId: 'store_5', price: 4200000 },
  { productId: 'prod_14', storeId: 'store_10', price: 4300000 },

  // JBL Charge 5
  { productId: 'prod_15', storeId: 'store_1', price: 1800000 },
  { productId: 'prod_15', storeId: 'store_2', price: 1900000 },
  { productId: 'prod_15', storeId: 'store_3', price: 1650000 },
  { productId: 'prod_15', storeId: 'store_6', price: 1600000 },

  // Sony WH-1000XM5
  { productId: 'prod_16', storeId: 'store_1', price: 5800000 },
  { productId: 'prod_16', storeId: 'store_2', price: 5900000 },
  { productId: 'prod_16', storeId: 'store_8', price: 5500000 },
  { productId: 'prod_16', storeId: 'store_4', price: 5200000 },
  { productId: 'prod_16', storeId: 'store_7', price: 5400000 },
];

// Helper functions
export function getProductsByCategory(categoryId) {
  return PRODUCTS.filter((p) => p.category === categoryId);
}

export function getTrendingProducts() {
  return PRODUCTS.filter((p) => p.trending);
}

export function getNewArrivals() {
  return PRODUCTS.filter((p) => p.newArrival);
}

export function getPricesForProduct(productId) {
  return PRICES.filter((p) => p.productId === productId)
    .map((priceEntry) => {
      const store = STORES.find((s) => s.id === priceEntry.storeId);
      return { ...priceEntry, store };
    })
    .sort((a, b) => a.price - b.price);
}

export function getCheapestPrice(productId) {
  const prices = PRICES.filter((p) => p.productId === productId);
  if (prices.length === 0) return null;
  return Math.min(...prices.map((p) => p.price));
}

export function getPriceRange(productId) {
  const prices = PRICES.filter((p) => p.productId === productId);
  if (prices.length === 0) return { min: 0, max: 0, count: 0 };
  return {
    min: Math.min(...prices.map((p) => p.price)),
    max: Math.max(...prices.map((p) => p.price)),
    count: prices.length,
  };
}

export function searchProducts(query) {
  const q = query.toLowerCase().trim();
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}

export function getStoreById(storeId) {
  return STORES.find((s) => s.id === storeId);
}

export function getProductById(productId) {
  return PRODUCTS.find((p) => p.id === productId);
}

export function getOfflineStoresForProduct(productId) {
  const prices = PRICES.filter((p) => p.productId === productId);
  return prices
    .map((priceEntry) => {
      const store = STORES.find((s) => s.id === priceEntry.storeId);
      if (store && store.type === 'offline') {
        return { ...priceEntry, store };
      }
      return null;
    })
    .filter(Boolean)
    .sort((a, b) => a.price - b.price);
}

export function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so\'m';
}
