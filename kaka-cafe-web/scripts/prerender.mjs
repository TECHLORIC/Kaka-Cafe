import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import { SEO_ROUTES, CATEGORY_SLUG_MAP, SITE_URL } from '../src/data/seoRoutes.js';
import { CATEGORIES, MENU_ITEMS } from '../src/data/menuData.js';
import { GALLERY_PHOTOS, TESTIMONIALS, RATING_SUMMARY } from '../src/data/reviewsData.js';
import { FAQS } from '../src/data/faqData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');
const distDir = path.join(projectRoot, 'dist');
const ssrOutDir = path.join(projectRoot, 'dist-ssr');

const CATEGORY_IMAGE_MAP = {
  rajasthani: '/assets/dal_bati_churma.webp',
  paneer_curry: '/assets/kaju_paneer.webp',
  parathas: '/assets/ghee_paratha.webp',
  starters: '/assets/crispy_starters_chaat.webp',
  rice_chinese: '/assets/royal_thali_spread.webp',
  desserts: '/assets/shahi_gurari.webp',
  beverages: '/assets/kesar_kulhad_lassi.webp',
};

const ASSET_IMAGE_META = {
  '/assets/hawa_mahal_heritage.webp': {
    title: 'Kaka Cafe Yelahanka Royal Rajasthani Heritage Backdrop',
    caption: 'Pure veg North Indian and Rajasthani restaurant beside Sobha Althea in Yelahanka, Bengaluru',
  },
  '/assets/dal_bati_churma.webp': {
    title: 'Royal Dal Bati Churma Thali at Kaka Cafe Yelahanka',
    caption: 'Pure desi ghee hand-rolled batis served with slow-simmered panchmel dal and sweet churma',
  },
  '/assets/royal_thali_spread.webp': {
    title: 'Pure Veg North Indian Executive Combo Thali at Kaka Cafe Bengaluru',
    caption: 'Authentic North Indian and Rajasthani pure vegetarian thali spread with Strict Jain and Vegan options',
  },
  '/assets/dudh_sev_tamatar.webp': {
    title: 'Dudh Sev Tamatar and Fresh Ghee Rotis at Kaka Cafe',
    caption: 'Marwari household delicacy prepared in velvety milk-infused tomato gravy with zero palm oil',
  },
  '/assets/cheese_paratha_melt.webp': {
    title: "Kaka's Cheese Special Ghee Paratha in Yelahanka",
    caption: 'Cast-iron tawa roasted stuffed paratha in pure desi ghee served with set curd and pickle',
  },
  '/assets/ghee_paratha.webp': {
    title: 'Pure Desi Ghee Tawa Parathas at Kaka Cafe North Bangalore',
    caption: 'Golden-crusted stuffed Punjab de parathe roasted on cast iron with pure cow desi ghee',
  },
  '/assets/kaju_paneer.webp': {
    title: 'Kaju Paneer and North Indian Curries at Kaka Cafe Yelahanka',
    caption: 'Slow-simmered pure veg Punjabi paneer curry available in Strict Jain no onion no garlic preparation',
  },
  '/assets/dal_pakwaan.webp': {
    title: 'Crisp Ajwain Dal Pakwaan at Kaka Cafe North Bangalore',
    caption: 'Quintessential Sindhi vegan-friendly comfort dish with tempered chana dal and tangy chutneys',
  },
  '/assets/crispy_starters_chaat.webp': {
    title: 'Crispy Street Starters and Pure Veg Snacks at Kaka Cafe Bengaluru',
    caption: 'Freshly prepared North Indian starters, chaat, and snacks with zero palm oil',
  },
  '/assets/shahi_gurari.webp': {
    title: 'Sindhi Shahi Gurari Royal Dessert at Kaka Cafe',
    caption: 'Traditional organic jaggery and dry-fruit stuffed flatbread roasted in pure desi ghee',
  },
  '/assets/gulab_jamun_dessert.webp': {
    title: 'Royal Saffron Gulab Jamun Dessert at Kaka Cafe Yelahanka',
    caption: 'Warm cardamom-saffron gulab jamuns crafted with pure ingredients in Bengaluru',
  },
  '/assets/kesar_kulhad_lassi.webp': {
    title: 'Chilled Kesar Kulhad Lassi at Kaka Cafe Bengaluru',
    caption: 'Thick hand-churned Punjabi sweet lassi topped with fresh malai and saffron',
  },
  '/assets/heritage_fresco.webp': {
    title: 'Traditional Rajasthani Haveli Wall Fresco at Kaka Cafe Yelahanka',
    caption: 'Heritage brand story and honest Marwari cooking by Founder Pankaj Motiani in Bengaluru',
  },
  '/assets/night-garden-courtyard-seating-yelahanka.webp': {
    title: 'Night Garden Courtyard Seating at Kaka Cafe Yelahanka',
    caption: 'Open-air gravel garden dining under red umbrellas and fairy lights beside Sobha Althea, Yelahanka',
  },
  '/assets/outdoor-garden-patio-sobha-althea-yelahanka.webp': {
    title: 'Outdoor Garden Patio Dining Beside Sobha Althea Yelahanka',
    caption: 'Pure veg family dining patio for birthdays, kitty parties, and casual North Indian meals',
  },
  '/assets/rajasthani-folk-puppet-decor-kaka-cafe.webp': {
    title: 'Rajasthani Heritage Haveli Decor at Kaka Cafe Bengaluru',
    caption: 'Traditional Rajasthani puppet decor and warm indoor dining hall in Yelahanka',
  },
  '/assets/khamma-ghani-welcome-arch-kaka-cafe.webp': {
    title: 'Khamma Ghani Heritage Welcome Arch at Kaka Cafe Bengaluru',
    caption: 'Traditional Rajputana decor and pure vegetarian hospitality in Maruthi Nagar, Harohalli, Yelahanka',
  },
};

