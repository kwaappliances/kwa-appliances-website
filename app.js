const fields = ["q", "category", "brand", "width", "finish", "fuelType", "installationType", "panelReady", "minPrice", "maxPrice"];

const navigationLinks = new Map([
  ["Designers", ["Clearance Center", "/clearance/"]],
  ["Projects", ["Cleaning", "/cleaning/"]],
  ["Appliance Visualizer", ["Cooking", "/cooking/"]],
  ["Learning Centre", ["Refrigeration", "/refrigeration/"]]
]);
const categoryGroups = new Map([
  ["Refrigeration", /refrigerat|freezer|wine (?:cool|cellar|stor)|beverage cent|ice make/i],
  ["Cooking", /^(?:ranges?|rangetops?|cooktops?|wall ovens?|ovens?|microwaves?|warming drawers?|cooking)(?:\b|$)/i],
  ["Cleaning", /^(?:dishwashers?|dish drawers?|washers?|dryers?|laundry|washer.dryer|cleaning)(?:\b|$)/i]
]);

document.addEventListener("DOMContentLoaded", () => {
  initHomeNavigation();
  initPromotionsCarousel();
  const page = document.body.dataset.page;
  if (page === "catalogue") initCatalogue();
  if (page === "refrigeration") initApplianceDirectory("refrigeration", "Refrigeration", refrigerationTypes, refrigerationType);
  if (page === "cooking") initApplianceDirectory("cooking", "Cooking", cookingTypes, cookingType);
  for (const link of document.querySelectorAll("header nav a")) {
    if (link.textContent.trim() === "Cleaning") link.href = sitePath("/cleaning/");
    if (link.textContent.trim() === "Clearance Center") link.href = sitePath("/clearance/");
  }
  const model = new URLSearchParams(location.search).get("model");
  const inquiry = document.querySelector('form[name="appliance-inquiry"] textarea[name="message"]');
  if (model && inquiry && !inquiry.value) inquiry.value = "I’d like a quote for " + model.trim().slice(0, 120) + ".\n\n";
  if (page === "cleaning") initApplianceDirectory("cleaning", "Cleaning", cleaningTypes, cleaningType);
  if (page === "clearance") initClearance();
  if (page === "product") initProduct();
  if (page === "admin") initAdmin();
});

function initHomeNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!header) return;
  for (const link of nav?.querySelectorAll("a") || []) {
    const replacement = navigationLinks.get(link.textContent.trim());
    if (!replacement) {
      if (link.textContent.trim() === "Cooking" && new URL(link.href).search === "?category=Cooking") link.href = sitePath("/cooking/");
      continue;
    }
    const [label, href] = replacement;
    link.textContent = label;
    link.href = href.startsWith("/") ? sitePath(href) : href;
    link.removeAttribute("aria-current");
  }
  const setScrolled = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  setScrolled();
  window.addEventListener("scroll", setScrolled, { passive: true });
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }
  });
}

const crownVerityListings = [
  {
    "sku": "EE36M2DWRLP",
    "brand": "Crown Verity",
    "productName": "36-Inch Estate Elite Cart Grill",
    "category": "Outdoor",
    "subcategory": "Gas Grills",
    "description": "A freestanding propane grill with a 34 × 21-inch cooking surface and an enclosed stainless-steel cart with two drawers and one cabinet door.",
    "specs": {
      "Cooking surface": "34 × 21 in.",
      "Main burners": "5",
      "Storage": "Two drawers and one cabinet door"
    },
    "dimensions": {
      "width": 64.75,
      "height": 56.5,
      "depth": 26.25
    },
    "finish": "Stainless Steel",
    "fuelType": "Liquid Propane",
    "installationType": "Freestanding",
    "panelReady": false,
    "price": null,
    "salePrice": null,
    "requestPricing": true,
    "visible": true,
    "imageUrls": [
      "https://imgres.tailbase.com/rzdimg/prods/800/422859_1.jpg",
      "https://imgres.tailbase.com/rzdimg/prods/800/422859_2.jpg"
    ],
    "pdfLinks": [
      "https://assets.ctfassets.net/xf3hiu092ogp/1DyCyJZXIZVZegYL9aETPg/7515641750e6303184dc1acb66c369f6/ProductGuide_2018_PROD_Full.pdf"
    ],
    "updatedAt": "2026-11-27T22:39:02.333Z",
    "displayPrice": null,
    "priceLabel": "Request Pricing"
  },
  {
    "sku": "IBI36LP",
    "brand": "Crown Verity",
    "productName": "36-Inch Infinite Series Built-In Grill",
    "category": "Outdoor",
    "subcategory": "Gas Grills",
    "description": "A built-in propane grill for outdoor cabinetry, with five burners and a 34 × 21-inch cooking grate. Includes a bun rack and fitted cover.",
    "specs": {
      "Cooking surface": "34 × 21 in.",
      "Main burners": "5",
      "Cabinet cutout": "39 W × 13 H × 23 D in."
    },
    "dimensions": {
      "width": 41.34,
      "height": 32.22,
      "depth": 24.693
    },
    "finish": "Stainless Steel",
    "fuelType": "Liquid Propane",
    "installationType": "Built-In",
    "panelReady": false,
    "price": null,
    "salePrice": null,
    "requestPricing": true,
    "visible": true,
    "imageUrls": [
      "https://imgres.tailbase.com/rzdimg/prods/800/666505_1.jpg"
    ],
    "pdfLinks": [
      "https://cms.crownverity.ca/assets/documents/CV_SpecSheet_IBIs_May2025.pdf"
    ],
    "updatedAt": "2026-11-27T22:39:02.333Z",
    "displayPrice": null,
    "priceLabel": "Request Pricing"
  },
  {
    "sku": "IGM36LP",
    "brand": "Crown Verity",
    "productName": "36-Inch Infinite Series Modular Grill",
    "category": "Outdoor",
    "subcategory": "Gas Grills",
    "description": "A propane grill module that pairs with Crown Verity’s Infinite Series outdoor cabinets. The five-burner grill includes a bun rack and propane regulator.",
    "specs": {
      "Cooking surface": "34 × 21 in.",
      "Main burners": "5"
    },
    "dimensions": {
      "width": 38.194,
      "height": 54.826,
      "depth": 24.915
    },
    "finish": "Stainless Steel",
    "fuelType": "Liquid Propane",
    "installationType": "Modular",
    "panelReady": false,
    "price": null,
    "salePrice": null,
    "requestPricing": true,
    "visible": true,
    "imageUrls": [
      "https://imgres.tailbase.com/rzdimg/prods/800/670811_1.jpg",
      "https://imgres.tailbase.com/rzdimg/prods/800/670811_5.jpg",
      "https://imgres.tailbase.com/rzdimg/prods/800/670811_6.jpg"
    ],
    "pdfLinks": [
      "https://cms.crownverity.ca/assets/documents/CV_SpecSheet_IGM_May2025.pdf"
    ],
    "updatedAt": "2026-11-27T22:39:02.333Z",
    "displayPrice": null,
    "priceLabel": "Request Pricing"
  }
];

