import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import { SEO_ROUTES, SITE_URL } from '../src/data/seoRoutes.js';
import { CATEGORIES, MENU_ITEMS } from '../src/data/menuData.js';
import { GALLERY_PHOTOS, TESTIMONIALS, RATING_SUMMARY } from '../src/data/reviewsData.js';
import { FAQS } from '../src/data/faqData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const ssrOutDir = path.join(projectRoot, 'dist-ssr');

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

function replaceRequired(html, regex, replacement, label) {
  if (!regex.test(html)) {
    throw new Error(`Could not match required template pattern for "${label}"`);
  }
  return html.replace(regex, () => replacement);
}

function buildCompleteMenuSchema() {
  const sections = CATEGORIES.filter((cat) => cat.id !== 'all').map((cat) => {
    const sectionItems = MENU_ITEMS.filter((item) => item.category === cat.id);
    return {
      '@type': 'MenuSection',
      name: cat.label,
      hasMenuItem: sectionItems.map((item) => {
        const keywordParts = ['Pure Veg North Indian Yelahanka'];
        if (item.isJain) keywordParts.push('Strict Jain No Onion No Garlic');
        if (item.isVegan) keywordParts.push('Vegan Plant-Based Dairy-Free');
        return {
          '@type': 'MenuItem',
          name: item.name,
          description: item.description,
          keywords: keywordParts.join(', '),
          suitableForDiet: item.isVegan
            ? ['https://schema.org/VegetarianDiet', 'https://schema.org/VeganDiet']
            : 'https://schema.org/VegetarianDiet',
        };
      }),
    };
  });

  return {
    '@type': 'Menu',
    '@id': `${SITE_URL}/menu#menu`,
    name: 'Kaka Cafe Shahi Pure Veg Menu',
    url: `${SITE_URL}/menu`,
    hasMenuSection: sections,
  };
}

function buildBreadcrumbList(route) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${route.canonical}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: route.breadcrumbName,
        item: route.canonical,
      },
    ],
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
    restaurant.hasMenu = completeMenu;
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
      cateringEntity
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

async function prerender() {
  const indexPath = path.join(distDir, 'index.html');
  const templateHtml = fs.readFileSync(indexPath, 'utf-8');
  if (!templateHtml.includes('<div id="root"></div>')) {
    throw new Error(`Could not find "<div id="root"></div>" in ${indexPath}`);
  }

  const baseEntities = extractBaseGraphEntities(templateHtml);
  const completeMenu = buildCompleteMenuSchema();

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

  fs.rmSync(ssrOutDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