const ROUTE_SITEMAP_IMAGES = {
  '/': [
    '/assets/hawa_mahal_heritage.webp',
    '/assets/dal_bati_churma.webp',
    '/assets/royal_thali_spread.webp',
    '/assets/dudh_sev_tamatar.webp',
    '/assets/cheese_paratha_melt.webp',
    '/assets/dal_pakwaan.webp',
    '/assets/shahi_gurari.webp',
  ],
  '/about': ['/assets/heritage_fresco.webp'],
  '/menu': [
    '/assets/dal_bati_churma.webp',
    '/assets/ghee_paratha.webp',
    '/assets/kaju_paneer.webp',
    '/assets/crispy_starters_chaat.webp',
    '/assets/gulab_jamun_dessert.webp',
    '/assets/kesar_kulhad_lassi.webp',
  ],
  '/gallery': GALLERY_PHOTOS.map((p) => p.src),
  '/kitty-party': [
    '/assets/night-garden-courtyard-seating-yelahanka.webp',
    '/assets/outdoor-garden-patio-sobha-althea-yelahanka.webp',
  ],
  '/catering': [
    '/assets/khamma-ghani-welcome-arch-kaka-cafe.webp',
    '/assets/royal_thali_spread.webp',
  ],
  '/contact': ['/assets/outdoor-garden-patio-sobha-althea-yelahanka.webp'],
  '/menu/rajasthani-food': [
    '/assets/dal_bati_churma.webp',
    '/assets/dudh_sev_tamatar.webp',
    '/assets/royal_thali_spread.webp',
  ],
  '/menu/paneer-curries': ['/assets/kaju_paneer.webp', '/assets/royal_thali_spread.webp'],
  '/menu/ghee-parathas': ['/assets/ghee_paratha.webp', '/assets/cheese_paratha_melt.webp'],
  '/menu/starters-snacks': ['/assets/dal_pakwaan.webp', '/assets/crispy_starters_chaat.webp'],
  '/menu/chinese-rice': ['/assets/royal_thali_spread.webp'],
  '/menu/royal-desserts': [
    '/assets/shahi_gurari.webp',
    '/assets/gulab_jamun_dessert.webp',
    '/assets/dal_bati_churma.webp',
  ],
  '/menu/beverages': ['/assets/kesar_kulhad_lassi.webp'],
  '/jain-food': [
    '/assets/dal_bati_churma.webp',
    '/assets/dudh_sev_tamatar.webp',
    '/assets/cheese_paratha_melt.webp',
    '/assets/kaju_paneer.webp',
    '/assets/shahi_gurari.webp',
  ],
  '/vegan-food': [
    '/assets/dal_pakwaan.webp',
    '/assets/dal_bati_churma.webp',
    '/assets/ghee_paratha.webp',
    '/assets/shahi_gurari.webp',
  ],
};

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function replaceRequired(html, regex, replacement, label) {
  if (!regex.test(html)) {
    throw new Error(`Could not match required template pattern for "${label}"`);
  }
  return html.replace(regex, () => replacement);
}

