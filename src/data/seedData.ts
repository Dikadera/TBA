import type { Category, ServiceItem, GalleryItem } from '../types';

export const WHATSAPP_NUMBER = '2348000000000'; // Replace with actual studio WhatsApp number

export const buildBookingLink = (brandName: string, serviceName?: string) => {
  const text = serviceName
    ? `Hello ${brandName}, I would like to book an appointment for *${serviceName}*.`
    : `Hello ${brandName}, I would like to inquire about booking an appointment.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export const SEED_CATEGORIES: Category[] = [
  // The Beauty Atelier
  {
    id: 'cat-ba-lashes',
    brandId: 'beauty-atelier',
    name: 'Lashes',
    description: 'Bespoke lash extensions & lifts tailored to your eye shape.',
    order: 1,
  },
  {
    id: 'cat-ba-brows',
    brandId: 'beauty-atelier',
    name: 'Brows & SPMU',
    description: 'Precision microblading, ombré shading & brow lamination.',
    order: 2,
  },
  {
    id: 'cat-ba-nails',
    brandId: 'beauty-atelier',
    name: 'Nail Care',
    description: 'Refined BIAB, gel extensions & restorative spa pedicures.',
    order: 3,
  },
  {
    id: 'cat-ba-facials',
    brandId: 'beauty-atelier',
    name: 'Facials',
    description: 'Results-driven clinical & holistic skin rejuvenation.',
    order: 4,
  },

  // Strands & Style
  {
    id: 'cat-ss-braids',
    brandId: 'strands-n-style',
    name: 'Braids & Protective Styles',
    description: 'Neat, tension-free knotless braids, twists & cornrows.',
    order: 1,
  },
  {
    id: 'cat-ss-weaves',
    brandId: 'strands-n-style',
    name: 'Weaves & Installations',
    description: 'Seamless lace closures, frontals & microlink installations.',
    order: 2,
  },
  {
    id: 'cat-ss-treatments',
    brandId: 'strands-n-style',
    name: 'Treatments',
    description: 'Deep scalp detox, silk press & protein/moisture therapy.',
    order: 3,
  },
  {
    id: 'cat-ss-styling',
    brandId: 'strands-n-style',
    name: 'Styling & Extensions',
    description: 'Editorial updos, bridal styling & custom wig revamps.',
    order: 4,
  },
];

export const SEED_SERVICES: ServiceItem[] = [
  // Beauty Atelier - Lashes
  {
    id: 'srv-ba-1',
    brandId: 'beauty-atelier',
    categoryId: 'cat-ba-lashes',
    name: 'Classic Silk Lash Set',
    description: 'One-to-one lash application for an effortless, mascara-like finish.',
    priceRange: '₦25,000 – ₦30,000',
    duration: '90 mins',
  },
  {
    id: 'srv-ba-2',
    brandId: 'beauty-atelier',
    categoryId: 'cat-ba-lashes',
    name: 'Wispy Hybrid Volume',
    description: 'A soft blend of classic and handmade volume fans for textured fullness.',
    priceRange: '₦35,000 – ₦42,000',
    duration: '2 hrs',
  },
  {
    id: 'srv-ba-3',
    brandId: 'beauty-atelier',
    categoryId: 'cat-ba-lashes',
    name: 'Keratin Lash Lift & Tint',
    description: 'Lifts, curls, and darkens your natural lashes with zero maintenance.',
    priceRange: '₦22,000',
    duration: '60 mins',
  },

  // Beauty Atelier - Brows & SPMU
  {
    id: 'srv-ba-4',
    brandId: 'beauty-atelier',
    categoryId: 'cat-ba-brows',
    name: 'Microblading (Hair-Stroke SPMU)',
    description: 'Ultra-fine semi-permanent hair strokes for natural, fuller-looking brows.',
    priceRange: '₦120,000 – ₦150,000',
    duration: '2.5 hrs',
  },
  {
    id: 'srv-ba-5',
    brandId: 'beauty-atelier',
    categoryId: 'cat-ba-brows',
    name: 'Ombré Powder Brows',
    description: 'Soft, pixelated mist effect that heals into a refined makeup finish.',
    priceRange: '₦130,000',
    duration: '2.5 hrs',
  },
  {
    id: 'srv-ba-6',
    brandId: 'beauty-atelier',
    categoryId: 'cat-ba-brows',
    name: 'Brow Lamination & Sculpt',
    description: 'Reshapes and sets brow hairs in place with custom tint and precision wax.',
    priceRange: '₦20,000',
    duration: '45 mins',
  },

  // Beauty Atelier - Nail Care
  {
    id: 'srv-ba-7',
    brandId: 'beauty-atelier',
    categoryId: 'cat-ba-nails',
    name: 'BIAB Natural Nail Overlay',
    description: 'Builder-in-a-bottle strengthening overlay with your choice of neutral gel.',
    priceRange: '₦18,000 – ₦24,000',
    duration: '75 mins',
  },
  {
    id: 'srv-ba-8',
    brandId: 'beauty-atelier',
    categoryId: 'cat-ba-nails',
    name: 'Atelier Luxury Spa Pedicure',
    description: 'Aromatic soak, callus smoothing, exfoliating scrub, mask, and gel polish.',
    priceRange: '₦25,000',
    duration: '60 mins',
  },

  // Beauty Atelier - Facials
  {
    id: 'srv-ba-9',
    brandId: 'beauty-atelier',
    categoryId: 'cat-ba-facials',
    name: 'Signature Glow & Dermaplane Facial',
    description: 'Gentle exfoliation, lymphatic drainage massage, and hydrating LED therapy.',
    priceRange: '₦45,000',
    duration: '75 mins',
  },
  {
    id: 'srv-ba-10',
    brandId: 'beauty-atelier',
    categoryId: 'cat-ba-facials',
    name: 'Clarifying Enzyme Treatment',
    description: 'Targets congestion and uneven tone with botanical enzymes and steam.',
    priceRange: '₦40,000',
    duration: '60 mins',
  },

  // Strands & Style - Braids
  {
    id: 'srv-ss-1',
    brandId: 'strands-n-style',
    categoryId: 'cat-ss-braids',
    name: 'Medium Knotless Braids',
    description: 'Lightweight, scalp-friendly knotless braids with seamless feed-in.',
    priceRange: '₦35,000 – ₦45,000',
    duration: '4 – 5 hrs',
  },
  {
    id: 'srv-ss-2',
    brandId: 'strands-n-style',
    categoryId: 'cat-ss-braids',
    name: 'Boho Goddess Locs / Braids',
    description: 'Soft human-hair curls woven through neat knotless braids.',
    priceRange: '₦55,000 – ₦70,000',
    duration: '5 hrs',
  },

  // Strands & Style - Weaves
  {
    id: 'srv-ss-3',
    brandId: 'strands-n-style',
    categoryId: 'cat-ss-weaves',
    name: 'HD Lace Frontal Installation',
    description: 'Customized hairline plucking, knot bleaching, and melt-down finish.',
    priceRange: '₦40,000 – ₦50,000',
    duration: '2.5 hrs',
  },
  {
    id: 'srv-ss-4',
    brandId: 'strands-n-style',
    categoryId: 'cat-ss-weaves',
    name: 'Seamless Microlinks',
    description: 'Flat, natural-moving weft extensions with zero glue or braids.',
    priceRange: '₦65,000 – ₦85,000',
    duration: '3 hrs',
  },

  // Strands & Style - Treatments
  {
    id: 'srv-ss-5',
    brandId: 'strands-n-style',
    categoryId: 'cat-ss-treatments',
    name: 'Botanical Scalp Detox & Steam',
    description: 'Exfoliates buildup, stimulates follicles, and restores moisture balance.',
    priceRange: '₦22,000',
    duration: '60 mins',
  },
  {
    id: 'srv-ss-6',
    brandId: 'strands-n-style',
    categoryId: 'cat-ss-treatments',
    name: 'Signature Silk Press',
    description: 'Clarifying wash, deep conditioning, and bouncy, humidity-resistant press.',
    priceRange: '₦25,000 – ₦30,000',
    duration: '90 mins',
  },

  // Strands & Style - Styling
  {
    id: 'srv-ss-7',
    brandId: 'strands-n-style',
    categoryId: 'cat-ss-styling',
    name: 'Bridal & Occasion Updo',
    description: 'Sculpted, long-lasting editorial styling tailored to your outfit.',
    priceRange: '₦45,000+',
    duration: '90 mins',
  },
  {
    id: 'srv-ss-8',
    brandId: 'strands-n-style',
    categoryId: 'cat-ss-styling',
    name: 'Luxury Wig Revamp & Styling',
    description: 'Deep cleanse, lace repair, protein treatment, and custom styling.',
    priceRange: '₦20,000 – ₦28,000',
    duration: '48 hrs turnaround',
  },
];

export const SEED_GALLERY: GalleryItem[] = [
  {
    id: 'gal-ba-1',
    brandId: 'beauty-atelier',
    title: 'Wispy Hybrid Lash Set',
    category: 'Lashes',
    imageUrl: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=900&q=80',
    caption: 'Soft wispy fullness tailored for almond eyes.',
    createdAt: Date.now() - 100000,
  },
  {
    id: 'gal-ba-2',
    brandId: 'beauty-atelier',
    title: 'Microbladed Brows',
    category: 'Brows & SPMU',
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
    caption: 'Natural hair-stroke symmetry.',
    createdAt: Date.now() - 90000,
  },
  {
    id: 'gal-ba-3',
    brandId: 'beauty-atelier',
    title: 'Neutral BIAB Manicure',
    category: 'Nail Care',
    imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80',
    caption: 'Clean, structured nude overlay.',
    createdAt: Date.now() - 80000,
  },
  {
    id: 'gal-ba-4',
    brandId: 'beauty-atelier',
    title: 'Glass Skin Facial',
    category: 'Facials',
    imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    caption: 'Post-dermaplane luminous glow.',
    createdAt: Date.now() - 70000,
  },
  {
    id: 'gal-ss-1',
    brandId: 'strands-n-style',
    title: 'Knotless Waist-Length Braids',
    category: 'Braids & Protective Styles',
    imageUrl: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80',
    caption: 'Lightweight, tension-free parting.',
    createdAt: Date.now() - 60000,
  },
  {
    id: 'gal-ss-2',
    brandId: 'strands-n-style',
    title: 'Silk Press & Trim',
    category: 'Treatments',
    imageUrl: 'https://images.unsplash.com/photo-1522337094846-8a818192de1f?auto=format&fit=crop&w=900&q=80',
    caption: 'Mirror shine with healthy movement.',
    createdAt: Date.now() - 50000,
  },
  {
    id: 'gal-ss-3',
    brandId: 'strands-n-style',
    title: 'HD Lace Melt',
    category: 'Weaves & Installations',
    imageUrl: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=900&q=80',
    caption: 'Seamless hairline customization.',
    createdAt: Date.now() - 40000,
  },
  {
    id: 'gal-ss-4',
    brandId: 'strands-n-style',
    title: 'Editorial Bridal Updo',
    category: 'Styling & Extensions',
    imageUrl: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80',
    caption: 'Timeless sculpted silhouette.',
    createdAt: Date.now() - 30000,
  },
];

