export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  password: string;
  university: string;
  batch: string;
  avatar: string;
  level: number;
  levelTitle: string;
  xp: number;
  xpMax: number;
  credits: number;
  badges: Badge[];
  swapsCount: number;
  itemsListed: number;
  rating: number;
  totalEarnings: number;
  joinedDate: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
}

export interface Item {
  id: string;
  title: string;
  category: string;
  mode: 'swap' | 'rent' | 'sell';
  size: string;
  color: string;
  material: string;
  brand: string;
  condition: number;
  conditionText: string;
  description: string;
  styleTags: string[];
  ownerId: string;
  price?: number;
  originalPrice?: number;
  rentPerDay?: number;
  maxDuration?: number;
  images: string[];
  views: number;
  saves: number;
  status: 'active' | 'paused' | 'sold' | 'rented';
  createdAt: string;
  festivalTag?: string;
}

export interface SwapRecord {
  id: string;
  fromUserId: string;
  toUserId: string;
  fromItemId: string;
  toItemId: string;
  status: 'pending' | 'accepted' | 'completed' | 'declined';
  createdAt: string;
  completedAt?: string;
}

export const UNIVERSITIES = [
  "Delhi University",
  "IIT Bombay",
  "IIT Delhi",
  "IIM Ahmedabad",
  "Christ University",
  "Manipal University",
  "VIT Vellore",
  "Symbiosis Pune",
  "Ashoka University",
  "NIFT Delhi",
  "JNU Delhi",
  "BITS Pilani",
  "SRM Chennai",
  "Amity University",
  "Jadavpur University",
];

export const CATEGORIES = [
  { id: 'clothing', name: 'Clothing', icon: 'Shirt' },
  { id: 'footwear', name: 'Footwear', icon: 'Footprints' },
  { id: 'bags', name: 'Bags & Backpacks', icon: 'ShoppingBag' },
  { id: 'jewelry', name: 'Jewelry', icon: 'Gem' },
  { id: 'watches', name: 'Watches', icon: 'Watch' },
  { id: 'eyewear', name: 'Eyewear', icon: 'Glasses' },
  { id: 'hats', name: 'Hats & Caps', icon: 'Crown' },
  { id: 'scarves', name: 'Scarves & Accessories', icon: 'Ribbon' },
];

export const STYLE_TAGS = ['Streetwear', 'Ethnic', 'Formal', 'Casual', 'Vintage', 'Y2K', 'Minimalist'];

const ITEM_COLORS = [
  'hsl(353 82% 50% / 0.1)', 'hsl(38 92% 50% / 0.1)', 'hsl(160 84% 39% / 0.1)',
  'hsl(220 70% 50% / 0.1)', 'hsl(280 60% 50% / 0.1)', 'hsl(30 80% 50% / 0.1)',
];

export const ALL_BADGES: Badge[] = [
  { id: 'first-swap', name: 'First Swap Hero', icon: 'Medal', description: 'Completed your first swap', unlocked: false },
  { id: '5-swaps', name: '5 Swaps Club', icon: 'Zap', description: 'Completed 5 swaps', unlocked: false },
  { id: '10-swaps', name: '10 Swaps Milestone', icon: 'Flame', description: 'Completed 10 swaps', unlocked: false },
  { id: 'eco-warrior', name: 'Eco Warrior', icon: 'Leaf', description: 'Saved 2,700L of water', unlocked: false },
  { id: 'top-lister', name: 'Campus Top Lister', icon: 'Crown', description: 'Listed 10+ items', unlocked: false },
  { id: 'style-champion', name: 'Style Champion', icon: 'Trophy', description: 'Reached Level 4', unlocked: false },
];