let staticCatalogueCache = null;

async function loadStaticCatalogue() {
  if (staticCatalogueCache) return staticCatalogueCache;
  const response = await fetch(sitePath('/data/products-static.json'), { cache: 'no-store' });
  if (!response.ok) throw new Error('Static product data unavailable');
  const catalogue = await response.json();
  const productsBySku = new Map((catalogue.products || []).map(product => [product.sku.toUpperCase(), product]));
  const tailbaseCatalogues = [
    ["Crown Verity","crown-verity-models.json","Outdoor"],
    ["Fulgor Milano","fulgor-milano-models.json"],
    ["BlueStar","bluestar-models.json"],
    ["Steel","steel-models.json"],
    ["Elica","elica-models.json"],
    ["Bertazzoni","bertazzoni-models.json"],
    ["Liebherr","liebherr-models.json"],
    ["AEG","aeg-models.json"],
    ["Porter & Charles","porter-charles-models.json"],
    ["Alfa","alfa-forni-models.json"],
    ["Hestan","hestan-models.json"],
    ["Capital","capital-models.json"],
    ["iLVE","ilve-models.json"],
    ["KitchenAid","kitchenaid-models.json"],
    ["Whirlpool","whirlpool-models.json"],
    ["Frigidaire","frigidaire-models.json"],
    ["Frigidaire Professional","frigidaire-professional-models.json"],
    ["Frigidaire Gallery","frigidaire-gallery-models.json"],
    ["Electrolux","electrolux-laundry-models.json"],
    ["Panasonic","panasonic-models.json"],
    ["Sharp","sharp-models.json"],
    ["GE","ge-models.json"],
    ["Café","cafe-models.json"],
    ["Perlick","perlick-models.json"],
    ["Epic","epic-models.json"],
    ["ASKO","asko-models.json"],
    ["Aspire Hestan","aspire-hestan-models.json"],
    ["Blomberg","blomberg-models.json"],
    ["Cove","cove-models.json"],
    ["Coyote","coyote-models.json"],
    ["Faber","faber-models.json"],
    ["Falmec","falmec-models.json"],
    ["Gorenje Life Simplified","gorenje-life-simplified-models.json"],
    ["Kobe","kobe-models.json"],
    ["Marathon","marathon-models.json"],
    ["Maytag","maytag-models.json"],
    ["PITT Cooking","pitt-cooking-models.json"],
    ["Sub-Zero","sub-zero-models.json"],
    ["Thermador","thermador-models.json"],
    ["Twin Eagles","twin-eagles-models.json"],
    ["Vent-A-Hood","vent-a-hood-models.json"],
    ["Wolf","wolf-models.json"],
    ["Zephyr","zephyr-models.json"]
  ];
  const modelLists = await Promise.all(tailbaseCatalogues.map(([, file]) => loadTailbaseModels(file)));
  tailbaseCatalogues.forEach(([brand, , categoryOverride], index) => {
    addTailbaseModels(productsBySku, modelLists[index], brand, category => categoryOverride || category);
  });
  for (const product of crownVerityListings) {
    const sku = product.sku.toUpperCase();
    productsBySku.set(sku, product);
  }
  const products = [...productsBySku.values()];
  staticCatalogueCache = { ...catalogue, products, facets: staticFacets(products) };
  return staticCatalogueCache;
}

