/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PerfumeCategory = 
  | 'Oil Perfume' 
  | 'Body Spray' 
  | 'Gift Set' 
  | 'Unisex Fragrance' 
  | 'Designer Perfume' 
  | 'Classic Attraction';

export type LuxuryColor = 'pink' | 'blue' | 'gold' | 'cyan';

export type PerfumeIconType = 'flower' | 'sparkles' | 'droplet' | 'flame' | 'crown' | 'gift' | 'wind' | 'heart';

export interface PerfumeProduct {
  id: string;
  name: string;
  category: PerfumeCategory;
  description: string;
  price: number;
  volume: string; // e.g. "100ml", "30ml Oil Concentrated"
  primaryColor: LuxuryColor;
  scentProfile: string; // e.g. "Amber Musky Rose"
  icon: PerfumeIconType;
  intensity: number; // 1 to 5
  inStock: boolean;
  imageUrl: string;
  isNew?: boolean;
  notes?: {
    top: string;
    heart: string;
    base: string;
  };
}

export interface CustomerReview {
  id: string;
  name: string;
  rating: number; // 1 to 5
  title: string;
  comment: string;
  date: string;
  location?: string;
  verified: boolean;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
}

export interface CartItem {
  product: PerfumeProduct;
  quantity: number;
}

export interface SubmittedOrder {
  id: string;
  items: CartItem[];
  totalAmount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  paymentProofUrl?: string; // Base64 or mock image url of the receipt
  status: 'Pending' | 'Approved' | 'Declined';
  date: string;
  referenceId: string;
}