export const dummyUsers: User[] = [
  {
    id: 'user-1',
    name: 'Priya Sharma',
    username: 'priya_fashion',
    email: 'priya@du.ac.in',
    password: 'password123',
    university: 'Delhi University',
    batch: '2025',
    avatar: 'PS',
    level: 4,
    levelTitle: 'Style Champion',
    xp: 80,
    xpMax: 100,
    credits: 120,
    badges: [
      { ...ALL_BADGES[0], unlocked: true },
      { ...ALL_BADGES[1], unlocked: true },
      { ...ALL_BADGES[3], unlocked: true },
      { ...ALL_BADGES[5], unlocked: true },
    ],
    swapsCount: 35,
    itemsListed: 18,
    rating: 4.9,
    totalEarnings: 4200,
    joinedDate: '2025-08-15',
  },
  {
    id: 'user-2',
    name: 'Rahul Verma',
    username: 'rahul_styleking',
    email: 'rahul@iitb.ac.in',
    password: 'password123',
    university: 'IIT Bombay',
    batch: '2026',
    avatar: 'RV',
    level: 5,
    levelTitle: 'Drip Legend',
    xp: 95,
    xpMax: 120,
    credits: 200,
    badges: [
      { ...ALL_BADGES[0], unlocked: true },
      { ...ALL_BADGES[1], unlocked: true },
      { ...ALL_BADGES[2], unlocked: true },
      { ...ALL_BADGES[3], unlocked: true },
      { ...ALL_BADGES[4], unlocked: true },
    ],
    swapsCount: 48,
    itemsListed: 22,
    rating: 4.8,
    totalEarnings: 6500,
    joinedDate: '2025-06-01',
  },
  {
    id: 'user-3',
    name: 'Anjali Mehta',
    username: 'anjali_drip',
    email: 'anjali@iitd.ac.in',
    password: 'password123',
    university: 'IIT Delhi',
    batch: '2025',
    avatar: 'AM',
    level: 4,
    levelTitle: 'Style Champion',
    xp: 60,
    xpMax: 100,
    credits: 85,
    badges: [
      { ...ALL_BADGES[0], unlocked: true },
      { ...ALL_BADGES[1], unlocked: true },
      { ...ALL_BADGES[3], unlocked: true },
    ],
    swapsCount: 28,
    itemsListed: 14,
    rating: 4.7,
    totalEarnings: 3100,
    joinedDate: '2025-09-10',
  },
  {
    id: 'user-4',
    name: 'Arjun Patel',
    username: 'arjun_vintage',
    email: 'arjun@christ.edu',
    password: 'password123',
    university: 'Christ University',
    batch: '2026',
    avatar: 'AP',
    level: 3,
    levelTitle: 'Rising Star',
    xp: 45,
    xpMax: 75,
    credits: 60,
    badges: [
      { ...ALL_BADGES[0], unlocked: true },
      { ...ALL_BADGES[1], unlocked: true },
    ],
    swapsCount: 15,
    itemsListed: 8,
    rating: 4.6,
    totalEarnings: 1800,
    joinedDate: '2025-11-20',
  },
  {
    id: 'user-5',
    name: 'Sneha Iyer',
    username: 'sneha_minimal',
    email: 'sneha@manipal.edu',
    password: 'password123',
    university: 'Manipal University',
    batch: '2025',
    avatar: 'SI',
    level: 3,
    levelTitle: 'Rising Star',
    xp: 50,
    xpMax: 75,
    credits: 90,
    badges: [
      { ...ALL_BADGES[0], unlocked: true },
      { ...ALL_BADGES[3], unlocked: true },
    ],
    swapsCount: 20,
    itemsListed: 12,
    rating: 4.8,
    totalEarnings: 2400,
    joinedDate: '2025-10-05',
  },
];