async function loadTailbaseModels(filename) {
  try {
    const response = await fetch(sitePath('/data/' + filename), { cache: 'no-store' });
    return response.ok ? await response.json() : [];
  } catch {
    return [];
  }
}

function addTailbaseModels(productsBySku, models, brand, catalogCategory) {
  for (const [sku, category, subcategory, id, listingSku = sku] of models) {
    const existing = productsBySku.get(listingSku.toUpperCase());
    if (existing?.brand?.toLowerCase() === brand.toLowerCase()) continue;
    const productSku = existing ? sku + '--' + id : listingSku;
    productsBySku.set(productSku.toUpperCase(), {
      sku: productSku,
      modelNumber: sku,
      brand,
      productName: (subcategory || category) + ' · ' + sku,
      category: catalogCategory(category),
      subcategory: subcategory || category,
      visible: true,
      requestPricing: true,
      displayPrice: null,
      priceLabel: 'Request Pricing',
      imageUrls: ['https://imgres.tailbase.com/rzdimg/prods/800/' + id + '_1.jpg']
    });
  }
}

function staticFacets(products) {
  const visible = products.filter((p) => p.visible !== false);
  const unique = (field) => Array.from(new Set(visible.map((p) => p[field]).filter(Boolean))).sort();
  return {
    categories: Array.from(new Set(visible.map((p) => p.category).filter(Boolean))).sort(),
    brands: unique('brand'),
    finishes: unique('finish'),
    fuelTypes: unique('fuelType'),
    installationTypes: unique('installationType'),
    widths: Array.from(new Set(visible.map((p) => p.dimensions && p.dimensions.width).filter(Boolean))).sort((a, b) => a - b)
  };
}

function staticFilteredProducts(products, params) {
  const category = params.get('category');
  const group = categoryGroups.get(category);
  return products.filter((p) => {
    const searchable = (p.sku + ' ' + p.brand + ' ' + p.productName + ' ' + p.category + ' ' + p.subcategory).toLowerCase();
    const price = Number(p.salePrice || p.price || 0);
    return p.visible !== false &&
      (!params.get('brand') || p.brand === params.get('brand')) &&
      (!category || (group ? group.test(p.category) : p.category === category)) &&
      (!params.get('finish') || p.finish === params.get('finish')) &&
      (!params.get('fuelType') || p.fuelType === params.get('fuelType')) &&
      (!params.get('installationType') || p.installationType === params.get('installationType')) &&
      (!params.get('panelReady') || String(p.panelReady) === params.get('panelReady')) &&
      (!params.get('width') || Number((p.dimensions || {}).width || 0) === Number(params.get('width'))) &&
      (!params.get('minPrice') || price >= Number(params.get('minPrice'))) &&
      (!params.get('maxPrice') || price <= Number(params.get('maxPrice'))) &&
      (!params.get('q') || searchable.includes(String(params.get('q')).toLowerCase()));
  });
}

async function initCatalogue() {
  const params = new URLSearchParams(location.search);
  fields.forEach((id) => {
    const el = document.getElementById(id);
    if (el && params.has(id)) el.value = params.get(id);
  });
  document.getElementById("applyFilters").addEventListener("click", () => {
    const next = new URLSearchParams();
    fields.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.value) next.set(id, el.value);
    });
    history.replaceState({}, "", location.pathname + "?" + next.toString());
    loadProducts(next);
  });
  await loadProducts(params);
}

async function loadProducts(params) {
  try {
    if (categoryGroups.has(params.get("category"))) throw new Error("Use grouped catalogue categories");
    const response = await fetch("/api/products?" + params.toString());
    if (!response.ok) throw new Error("API unavailable");
    const payload = await response.json();
    populateFilters(payload.facets);
    renderProducts(payload.products);
  } catch (error) {
    const payload = await loadStaticCatalogue();
    const products = staticFilteredProducts(payload.products || [], params);
    populateFilters(payload.facets || staticFacets(payload.products || []));
    document.getElementById("category").value = params.get("category") || "";
    renderProducts(products);
  }
}

function populateFilters(facets) {
  select("category", [...new Set([...categoryGroups.keys(), ...(facets.categories || [])])], "All categories");
  select("brand", facets.brands, "All brands");
  select("width", facets.widths, "Any width", (value) => value + " in.");
  select("finish", facets.finishes, "Any finish");
  select("fuelType", facets.fuelTypes, "Any fuel");
  select("installationType", facets.installationTypes, "Any installation");
}

function select(id, values, label, format) {
  const el = document.getElementById(id);
  if (!el || el.options.length > 1) return;
  const current = el.value;
  el.innerHTML = '<option value="">' + label + '</option>';
  (values || []).forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = (format || String)(value);
    el.appendChild(option);
  });
  el.value = current;
}