export const INITIAL_PRODUCTS: PerfumeProduct[] = [
  {
    id: '1',
    name: 'Sultry Oud Royale',
    category: 'Oil Perfume',
    description: 'A rich, highly concentrated, non-alcoholic perfume oil. It whispers secrets of rare Cambodian Oud, infused with sweet Damask rose and warm luxurious leather.',
    price: 45000,
    volume: '20ml Pure Concentrated Oil',
    primaryColor: 'gold',
    scentProfile: 'Luxurious Oud, Dark Rose & Saffron',
    icon: 'crown',
    intensity: 5,
    inStock: true,
    imageUrl: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=600',
    notes: {
      top: 'Saffron, Nutmeg',
      heart: 'Damask Rose, Leather',
      base: 'Cambodian Oud, Amber, Patchouli'
    }
  },
  {
    id: '2',
    name: 'Azure Breeze Intense',
    category: 'Body Spray',
    description: 'An ultra-refreshing all-over body spray with an uplifting oceanic scent. Delivers a burst of vital coolness with premium sparkling citrus and marine spray.',
    price: 15000,
    volume: '150ml Deodorising Spray',
    primaryColor: 'cyan',
    scentProfile: 'Sea Salt, Mediterranean Bergamot & Sage',
    icon: 'wind',
    intensity: 3,
    inStock: true,
    imageUrl: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=600',
    notes: {
      top: 'Ocean Breeze, Cool Mint, Kalabri Bergamot',
      heart: 'Blue Sage, Rosemary, Geranium',
      base: 'Sea Salt, Cedarwood, White Amber'
    }
  },
  {
    id: '3',
    name: 'The Empress Collection',
    category: 'Gift Set',
    description: 'The ultimate luxury box set featuring our signature Unisex scent, matching shimmer oil, and an atomiser. Packaged in a pink and gold velvet-touch display box.',
    price: 120000,
    volume: '3-Piece Set (50ml EDP + 15ml Oil + 10ml Travel)',
    primaryColor: 'pink',
    scentProfile: 'Vanilla Orchid, Caramelized Pear & Sweet Musk',
    icon: 'gift',
    intensity: 4,
    inStock: true,
    imageUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=600',
    notes: {
      top: 'Caramelized Pear, Red Berries',
      heart: 'Vanilla Orchid, Jasmine Sambac',
      base: 'Warm Caramel, Sandalwood, Fluffy Musk'
    }
  },
  {
    id: '4',
    name: 'Eclipse Unisex EDP',
    category: 'Unisex Fragrance',
    description: 'Defying boundaries of gender. A modern masterpiece blending the deep woodiness of cedar with the sparkling sweetness of candied pink grapefruit and warm blue iris.',
    price: 75000,
    volume: '100ml Eau de Parfum',
    primaryColor: 'blue',
    scentProfile: 'Pink Grapefruit, Blue Iris, Amberwood',
    icon: 'sparkles',
    intensity: 4,
    inStock: true,
    imageUrl: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=600',
    notes: {
      top: 'Pink Grapefruit, Juniper Berries',
      heart: 'Blue Iris, Clary Sage, Violet',
      base: 'Amberwood, Premium Vetiver, Clean Musk'
    }
  },
  {
    id: '5',
    name: 'Classic Golden Attraction',
    category: 'Classic Attraction',
    description: 'A timeless, sophisticated perfume that captures absolute elegance. Designed with heavy gold accents to represent status, timelessness, and irresistible attraction.',
    price: 90000,
    volume: '100ml Eau de Parfum',
    primaryColor: 'gold',
    scentProfile: 'Sweet Vanilla, Warm Sandalwood, Jasmine',
    icon: 'heart',
    intensity: 4,
    inStock: true,
    imageUrl: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=600',
    notes: {
      top: 'Bergamot, Peach Orchard',
      heart: 'Golden Jasmine, Lily of the Valley',
      base: 'Creamy Vanilla, Sandalwood, Ambergris'
    }
  },
  {
    id: '6',
    name: 'Parisienne Bloom Extraordinaire',
    category: 'Designer Perfume',
    description: 'Created by premier European master perfumers. It combines high-end rose petals with premium sparkling aldehydes, establishing a trail of unmatched couture sophistication.',
    price: 110000,
    volume: '80ml Parfum Extraordinaire',
    primaryColor: 'pink',
    scentProfile: 'Aldehydic Rose, Peony & Silky Powdery Amber',
    icon: 'flower',
    intensity: 4,
    inStock: true,
    imageUrl: 'https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&q=80&w=600',
    notes: {
      top: '醛 Aldehydes, Sweet Mandarin',
      heart: 'Rose Absolute, Velvet Peony, Magnolia',
      base: 'White Musk, Powdery Amber, Cashmere Wood'
    }
  },
  {
    id: '7',
    name: 'Royal Amber Oil',
    category: 'Oil Perfume',
    description: 'An elite concentrated oil that captures the warm intensity of glowing golden amber and deep resinous labdanum. Lasts 24+ hours on skin with continuous rich scent delivery.',
    price: 38000,
    volume: '25ml Concentrated Oil',
    primaryColor: 'gold',
    scentProfile: 'Rich Amber, Labdanum & Smooth Vanilla',
    icon: 'droplet',
    intensity: 5,
    inStock: true,
    imageUrl: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&q=80&w=600',
    notes: {
      top: 'Resinous Labdanum, Spiced Nutmeg',
      heart: 'Golden Amber, Benzoin, Siam Benzoin',
      base: 'Luxurious Madagascar Vanilla, Patchouli, Sandalwood'
    }
  },
  {
    id: '8',
    name: 'Verve Magnifique',
    category: 'Designer Perfume',
    description: 'A brilliant creative blend celebrating Parisian high society. Green, woody, and intensely energetic. Perfect for making an unforgettable entrance at exclusive VIP events.',
    price: 95000,
    volume: '100ml Eau de Parfum',
    primaryColor: 'cyan',
    scentProfile: 'Green Bergamot, Crisp Vetiver & Musk',
    icon: 'sparkles',
    intensity: 4,
    inStock: true,
    imageUrl: 'https://images.unsplash.com/photo-1590156546746-c585a3e36a0d?auto=format&fit=crop&q=80&w=600',
    notes: {
      top: 'Citrus Zest, Green Galbanum',
      heart: 'Muguet, Wild Vetiver, Violet Leaves',
      base: 'Guaiacwood, Oakmoss, Cashmere Amber'
    }
  },
  {
    id: '9',
    name: 'Oud Satin Mood Glow',
    category: 'Classic Attraction',
    description: 'Silky, enveloping, and highly addictive. It drapes around the body like a precious satin cloth. An absolute classic statement of wealth and sensory fulfillment.',
    price: 115000,
    volume: '100ml Eau de Parfum',
    primaryColor: 'blue',
    scentProfile: 'Oud Wood, Bulgarian Rose & Vanilla',
    icon: 'flame',
    intensity: 5,
    inStock: true,
    imageUrl: 'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&q=80&w=600',
    isNew: true,
    notes: {
      top: 'Violet Flower Accord, Damask Rose',
      heart: 'Bulgarian Rose Absolute, Turkish Rose',
      base: 'Natural Oud Wood, Vanilla Accord, Amber Ambergris'
    }
  },
  {
    id: '10',
    name: 'Vanilla Velvet Mist',
    category: 'Body Spray',
    description: 'A comforting yet highly seductive body spray. Combines fluffy spun vanilla orchid with caramelized sugars and a gentle touch of fine woods.',
    price: 18000,
    volume: '150ml Deodorising Spray',
    primaryColor: 'pink',
    scentProfile: 'Warm Vanilla Orchid, Cotton Candy & Wood',
    icon: 'heart',
    intensity: 3,
    inStock: true,
    imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600',
    isNew: true,
    notes: {
      top: 'Vanilla Orchid, Whipped Cream',
      heart: 'Caramel Shards, Pink Cotton Candy',
      base: 'Smooth Cedarwood, Amber, Silky Musk'
    }
  }
];

