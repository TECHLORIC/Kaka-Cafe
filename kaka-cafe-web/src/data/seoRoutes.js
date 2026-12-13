export const SITE_URL = 'https://kakacafe.in';

export const SEO_ROUTES = [
  {
    path: '/',
    outFile: 'index.html',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'Kaka Cafe Yelahanka | Best Pure Veg North Indian & Rajasthani Restaurant Bengaluru',
    description:
      'Best 100% Pure Veg North Indian, Rajasthani Dal Bati Churma & Punjabi restaurant in Yelahanka, Bengaluru. Pure desi ghee, zero palm oil, Strict Jain & Vegan food.',
    keywords:
      'best north indian restaurant in yelahanka, north indian restaurant near me bangalore, pure veg restaurant yelahanka, rajasthani restaurant bangalore, dal bati churma bangalore, dal bati churma yelahanka, strict jain restaurant yelahanka, no onion no garlic restaurant bangalore, vegan north indian food bangalore, punjabi paratha near sobha althea, dal pakwaan bangalore, dudh sev tamatar bangalore, pure desi ghee zero palm oil restaurant, kitty party venue yelahanka, pure veg catering north bangalore, hebbal jakkur sahakar nagar manyata tech park airport road restaurant',
    canonical: `${SITE_URL}/`,
    ogType: 'restaurant.restaurant',
    breadcrumbName: 'Home',
  },
  {
    path: '/about',
    outFile: 'about/index.html',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'About Kaka Cafe Yelahanka | Our Pure Veg Rajasthani & Marwari Heritage Story',
    description:
      'Meet Founder Pankaj Motiani and the heritage story behind Kaka Cafe in Yelahanka, Bengaluru. Honest pure desi ghee North Indian, Rajasthani & Punjabi cooking with zero palm oil.',
    keywords:
      'about kaka cafe yelahanka, pankaj motiani kaka cafe, rajasthani heritage restaurant bangalore, pure veg marwari kitchen yelahanka, zero palm oil restaurant north bangalore, royal moustache kaka cafe',
    canonical: `${SITE_URL}/about`,
    ogType: 'website',
    breadcrumbName: 'About',
  },
  {
    path: '/menu',
    outFile: 'menu/index.html',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Kaka Cafe Menu Yelahanka | 66 Pure Veg, Strict Jain [J] & Vegan [V] Dishes',
    description:
      "Browse Kaka Cafe Yelahanka's complete 66-dish Pure Veg, Strict Jain (no onion no garlic) & Vegan North Indian menu: Dal Bati Churma, Ghee Parathas, Paneer Curries & Dal Pakwaan.",
    keywords:
      'kaka cafe menu yelahanka, pure veg north indian menu bangalore, strict jain restaurant menu yelahanka, no onion no garlic menu bangalore, vegan north indian food menu bangalore, dal bati churma menu yelahanka, punjabi paratha menu sobha althea, dal pakwaan dudh sev tamatar menu',
    canonical: `${SITE_URL}/menu`,
    ogType: 'website',
    breadcrumbName: 'Menu',
  },
  {
    path: '/gallery',
    outFile: 'gallery/index.html',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Kaka Cafe Yelahanka Photos & 4.8★ Google Reviews | Garden Patio & Haveli Dining',
    description:
      "Explore photos of Kaka Cafe Yelahanka's night garden courtyard, Rajasthani haveli dining hall, Dal Bati Churma, ghee parathas, and 180+ verified 4.8-star Google reviews.",
    keywords:
      'kaka cafe photos yelahanka, kaka cafe reviews bangalore, garden courtyard pure veg restaurant yelahanka, rajasthani haveli ambiance restaurant north bangalore, sobha althea cafe photos',
    canonical: `${SITE_URL}/gallery`,
    ogType: 'website',
    breadcrumbName: 'Gallery & Reviews',
  },
  {
    path: '/kitty-party',
    outFile: 'kitty-party/index.html',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Kitty Party & Birthday Party Venue in Yelahanka | Pure Veg Cafe (15–60 Guests) – Kaka Cafe',
    description:
      'Host kitty parties, ladies lunches, birthdays, anniversaries & family poojas for 15–60 guests at Kaka Cafe Yelahanka. 100% pure veg, Strict Jain & Vegan menus, garden & haveli seating.',
    keywords:
      'kitty party venue yelahanka, kitty party places in yelahanka, birthday party venue yelahanka, small birthday party cafe north bangalore, pure veg kitty party restaurant bangalore, ladies lunch venue yelahanka, jain family gathering cafe yelahanka, corporate team lunch near manyata tech park',
    canonical: `${SITE_URL}/kitty-party`,
    ogType: 'website',
    breadcrumbName: 'Kitty Party & Events',
  },
  {
    path: '/catering',
    outFile: 'catering/index.html',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'The Kaka Group Catering | Pure Veg & Jain Wedding Catering in North Bengaluru (100–2,000+ Guests)',
    description:
      '100% pure vegetarian & Strict Jain outdoor catering, Rajasthani banquets, live Punjabi paratha & chaat counters, and Rajputana mandap decor for 100–2,000+ guests across Bengaluru.',
    keywords:
      'pure veg catering yelahanka, pure veg catering north bangalore, jain wedding catering bangalore, rajasthani banquet catering bengaluru, live chaat paratha counters catering bangalore, griha pravesh catering yelahanka hebbal devanahalli, the kaka group catering',
    canonical: `${SITE_URL}/catering`,
    ogType: 'website',
    breadcrumbName: 'Catering',
  },
  {
    path: '/contact',
    outFile: 'contact/index.html',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Contact Kaka Cafe Yelahanka | Directions Beside Sobha Althea, Hours, Phone & FAQs',
    description:
      'Find Kaka Cafe at Shop No 5, Maruthi Nagar, Harohalli, beside Sobha Althea, Yelahanka, Bengaluru 560064. Open daily 10 AM–10 PM. Call +91 7022470962, map directions, 25 km guide & FAQs.',
    keywords:
      'kaka cafe contact number, kaka cafe yelahanka address, kaka cafe sobha althea directions, pure veg restaurant near sobha althea, north indian restaurant near yelahanka hebbal jakkur manyata airport road, kaka cafe opening hours faq',
    canonical: `${SITE_URL}/contact`,
    ogType: 'website',
    breadcrumbName: 'Contact & FAQs',
  },
];

export const SEO_ROUTES_BY_PATH = Object.fromEntries(
  SEO_ROUTES.map((route) => [route.path, route])
);
