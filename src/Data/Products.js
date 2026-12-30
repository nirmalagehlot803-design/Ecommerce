const products = [
  // ==================== CLOTHING ====================
  {
    id: 1,
    name: "Classic Cotton T-Shirt",
    slug: "classic-cotton-t-shirt",
    description: "Premium cotton t-shirt with a comfortable regular fit for everyday wear.",
    category: "Clothing",
    subcategory: "T-Shirts",
    brand: "Urban Style",
    sku: "US-TS-001",
    price: 699,
    originalPrice: 999,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    images: [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
    "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800",
    "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800"
    ],
    colors: ["Black", "White", "Navy Blue"],
    sizes: ["S", "M", "L", "XL"],
    stock: 45,
    inStock: true,
    rating: 4.5,
    reviewCount: 124,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
      
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 2,
    name: "Women's Floral Summer Dress",
    slug: "womens-floral-summer-dress",
    description: "Elegant floral summer dress made with lightweight and breathable fabric.",
    category: "Clothing",
    subcategory: "Dresses",
    brand: "Fashion Hub",
    sku: "FH-DR-002",
    price: 1299,
    originalPrice: 1899,
    discount: 32,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1696639298935-18375c5386e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE3fHx8ZW58MHx8fHx8",
    images: [
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800",
    "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800",
    "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=800"
    ],
    colors: ["Pink", "Blue", "Yellow"],
    sizes: ["S", "M", "L", "XL"],
    stock: 28,
    inStock: true,
    rating: 4.7,
    reviewCount: 89,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
      
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 3,
    name: "Men's Slim Fit Jeans",
    slug: "mens-slim-fit-jeans",
    description: "Stylish slim fit denim jeans designed for a modern casual look.",
    category: "Clothing",
    subcategory: "Jeans",
    brand: "Denim Pro",
    sku: "DP-JN-003",
    price: 1599,
    originalPrice: 2299,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
    images: [
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800",
    "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=800",
    "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=800"
    ],
    colors: ["Dark Blue", "Black", "Light Blue"],
    sizes: ["30", "32", "34", "36", "38"],
    stock: 36,
    inStock: true,
    rating: 4.4,
    reviewCount: 156,
    shipping: {
      freeShipping: true,
      deliveryDays: "4-6 Days",
      returnAvailable: true,
      returnDays: 7
    },
 
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  // ==================== FOOTWEAR ====================
  {
    id: 4,
    name: "Men's Running Shoes",
    slug: "mens-running-shoes",
    description: "Lightweight running shoes with breathable mesh and cushioned sole.",
    category: "Footwear",
    subcategory: "Running Shoes",
    brand: "SportX",
    sku: "SX-RS-004",
    price: 2199,
    originalPrice: 2999,
    discount: 27,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    images: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800",
    "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800"
    ],
    colors: ["Black", "White", "Grey"],
    sizes: ["7", "8", "9", "10", "11"],
    stock: 22,
    inStock: true,
    rating: 4.6,
    reviewCount: 203,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 10
    },
      
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 5,
    name: "Women's Casual Sneakers",
    slug: "womens-casual-sneakers",
    description: "Trendy casual sneakers suitable for daily wear and outdoor activities.",
    category: "Footwear",
    subcategory: "Sneakers",
    brand: "WalkFit",
    sku: "WF-SN-005",
    price: 1799,
    originalPrice: 2499,
    discount: 28,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
    images: [
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
    "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800",
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800"
    ],
    colors: ["White", "Pink", "Black"],
    sizes: ["5", "6", "7", "8", "9"],
    stock: 31,
    inStock: true,
    rating: 4.5,
    reviewCount: 117,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
 
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 6,
    name: "Leather Formal Shoes",
    slug: "leather-formal-shoes",
    description: "Premium leather formal shoes designed for office and special occasions.",
    category: "Footwear",
    subcategory: "Formal Shoes",
    brand: "Royal Walk",
    sku: "RW-FS-006",
    price: 2499,
    originalPrice: 3499,
    discount: 29,
    currency: "INR",
    thumbnail: "https://cdn.greencloudpos.com/bestrends.lk/product/LiberteUrbonCoreBlack%E2%80%A240-1-1768816114971-IMG_3620.PNG",
    images: [
  "https://cdn.greencloudpos.com/bestrends.lk/product/LiberteUrbonCoreBlack%E2%80%A240-1-1768816114971-IMG_3620.PNG",
  "https://uomoattire.com/cdn/shop/products/IMG_20230209_143623_1024x1024.jpg",
  "https://uomoattire.com/cdn/shop/products/IMG_20230209_143623_1024x1024.jpg"
],
    colors: ["Black", "Brown"],
    sizes: ["7", "8", "9", "10", "11"],
    stock: 18,
    inStock: true,
    rating: 4.8,
    reviewCount: 76,
    shipping: {
      freeShipping: true,
      deliveryDays: "4-6 Days",
      returnAvailable: true,
      returnDays: 10
    },
      
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  // ==================== BAGS ====================
  {
    id: 7,
    name: "Women's Leather Handbag",
    slug: "womens-leather-handbag",
    description: "Elegant leather handbag with spacious compartments for everyday essentials.",
    category: "Bags",
    subcategory: "Handbags",
    brand: "Luxe Carry",
    sku: "LC-HB-007",
    price: 1899,
    originalPrice: 2799,
    discount: 32,
    currency: "INR",
    thumbnail: "",
    thumbnail: "https://plus.unsplash.com/premium_photo-1664392147011-2a720f214e01?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8V29tZW4ncyUyMExlYXRoZXIlMjBIYW5kYmFnfGVufDB8fDB8fHww",
    images: [
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
    "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800",
    "https://images.unsplash.com/photo-1594223274512-ad4803739b7d?w=800"
    ],
    colors: ["Black", "Brown", "Beige"],
    sizes: ["Medium"],
    stock: 24,
    inStock: true,
    rating: 4.6,
    reviewCount: 98,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
      
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 8,
    name: "Laptop Backpack",
    slug: "laptop-backpack",
    description: "Water-resistant laptop backpack with multiple compartments and USB charging port.",
    category: "Bags",
    subcategory: "Backpacks",
    brand: "TravelPro",
    sku: "TP-BP-008",
    price: 1499,
    originalPrice: 2199,
    discount: 32,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    images: [
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800",
    "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800"
    ],
    colors: ["Black", "Grey", "Blue"],
    sizes: ["25L"],
    stock: 40,
    inStock: true,
    rating: 4.7,
    reviewCount: 245,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 10
    },
      
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 9,
    name: "Travel Duffel Bag",
    slug: "travel-duffel-bag",
    description: "Large capacity duffel bag perfect for weekend trips and gym sessions.",
    category: "Bags",
    subcategory: "Travel Bags",
    brand: "TripMate",
    sku: "TM-DB-009",
    price: 1199,
    originalPrice: 1699,
    discount: 29,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1647540945262-7da3bd1a3d96?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFRyYXZlbCUyMER1ZmZlbCUyMEJhZ3xlbnwwfHwwfHx8MA%3D%3D",
    images: [
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800",
    "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=800"
    ],
    colors: ["Black", "Navy Blue"],
    sizes: ["40L"],
    stock: 27,
    inStock: true,
    rating: 4.3,
    reviewCount: 63,
    shipping: {
      freeShipping: false,
      deliveryDays: "4-6 Days",
      returnAvailable: true,
      returnDays: 7
    },
 
    isNew: false,
    isBestSeller: false,
    isOnSale: true
  },

  // ==================== WATCHES ====================
  {
    id: 10,
    name: "Classic Analog Watch",
    slug: "classic-analog-watch",
    description: "Elegant analog wristwatch with stainless steel case and leather strap.",
    category: "Watches",
    subcategory: "Analog Watches",
    brand: "TimeCraft",
    sku: "TC-AW-010",
    price: 2299,
    originalPrice: 3299,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1653777682069-2082283280db?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fENsYXNzaWMlMjBBbmFsb2clMjBXYXRjaHxlbnwwfHwwfHx8MA%3D%3D",
    images: [
    "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800"
    ],
    colors: ["Black", "Brown", "Silver"],
    sizes: ["Standard"],
    stock: 15,
    inStock: true,
    rating: 4.7,
    reviewCount: 87,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 10
    },
      
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 11,
    name: "Smart Fitness Watch",
    slug: "smart-fitness-watch",
    description: "Fitness smartwatch with heart rate monitoring, activity tracking and notifications.",
    category: "Watches",
    subcategory: "Smart Watches",
    brand: "FitTech",
    sku: "FT-SW-011",
    price: 2999,
    originalPrice: 4499,
    discount: 33,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1637160151663-a410315e4e75?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U21hcnQlMjBGaXRuZXNzJTIwV2F0Y2h8ZW58MHx8MHx8fDA%3D",
    images: [
    "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=800",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800",
    "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=800"
    ],
    colors: ["Black", "Blue", "Green"],
    sizes: ["One Size"],
    stock: 34,
    inStock: true,
    rating: 4.5,
    reviewCount: 312,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 10
    },
      
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 12,
    name: "Luxury Men's Watch",
    slug: "luxury-mens-watch",
    description: "Premium luxury watch featuring a stainless steel bracelet and elegant dial.",
    category: "Watches",
    subcategory: "Luxury Watches",
    brand: "Prestige",
    sku: "PR-LW-012",
    price: 4999,
    originalPrice: 6999,
    discount: 29,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1684573161050-d860d90a8a20?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8THV4dXJ5JTIwTWVuJ3MlMjBXYXRjaHxlbnwwfHwwfHx8MA%3D%3D",
    images: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800",
    "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800"
    ],
    colors: ["Silver", "Gold", "Black"],
    sizes: ["Standard"],
    stock: 9,
    inStock: true,
    rating: 4.9,
    reviewCount: 54,
    shipping: {
      freeShipping: true,
      deliveryDays: "4-6 Days",
      returnAvailable: true,
      returnDays: 10
    },
      
    isNew: false,
    isBestSeller: false,
    isOnSale: true
  },

  // ==================== ELECTRONICS ====================
  {
    id: 13,
    name: "Wireless Bluetooth Headphones",
    slug: "wireless-bluetooth-headphones",
    description: "Over-ear wireless headphones with deep bass and long battery life.",
    category: "Electronics",
    subcategory: "Headphones",
    brand: "SoundMax",
    sku: "SM-WH-013",
    price: 1999,
    originalPrice: 2999,
    discount: 33,
    currency: "INR",
    thumbnail: "",
    thumbnail: "https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8V2lyZWxlc3MlMjBCbHVldG9vdGglMjBIZWFkcGhvbmVzfGVufDB8fDB8fHww",
    images: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800",
    "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800"
    ],
    colors: ["Black", "White", "Blue"],
    sizes: ["Standard"],
    stock: 26,
    inStock: true,
    rating: 4.6,
    reviewCount: 421,
    shipping: {
      freeShipping: true,
      deliveryDays: "2-4 Days",
      returnAvailable: true,
      returnDays: 10
    },
      
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 14,
    name: "Portable Bluetooth Speaker",
    slug: "portable-bluetooth-speaker",
    description: "Compact portable speaker with powerful sound, Bluetooth connectivity and water resistance.",
    category: "Electronics",
    subcategory: "Speakers",
    brand: "BassBox",
    sku: "BB-SP-014",
    price: 1299,
    originalPrice: 1899,
    discount: 32,
    currency: "INR",
    thumbnail: "https://plus.unsplash.com/premium_photo-1779430703954-03c67e5c6510?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFBvcnRhYmxlJTIwQmx1ZXRvb3RoJTIwU3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D",
    images: [
    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
    "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800",
    "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800"
    ],
    colors: ["Black", "Red", "Blue"],
    sizes: ["Standard"],
    stock: 38,
    inStock: true,
    rating: 4.4,
    reviewCount: 178,
    shipping: {
      freeShipping: true,
      deliveryDays: "2-4 Days",
      returnAvailable: true,
      returnDays: 7
    },
 
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 15,
    name: "Mechanical Gaming Keyboard",
    slug: "mechanical-gaming-keyboard",
    description: "RGB mechanical gaming keyboard with tactile switches and durable construction.",
    category: "Electronics",
    subcategory: "Keyboards",
    brand: "GamePro",
    sku: "GP-KB-015",
    price: 2499,
    originalPrice: 3499,
    discount: 29,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1626958390898-162d3577f293?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fE1lY2hhbmljYWwlMjBHYW1pbmclMjBLZXlib2FyZHxlbnwwfHwwfHx8MA%3D%3D",
    images: [
    "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800",
    "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800",
    "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800"
    ],
    colors: ["Black"],
    sizes: ["87 Keys"],
    stock: 17,
    inStock: true,
    rating: 4.8,
    reviewCount: 196,
    shipping: {
      freeShipping: true,
      deliveryDays: "2-4 Days",
      returnAvailable: true,
      returnDays: 10
    },
      
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  // ==================== ACCESSORIES ====================
  {
    id: 16,
    name: "Premium Sunglasses",
    slug: "premium-sunglasses",
    description: "Stylish UV-protected sunglasses with a lightweight premium frame.",
    category: "Accessories",
    subcategory: "Sunglasses",
    brand: "VisionPro",
    sku: "VP-SG-016",
    price: 999,
    originalPrice: 1499,
    discount: 33,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8UHJlbWl1bSUyMFN1bmdsYXNzZXN8ZW58MHx8MHx8fDA%3D",
    images: [
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
    "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800",
    "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800"
    ],
    colors: ["Black", "Brown"],
    sizes: ["Standard"],
    stock: 42,
    inStock: true,
    rating: 4.5,
    reviewCount: 92,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
 
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 17,
    name: "Leather Wallet",
    slug: "leather-wallet",
    description: "Genuine leather wallet with multiple card slots and a dedicated cash compartment.",
    category: "Accessories",
    subcategory: "Wallets",
    brand: "LeatherCraft",
    sku: "LC-WL-017",
    price: 799,
    originalPrice: 1199,
    discount: 33,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    images: [
    "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800",
    "https://images.unsplash.com/photo-1601598851547-4302969d7c27?w=800",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"
    ],
    colors: ["Black", "Brown"],
    sizes: ["Standard"],
    stock: 50,
    inStock: true,
    rating: 4.6,
    reviewCount: 145,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
 
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 18,
    name: "Premium Leather Belt",
    slug: "premium-leather-belt",
    description: "Classic genuine leather belt suitable for formal and casual outfits.",
    category: "Accessories",
    subcategory: "Belts",
    brand: "BeltHouse",
    sku: "BH-BL-018",
    price: 699,
    originalPrice: 999,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600",
    images: [
    "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800",
    "https://images.unsplash.com/photo-1553484771-047a44eee27b?w=800",
    "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800"
    ],
    colors: ["Black", "Brown"],
    sizes: ["30", "32", "34", "36", "38", "40"],
    stock: 35,
    inStock: true,
    rating: 4.3,
    reviewCount: 73,
    shipping: {
      freeShipping: false,
      deliveryDays: "4-6 Days",
      returnAvailable: true,
      returnDays: 7
    },
 
    isNew: false,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 19,
    name: "Fast Charging Power Bank",
    slug: "fast-charging-power-bank",
    description: "10000mAh power bank with fast charging support and dual USB output.",
    category: "Electronics",
    subcategory: "Mobile Accessories",
    brand: "PowerMax",
    sku: "PM-PB-019",
    price: 1099,
    originalPrice: 1599,
    discount: 31,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1736516434209-51ece1006788?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fEZhc3QlMjBDaGFyZ2luZyUyMFBvd2VyJTIwQmFua3xlbnwwfHwwfHx8MA%3D%3D",
    images: [
    "https://www.hansokuhin.com/good_db/data/img/E260002_photol.jpg",
    "https://www.promocity.com.tr/site/upload/images/urunler/teknolojiurunleri/powerbank/32125_1.jpg",
    "https://image.made-in-china.com/2f0j00fgZoBNsHHtuz/Kc-Certification-10000mAh-Power-Bank-Type-USB-C-Portable-Travel-Fast-Charging.jpg"
    ],
    colors: ["Black", "White"],
    sizes: ["10000mAh"],
    stock: 29,
    inStock: true,
    rating: 4.5,
    reviewCount: 267,
    shipping: {
      freeShipping: true,
      deliveryDays: "2-4 Days",
      returnAvailable: true,
      returnDays: 10
    },
      
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 20,
    name: "Fast Charging USB-C Cable",
    slug: "fast-charging-usb-c-cable",
    description: "Durable USB-C charging cable supporting fast charging and high-speed data transfer.",
    category: "Electronics",
    subcategory: "Cables",
    brand: "ConnectPro",
    sku: "CP-UC-020",
    price: 399,
    originalPrice: 699,
    discount: 43,
    currency: "INR",
    thumbnail: "https://media.istockphoto.com/id/1901472865/photo/usb-type-c-cable-isolated-on-dark-grey.jpg?s=612x612&w=0&k=20&c=-32pdXtmdeW8zUSDKFBk2EaOmg53lW1WsNMQ9bWqO98=",
    images: [
    "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=800",
    "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800",
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800"
    ],
    colors: ["Black", "White"],
    sizes: ["1 Meter", "2 Meter"],
    stock: 75,
    inStock: true,
    rating: 4.4,
    reviewCount: 384,
    shipping: {
      freeShipping: true,
      deliveryDays: "2-4 Days",
      returnAvailable: true,
      returnDays: 7
    },

    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },
    // ==================== CLOTHING ====================
  {
    id: 21,
    name: "Men's Casual Hoodie",
    slug: "mens-casual-hoodie",
    description: "Comfortable cotton-blend hoodie with a stylish design, perfect for casual and winter wear.",
    category: "Clothing",
    subcategory: "Hoodies",
    brand: "Urban Style",
    sku: "US-HD-021",
    price: 1499,
    originalPrice: 2199,
    discount: 32,
    currency: "INR",
    thumbnail: "",
    thumbnail: "https://images.unsplash.com/photo-1685328403755-de1d57e12e63?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fE1lbidzJTIwQ2FzdWFsJTIwSG9vZGllfGVufDB8fDB8fHww",
    images: [
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
    "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800",
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=800"
    ],

    colors: ["Black", "Grey", "Navy Blue"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 32,
    inStock: true,
    rating: 4.6,
    reviewCount: 138,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 22,
    name: "Women's Casual Kurti",
    slug: "womens-casual-kurti",
    description: "Elegant printed cotton kurti designed for comfortable everyday and casual wear.",
    category: "Clothing",
    subcategory: "Kurtis",
    brand: "Fashion Hub",
    sku: "FH-KT-022",
    price: 999,
    originalPrice: 1499,
    discount: 33,
    currency: "INR",
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-3GPX6ttVQNw9YpwcmthIdxjNDTsF7S6m-wtIPwTwjQ&s=10",
    images: [
    "https://www.ethnicrajasthan.com/cdn/shop/products/IMG_9140.jpg?v=1671094522&width=1000",
    "https://img.tatacliq.com/images/i18/437Wx649H/MP000000022797858_437Wx649H_202407031837081.jpeg",
    "https://assets.myntassets.com/h_200%2Cw_200%2Cc_fill%2Cg_auto/h_1440%2Cq_100%2Cw_1080/v1/assets/images/29803962/2024/5/28/70a02df8-3e7a-498d-a99a-3a9fd1936f2c1716835950639Kurtis1.jpg"
    ],
    colors: ["Pink", "Blue", "White"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 41,
    inStock: true,
    rating: 4.5,
    reviewCount: 112,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  // ==================== FOOTWEAR ====================
  {
    id: 23,
    name: "Men's Casual Sneakers",
    slug: "mens-casual-sneakers",
    description: "Modern casual sneakers with lightweight construction and cushioned sole for everyday comfort.",
    category: "Footwear",
    subcategory: "Sneakers",
    brand: "WalkFit",
    sku: "WF-MS-023",
    price: 1899,
    originalPrice: 2699,
    discount: 30,
    currency: "INR",
    thumbnail: "https://assets.myntassets.com/h_1440%2Cq_75%2Cw_1080/v1/assets/images/24627398/2023/8/24/b6d0d21a-ad29-4a00-bd37-5d5cba43bcbf1692850462560RoadsterMenCasualShoes1.jpg",
    images: [
    "https://assets.myntassets.com/h_1440%2Cq_75%2Cw_1080/v1/assets/images/24627398/2023/8/24/b6d0d21a-ad29-4a00-bd37-5d5cba43bcbf1692850462560RoadsterMenCasualShoes1.jpg",
    "https://media.landmarkshops.in/cdn-cgi/image/h%3D831%2Cw%3D615%2Cq%3D85%2Cfit%3Dcover/max-new/1000015562453-Multi-MULTI-1000015562453_04-2100.jpg",
    "https://assets.myntassets.com/h_200%2Cw_200%2Cc_fill%2Cg_auto/h_1440%2Cq_75%2Cw_1080/v1/assets/images/2025/OCTOBER/6/8MnANCV2_3a871a49fe1d424085a4fd83f3885877.jpg"
    ],
    colors: ["White", "Black", "Grey"],
    sizes: ["7", "8", "9", "10", "11"],
    stock: 25,
    inStock: true,
    rating: 4.6,
    reviewCount: 184,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  // ==================== BAGS ====================
  {
    id: 24,
    name: "Women's Stylish Backpack",
    slug: "womens-stylish-backpack",
    description: "Trendy and spacious backpack with multiple compartments for college, office and travel.",
    category: "Bags",
    subcategory: "Backpacks",
    brand: "Luxe Carry",
    sku: "LC-WB-024",
    price: 1299,
    originalPrice: 1999,
    discount: 35,
    currency: "INR",
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSutmqI7XB9ZqbadPo8gACn2KDC43q3MErem_iy96_EVQ&s=10",
    images: [
    "https://sc3.locondo.jp/contents/commodity_image/FL/FL8218AW06509_13_l.jpg",
    "https://down-ph.img.susercontent.com/file/ph-11134207-7qukz-lff1c1pw3xtgfd",
    "https://down-tw.img.susercontent.com/file/sg-11134201-23020-d4lbqn2erlnv5a"
    ],
    colors: ["Black", "Pink", "Beige"],
    sizes: ["20L"],
    stock: 36,
    inStock: true,
    rating: 4.7,
    reviewCount: 156,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  // ==================== ACCESSORIES ====================
  {
    id: 25,
    name: "Classic Leather Watch Belt",
    slug: "classic-leather-watch-belt",
    description: "Premium leather watch strap with durable buckle and comfortable finish.",
    category: "Accessories",
    subcategory: "Watch Accessories",
    brand: "LeatherCraft",
    sku: "LC-WB-025",
    price: 599,
    originalPrice: 899,
    discount: 33,
    currency: "INR",
    thumbnail: "https://i.ebayimg.com/images/g/O1YAAeSwEG1psBYV/s-l1600.jpg",
    images: [
    "https://i.ebayimg.com/images/g/O1YAAeSwEG1psBYV/s-l1600.jpg",
    "https://i.etsystatic.com/52949693/r/il/6f8c89/6097904142/il_794xN.6097904142_iws0.jpg",
    "https://ueeshop.ly200-cdn.com/u_file/UPAT/UPAT574/2407/24/products/6d2248ccce.jpg?x-oss-process=image%2Fquality%2Cq_80%2Fresize%2Cm_lfit%2Ch_640%2Cw_640"
    ],
    colors: ["Black", "Brown"],
    sizes: ["20mm", "22mm"],
    stock: 48,
    inStock: true,
    rating: 4.4,
    reviewCount: 91,
    shipping: {
      freeShipping: true,
      deliveryDays: "2-4 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: false,
    isBestSeller: false,
    isOnSale: true
  },
    // ==================== CLOTHING ====================

  {
    id: 26,
    name: "Men's Oversized Graphic T-Shirt",
    slug: "mens-oversized-graphic-t-shirt",
    description: "Trendy oversized graphic t-shirt crafted from soft cotton for a relaxed streetwear look.",
    category: "Clothing",
    subcategory: "T-Shirts",
    brand: "Urban Style",
    sku: "US-TS-026",
    price: 799,
    originalPrice: 1199,
    discount: 33,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600",
    images: [
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800"
    ],
    colors: ["Black", "Purple", "White"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 38,
    inStock: true,
    rating: 4.6,
    reviewCount: 142,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 27,
    name: "Women's Ribbed Top",
    slug: "womens-ribbed-top",
    description: "Chic ribbed top with a flattering fit, perfect for casual outings and everyday styling.",
    category: "Clothing",
    subcategory: "Tops",
    brand: "Fashion Hub",
    sku: "FH-TP-027",
    price: 699,
    originalPrice: 999,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1564257577054-7e4b9f2f1b55?w=600",
    images: [
      "https://images.unsplash.com/photo-1564257577054-7e4b9f2f1b55?w=800",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800"
    ],
    colors: ["White", "Black", "Pink", "Beige"],
    sizes: ["S", "M", "L", "XL"],
    stock: 44,
    inStock: true,
    rating: 4.5,
    reviewCount: 118,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 28,
    name: "Men's Denim Jacket",
    slug: "mens-denim-jacket",
    description: "Classic denim jacket with a modern fit that adds effortless style to any outfit.",
    category: "Clothing",
    subcategory: "Jackets",
    brand: "Denim Pro",
    sku: "DP-JK-028",
    price: 1899,
    originalPrice: 2799,
    discount: 32,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=800",
      "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=800"
    ],
    colors: ["Blue", "Black", "Light Blue"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 24,
    inStock: true,
    rating: 4.7,
    reviewCount: 96,
    shipping: {
      freeShipping: true,
      deliveryDays: "4-6 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 29,
    name: "Women's Casual Blazer",
    slug: "womens-casual-blazer",
    description: "Elegant casual blazer with a structured silhouette for office and smart-casual looks.",
    category: "Clothing",
    subcategory: "Blazers",
    brand: "Fashion Hub",
    sku: "FH-BL-029",
    price: 1999,
    originalPrice: 2999,
    discount: 33,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600",
    images: [
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800"
    ],
    colors: ["Black", "Beige", "Brown"],
    sizes: ["S", "M", "L", "XL"],
    stock: 19,
    inStock: true,
    rating: 4.6,
    reviewCount: 87,
    shipping: {
      freeShipping: true,
      deliveryDays: "4-6 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 30,
    name: "Women's Wide Leg Trousers",
    slug: "womens-wide-leg-trousers",
    description: "Comfortable wide-leg trousers with a clean silhouette for modern everyday outfits.",
    category: "Clothing",
    subcategory: "Trousers",
    brand: "Urban Style",
    sku: "US-TR-030",
    price: 1299,
    originalPrice: 1899,
    discount: 32,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800",
      "https://images.unsplash.com/photo-1506629905607-d9c297d7b2a2?w=800",
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800"
    ],
    colors: ["Black", "Beige", "Grey"],
    sizes: ["S", "M", "L", "XL"],
    stock: 33,
    inStock: true,
    rating: 4.4,
    reviewCount: 74,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },


  // ==================== FOOTWEAR ====================

  {
    id: 31,
    name: "White Platform Sneakers",
    slug: "white-platform-sneakers",
    description: "Minimal white platform sneakers designed for a stylish and comfortable everyday look.",
    category: "Footwear",
    subcategory: "Sneakers",
    brand: "WalkFit",
    sku: "WF-PS-031",
    price: 1699,
    originalPrice: 2499,
    discount: 32,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800"
    ],
    colors: ["White", "Black", "Beige"],
    sizes: ["5", "6", "7", "8", "9"],
    stock: 29,
    inStock: true,
    rating: 4.7,
    reviewCount: 163,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 32,
    name: "Men's High Top Sneakers",
    slug: "mens-high-top-sneakers",
    description: "Street-style high top sneakers with a durable sole and comfortable padded design.",
    category: "Footwear",
    subcategory: "Sneakers",
    brand: "SportX",
    sku: "SX-HT-032",
    price: 1999,
    originalPrice: 2999,
    discount: 33,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600",
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800",
      "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=800"
    ],
    colors: ["Black", "White", "Red"],
    sizes: ["7", "8", "9", "10", "11"],
    stock: 21,
    inStock: true,
    rating: 4.5,
    reviewCount: 129,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 33,
    name: "Women's Heeled Sandals",
    slug: "womens-heeled-sandals",
    description: "Elegant heeled sandals with a stylish finish, perfect for parties and special occasions.",
    category: "Footwear",
    subcategory: "Sandals",
    brand: "Royal Walk",
    sku: "RW-HS-033",
    price: 1399,
    originalPrice: 1999,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800",
      "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=800",
      "https://images.unsplash.com/photo-1534653299134-96a171b61581?w=800"
    ],
    colors: ["Black", "Beige", "Pink"],
    sizes: ["5", "6", "7", "8", "9"],
    stock: 27,
    inStock: true,
    rating: 4.6,
    reviewCount: 91,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 34,
    name: "Men's Casual Loafers",
    slug: "mens-casual-loafers",
    description: "Smart casual loafers crafted for comfort and effortless styling with jeans or trousers.",
    category: "Footwear",
    subcategory: "Loafers",
    brand: "Royal Walk",
    sku: "RW-LF-034",
    price: 1599,
    originalPrice: 2299,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600",
    images: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800",
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800"
    ],
    colors: ["Brown", "Black", "Tan"],
    sizes: ["7", "8", "9", "10", "11"],
    stock: 23,
    inStock: true,
    rating: 4.4,
    reviewCount: 82,
    shipping: {
      freeShipping: true,
      deliveryDays: "4-6 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 35,
    name: "Women's Running Shoes",
    slug: "womens-running-shoes",
    description: "Lightweight running shoes with responsive cushioning and breathable mesh upper.",
    category: "Footwear",
    subcategory: "Running Shoes",
    brand: "SportX",
    sku: "SX-WR-035",
    price: 2099,
    originalPrice: 2999,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600",
    images: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800"
    ],
    colors: ["White", "Pink", "Grey"],
    sizes: ["5", "6", "7", "8", "9"],
    stock: 34,
    inStock: true,
    rating: 4.8,
    reviewCount: 214,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },


  // ==================== BAGS ====================

  {
    id: 36,
    name: "Structured Mini Handbag",
    slug: "structured-mini-handbag",
    description: "Compact structured handbag with a sophisticated design for everyday and evening styling.",
    category: "Bags",
    subcategory: "Handbags",
    brand: "Luxe Carry",
    sku: "LC-MH-036",
    price: 1599,
    originalPrice: 2299,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7d?w=800"
    ],
    colors: ["Black", "Beige", "Brown"],
    sizes: ["Small"],
    stock: 26,
    inStock: true,
    rating: 4.6,
    reviewCount: 105,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 37,
    name: "Canvas Tote Bag",
    slug: "canvas-tote-bag",
    description: "Spacious canvas tote bag with sturdy handles, ideal for shopping, college and daily use.",
    category: "Bags",
    subcategory: "Tote Bags",
    brand: "Luxe Carry",
    sku: "LC-TB-037",
    price: 699,
    originalPrice: 999,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1594223274512-ad4803739b7d?w=600",
    images: [
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7d?w=800",
      "https://images.unsplash.com/photo-1585488431841-3a5e8e6d4d7b?w=800",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800"
    ],
    colors: ["Beige", "Black", "Green"],
    sizes: ["Large"],
    stock: 52,
    inStock: true,
    rating: 4.5,
    reviewCount: 187,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 38,
    name: "Premium Travel Backpack",
    slug: "premium-travel-backpack",
    description: "Spacious travel backpack with padded compartments and a durable water-resistant exterior.",
    category: "Bags",
    subcategory: "Backpacks",
    brand: "TravelPro",
    sku: "TP-BP-038",
    price: 1799,
    originalPrice: 2699,
    discount: 33,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800"
    ],
    colors: ["Black", "Grey", "Navy Blue"],
    sizes: ["30L"],
    stock: 31,
    inStock: true,
    rating: 4.7,
    reviewCount: 226,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 39,
    name: "Elegant Shoulder Bag",
    slug: "elegant-shoulder-bag",
    description: "Elegant shoulder bag with a clean silhouette and enough space for daily essentials.",
    category: "Bags",
    subcategory: "Shoulder Bags",
    brand: "Luxe Carry",
    sku: "LC-SB-039",
    price: 1399,
    originalPrice: 1999,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800"
    ],
    colors: ["Black", "Brown", "Cream"],
    sizes: ["Medium"],
    stock: 22,
    inStock: true,
    rating: 4.6,
    reviewCount: 94,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },


  // ==================== WATCHES ====================

  {
    id: 40,
    name: "Minimal Silver Watch",
    slug: "minimal-silver-watch",
    description: "Minimal analog watch with a sleek silver case and clean modern dial.",
    category: "Watches",
    subcategory: "Analog Watches",
    brand: "TimeCraft",
    sku: "TC-SW-040",
    price: 1999,
    originalPrice: 2999,
    discount: 33,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
    images: [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800"
    ],
    colors: ["Silver", "Black", "Gold"],
    sizes: ["Standard"],
    stock: 18,
    inStock: true,
    rating: 4.7,
    reviewCount: 113,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 41,
    name: "Classic Brown Leather Watch",
    slug: "classic-brown-leather-watch",
    description: "Timeless analog watch featuring a premium brown leather strap and elegant dial.",
    category: "Watches",
    subcategory: "Analog Watches",
    brand: "Prestige",
    sku: "PR-LW-041",
    price: 2799,
    originalPrice: 3999,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800",
      "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800"
    ],
    colors: ["Brown", "Black"],
    sizes: ["Standard"],
    stock: 14,
    inStock: true,
    rating: 4.8,
    reviewCount: 76,
    shipping: {
      freeShipping: true,
      deliveryDays: "4-6 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: false,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 42,
    name: "Modern Black Smartwatch",
    slug: "modern-black-smartwatch",
    description: "Modern smartwatch with fitness tracking, notifications and a sleek touch display.",
    category: "Watches",
    subcategory: "Smart Watches",
    brand: "FitTech",
    sku: "FT-SW-042",
    price: 3299,
    originalPrice: 4999,
    discount: 34,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    images: [
      "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=800",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800",
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=800"
    ],
    colors: ["Black", "Blue", "Green"],
    sizes: ["One Size"],
    stock: 27,
    inStock: true,
    rating: 4.6,
    reviewCount: 286,
    shipping: {
      freeShipping: true,
      deliveryDays: "2-4 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 43,
    name: "Rose Gold Women's Watch",
    slug: "rose-gold-womens-watch",
    description: "Elegant rose gold wristwatch with a refined dial designed for everyday sophistication.",
    category: "Watches",
    subcategory: "Luxury Watches",
    brand: "Prestige",
    sku: "PR-RG-043",
    price: 2499,
    originalPrice: 3499,
    discount: 29,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=600",
    images: [
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800",
      "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800"
    ],
    colors: ["Rose Gold", "Gold", "Silver"],
    sizes: ["Standard"],
    stock: 16,
    inStock: true,
    rating: 4.7,
    reviewCount: 68,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },


  // ==================== ELECTRONICS ====================

  {
    id: 44,
    name: "Wireless Earbuds",
    slug: "wireless-earbuds",
    description: "Compact wireless earbuds with clear sound, deep bass and a convenient charging case.",
    category: "Electronics",
    subcategory: "Earbuds",
    brand: "SoundMax",
    sku: "SM-EB-044",
    price: 1499,
    originalPrice: 2499,
    discount: 40,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600",
    images: [
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800",
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800"
    ],
    colors: ["White", "Black"],
    sizes: ["Standard"],
    stock: 46,
    inStock: true,
    rating: 4.7,
    reviewCount: 348,
    shipping: {
      freeShipping: true,
      deliveryDays: "2-4 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 45,
    name: "Compact Digital Camera",
    slug: "compact-digital-camera",
    description: "Compact digital camera designed for capturing everyday moments with crisp and vibrant images.",
    category: "Electronics",
    subcategory: "Cameras",
    brand: "VisionPro",
    sku: "VP-DC-045",
    price: 5499,
    originalPrice: 6999,
    discount: 21,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800",
      "https://images.unsplash.com/photo-1606986628253-9e0c7d6a3c9d?w=800"
    ],
    colors: ["Black", "Silver"],
    sizes: ["Standard"],
    stock: 11,
    inStock: true,
    rating: 4.5,
    reviewCount: 94,
    shipping: {
      freeShipping: true,
      deliveryDays: "4-6 Days",
      returnAvailable: true,
      returnDays: 10
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 46,
    name: "Wireless Computer Mouse",
    slug: "wireless-computer-mouse",
    description: "Ergonomic wireless mouse with smooth tracking and comfortable design for everyday work.",
    category: "Electronics",
    subcategory: "Computer Accessories",
    brand: "ConnectPro",
    sku: "CP-WM-046",
    price: 699,
    originalPrice: 999,
    discount: 30,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
    images: [
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800",
      "https://images.unsplash.com/photo-1605773527852-c546a8582ea3?w=800"
    ],
    colors: ["Black", "White", "Grey"],
    sizes: ["Standard"],
    stock: 57,
    inStock: true,
    rating: 4.4,
    reviewCount: 219,
    shipping: {
      freeShipping: true,
      deliveryDays: "2-4 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 47,
    name: "Portable Mini Speaker",
    slug: "portable-mini-speaker",
    description: "Compact Bluetooth speaker delivering rich sound in a lightweight portable design.",
    category: "Electronics",
    subcategory: "Speakers",
    brand: "BassBox",
    sku: "BB-MS-047",
    price: 999,
    originalPrice: 1499,
    discount: 33,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800",
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800"
    ],
    colors: ["Black", "Blue", "Red"],
    sizes: ["Standard"],
    stock: 41,
    inStock: true,
    rating: 4.6,
    reviewCount: 173,
    shipping: {
      freeShipping: true,
      deliveryDays: "2-4 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },


  // ==================== ACCESSORIES ====================

  {
    id: 48,
    name: "Classic Aviator Sunglasses",
    slug: "classic-aviator-sunglasses",
    description: "Classic aviator sunglasses with UV protection and a lightweight metal frame.",
    category: "Accessories",
    subcategory: "Sunglasses",
    brand: "VisionPro",
    sku: "VP-AS-048",
    price: 899,
    originalPrice: 1399,
    discount: 36,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800"
    ],
    colors: ["Black", "Gold", "Silver"],
    sizes: ["Standard"],
    stock: 39,
    inStock: true,
    rating: 4.5,
    reviewCount: 134,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: false,
    isOnSale: true
  },

  {
    id: 49,
    name: "Minimalist Card Holder",
    slug: "minimalist-card-holder",
    description: "Slim leather card holder with multiple slots for cards and everyday essentials.",
    category: "Accessories",
    subcategory: "Wallets",
    brand: "LeatherCraft",
    sku: "LC-CH-049",
    price: 599,
    originalPrice: 899,
    discount: 33,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800",
      "https://images.unsplash.com/photo-1601598851547-4302969d7c27?w=800",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"
    ],
    colors: ["Black", "Brown", "Tan"],
    sizes: ["Standard"],
    stock: 61,
    inStock: true,
    rating: 4.6,
    reviewCount: 158,
    shipping: {
      freeShipping: true,
      deliveryDays: "2-4 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  },

  {
    id: 50,
    name: "Premium Leather Crossbody Bag",
    slug: "premium-leather-crossbody-bag",
    description: "Compact premium leather crossbody bag designed for stylish and convenient everyday carrying.",
    category: "Accessories",
    subcategory: "Crossbody Bags",
    brand: "Luxe Carry",
    sku: "LC-CB-050",
    price: 1499,
    originalPrice: 2199,
    discount: 32,
    currency: "INR",
    thumbnail: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800"
    ],
    colors: ["Black", "Brown", "Beige"],
    sizes: ["Medium"],
    stock: 25,
    inStock: true,
    rating: 4.7,
    reviewCount: 121,
    shipping: {
      freeShipping: true,
      deliveryDays: "3-5 Days",
      returnAvailable: true,
      returnDays: 7
    },
    isNew: true,
    isBestSeller: true,
    isOnSale: true
  }
];

export default products;