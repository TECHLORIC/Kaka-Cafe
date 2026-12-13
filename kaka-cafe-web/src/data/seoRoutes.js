export const SITE_URL = 'https://kakacafe.in';

export const CATEGORY_SLUG_MAP = {
  rajasthani: '/menu/rajasthani-food',
  paneer_curry: '/menu/paneer-curries',
  parathas: '/menu/ghee-parathas',
  starters: '/menu/starters-snacks',
  rice_chinese: '/menu/chinese-rice',
  desserts: '/menu/royal-desserts',
  beverages: '/menu/beverages',
};

export const SEO_ROUTES = [
  {
    path: '/',
    outFile: 'index.html',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'Kaka Cafe Yelahanka | Best Pure Veg North Indian Food & Rajasthani Restaurant',
    description:
      'Best 100% Pure Veg North Indian, Rajasthani Dal Bati Churma & Punjabi food in Yelahanka, Bengaluru. Pure desi ghee, zero palm oil, Strict Jain & Vegan menu.',
    keywords:
      'best north indian restaurant in yelahanka, north indian food near me bangalore, pure veg restaurant yelahanka, rajasthani restaurant bangalore, dal bati churma bangalore, dal bati churma yelahanka, strict jain restaurant yelahanka, no onion no garlic restaurant bangalore, vegan north indian food bangalore, punjabi paratha near sobha althea, dal pakwaan bangalore, dudh sev tamatar bangalore, pure desi ghee zero palm oil restaurant, kitty party venue yelahanka, pure veg catering north bangalore, hebbal jakkur sahakar nagar manyata tech park airport road food',
    canonical: `${SITE_URL}/`,
    ogType: 'restaurant.restaurant',
    breadcrumbName: 'Home',
  },
  {
    path: '/about',
    outFile: 'about/index.html',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'About Kaka Cafe Yelahanka | Pure Veg Rajasthani & Marwari Heritage Story',
    description:
      'Meet Founder Pankaj Motiani and the heritage story behind Kaka Cafe in Yelahanka, Bengaluru. Honest pure desi ghee North Indian, Rajasthani & Punjabi cooking.',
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
    title: 'Food Menu – Kaka Cafe Yelahanka | 66 Pure Veg, Jain & Vegan North Indian Dishes',
    description:
      "Browse Kaka Cafe Yelahanka's complete 66-dish Pure Veg, Strict Jain (no onion no garlic) & Vegan North Indian menu: Dal Bati Churma, Ghee Parathas & Curries.",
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
      "Explore photos of Kaka Cafe Yelahanka's night garden courtyard, Rajasthani haveli dining hall, Dal Bati Churma, ghee parathas & 180+ 4.8-star Google reviews.",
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
    title: 'Kitty Party & Birthday Party Venue in Yelahanka | Pure Veg Cafe (15–60 Guests)',
    description:
      'Host kitty parties, ladies lunches, birthdays, anniversaries & poojas for 15–60 guests at Kaka Cafe Yelahanka. Pure veg, Strict Jain & Vegan party menus.',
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
    title: 'The Kaka Group Catering | Pure Veg & Jain Wedding Catering in North Bengaluru',
    description:
      '100% pure veg & Strict Jain outdoor catering, Rajasthani banquets, live Punjabi paratha & chaat counters & mandap decor for 100–2,000+ guests in Bengaluru.',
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
      'Visit Kaka Cafe at Shop No 5, Maruthi Nagar, Harohalli, beside Sobha Althea, Yelahanka, Bengaluru 560064. Open 10 AM–10 PM. Call +91 7022470962 & view FAQs.',
    keywords:
      'kaka cafe contact number, kaka cafe yelahanka address, kaka cafe sobha althea directions, pure veg restaurant near sobha althea, north indian restaurant near yelahanka hebbal jakkur manyata airport road, kaka cafe opening hours faq',
    canonical: `${SITE_URL}/contact`,
    ogType: 'website',
    breadcrumbName: 'Contact & FAQs',
  },
  {
    path: '/menu/rajasthani-food',
    outFile: 'menu/rajasthani-food/index.html',
    priority: '0.85',
    changefreq: 'weekly',
    parentPath: '/menu',
    categoryFilter: 'rajasthani',
    h1Prefix: 'Royal',
    h1Highlight: 'Rajasthani Food & Dal Bati Churma',
    subtitle:
      'Hand-rolled pure desi ghee Dal Bati Churma, Dudh Sev Tamatar, Jaipuriya Papad Ki Sabzi, and Executive Combo Thalis freshly cooked in Yelahanka, Bengaluru.',
    title: 'Rajasthani Food & Dal Bati Churma in Yelahanka, Bengaluru | Kaka Cafe',
    description:
      'Order authentic Rajasthani Dal Bati Churma, Dudh Sev Tamatar, Jaipuriya Papad Ki Sabzi & Marwari Kadhi in pure desi ghee at Kaka Cafe Yelahanka, Bengaluru.',
    keywords:
      'rajasthani food yelahanka, dal bati churma yelahanka, dal bati churma bangalore, dudh sev tamatar bangalore, marwari thali yelahanka, jaipuriya papad ki sabzi, rajasthani besan kadhi bangalore',
    canonical: `${SITE_URL}/menu/rajasthani-food`,
    ogType: 'website',
    breadcrumbName: 'Rajasthani Food',
  },
  {
    path: '/menu/paneer-curries',
    outFile: 'menu/paneer-curries/index.html',
    priority: '0.85',
    changefreq: 'weekly',
    parentPath: '/menu',
    categoryFilter: 'paneer_curry',
    h1Prefix: 'North Indian',
    h1Highlight: 'Paneer Curries, Dal Tadka & Sabzis',
    subtitle:
      'Slow-simmered Kaju Paneer, Paneer Butter Masala, Kadai Paneer, Triple-Lentil Dal Special, and hot Ghee Phulkas with Strict Jain & Vegan options.',
    title: 'Paneer Curries, Dal Tadka & North Indian Food in Yelahanka | Kaka Cafe',
    description:
      'Enjoy Kaju Paneer, Paneer Butter Masala, Kadai Paneer, Triple-Lentil Dal Special & soft Ghee Phulkas in Yelahanka. Pure desi ghee, Jain & Vegan options.',
    keywords:
      'paneer butter masala yelahanka, kaju paneer bangalore, kadai paneer yelahanka, dal tadka punjabi yelahanka, north indian curry near me bangalore, veg kolhapuri aloo gobi yelahanka',
    canonical: `${SITE_URL}/menu/paneer-curries`,
    ogType: 'website',
    breadcrumbName: 'Paneer & Curries',
  },
  {
    path: '/menu/ghee-parathas',
    outFile: 'menu/ghee-parathas/index.html',
    priority: '0.85',
    changefreq: 'weekly',
    parentPath: '/menu',
    categoryFilter: 'parathas',
    h1Prefix: 'Pure Desi Ghee',
    h1Highlight: 'Stuffed Parathas (Punjab De Parathe)',
    subtitle:
      'Cast-iron tawa roasted Aloo, Cheese, Paneer, Gobi, Aloo Pyaz, Corn Cheese & Garlic Parathas served hot with curd, butter, and pickle in Yelahanka.',
    title: 'Stuffed Desi Ghee Parathas (Aloo, Cheese, Paneer) in Yelahanka | Kaka Cafe',
    description:
      'Hot cast-iron tawa Aloo Paratha, Cheese Paratha, Paneer Paratha, Gobi Paratha & Garlic Paratha roasted in pure desi ghee with curd & butter in Yelahanka.',
    keywords:
      'aloo paratha yelahanka, cheese paratha yelahanka, paneer paratha near me, stuffed ghee paratha bangalore, gobi paratha yelahanka, punjabi paratha breakfast yelahanka, corn cheese paratha bangalore',
    canonical: `${SITE_URL}/menu/ghee-parathas`,
    ogType: 'website',
    breadcrumbName: 'Ghee Parathas',
  },
  {
    path: '/menu/starters-snacks',
    outFile: 'menu/starters-snacks/index.html',
    priority: '0.85',
    changefreq: 'weekly',
    parentPath: '/menu',
    categoryFilter: 'starters',
    h1Prefix: 'Crispy',
    h1Highlight: 'Dal Pakwaan, Veg Starters & Evening Snacks',
    subtitle:
      'Authentic Sindhi Dal Pakwaan, Dahi Pakwaan, Crispy Corn, Cheese Grilled Sandwiches, Peri Peri Fries, Bhel Puri & Masala Papad with zero palm oil.',
    title: 'Dal Pakwaan, Veg Starters, Chaat & Snacks in Yelahanka | Kaka Cafe',
    description:
      'Craving evening snacks in Yelahanka? Try Sindhi Dal Pakwaan, Dahi Pakwaan, Crispy Corn, Cheese Grilled Sandwich, Peri Peri Fries & Bhel Puri at Kaka Cafe.',
    keywords:
      'dal pakwaan bangalore, dal pakwaan yelahanka, dahi pakwaan, evening snacks yelahanka, pure veg starters north bangalore, crispy corn bhel puri yelahanka, cheese grilled sandwich yelahanka',
    canonical: `${SITE_URL}/menu/starters-snacks`,
    ogType: 'website',
    breadcrumbName: 'Starters & Snacks',
  },
  {
    path: '/menu/chinese-rice',
    outFile: 'menu/chinese-rice/index.html',
    priority: '0.8',
    changefreq: 'weekly',
    parentPath: '/menu',
    categoryFilter: 'rice_chinese',
    h1Prefix: 'Wok-Tossed',
    h1Highlight: 'Desi Chinese, Fried Rice & Ghee Rice',
    subtitle:
      'Fresh pure vegetarian Paneer Fried Rice, Vegan Veg Fried Rice, Pure Desi Ghee Rice, Jeera Basmati Rice, and cooling Curd Rice in Yelahanka.',
    title: 'Desi Chinese, Veg Fried Rice & Ghee Rice in Yelahanka | Kaka Cafe',
    description:
      'Fresh pure veg Paneer Fried Rice, Vegan Veg Fried Rice, Pure Desi Ghee Rice, Jeera Basmati Rice & Curd Rice cooked to order at Kaka Cafe Yelahanka.',
    keywords:
      'veg fried rice yelahanka, paneer fried rice bangalore, desi chinese yelahanka, ghee rice yelahanka, jeera rice curd rice yelahanka, vegan fried rice bangalore',
    canonical: `${SITE_URL}/menu/chinese-rice`,
    ogType: 'website',
    breadcrumbName: 'Chinese & Rice',
  },
  {
    path: '/menu/royal-desserts',
    outFile: 'menu/royal-desserts/index.html',
    priority: '0.8',
    changefreq: 'weekly',
    parentPath: '/menu',
    categoryFilter: 'desserts',
    h1Prefix: 'Traditional',
    h1Highlight: 'Royal Rajasthani & Sindhi Desserts',
    subtitle:
      'Warm organic jaggery Sindhi Shahi Gurari, pure desi ghee Traditional Churma, and Shahi Crunch with Rabri & Ice Cream freshly crafted in Yelahanka.',
    title: 'Indian Sweets, Sindhi Gurari & Rajasthani Churma in Yelahanka | Kaka Cafe',
    description:
      'Indulge in warm organic jaggery Sindhi Shahi Gurari, pure desi ghee Traditional Churma & Shahi Crunch with Rabri & Ice Cream at Kaka Cafe Yelahanka.',
    keywords:
      'sindhi shahi gurari bangalore, traditional churma yelahanka, indian sweets yelahanka, jaggery dessert bangalore, pure ghee sweets north bangalore, shahi crunch rabri yelahanka',
    canonical: `${SITE_URL}/menu/royal-desserts`,
    ogType: 'website',
    breadcrumbName: 'Royal Desserts',
  },
  {
    path: '/menu/beverages',
    outFile: 'menu/beverages/index.html',
    priority: '0.8',
    changefreq: 'weekly',
    parentPath: '/menu',
    categoryFilter: 'beverages',
    h1Prefix: 'Hand-Churned',
    h1Highlight: 'Punjabi Lassi, Masala Chai & Beverages',
    subtitle:
      'Thick Kesar Sweet Lassi, Spiced Buttermilk Chaas, Desi Masala Tea, South Indian Filter Coffee, Cold Coffee, and refreshing Mocktails.',
    title: 'Punjabi Sweet Lassi, Masala Chai & Beverages in Yelahanka | Kaka Cafe',
    description:
      'Refresh with thick Kesar Punjabi Sweet Lassi, Spiced Buttermilk Chaas, Desi Masala Tea, Filter Coffee, Cold Coffee & Mint Mojito at Kaka Cafe Yelahanka.',
    keywords:
      'punjabi lassi yelahanka, kesar sweet lassi bangalore, desi masala tea chai yelahanka, filter coffee yelahanka, cold coffee mint mojito yelahanka, spiced buttermilk chaas bangalore',
    canonical: `${SITE_URL}/menu/beverages`,
    ogType: 'website',
    breadcrumbName: 'Beverages',
  },
  {
    path: '/jain-food',
    outFile: 'jain-food/index.html',
    priority: '0.9',
    changefreq: 'weekly',
    dietFilter: 'jain',
    h1Prefix: '100% Strict',
    h1Highlight: 'Jain Food (No Onion, No Garlic)',
    subtitle:
      '37 authentic Strict Jain [J] dishes cooked in segregated kitchen stations without onion, garlic, or root vegetables — including Jain Dal Bati Churma, Paneer Curries & Parathas.',
    title: 'Strict Jain Food (No Onion, No Garlic) in Yelahanka, Bengaluru | Kaka Cafe',
    description:
      '37 Strict Jain (no onion, no garlic, no root veg) North Indian & Rajasthani dishes cooked on segregated stations in Yelahanka: Jain Dal Bati, Paneer & Parathas.',
    keywords:
      'jain food yelahanka, strict jain restaurant bangalore, no onion no garlic food yelahanka, jain north indian restaurant near me, jain dal bati churma bangalore, jain paneer butter masala jain paratha yelahanka',
    canonical: `${SITE_URL}/jain-food`,
    ogType: 'website',
    breadcrumbName: 'Strict Jain Food',
  },
  {
    path: '/vegan-food',
    outFile: 'vegan-food/index.html',
    priority: '0.9',
    changefreq: 'weekly',
    dietFilter: 'vegan',
    h1Prefix: '100% Plant-Based',
    h1Highlight: 'Vegan North Indian & Rajasthani Food',
    subtitle:
      '36 dairy-free Vegan [V] Indian delicacies crafted with cold-pressed oil and zero palm oil — including Vegan Dal Bati Churma, Dal Pakwaan, Stuffed Parathas & Curries.',
    title: 'Vegan North Indian Food (Dairy-Free) in Yelahanka, Bengaluru | Kaka Cafe',
    description:
      '36 plant-based dairy-free Vegan Indian dishes made with cold-pressed oil & zero palm oil in Yelahanka: Vegan Dal Bati, Dal Pakwaan, Stuffed Parathas & Dal.',
    keywords:
      'vegan indian food bangalore, vegan north indian restaurant yelahanka, dairy free rajasthani food bangalore, vegan dal bati churma bangalore, vegan paratha dal pakwaan yelahanka, plant based indian restaurant north bangalore',
    canonical: `${SITE_URL}/vegan-food`,
    ogType: 'website',
    breadcrumbName: 'Vegan Food',
  },
];

export const SEO_ROUTES_BY_PATH = Object.fromEntries(
  SEO_ROUTES.map((route) => [route.path, route])
);