export const INITIAL_SUBMISSIONS: ContactSubmission[] = [
  {
    id: 'msg-1',
    name: 'Sophia Laurent',
    email: 'sophia@luxury-lifestyle.com',
    subject: 'Request for wholesale collaboration',
    message: 'Hello, I am the lead buyer at Laurent Boutiques. We are absolutely charmed by your oil perfumes, especially the Sultry Oud Royale. We would love to discuss a retail partnership for our London and Paris stores.',
    date: '2026-05-28T10:15:00Z',
    read: false
  },
  {
    id: 'msg-2',
    name: 'Marcus Sterling',
    email: 'marcus.sterling@classicvip.com',
    subject: 'Inquiry about bespoke gift packaging',
    message: 'Greetings! I am looking to order 50 gift sets of "The Empress Collection" for a corporate anniversary ceremony. Do you offer custom gold-foiled branding for corporate clients?',
    date: '2026-05-27T14:30:00Z',
    read: true
  }
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Folasade Alabi',
    rating: 5,
    title: 'Uncompromised longevity and exquisite delivery!',
    comment: 'The customer service is unmatched! I ordered the Sultry Oud Royale, and not only was the delivery extremely fast in Lagos, but the boutique-level packaging with custom gift elements is so elegant. The scent stays on my clothes for days. Kudos to the concierge!',
    date: '25 May 2026',
    location: 'Lagos, Nigeria',
    verified: true
  },
  {
    id: 'rev-2',
    name: 'Jean-Luc Dumont',
    rating: 5,
    title: 'Phenomenal service, true artisan luxury',
    comment: 'I ordered the Empress box set custom-delivered to Abuja. The concierge coordinated everything flawlessly over WhatsApp, providing updates at every turn, and even included a bespoke calligraphy card with hand-painted gold ink. Exceptionally professional.',
    date: '18 May 2026',
    location: 'Paris, France',
    verified: true
  },
  {
    id: 'rev-3',
    name: 'Chioma Nwachukwu',
    rating: 5,
    title: 'The best perfume oils in Nigeria',
    comment: 'I have purchased multiple bottles from Total Lifestyle over the past year. Their concentrated oils have incredibly lush dry-down notes. Whenever I request customized recommendations, the customer care agent is delightfully warm and helpful.',
    date: '02 May 2026',
    location: 'Port Harcourt',
    verified: true
  },
  {
    id: 'rev-4',
    name: 'Alhaji Ibrahim',
    rating: 5,
    title: 'Conscious craftsmanship and rapid service',
    comment: 'Total Lifestyle is my absolute go-to for bespoke Unisex perfumes. They are highly responsive, polite, and very prompt. Checking out via WhatsApp is incredibly seamless, and the shipment arrives well-wrapped, intact, and smelling divine.',
    date: '28 April 2026',
    location: 'Kano, Nigeria',
    verified: true
  }
];
