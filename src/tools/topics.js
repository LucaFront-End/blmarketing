// Each list is ordered by task. Neighbouring tools form a workflow on detail pages.
export const topics = {
  prices: [
    'Precios y márgenes',
    'Pricing and margins',
    'report',
    'markup breakEven reverseDiscount promoPacks wholesalePrice paymentFee installments',
  ],
  commerce: [
    'Tienda e inventario',
    'Store and inventory',
    'world',
    'marketplace freeShipping averageOrder returnCosts ecommerce productAudit inventoryTurns reorderPoint hotSale',
  ],
  food: [
    'Gastronomía y reservas',
    'Food and bookings',
    'schedule',
    'dishPrice kitchenYield cakePrice cateringQuote deliveryMargin menuSign loyaltyCard occupancy hotelRates',
  ],
  sales: [
    'Ventas y servicios',
    'Sales and services',
    'meeting',
    'leads salesFollowup quoteFunnel salesTarget churn lifetime projectCapacity freelanceRate quote',
  ],
  ads: [
    'Pauta y medición',
    'Advertising and measurement',
    'target',
    'clicks frequency adBudget planning metaProfit roasFloor compareAds leadQuality adMatches keywordClean utmLink emailStats report',
  ],
  social: [
    'Instagram y contenido',
    'Instagram and content',
    'video',
    'socialCount igBreaks hashTags bio miniBio igAudit growth engagement creatorDeal ugcBrief hookRate voiceRead reelScript shootPlan contentCost',
  ],
  plan: [
    'Estrategia de marca',
    'Brand strategy',
    'orbit',
    'ideaBank contentCalendar cmTasks crisis brandVoice copyBrief b2bPersona journeyMap launch competitors swot',
  ],
  local: [
    'WhatsApp y contacto',
    'WhatsApp and contact',
    'chat',
    'waLink qrWa shareWa quickReplies reviewLog mapsLink vcard signature mailButton',
  ],
  search: [
    'SEO y sitios web',
    'SEO and websites',
    'mouse',
    'localSeo seoClicks keywordMap serpPreview openGraph slugBatch productSchema cleanLinks landingAudit brief',
  ],
  creative: [
    'Imagen y diseño',
    'Images and design',
    'copy',
    'webp compress instaFit palette contrast favicon imageAlt letterCase',
  ],
}
export const topicOf = {}
export const suggestions = {}
for (const [key, group] of Object.entries(topics)) {
  const list = group[3].split(' ')
  list.forEach((id, index) => {
    topicOf[id] = key
    suggestions[id] = [1, -1, 2].map((delta) => list[(index + delta + list.length) % list.length])
  })
}