function getMenuItemImage(item) {
  const rel = item.image || CATEGORY_IMAGE_MAP[item.category] || '/assets/royal_thali_spread.webp';
  return `${SITE_URL}${rel}`;
}

function buildMenuItemSchema(item) {
  const keywordParts = [
    'Pure Veg North Indian Food Yelahanka',
    'Kaka Cafe Bengaluru',
  ];
  if (item.category === 'rajasthani') keywordParts.push('Rajasthani Food Yelahanka');
  if (item.category === 'parathas') keywordParts.push('Pure Desi Ghee Paratha Yelahanka');
  if (item.isJain) keywordParts.push('Strict Jain No Onion No Garlic');
  if (item.isVegan) keywordParts.push('Vegan Plant-Based Dairy-Free');

  return {
    '@type': 'MenuItem',
    name: item.name,
    description: item.description,
    image: getMenuItemImage(item),
    keywords: keywordParts.join(', '),
    suitableForDiet: item.isVegan
      ? ['https://schema.org/VegetarianDiet', 'https://schema.org/VeganDiet']
      : 'https://schema.org/VegetarianDiet',
  };
}

function buildMenuSchema(itemsSubset, menuId = `${SITE_URL}/menu#menu`, menuUrl = `${SITE_URL}/menu`, menuName = 'Kaka Cafe Shahi Pure Veg Menu') {
  const sections = CATEGORIES.filter((cat) => cat.id !== 'all')
    .map((cat) => {
      const sectionItems = itemsSubset.filter((item) => item.category === cat.id);
      if (sectionItems.length === 0) return null;
      return {
        '@type': 'MenuSection',
        name: cat.label,
        hasMenuItem: sectionItems.map(buildMenuItemSchema),
      };
    })
    .filter(Boolean);

  return {
    '@type': 'Menu',
    '@id': menuId,
    name: menuName,
    url: menuUrl,
    hasMenuSection: sections,
  };
}

function buildBreadcrumbList(route) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ];

  if (route.parentPath === '/menu') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Menu',
      item: `${SITE_URL}/menu`,
    });
    items.push({
      '@type': 'ListItem',
      position: 3,
      name: route.breadcrumbName,
      item: route.canonical,
    });
  } else {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: route.breadcrumbName,
      item: route.canonical,
    });
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${route.canonical}#breadcrumb`,
    itemListElement: items,
  };
}

function extractBaseGraphEntities(templateHtml) {
  const ldRegex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
  const match = templateHtml.match(ldRegex);
  if (!match) {
    throw new Error('Could not find <script type="application/ld+json"> block in dist/index.html');
  }

  const ldJson = JSON.parse(match[1]);
  const graph = Array.isArray(ldJson['@graph']) ? ldJson['@graph'] : [ldJson];

  const baseWebsite = graph.find((entity) => entity['@type'] === 'WebSite');
  const baseRestaurant = graph.find((entity) => entity['@type'] === 'Restaurant');
  const baseCatering = graph.find((entity) => entity['@type'] === 'CateringService');

  if (!baseWebsite || !baseRestaurant || !baseCatering) {
    throw new Error('Expected WebSite, Restaurant, and CateringService entities in index.html JSON-LD');
  }

  baseRestaurant.aggregateRating = {
    '@type': 'AggregateRating',
    ratingValue: String(RATING_SUMMARY.rating),
    reviewCount: '180',
    bestRating: String(RATING_SUMMARY.maxRating),
    worstRating: '1',
  };

  baseRestaurant.review = TESTIMONIALS.map((item) => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: item.name },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: String(item.rating),
      bestRating: '5',
    },
    reviewBody: item.comment,
  }));

  return { baseWebsite, baseRestaurant, baseCatering };
}