function renderProducts(products) {
  const grid = document.getElementById("productGrid");
  document.getElementById("resultCount").textContent = products.length + " product" + (products.length === 1 ? "" : "s");
  if (!products.length) {
    grid.innerHTML = '<p class="meta">No products match the selected filters.</p>';
    return;
  }
  grid.innerHTML = products.map((p) =>
    '<a class="product-card" href="product.html?sku=' + encodeURIComponent(p.sku) + '">' +
      '<img loading="lazy" src="' + esc((p.imageUrls || [])[0] || "") + '" alt="' + esc(p.productName) + '">' +
      '<div class="product-card-body">' +
        '<div class="meta">' + esc(p.brand) + ' · ' + esc(p.category) + '</div>' +
        '<h3>' + esc(p.productName) + '</h3>' +
        '<div class="badge-row">' +
          (p.dimensions && p.dimensions.width ? '<span class="badge">' + p.dimensions.width + ' in.</span>' : '') +
          (p.finish ? '<span class="badge">' + esc(p.finish) + '</span>' : '') +
          (p.panelReady ? '<span class="badge">Panel-ready</span>' : '') +
        '</div>' +
        '<div class="price">' + esc(p.priceLabel) + '</div><div class="advisor-note">Advisor-assisted planning available</div>' +
      '</div>' +
    '</a>'
  ).join("");
}

async function initProduct() {
  const sku = new URLSearchParams(location.search).get("sku");
  const target = document.getElementById("productDetail");
  if (!sku) {
    target.textContent = "Missing product SKU.";
    return;
  }
  let p = null;
  try {
    const response = await fetch("/api/products/" + encodeURIComponent(sku));
    if (response.ok) {
      const data = await response.json();
      p = data.product;
    }
  } catch (error) {}
  if (!p) {
    try {
      const payload = await loadStaticCatalogue();
      p = (payload.products || []).find((product) => String(product.sku).toUpperCase() === String(sku).toUpperCase());
    } catch (error) {}
  }
  if (!p) {
    target.textContent = "Product not found.";
    return;
  }
  document.title = p.productName + " | KWA Appliances";
  target.innerHTML =
    '<section class="detail-grid">' +
      productGallery(p) +
      '<article class="product-copy">' +
        '<p class="eyebrow">' + esc(p.brand) + ' · ' + esc(p.modelNumber || p.sku) + '</p>' +
        '<h1>' + esc(p.productName) + '</h1>' +
        '<p>' + esc(p.description) + '</p>' +
        '<p><a class="button dark" href="' + quoteLink(p.modelNumber || p.sku) + '">Request a Quote</a></p><p class="advisor-note">Ask a KWA advisor to confirm fit, specifications, installation requirements, and package options for your project.</p>' +
        '<div class="badge-row"><span class="badge">' + esc(p.category) + '</span>' +
          (p.subcategory ? '<span class="badge">' + esc(p.subcategory) + '</span>' : '') +
          (p.finish ? '<span class="badge">' + esc(p.finish) + '</span>' : '') +
          (p.panelReady ? '<span class="badge">Panel-ready</span>' : '') +
        '</div>' +
        specs(p) + downloads(p) +
      '</article>' +
    '</section>';
  initProductGallery(target);
}

function productGallery(p) {
  const images = (p.imageUrls || []).filter(Boolean);
  if (!images.length) return '<div class="product-media empty-media"><span>No image available</span></div>';
  const controls = images.length > 1 ?
    '<button class="gallery-arrow gallery-prev" type="button" aria-label="Previous product image" data-gallery-prev>&lsaquo;</button>' +
    '<button class="gallery-arrow gallery-next" type="button" aria-label="Next product image" data-gallery-next>&rsaquo;</button>' : '';
  const thumbs = images.length > 1 ? '<div class="product-thumbs" role="list" aria-label="Product image thumbnails">' + images.map((url, index) =>
    '<button class="thumb-button' + (index === 0 ? ' is-active' : '') + '" type="button" role="listitem" aria-label="Show product image ' + (index + 1) + '" data-gallery-thumb="' + index + '">' +
      '<img src="' + esc(url) + '" alt="' + esc(p.productName) + ' image ' + (index + 1) + '">' +
    '</button>').join("") + '</div>' : '';
  return '<div class="product-media" data-product-gallery data-gallery-index="0">' +
    '<div class="product-main-image">' + controls + '<img data-gallery-main src="' + esc(images[0]) + '" alt="' + esc(p.productName) + '"></div>' +
    thumbs +
  '</div>';
}

function initProductGallery(scope) {
  const gallery = scope.querySelector('[data-product-gallery]');
  if (!gallery) return;
  const main = gallery.querySelector('[data-gallery-main]');
  const thumbs = Array.from(gallery.querySelectorAll('[data-gallery-thumb]'));
  if (!main || !thumbs.length) return;
  const images = thumbs.map((button) => button.querySelector('img')?.getAttribute('src')).filter(Boolean);
  const showImage = (nextIndex) => {
    const index = (nextIndex + images.length) % images.length;
    gallery.dataset.galleryIndex = String(index);
    main.src = images[index];
    main.alt = thumbs[index].querySelector('img')?.alt || main.alt;
    thumbs.forEach((button, current) => button.classList.toggle('is-active', current === index));
  };
  thumbs.forEach((button, index) => button.addEventListener('click', () => showImage(index)));
  gallery.querySelector('[data-gallery-prev]')?.addEventListener('click', () => showImage(Number(gallery.dataset.galleryIndex || 0) - 1));
  gallery.querySelector('[data-gallery-next]')?.addEventListener('click', () => showImage(Number(gallery.dataset.galleryIndex || 0) + 1));
}