export const dummyItems: Item[] = [
  {
    id: 'item-1', title: 'Vintage Denim Jacket', category: 'clothing', mode: 'swap',
    size: 'M', color: 'Indigo', material: 'Denim', brand: 'Levi\'s',
    condition: 4, conditionText: 'Good', description: 'Classic vintage wash denim jacket. Barely worn, perfect for layering.',
    styleTags: ['Vintage', 'Casual'], ownerId: 'user-2', images: [ITEM_COLORS[0]],
    views: 124, saves: 18, status: 'active', createdAt: '2026-02-15',
  },
  {
    id: 'item-2', title: 'Silk Saree — Kanjivaram', category: 'clothing', mode: 'rent',
    size: 'Free', color: 'Red & Gold', material: 'Silk', brand: 'Handloom',
    condition: 5, conditionText: 'Mint', description: 'Stunning Kanjivaram silk saree. Perfect for weddings and festivals.',
    styleTags: ['Ethnic'], ownerId: 'user-1', rentPerDay: 200, maxDuration: 7,
    images: [ITEM_COLORS[1]], views: 256, saves: 42, status: 'active', createdAt: '2026-01-20',
    festivalTag: 'Perfect for Diwali parties',
  },
  {
    id: 'item-3', title: 'Nike Air Force 1', category: 'footwear', mode: 'sell',
    size: 'UK 9', color: 'White', material: 'Leather', brand: 'Nike',
    condition: 4, conditionText: 'Good', description: 'Classic white AF1s. Worn a few times, still super clean.',
    styleTags: ['Streetwear'], ownerId: 'user-4', price: 2800, originalPrice: 8995,
    images: [ITEM_COLORS[2]], views: 189, saves: 31, status: 'active', createdAt: '2026-02-28',
  },
  {
    id: 'item-4', title: 'Kundan Necklace Set', category: 'jewelry', mode: 'rent',
    size: 'Free', color: 'Gold & Pearl', material: 'Kundan', brand: 'Traditional',
    condition: 5, conditionText: 'Mint', description: 'Beautiful kundan necklace with matching earrings. Wedding-ready.',
    styleTags: ['Ethnic'], ownerId: 'user-3', rentPerDay: 150, maxDuration: 5,
    images: [ITEM_COLORS[3]], views: 198, saves: 55, status: 'active', createdAt: '2026-02-10',
    festivalTag: 'Wedding season is here',
  },
  {
    id: 'item-5', title: 'Oversized Band T-Shirt', category: 'clothing', mode: 'swap',
    size: 'L', color: 'Black', material: 'Cotton', brand: 'H&M',
    condition: 4, conditionText: 'Good', description: 'Nirvana graphic tee. Oversized fit, great for streetwear looks.',
    styleTags: ['Streetwear', 'Vintage'], ownerId: 'user-5', images: [ITEM_COLORS[4]],
    views: 87, saves: 12, status: 'active', createdAt: '2026-03-01',
  },
  {
    id: 'item-6', title: 'Leather Tote Bag', category: 'bags', mode: 'sell',
    size: 'Large', color: 'Tan', material: 'Genuine Leather', brand: 'Hidesign',
    condition: 5, conditionText: 'Mint', description: 'Premium leather tote. Used twice, practically new.',
    styleTags: ['Minimalist', 'Formal'], ownerId: 'user-1', price: 1200, originalPrice: 4500,
    images: [ITEM_COLORS[5]], views: 145, saves: 28, status: 'active', createdAt: '2026-02-20',
  },
  {
    id: 'item-7', title: 'Casio G-Shock Watch', category: 'watches', mode: 'swap',
    size: 'Free', color: 'Black', material: 'Resin', brand: 'Casio',
    condition: 4, conditionText: 'Good', description: 'Rugged G-Shock. Perfect for college life.',
    styleTags: ['Streetwear', 'Casual'], ownerId: 'user-2', images: [ITEM_COLORS[0]],
    views: 76, saves: 9, status: 'active', createdAt: '2026-03-02',
  },
  {
    id: 'item-8', title: 'Ray-Ban Aviators', category: 'eyewear', mode: 'sell',
    size: 'Free', color: 'Gold/Green', material: 'Metal', brand: 'Ray-Ban',
    condition: 5, conditionText: 'Mint', description: 'Original Ray-Ban aviators with case. Classic style.',
    styleTags: ['Casual', 'Minimalist'], ownerId: 'user-3', price: 2200, originalPrice: 7490,
    images: [ITEM_COLORS[1]], views: 210, saves: 35, status: 'active', createdAt: '2026-02-25',
  },
  {
    id: 'item-9', title: 'Sherwani — Royal Blue', category: 'clothing', mode: 'rent',
    size: 'L', color: 'Royal Blue', material: 'Silk Blend', brand: 'Manyavar',
    condition: 5, conditionText: 'Mint', description: 'Stunning royal blue sherwani with gold embroidery. Perfect for sangeet.',
    styleTags: ['Ethnic', 'Formal'], ownerId: 'user-4', rentPerDay: 300, maxDuration: 7,
    images: [ITEM_COLORS[2]], views: 312, saves: 67, status: 'active', createdAt: '2026-01-15',
    festivalTag: 'Wedding season is here',
  },
  {
    id: 'item-10', title: 'Canvas Backpack', category: 'bags', mode: 'swap',
    size: '25L', color: 'Olive', material: 'Canvas', brand: 'Wildcraft',
    condition: 3, conditionText: 'Fair', description: 'Sturdy canvas backpack. Some wear but fully functional.',
    styleTags: ['Casual'], ownerId: 'user-5', images: [ITEM_COLORS[3]],
    views: 54, saves: 6, status: 'active', createdAt: '2026-03-03',
  },
  {
    id: 'item-11', title: 'Lehenga — Emerald Green', category: 'clothing', mode: 'rent',
    size: 'S', color: 'Emerald Green', material: 'Georgette', brand: 'FabIndia',
    condition: 5, conditionText: 'Mint', description: 'Gorgeous emerald lehenga with mirror work. Show-stopper at any event.',
    styleTags: ['Ethnic'], ownerId: 'user-1', rentPerDay: 250, maxDuration: 5,
    images: [ITEM_COLORS[4]], views: 280, saves: 58, status: 'active', createdAt: '2026-02-05',
    festivalTag: 'Perfect for Diwali parties',
  },
  {
    id: 'item-12', title: 'Adidas Ultraboost', category: 'footwear', mode: 'sell',
    size: 'UK 8', color: 'Core Black', material: 'Primeknit', brand: 'Adidas',
    condition: 4, conditionText: 'Good', description: 'Ultra-comfortable running shoes. Light usage, great condition.',
    styleTags: ['Streetwear', 'Casual'], ownerId: 'user-2', price: 3500, originalPrice: 12999,
    images: [ITEM_COLORS[5]], views: 167, saves: 24, status: 'active', createdAt: '2026-02-18',
  },
  {
    id: 'item-13', title: 'Silver Jhumka Earrings', category: 'jewelry', mode: 'swap',
    size: 'Free', color: 'Silver', material: 'Sterling Silver', brand: 'Amrapali',
    condition: 5, conditionText: 'Mint', description: 'Handcrafted Rajasthani jhumkas. Statement piece for any outfit.',
    styleTags: ['Ethnic', 'Vintage'], ownerId: 'user-3', images: [ITEM_COLORS[0]],
    views: 92, saves: 20, status: 'active', createdAt: '2026-03-01',
  },
  {
    id: 'item-14', title: 'Bucket Hat — Tie Dye', category: 'hats', mode: 'swap',
    size: 'Free', color: 'Multi', material: 'Cotton', brand: 'Urban Monkey',
    condition: 4, conditionText: 'Good', description: 'Fun tie-dye bucket hat. Perfect for festivals and campus vibes.',
    styleTags: ['Streetwear', 'Y2K'], ownerId: 'user-4', images: [ITEM_COLORS[1]],
    views: 63, saves: 8, status: 'active', createdAt: '2026-03-04',
  },
  {
    id: 'item-15', title: 'Pashmina Shawl', category: 'scarves', mode: 'sell',
    size: 'Free', color: 'Burgundy', material: 'Pashmina Wool', brand: 'Kashmiri Craft',
    condition: 5, conditionText: 'Mint', description: 'Authentic Kashmiri pashmina. Luxuriously soft and warm.',
    styleTags: ['Ethnic', 'Minimalist'], ownerId: 'user-5', price: 1500, originalPrice: 5000,
    images: [ITEM_COLORS[2]], views: 134, saves: 22, status: 'active', createdAt: '2026-02-22',
  },
  {
    id: 'item-16', title: 'Kurta — Block Print', category: 'clothing', mode: 'swap',
    size: 'M', color: 'Indigo', material: 'Cotton', brand: 'FabIndia',
    condition: 4, conditionText: 'Good', description: 'Hand block-printed cotton kurta from Jaipur. Perfect for casual ethnic look.',
    styleTags: ['Ethnic', 'Casual'], ownerId: 'user-1', images: [ITEM_COLORS[3]],
    views: 78, saves: 11, status: 'active', createdAt: '2026-03-02',
  },
  {
    id: 'item-17', title: 'Fossil Hybrid Watch', category: 'watches', mode: 'sell',
    size: 'Free', color: 'Brown/Rose Gold', material: 'Leather/Steel', brand: 'Fossil',
    condition: 5, conditionText: 'Mint', description: 'Elegant hybrid smartwatch. Classic look with smart features.',
    styleTags: ['Minimalist', 'Formal'], ownerId: 'user-2', price: 4500, originalPrice: 12995,
    images: [ITEM_COLORS[4]], views: 201, saves: 33, status: 'active', createdAt: '2026-02-12',
  },
  {
    id: 'item-18', title: 'Cropped Denim Jacket', category: 'clothing', mode: 'rent',
    size: 'S', color: 'Light Blue', material: 'Denim', brand: 'Zara',
    condition: 4, conditionText: 'Good', description: 'Trendy cropped denim jacket. Perfect for layering over dresses.',
    styleTags: ['Casual', 'Y2K'], ownerId: 'user-3', rentPerDay: 100, maxDuration: 5,
    images: [ITEM_COLORS[5]], views: 95, saves: 14, status: 'active', createdAt: '2026-03-01',
  },
  {
    id: 'item-19', title: 'Laptop Sleeve Bag', category: 'bags', mode: 'sell',
    size: '15 inch', color: 'Charcoal', material: 'Neoprene', brand: 'Daily Objects',
    condition: 5, conditionText: 'Mint', description: 'Sleek laptop sleeve with extra pockets. Fits 15" laptops perfectly.',
    styleTags: ['Minimalist'], ownerId: 'user-4', price: 600, originalPrice: 1499,
    images: [ITEM_COLORS[0]], views: 88, saves: 10, status: 'active', createdAt: '2026-02-28',
  },
  {
    id: 'item-20', title: 'Silk Scarf — Floral', category: 'scarves', mode: 'swap',
    size: 'Free', color: 'Rose Pink', material: 'Silk', brand: 'Handloom',
    condition: 5, conditionText: 'Mint', description: 'Delicate floral silk scarf. Versatile — wear as headband, neck scarf, or bag accent.',
    styleTags: ['Vintage', 'Ethnic'], ownerId: 'user-5', images: [ITEM_COLORS[1]],
    views: 67, saves: 15, status: 'active', createdAt: '2026-03-05',
  },
];