function buildRouteJsonLd(route, baseEntities, completeMenu) {
  const website = structuredClone(baseEntities.baseWebsite);
  const restaurant = structuredClone(baseEntities.baseRestaurant);
  const cateringBase = structuredClone(baseEntities.baseCatering);

  const coreMenuRef = {
    '@type': 'Menu',
    '@id': `${SITE_URL}/menu#menu`,
    name: 'Kaka Cafe Shahi Pure Veg Menu',
    url: `${SITE_URL}/menu`,
  };

  const cateringEntity = {
    ...cateringBase,
    '@id': `${SITE_URL}/catering#service`,
    url: `${SITE_URL}/catering`,
    sameAs: 'https://thekakagroup.in',
  };

  const faqEntity = {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/contact#faq`,
    url: `${SITE_URL}/contact`,
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  const breadcrumb = route.path !== '/' ? buildBreadcrumbList(route) : null;
  const graph = [website];

  if (route.path === '/') {
    const signatureDishes = MENU_ITEMS.filter((item) => item.isMustTry);
    restaurant.hasMenu = coreMenuRef;
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: route.title,
        description: route.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#restaurant` },
      },
      restaurant,
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#must-try-dishes`,
        name: 'Kaka Cafe Yelahanka Must-Try Signature Food Dishes',
        itemListElement: signatureDishes.map((dish, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}${CATEGORY_SLUG_MAP[dish.category] || '/menu'}`,
          item: buildMenuItemSchema(dish),
        })),
      }
    );
  } else if (route.path === '/about') {
    restaurant.hasMenu = coreMenuRef;
    graph.push(
      {
        '@type': 'AboutPage',
        '@id': `${route.canonical}#webpage`,
        url: route.canonical,
        name: route.title,
        description: route.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#restaurant` },
      },
      breadcrumb,
      restaurant
    );
  } else if (route.path === '/menu') {
    restaurant.hasMenu = completeMenu;
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${route.canonical}#webpage`,
        url: route.canonical,
        name: route.title,
        description: route.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/menu#menu` },
      },
      breadcrumb,
      restaurant
    );
  } else if (route.categoryFilter) {
    const categoryItems = MENU_ITEMS.filter((item) => item.category === route.categoryFilter);
    restaurant.hasMenu = buildMenuSchema(
      categoryItems,
      `${route.canonical}#menu`,
      route.canonical,
      `${route.breadcrumbName} — Kaka Cafe Menu`
    );
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${route.canonical}#webpage`,
        url: route.canonical,
        name: route.title,
        description: route.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${route.canonical}#itemlist` },
      },
      breadcrumb,
      {
        '@type': 'ItemList',
        '@id': `${route.canonical}#itemlist`,
        name: `${route.breadcrumbName} Menu at Kaka Cafe Yelahanka`,
        numberOfItems: categoryItems.length,
        itemListElement: categoryItems.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: buildMenuItemSchema(item),
        })),
      },
      restaurant
    );
  } else if (route.dietFilter) {
    const dietItems = MENU_ITEMS.filter((item) =>
      route.dietFilter === 'jain' ? item.isJain : item.isVegan
    );
    restaurant.hasMenu = buildMenuSchema(
      dietItems,
      `${route.canonical}#menu`,
      route.canonical,
      `${route.breadcrumbName} — Kaka Cafe Menu`
    );
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${route.canonical}#webpage`,
        url: route.canonical,
        name: route.title,
        description: route.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${route.canonical}#itemlist` },
      },
      breadcrumb,
      {
        '@type': 'ItemList',
        '@id': `${route.canonical}#itemlist`,
        name: `${route.breadcrumbName} Dishes at Kaka Cafe Yelahanka`,
        numberOfItems: dietItems.length,
        itemListElement: dietItems.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: buildMenuItemSchema(item),
        })),
      },
      restaurant
    );
  } else if (route.path === '/gallery') {
    restaurant.hasMenu = coreMenuRef;
    graph.push(
      {
        '@type': 'ImageGallery',
        '@id': `${route.canonical}#gallery`,
        url: route.canonical,
        name: route.title,
        description: route.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#restaurant` },
        associatedMedia: GALLERY_PHOTOS.map((photo) => ({
          '@type': 'ImageObject',
          contentUrl: `${SITE_URL}${photo.src}`,
          url: `${SITE_URL}${photo.src}`,
          name: photo.title,
          caption: photo.subtitle,
        })),
      },
      breadcrumb,
      restaurant
    );
  } else if (route.path === '/kitty-party') {
    restaurant.hasMenu = coreMenuRef;
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${route.canonical}#webpage`,
        url: route.canonical,
        name: route.title,
        description: route.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/kitty-party#venue` },
      },
      breadcrumb,
      {
        '@type': 'EventVenue',
        '@id': `${SITE_URL}/kitty-party#venue`,
        name: 'Kaka Cafe Yelahanka — Kitty Party, Birthday & Private Event Venue',
        description: route.description,
        url: route.canonical,
        maximumAttendeeCapacity: 60,
        telephone: restaurant.telephone,
        address: restaurant.address,
        geo: restaurant.geo,
        smokingAllowed: false,
        amenityFeature: [
          { '@type': 'LocationFeatureSpecification', name: 'Kitty Parties & Ladies Lunches (15-60 Guests)', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Birthday & Anniversary Celebrations', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Family Reunions & Sattvic Pooja Dining', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Corporate Team Luncheons', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Strict Jain & Vegan Buffet Customizations', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Indoor Haveli Hall & Outdoor Garden Patio', value: true },
        ],
        containedInPlace: { '@id': `${SITE_URL}/#restaurant` },
      },
      restaurant
    );
  } else if (route.path === '/catering') {
    restaurant.hasMenu = coreMenuRef;
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${route.canonical}#webpage`,
        url: route.canonical,
        name: route.title,
        description: route.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/catering#service` },
      },
      breadcrumb,
      cateringEntity,
      restaurant
    );
  } else if (route.path === '/contact') {
    restaurant.hasMenu = coreMenuRef;
    graph.push(
      {
        '@type': 'ContactPage',
        '@id': `${route.canonical}#webpage`,
        url: route.canonical,
        name: route.title,
        description: route.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#restaurant` },
      },
      breadcrumb,
      restaurant,
      faqEntity
    );
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function renderRouteDocument(templateHtml, route, appHtml, jsonLdObject) {
  let html = templateHtml;

  html = replaceRequired(
    html,
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(route.title)}</title>`,
    `${route.path} title`
  );

  html = replaceRequired(
    html,
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta\n      name="description"\n      content="${escapeAttr(route.description)}"\n    />`,
    `${route.path} meta description`
  );

  html = replaceRequired(
    html,
    /<meta\s+name="keywords"[\s\S]*?\/>/,
    `<meta\n      name="keywords"\n      content="${escapeAttr(route.keywords)}"\n    />`,
    `${route.path} meta keywords`
  );

  html = replaceRequired(
    html,
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${escapeAttr(route.canonical)}" />`,
    `${route.path} canonical`
  );

  html = replaceRequired(
    html,
    /<link\s+rel="alternate"\s+hreflang="en-IN"[\s\S]*?\/>/,
    `<link rel="alternate" hreflang="en-IN" href="${escapeAttr(route.canonical)}" />`,
    `${route.path} hreflang en-IN`
  );

  html = replaceRequired(
    html,
    /<link\s+rel="alternate"\s+hreflang="x-default"[\s\S]*?\/>/,
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(route.canonical)}" />`,
    `${route.path} hreflang x-default`
  );

  html = replaceRequired(
    html,
    /<meta\s+property="og:type"[\s\S]*?\/>/,
    `<meta property="og:type" content="${escapeAttr(route.ogType)}" />`,
    `${route.path} og:type`
  );

  html = replaceRequired(
    html,
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${escapeAttr(route.canonical)}" />`,
    `${route.path} og:url`
  );

  html = replaceRequired(
    html,
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta\n      property="og:title"\n      content="${escapeAttr(route.title)}"\n    />`,
    `${route.path} og:title`
  );

  html = replaceRequired(
    html,
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta\n      property="og:description"\n      content="${escapeAttr(route.description)}"\n    />`,
    `${route.path} og:description`
  );

  html = replaceRequired(
    html,
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta\n      name="twitter:title"\n      content="${escapeAttr(route.title)}"\n    />`,
    `${route.path} twitter:title`
  );

  html = replaceRequired(
    html,
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta\n      name="twitter:description"\n      content="${escapeAttr(route.description)}"\n    />`,
    `${route.path} twitter:description`
  );

  if (route.path !== '/') {
    html = html.replace(
      /\s*<!--\s*Preload Hero LCP Image\s*-->\s*<link[^>]*href="\/assets\/hawa_mahal_heritage\.webp"[^>]*\/>\s*/,
      '\n\n    '
    );
  }

  const formattedJson = JSON.stringify(jsonLdObject, null, 2)
    .replace(/</g, '\\u003c')
    .split('\n')
    .map((line) => `      ${line}`)
    .join('\n');

  html = replaceRequired(
    html,
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
    `<script type="application/ld+json">\n${formattedJson}\n    </script>`,
    `${route.path} JSON-LD`
  );

  html = replaceRequired(
    html,
    /<div id="root"><\/div>/,
    `<div id="root">${appHtml}</div>`,
    `${route.path} root container`
  );

  return html;
}