function isPdfLink(link) {
  return /\.pdf(?:$|[?#])/i.test(String(link || ""));
}

function documentLabel(link, index) {
  const lower = String(link || "").toLowerCase();
  if (lower.includes('/specs/')) return 'Spec Sheet';
  if (lower.includes('/installation/')) return 'Installation Guide';
  if (lower.includes('/manual/')) return "Owner's Manual";
  if (lower.includes('/dimensions/')) return 'Dimension Sheet';
  if (lower.includes('/warranty/')) return 'Warranty Details';
  if (lower.includes('/energy/')) return 'Energy Guide';
  return 'Product Document ' + (index + 1);
}

function specs(p) {
  const rows = [["Width", p.dimensions && p.dimensions.width ? p.dimensions.width + " in." : ""], ["Height", p.dimensions && p.dimensions.height ? p.dimensions.height + " in." : ""], ["Depth", p.dimensions && p.dimensions.depth ? p.dimensions.depth + " in." : ""], ["Fuel Type", p.fuelType], ["Installation", p.installationType]].concat(Object.entries(p.specs || {})).filter((row) => row[1]);
  return '<div class="spec-table">' + rows.map((row) => '<div class="spec-row"><strong>' + esc(row[0]) + '</strong><span>' + esc(row[1]) + '</span></div>').join("") + '</div>';
}

function downloads(p) {
  const pdfLinks = (p.pdfLinks || []).filter(isPdfLink);
  if (!pdfLinks.length) return "";
  return '<section class="product-documents" aria-label="Product documents"><h2>Product Documents</h2><div class="document-list">' +
    pdfLinks.map((link, index) => '<a class="button dark" href="' + esc(link) + '" target="_blank" rel="noreferrer">' + esc(documentLabel(link, index)) + '</a>').join("") +
    '</div></section>';
}

function initAdmin() {
  const params = new URLSearchParams(location.search);
  if (!params.has("created") && !params.has("updated")) return;
  const result = document.getElementById("importResult");
  result.hidden = false;
  result.innerHTML = '<h2>Import complete</h2><p>' + (params.get("created") || 0) + ' created, ' + (params.get("updated") || 0) + ' updated, ' + (params.get("skipped") || 0) + ' skipped.</p>';
}

function esc(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function sitePath(path) {
  if (!path || !path.startsWith('/')) return path;
  const base = location.pathname.startsWith('/kwa-appliances-website/') ? '/kwa-appliances-website' : '';
  return base + path;
}

async function initPromotionsCarousel() {
  const track = document.querySelector("[data-promotions-track]");
  const carousel = document.querySelector("[data-promotions-carousel]");
  const dots = document.querySelector("[data-promotion-dots]");
  if (!track || !carousel || !dots) return;

  let promotions = [];
  try {
    const response = await fetch("data/promotions.json", { cache: "no-store" });
    promotions = await response.json();
  } catch (error) {
    carousel.closest(".promotions-section")?.remove();
    return;
  }

  const activePromotions = promotions.filter((promotion) => promotion.active);

  if (!activePromotions.length) {
    carousel.closest(".promotions-section")?.remove();
    return;
  }

  const formatDate = (dateText) => {
    if (!dateText) return "Limited time";
    const date = new Date(dateText + "T00:00:00");
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  };

  activePromotions.forEach((promotion) => {
    const card = document.createElement("article");
    card.className = "promotion-card";
    const media = document.createElement("div");
    media.className = "promotion-media";
    const img = document.createElement("img");
    img.src = sitePath(promotion.image);
    img.alt = promotion.brand + " promotion";
    media.append(img);
    const copy = document.createElement("div");
    copy.className = "promotion-copy";
    const brand = document.createElement("p");
    brand.className = "project-location";
    brand.textContent = promotion.brand;
    const title = document.createElement("h3");
    title.textContent = promotion.title;
    const description = promotion.description ? document.createElement("p") : null;
    if (description) description.textContent = promotion.description;
    const date = document.createElement("p");
    date.className = "promotion-date";
    date.textContent = "Available through " + formatDate(promotion.endDate);
    const link = document.createElement("a");
    link.className = "button secondary";
    link.href = sitePath(promotion.link);
    link.textContent = "View Promotion";
    copy.append(brand, title);
    if (description) copy.append(description);
    copy.append(date, link);
    card.append(media, copy);
    track.append(card);
  });

  activePromotions.forEach((promotion, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Go to " + promotion.brand + " promotion");
    dot.dataset.promoDot = String(index);
    dots.append(dot);
  });

  const cards = Array.from(track.querySelectorAll(".promotion-card"));
  const dotButtons = Array.from(dots.querySelectorAll("button"));
  const setActiveDot = () => {
    const left = track.scrollLeft;
    const index = cards.reduce((best, card, current) => {
      const distance = Math.abs(card.offsetLeft - left);
      return distance < best.distance ? { index: current, distance } : best;
    }, { index: 0, distance: Infinity }).index;
    dotButtons.forEach((dot, current) => dot.classList.toggle("is-active", current === index));
  };

  const scrollToCard = (index) => cards[index]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  carousel.querySelector("[data-promo-prev]")?.addEventListener("click", () => {
    const active = dotButtons.findIndex((dot) => dot.classList.contains("is-active"));
    scrollToCard(Math.max(active - 1, 0));
  });
  carousel.querySelector("[data-promo-next]")?.addEventListener("click", () => {
    const active = dotButtons.findIndex((dot) => dot.classList.contains("is-active"));
    scrollToCard(Math.min(active + 1, cards.length - 1));
  });
  dotButtons.forEach((dot, index) => dot.addEventListener("click", () => scrollToCard(index)));
  track.addEventListener("scroll", () => requestAnimationFrame(setActiveDot), { passive: true });
  setActiveDot();
}

const refrigerationTypes = new Map([
  ["beverage-centres", { label: "Beverage Centres", types: /^(?:beverage cent(?:er|re)s?|marine beverage centers|beer dispensers|combinations)$/i }],
  ["compact-refrigerators", { label: "Compact Refrigerators", types: /^(?:compact(?: refrigerators?)?|drawers|refrigerator drawers?|undercounter(?: refrigerators?)?)$/i }],
  ["freezers", { label: "Freezers", types: /^(?:upright(?: freezers?)?|chest(?: freezers?)?|all freezers?|freezers?|freezer columns?)$/i }],
  ["full-size-refrigerators", { label: "Full Size Refrigerators", types: /^(?:all refrigerators?|bottom freezer|top freezer|french [3456]-door|side-by-side|refrigerator and freezer combo|refrigeration with wine storage|refrigerators?|refrigerator columns?|french door)$/i }],
  ["ice-makers", { label: "Ice Makers", types: /^ice makers?$/i }],
  ["wine-storage", { label: "Wine Storage", types: /^(?:(?:\d+[-–]\d+|\d+\+) bottles|wine coolers?|wine cellars?|wine storage|wine refrigerators?)$/i }]
]);

function refrigerationType(product) {
  const category = (product.category || "").trim();
  const type = (product.subcategory || category).trim();
  if (/^wine storage$/i.test(category) && /^(drawers|undercounter)$/i.test(type)) return "wine-storage";
  if (/^refrigeration$/i.test(category) && /^(built-in|freestanding)$/i.test(type)) {
    return /^(?:GI15|WUI|KUI|JUI|MIM|UIM)/i.test(product.modelNumber || product.sku)
      ? "ice-makers" : "compact-refrigerators";
  }
  for (const [slug, entry] of refrigerationTypes) {
    if (entry.types.test(type)) return slug;
  }
  return "";
}


const cookingTypes = new Map(Object.entries({
  "bbqs-and-grills": { label: "BBQs and Grills" },
  "cooktops": { label: "Cooktops" },
  "microwaves": { label: "Microwaves" },
  "pizza-ovens": { label: "Pizza Ovens" },
  "ranges": { label: "Ranges" },
  "side-burners": { label: "Side Burners" },
  "wall-ovens": { label: "Single / Double / Combi Wall Ovens" },
  "steam-ovens": { label: "Steam Ovens" },
  "ventilation": { label: "Ventilation" },
  "warming-drawers": { label: "Warming Drawers" }
}));

function cookingType(product) {
  const category = (product.category || "").trim();
  const type = (product.subcategory || "").trim();
  const model = product.modelNumber || product.sku;
  if (/\b(accessor(?:y|ies)|parts|cookware)\b/i.test(category)) return "";
  if (/^ventilation$/i.test(category)) {
    return /^(?:downdraft|hood inserts?|hoods?|range hoods?)$/i.test(type) ? "ventilation" : "";
  }
  if (/^outdoor pizza ovens?$/i.test(category)) return "pizza-ovens";
  if (/^side burners and cookers$/i.test(category)) return "side-burners";
  if (/^grills?$/i.test(category)) return "bbqs-and-grills";
  if (/^outdoor$/i.test(category)) {
    if (/^(?:gas grills?|charcoal(?: grills?)?|electric grills?|hybrid(?: grills?| natural gas| propane)|pellet grills?)$/i.test(type)) return "bbqs-and-grills";
    if (/^hoods?$/i.test(type)) return "ventilation";
    return "";
  }
  if (/^(?:cooktops?|rangetops?)$/i.test(category)) return "cooktops";
  if (/^ranges?$/i.test(category)) return "ranges";
  if (/^microwaves?$/i.test(category)) return "microwaves";
  if (/^warming drawers?$/i.test(category)) return "warming-drawers";
  if (/^steam ovens?$/i.test(type) || /^steam ovens?$/i.test(category)) return "steam-ovens";
  if (/^(?:wall ovens?|ovens?)$/i.test(category)) return "wall-ovens";
  if (!/^cooking$/i.test(category)) return "";

  if (/^(?:single oven|double oven|combination oven|convection oven|induction oven|speed ovens?|wall ovens?)$/i.test(type)) return "wall-ovens";
  if (/^(?:built-in|countertop|drawer|over-the-counter|over-the-range|microwaves?)$/i.test(type)) return "microwaves";
  if (/^(?:24|27|30|36) inches$|^warming drawers?$/i.test(type)) return "warming-drawers";
  if (/^pizza maker$/i.test(type)) return "pizza-ovens";
  if (/^(?:dual fuel|ranges?)$/i.test(type)) return "ranges";
  if (/^(?:gas|electric|induction|griddles?|cooktops?|rangetops?)$/i.test(type)) {
    if (/\b(?:range|stove)\b/i.test(product.productName) && !/\b(?:range top|rangetop)\b/i.test(product.productName)) return "ranges";
    if (/^(?:GR\d|DF\d|IR\d|PR[DG]?\d|[A-Z]{1,4}(?:PGR|EIR|PIR|PDR)\d|[A-Z]{1,3}(?:FG|FE|IS|GS)\d|[A-Z]{1,5}\d{2,3}[DF][A-Z]|KRI\d|KRG\d)/i.test(model) &&
        !/\b(?:cooktop|rangetop)\b/i.test(product.productName)) return "ranges";
    return "cooktops";
  }
  return "";
}

function directoryEntries(products, directory, classify) {
  return products.filter(product => product.visible !== false && (directory !== "refrigeration" || categoryGroups.get("Refrigeration").test(product.category)))
      .map(product => ({ product, type: classify(product) }))
      .filter(entry => entry.type);
}

async function initApplianceDirectory(directory, department, types, classify) {
  const params = new URLSearchParams(location.search);
  const brand = params.get("brand") || "";
  const category = types.has(params.get("type")) ? params.get("type") : "";
  const count = document.getElementById("refrigeration-count");
  const compare = new Intl.Collator("en-CA", { sensitivity: "base", numeric: true }).compare;
  const pageSize = 48;
  const pageLink = (name, type, number = 1) => {
    const query = new URLSearchParams();
    if (name) query.set("brand", name);
    if (type) query.set("type", type);
    if (number > 1) query.set("page", String(number));
    return sitePath("/" + directory + "/") + (query.size ? "?" + query : "");
  };

  try {
    const response = await fetch(sitePath("/data/directory/" + directory + ".json")).catch(() => null);
    const refrigeration = response?.ok
      ? await response.json()
      : directoryEntries((await loadStaticCatalogue()).products, directory, classify);
    const brands = new Map();
    const categories = new Map();
    for (const { product, type } of refrigeration) {
      if (!category || category === type) {
        brands.set(product.brand, (brands.get(product.brand) || 0) + 1);
      }
      if (!brand || brand === product.brand) {
        categories.set(type, (categories.get(type) || 0) + 1);
      }
    }
    const countEntries = (entries) => entries.reduce((sum, [, total]) => sum + total, 0);
    const sidebarLink = (label, href, total, selected) =>
      '<li><a href="' + esc(href) + '"' + (selected ? ' aria-current="page"' : '') +
      '><span>' + esc(label) + '</span><span>' + total.toLocaleString("en-CA") + '</span></a></li>';
    const brandEntries = [...brands].sort(([a], [b]) => compare(a, b));
    if (brand && !brands.has(brand)) brandEntries.unshift([brand, 0]);
    document.getElementById("refrigeration-brands").innerHTML =
      sidebarLink("All brands", pageLink("", category), countEntries([...brands]), !brand) +
      brandEntries.map(([name, total]) => sidebarLink(name, pageLink(name, category), total, name === brand)).join("");

    document.getElementById("refrigeration-categories").innerHTML =
      sidebarLink("All categories", pageLink(brand, ""), countEntries([...categories]), !category) +
      [...types].filter(([type]) => categories.has(type) || type === category)
        .map(([type, { label }]) => sidebarLink(label, pageLink(brand, type), categories.get(type) || 0, type === category)).join("");

    const title = category ? types.get(category).label : department;
    const heading = brand ? brand + " " + title : title;
    document.getElementById("refrigeration-title").textContent = heading;
    document.title = heading + " | KWA Appliances";

    const listings = refrigeration
      .filter(({ product, type }) => (!brand || product.brand === brand) && (!category || type === category))
      .map(({ product }) => product)
      .sort((a, b) => compare(a.brand, b.brand) || compare(a.productName, b.productName) || compare(a.sku, b.sku));
    const total = listings.length;
    if (!total) {
      count.textContent = "No " + department.toLowerCase() + " products match these filters.";
      return;
    }
    const pages = Math.ceil(total / pageSize);
    const page = Math.max(1, Math.min(pages, Number.parseInt(params.get("page"), 10) || 1));
    const start = (page - 1) * pageSize;
    const end = Math.min(start + pageSize, total);
    count.textContent = "Showing " + (start + 1).toLocaleString("en-CA") + "–" + end.toLocaleString("en-CA") +
      " of " + total.toLocaleString("en-CA") + " products";

    const grid = document.getElementById("refrigeration-grid");
    grid.addEventListener("error", (event) => {
      if (event.target instanceof HTMLImageElement) {
        const fallback = event.target.nextElementSibling;
        event.target.remove();
        if (fallback) fallback.hidden = false;
      }
    }, true);
    grid.innerHTML = listings.slice(start, end).map(product => {
      const model = product.modelNumber || product.sku;
      const image = (product.imageUrls || [])[0];
      const title = product.productName === product.subcategory + " · " + model
        ? product.subcategory : product.productName;
      const href = sitePath("/product.html") + "?sku=" + encodeURIComponent(product.sku);
      return '<a class="refrigeration-card" href="' + esc(href) + '">' +
        '<div class="refrigeration-thumbnail">' +
        (image ? '<img loading="lazy" decoding="async" src="' + esc(sitePath(image)) + '" alt="">' : '') +
        '<span' + (image ? ' hidden' : '') + '>Image unavailable</span></div>' +
        '<strong>' + esc(product.brand) + '</strong><h2>' + esc(title) + '</h2><small>' + esc(model) + '</small></a>';
    }).join("");

    if (pages > 1) {
      document.getElementById("refrigeration-pages").innerHTML =
        (page > 1 ? '<a href="' + esc(pageLink(brand, category, page - 1)) + '">Previous</a>' : '') +
        '<span>Page ' + page + ' of ' + pages + '</span>' +
        (page < pages ? '<a href="' + esc(pageLink(brand, category, page + 1)) + '">Next</a>' : '');
    }
  } catch {
    count.textContent = department + " listings are temporarily unavailable. Please reload to try again.";
  }
}

const cleaningTypes = new Map(Object.entries({
  "dishwashers": { label: "Dishwashers" },
  "dryers": { label: "Dryers" },
  "laundry-centres": { label: "Laundry Centres" },
  "washers": { label: "Washers" }
}));

function cleaningType(product) {
  const category = product.category || "";
  const type = product.subcategory || "";
  if (/\b(?:accessor(?:y|ies)|parts?|kits?|panels?|pedestals?|hoses?|handles?|filters?|trim|racks?|cleaners?)\b/i.test(category + " " + type)) return "";
  if (/^(?:dishwashers?|cleaning|dish.?care)$/i.test(category) && /^(?:dishwashers?|front controls?|top controls?|dish drawers?|portable(?: dishwashers?)?|fully integrated|built-in|drawer|countertop)?$/i.test(type)) return "dishwashers";
  if (/^(?:laundry centres?|laundry centers?|washer.dryer combos?|wash towers?|stacked laundry)$/i.test(category) ||
      /^laundry$/i.test(category) && /^(?:laundry cent(?:er|re)s?|combination|all.in.one|washer.dryer combos?|stacked|stacked laundry|stacked washer.dryer|(?:laundry|wash) towers?)$/i.test(type)) return "laundry-centres";
  if (/^washers?$/i.test(category) || /^laundry$/i.test(category) && /^(?:front load(?:ing)?|top load(?:ing)?|portable|washers?)$/i.test(type)) return "washers";
  if (/^dryers?$/i.test(category) || /^laundry$/i.test(category) && /^(?:gas|electric|ventless|heat pump|dryers?)$/i.test(type)) return "dryers";
  return "";
}

function quoteLink(model) {
  return sitePath("/contact/") + "?model=" + encodeURIComponent(model) + "#inquiry-title";
}

async function initClearance() {
  const grid = document.getElementById("clearance-grid");
  try {
    const response = await fetch(sitePath("/data/clearance.json"), { cache: "no-cache" });
    if (!response.ok) throw new Error("Offers unavailable");
    const offers = (await response.json()).filter(offer => offer.active !== false);
    const price = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" });
    grid.innerHTML = offers.map(offer =>
      '<article class="refrigeration-card">' +
      (offer.damageNotes ? '<div class="factory-blemish-banner">Factory Blemish</div>' : '') +
      (offer.image ? '<div class="refrigeration-thumbnail"><img loading="lazy" src="' + esc(offer.image) + '" alt="' + esc(offer.brand + ' ' + offer.model) + '"></div>' : '') +
      (offer.imageNote ? '<small>' + esc(offer.imageNote) + '</small>' : '') +
      '<strong>' + esc(offer.brand) + '</strong><h2>' + esc(offer.title) + '</h2><small>' + esc(offer.model) +
      '</small>' + (offer.finish ? '<small>' + esc(offer.finish) + '</small>' : '') +
      (offer.damageNotes ? clearanceDamage(offer.damageNotes) : offer.condition ? '<small>' + esc(offer.condition) + '</small>' : '') +
      '<strong style="font-size:1.2rem">' + (offer.msp ? 'MSP ' + price.format(offer.msp) : price.format(offer.price)) + '</strong>' +
      (offer.savings ? '<strong style="font-size:1.15rem;color:#9c251c">' + esc(offer.savings) + '</strong>' : '') +
      '<a class="button dark" href="' + quoteLink(offer.model) + '">Ask About This Offer</a></article>'
    ).join("") || "<p>No clearance offers are listed right now.</p>";
  } catch {
    grid.textContent = "Clearance offers are temporarily unavailable. Call 416-651-0075 for current offers.";
  }
}

function clearanceDamage(notes) {
  const missing = "Damage details unavailable for this unit.";
  if (notes.length === 1) return '<p class="clearance-damage">' + esc(notes[0] || missing) + '</p>';
  return '<details class="clearance-damage" open><summary>Damage by unit</summary><ol>' +
    notes.map(note => '<li>' + esc(note || missing) + '</li>').join("") + '</ol></details>';
}