export const dummySwaps: SwapRecord[] = [
  { id: 'swap-1', fromUserId: 'user-1', toUserId: 'user-2', fromItemId: 'item-16', toItemId: 'item-1', status: 'completed', createdAt: '2026-01-15', completedAt: '2026-01-17' },
  { id: 'swap-2', fromUserId: 'user-1', toUserId: 'user-3', fromItemId: 'item-6', toItemId: 'item-13', status: 'completed', createdAt: '2026-02-01', completedAt: '2026-02-03' },
  { id: 'swap-3', fromUserId: 'user-2', toUserId: 'user-1', fromItemId: 'item-7', toItemId: 'item-16', status: 'pending', createdAt: '2026-03-05' },
  { id: 'swap-4', fromUserId: 'user-4', toUserId: 'user-1', fromItemId: 'item-14', toItemId: 'item-11', status: 'accepted', createdAt: '2026-03-04' },
  { id: 'swap-5', fromUserId: 'user-5', toUserId: 'user-2', fromItemId: 'item-20', toItemId: 'item-5', status: 'completed', createdAt: '2026-02-20', completedAt: '2026-02-22' },
];

export const TESTIMONIALS = [
  { quote: "Swapped my old Nike hoodie for a vintage denim jacket. This app is insane!", name: "Priya S.", university: "Delhi University", rating: 5 },
  { quote: "Rented a lehenga for my cousin's wedding for just ₹300. Saved ₹8000!", name: "Anjali M.", university: "IIT Bombay", rating: 5 },
  { quote: "Sold 15 items in 2 weeks. Made ₹4,200 I didn't expect.", name: "Rohan K.", university: "Christ University", rating: 5 },
];