function generateSitemapXml() {
  const lastmod = '2026-12-13';
  const urlBlocks = SEO_ROUTES.map((route) => {
    const imgs = ROUTE_SITEMAP_IMAGES[route.path] || [];
    const imageXml = imgs
      .map((src) => {
        const meta = ASSET_IMAGE_META[src] || {
          title: 'Kaka Cafe Yelahanka Pure Veg North Indian Food',
          caption: '100% Pure Vegetarian North Indian & Rajasthani Restaurant in Yelahanka, Bengaluru',
        };
        return [
          '    <image:image>',
          `      <image:loc>${escapeXml(`${SITE_URL}${src}`)}</image:loc>`,
          `      <image:title>${escapeXml(meta.title)}</image:title>`,
          `      <image:caption>${escapeXml(meta.caption)}</image:caption>`,
          '    </image:image>',
        ].join('\n');
      })
      .join('\n');

    return [
      '  <url>',
      `    <loc>${escapeXml(route.canonical)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${route.changefreq}</changefreq>`,
      `    <priority>${route.priority}</priority>`,
      imageXml,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset',
    '  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
    '>',
    urlBlocks.join('\n\n'),
    '</urlset>',
    '',
  ].join('\n');
}

function generateLlmsTxt() {
  const pagesList = SEO_ROUTES.map(
    (route) => `- ${route.canonical} — ${route.title}: ${route.description}`
  ).join('\n');

  const menuSections = CATEGORIES.filter((c) => c.id !== 'all')
    .map((cat) => {
      const items = MENU_ITEMS.filter((item) => item.category === cat.id)
        .map((item) => {
          const tags = [
            item.isJain ? '[J] Strict Jain' : null,
            item.isVegan ? '[V] Vegan' : null,
          ]
            .filter(Boolean)
            .join(' ');
          return `- **${item.name}**${tags ? ` (${tags})` : ''}: ${item.description}`;
        })
        .join('\n');
      return `### ${cat.label} (${SITE_URL}${CATEGORY_SLUG_MAP[cat.id]})\n${items}`;
    })
    .join('\n\n');

  const faqList = FAQS.map((faq) => `- **${faq.q}** ${faq.a}`).join('\n');

  return `# Kaka Cafe Bengaluru (https://kakacafe.in/)

> 100% Pure Vegetarian North Indian, Rajasthani, Marwari, Punjabi, and Sindhi restaurant in Yelahanka, Bengaluru. Cooked exclusively with pure cow desi ghee and filtered/cold-pressed oils — zero palm oil, zero vanaspati, zero artificial colorings. Dedicated Strict Jain [J] (no onion, garlic, or root vegetables) and dairy-free Vegan [V] food stations.

## Location, Hours & Direct Ordering
- **Address**: Shop No 5, Maruthi Nagar, Harohalli, Beside Sobha Althea, 5th Main Road, Yelahanka, Bengaluru, Karnataka 560064
- **Coordinates**: 13.1307, 77.5771
- **Opening Hours**: Open Daily, 10:00 AM – 10:00 PM (Monday–Sunday)
- **Phone & WhatsApp**: +91 7022470962
- **Email**: kakacafe.blr@gmail.com
- **Google Rating**: 4.8 / 5.0 (180+ verified Google reviews)
- **Delivery**: Zomato, Swiggy, and direct WhatsApp takeaway/table reservations
- **Service Radius (25 km Around Yelahanka)**: Yelahanka, Yelahanka New Town, Maruthi Nagar, Harohalli, Sobha Althea, Kogilu, Jakkur, Sahakar Nagar, Vidyaranyapura, Thanisandra, Hebbal, Manyata Tech Park, Hennur, RT Nagar, Sanjay Nagar, Malleshwaram, Bagalur, and Devanahalli / Kempegowda International Airport Road (NH-44).

## Website Pages
${pagesList}

## Complete 66-Dish Pure Veg, Jain & Vegan Food Menu
${menuSections}

## Private Kitty Parties & The Kaka Group Outdoor Catering
- **In-Cafe Hosting (https://kakacafe.in/kitty-party)**: Kitty parties, ladies lunches, birthdays, anniversaries, family poojas, and corporate lunches for 15 to 60 guests across indoor haveli hall and open-air gravel garden seating.
- **Outdoor Wedding & Banquet Catering (https://kakacafe.in/catering)**: The Kaka Group provides 100% pure vegetarian & Strict Jain catering, live paratha & chaat counters, Rajasthani banquets, and turnkey Rajputana mandap decor for 100 to 2,000+ guests across Bengaluru.

## Frequently Asked Questions
${faqList}
`;
}

async function prerender() {
  const indexPath = path.join(distDir, 'index.html');
  const templateHtml = fs.readFileSync(indexPath, 'utf-8');
  if (!templateHtml.includes('<div id="root"></div>')) {
    throw new Error(`Could not find "<div id="root"></div>" in ${indexPath}`);
  }

  const baseEntities = extractBaseGraphEntities(templateHtml);
  const completeMenu = buildMenuSchema(MENU_ITEMS);

  await build({
    root: projectRoot,
    logLevel: 'warn',
    build: {
      ssr: path.join(projectRoot, 'src', 'entry-server.jsx'),
      outDir: ssrOutDir,
      emptyOutDir: true,
    },
  });

  const serverEntryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.js')).href;
  const { render } = await import(serverEntryUrl);

  for (const route of SEO_ROUTES) {
    const appHtml = render(route.path);
    const jsonLdObject = buildRouteJsonLd(route, baseEntities, completeMenu);
    const finalHtml = renderRouteDocument(templateHtml, route, appHtml, jsonLdObject);

    const targetPath = path.join(distDir, route.outFile);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, finalHtml, 'utf-8');

    const entityTypes = jsonLdObject['@graph'].map((node) => node['@type']).join(', ');
    console.log(
      `Prerendered dist/${route.outFile} (${appHtml.length} chars HTML; JSON-LD: [${entityTypes}]).`
    );
  }

  const sitemapXml = generateSitemapXml();
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  const llmsTxt = generateLlmsTxt();
  fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf-8');

  console.log(`Generated sitemap.xml (${SEO_ROUTES.length} URLs) and llms.txt into public/ and dist/.`);

  fs.rmSync(ssrOutDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
