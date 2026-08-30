const PRODUCTS = [
  {
    id: "bs-101",
    name: "Rajwadi Kanjeevaram Silk",
    price: 3299,
    mrp: 5499,
    rating: 4.7,
    reviews: 214,
    category: "Silk",
    occasion: "Wedding",
    tag: "Bestseller",
    fabric: "Pure Kanjeevaram silk with zari",
    description: "A regal Kanjeevaram weave with rich zari borders for wedding rituals.",
    care: "Dry clean only",
    color: "Ruby",
    image: "assets/images/saree-1.svg",
    gallery: [
      "assets/images/saree-1.svg",
      "assets/images/saree-4.svg",
      "assets/images/saree-7.svg",
      "assets/images/saree-8.svg",
      "assets/images/saree-2.svg",
      "assets/images/saree-3.svg",
      "assets/images/saree-5.svg",
      "assets/images/saree-6.svg"
    ]
  },
  {
    id: "bs-102",
    name: "Benarasi Brocade Heritage",
    price: 2899,
    mrp: 4999,
    rating: 4.6,
    reviews: 178,
    category: "Banarasi",
    occasion: "Festive",
    tag: "Exclusive",
    fabric: "Banarasi silk with brocade",
    description: "Heritage Banarasi brocade with a soft, graceful drape.",
    care: "Dry clean only",
    color: "Maroon",
    image: "assets/images/saree-2.svg",
    gallery: [
      "assets/images/saree-2.svg",
      "assets/images/saree-7.svg",
      "assets/images/saree-1.svg",
      "assets/images/saree-5.svg",
      "assets/images/saree-3.svg",
      "assets/images/saree-4.svg",
      "assets/images/saree-6.svg",
      "assets/images/saree-8.svg"
    ]
  },
  {
    id: "bs-103",
    name: "Chanderi Gold Zari",
    price: 1999,
    mrp: 3499,
    rating: 4.5,
    reviews: 142,
    category: "Chanderi",
    occasion: "Festive",
    tag: "Trending",
    fabric: "Chanderi silk with gold zari",
    description: "Lightweight Chanderi with shimmering zari for festive evenings.",
    care: "Dry clean only",
    color: "Gold",
    image: "assets/images/saree-3.svg",
    gallery: [
      "assets/images/saree-3.svg",
      "assets/images/saree-8.svg",
      "assets/images/saree-2.svg",
      "assets/images/saree-4.svg",
      "assets/images/saree-1.svg",
      "assets/images/saree-5.svg",
      "assets/images/saree-6.svg",
      "assets/images/saree-7.svg"
    ]
  },
  {
    id: "bs-104",
    name: "Paithani Peacock Glow",
    price: 3999,
    mrp: 6299,
    rating: 4.8,
    reviews: 96,
    category: "Paithani",
    occasion: "Wedding",
    tag: "Wedding",
    fabric: "Paithani silk with peacock motifs",
    description: "Iconic Paithani with peacock motifs for timeless bridal styling.",
    care: "Dry clean only",
    color: "Peacock",
    image: "assets/images/saree-4.svg",
    gallery: [
      "assets/images/saree-4.svg",
      "assets/images/saree-1.svg",
      "assets/images/saree-2.svg",
      "assets/images/saree-7.svg",
      "assets/images/saree-5.svg",
      "assets/images/saree-6.svg",
      "assets/images/saree-3.svg",
      "assets/images/saree-8.svg"
    ]
  },
  {
    id: "bs-105",
    name: "Tussar Contemporary Bloom",
    price: 1699,
    mrp: 2999,
    rating: 4.4,
    reviews: 121,
    category: "Tussar",
    occasion: "Everyday",
    tag: "New",
    fabric: "Tussar silk with floral print",
    description: "Contemporary tussar silk with elegant floral artistry.",
    care: "Dry clean only",
    color: "Peach",
    image: "assets/images/saree-5.svg",
    gallery: [
      "assets/images/saree-5.svg",
      "assets/images/saree-6.svg",
      "assets/images/saree-1.svg",
      "assets/images/saree-7.svg",
      "assets/images/saree-3.svg",
      "assets/images/saree-2.svg",
      "assets/images/saree-4.svg",
      "assets/images/saree-8.svg"
    ]
  },
  {
    id: "bs-106",
    name: "Linen Pastel Classic",
    price: 1599,
    mrp: 2699,
    rating: 4.3,
    reviews: 88,
    category: "Linen",
    occasion: "Everyday",
    tag: "Everyday",
    fabric: "Linen blend with pastel weave",
    description: "Breathable linen with pastel tones for everyday elegance.",
    care: "Gentle wash",
    color: "Blue",
    image: "assets/images/saree-6.svg",
    gallery: [
      "assets/images/saree-6.svg",
      "assets/images/saree-5.svg",
      "assets/images/saree-3.svg",
      "assets/images/saree-8.svg",
      "assets/images/saree-2.svg",
      "assets/images/saree-1.svg",
      "assets/images/saree-4.svg",
      "assets/images/saree-7.svg"
    ]
  },
  {
    id: "bs-107",
    name: "Organza Party Garden",
    price: 2199,
    mrp: 3799,
    rating: 4.6,
    reviews: 144,
    category: "Organza",
    occasion: "Festive",
    tag: "Party",
    fabric: "Organza silk with floral motifs",
    description: "Organza shimmer with statement florals for party nights.",
    care: "Dry clean only",
    color: "Mint",
    image: "assets/images/saree-2.svg",
    gallery: [
      "assets/images/saree-2.svg",
      "assets/images/saree-8.svg",
      "assets/images/saree-6.svg",
      "assets/images/saree-1.svg",
      "assets/images/saree-4.svg",
      "assets/images/saree-3.svg",
      "assets/images/saree-5.svg",
      "assets/images/saree-7.svg"
    ]
  },
  {
    id: "bs-108",
    name: "Cotton Handloom Grace",
    price: 1299,
    mrp: 2199,
    rating: 4.2,
    reviews: 64,
    category: "Cotton",
    occasion: "Everyday",
    tag: "Comfort",
    fabric: "Breathable cotton handloom",
    description: "Soft cotton handloom for comfort and effortless drape.",
    care: "Gentle wash",
    color: "Ivory",
    image: "assets/images/saree-3.svg",
    gallery: [
      "assets/images/saree-3.svg",
      "assets/images/saree-5.svg",
      "assets/images/saree-6.svg",
      "assets/images/saree-2.svg",
      "assets/images/saree-1.svg",
      "assets/images/saree-4.svg",
      "assets/images/saree-8.svg",
      "assets/images/saree-7.svg"
    ]
  }
];

const HERO_SLIDES = [
  {
    title: "Drape the Royal Heritage",
    copy: "New wedding edit with handcrafted zari and timeless South Indian silhouettes.",
    cta: "Shop Wedding",
    link: "collection.html#category=Wedding",
    image: "assets/images/saree-4.svg"
  },
  {
    title: "Everyday Elegance",
    copy: "Soft cottons, breathable linens, and pastel stories for daily grace.",
    cta: "Shop Daily",
    link: "collection.html#category=Everyday",
    image: "assets/images/saree-6.svg"
  },
  {
    title: "Festive Lights",
    copy: "Gleaming Banarasi and Kanjeevaram weaves for this season.",
    cta: "Shop Festive",
    link: "collection.html#category=Festive",
    image: "assets/images/saree-2.svg"
  }
];

const AUTO_COUPON = {
  code: "WELCOME10",
  discountPercent: 10
};

const API_BASE = localStorage.getItem("bharatApiBase") || "";

const formatCurrency = (value) => `₹${value.toLocaleString("en-IN")}`;

const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem("bharatCart")) || [];
  } catch {
    return [];
  }
};

const setCart = (items) => {
  localStorage.setItem("bharatCart", JSON.stringify(items));
  updateCartCount();
};

const getWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem("bharatWishlist")) || [];
  } catch {
    return [];
  }
};

const setWishlist = (items) => {
  localStorage.setItem("bharatWishlist", JSON.stringify(items));
  updateWishlistCount();
};

const getWishlistMeta = () => {
  try {
    return JSON.parse(localStorage.getItem("bharatWishlistMeta")) || {};
  } catch {
    return {};
  }
};

const setWishlistMeta = (meta) => {
  localStorage.setItem("bharatWishlistMeta", JSON.stringify(meta));
};

const getSavedForLater = () => {
  try {
    return JSON.parse(localStorage.getItem("bharatSaved")) || [];
  } catch {
    return [];
  }
};

const setSavedForLater = (items) => {
  localStorage.setItem("bharatSaved", JSON.stringify(items));
};

const shareWishlist = () => {
  const ids = getWishlist();
  const base = window.location.origin + window.location.pathname;
  const url = ids.length ? `${base}?wishlist=${ids.join(",")}` : base;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => {
      alert("Wishlist link copied.");
    });
  } else {
    prompt("Copy your wishlist link:", url);
  }
};

const getRecent = () => {
  try {
    return JSON.parse(localStorage.getItem("bharatRecent")) || [];
  } catch {
    return [];
  }
};

const setRecent = (items) => {
  localStorage.setItem("bharatRecent", JSON.stringify(items.slice(0, 8)));
};

const setCoupon = (code) => {
  localStorage.setItem("bharatCoupon", code);
};

const getCoupon = () => localStorage.getItem("bharatCoupon") || "";

const slugify = (value) =>
  (value || "")
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

const addToCart = (id, qty = 1, meta = {}) => {
  const items = getCart();
  const existing = items.find((item) => item.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    items.push({ id, qty, ...meta });
  }
  setCart(items);
};

const parsePrice = (value) => {
  if (!value) return 0;
  const numeric = value.toString().replace(/[^\d]/g, "");
  return numeric ? parseInt(numeric, 10) : 0;
};

const findProductMetaFromCard = (button) => {
  const card = button.closest(".card") || button.closest(".product-card");
  if (!card) return null;
  const name = card.querySelector("h4, h3")?.textContent?.trim() || "Saree";
  const priceText = card.querySelector(".price strong, .price span, strong")?.textContent?.trim();
  const price = parsePrice(priceText);
  const mrpText = card.querySelector(".price del")?.textContent?.trim();
  const mrp = parsePrice(mrpText);
  const image = card.querySelector("img")?.getAttribute("src") || "assets/images/saree-1.svg";
  return { name, price, mrp, image };
};

const toggleWishlist = (id, meta = null) => {
  const items = getWishlist();
  const exists = items.includes(id);
  const updated = exists ? items.filter((pid) => pid !== id) : [...items, id];
  setWishlist(updated);
  if (meta) {
    const map = getWishlistMeta();
    if (exists) {
      delete map[id];
    } else {
      map[id] = {
        ...meta,
        addedAt: Date.now(),
        priceDrop: meta.mrp && meta.price ? meta.price <= meta.mrp * 0.75 : false
      };
    }
    setWishlistMeta(map);
  }
  return !exists;
};

const ensureWishlistButtons = () => {
  document.querySelectorAll(".product-card, .card").forEach((card) => {
    const media = card.querySelector(".product-media") || card.querySelector("div");
    if (!media) return;
    if (media.querySelector(".wishlist-btn")) return;
    const name = card.querySelector("h4, h3")?.textContent?.trim() || "Saree";
    const priceText = card.querySelector(".price strong, .price span, strong")?.textContent?.trim();
    const price = parsePrice(priceText);
    const mrpText = card.querySelector(".price del")?.textContent?.trim();
    const mrp = parsePrice(mrpText);
    const image = card.querySelector("img")?.getAttribute("src") || "assets/images/saree-1.svg";
    const id = slugify(name || "saree");
    const btn = document.createElement("button");
    btn.className = "wishlist-btn";
    btn.type = "button";
    btn.setAttribute("aria-label", "Add to wishlist");
    btn.textContent = "♡";
    if (getWishlist().includes(id)) {
      btn.classList.add("active");
      btn.textContent = "♥";
    }
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const added = toggleWishlist(id, { name, price, mrp, image });
      btn.classList.toggle("active", added);
      btn.textContent = added ? "♥" : "♡";
    });
    if (getComputedStyle(media).position === "static") {
      media.style.position = "relative";
    }
    media.appendChild(btn);
  });
};

const updateCartCount = () => {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = count;
  });
};

const updateWishlistCount = () => {
  const count = getWishlist().length;
  document.querySelectorAll("[data-wishlist-count]").forEach((el) => {
    el.textContent = count;
  });
};

const PRODUCT_STORAGE_KEY = "bharatProducts";
const PRODUCT_DELETED_KEY = "bharatDeletedProducts";
const NAV_STORAGE_KEY = "bharatNavLinks";
const IMPORTED_PAGES_KEY = "bharatImportedPages";
const CATEGORY_PURGE_KEY = "bharatPurgedCategories";
const CATEGORY_BLOCKLIST = ["Chanderi", "Collection", "Cotton", "Linen", "Organza", "Tussar"];
const IMPORT_PAGES = [
  "collection.html",
  "collections.html",
  "celebrity-sarees.html",
  "indian-heritage.html",
  "sale.html",
  "sarees-saturday.html",
  "shark-tank.html",
  "valentines-day.html",
  "ready-to-wear.html",
  "silk-saree-sale.html",
  "sudathi-gold.html",
  "index.html"
];

const safeJsonParse = (value, fallback) => {
  try {
    const parsed = JSON.parse(value);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

const getStoredProducts = () => {
  if (typeof localStorage === "undefined") return [];
  const stored = safeJsonParse(localStorage.getItem(PRODUCT_STORAGE_KEY) || "[]", []);
  return Array.isArray(stored) ? stored : [];
};

const setStoredProducts = (products) => {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(products || []));
};

const getDeletedProductIds = () => {
  if (typeof localStorage === "undefined") return [];
  const stored = safeJsonParse(localStorage.getItem(PRODUCT_DELETED_KEY) || "[]", []);
  return Array.isArray(stored) ? stored : [];
};

const setDeletedProductIds = (ids) => {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(PRODUCT_DELETED_KEY, JSON.stringify(ids || []));
};

const getStoredNavLinks = () => {
  if (typeof localStorage === "undefined") return [];
  const stored = safeJsonParse(localStorage.getItem(NAV_STORAGE_KEY) || "[]", []);
  return Array.isArray(stored) ? stored : [];
};

const setStoredNavLinks = (links) => {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(NAV_STORAGE_KEY, JSON.stringify(links || []));
};

const getImportedPages = () => {
  if (typeof localStorage === "undefined") return [];
  const stored = safeJsonParse(localStorage.getItem(IMPORTED_PAGES_KEY) || "[]", []);
  return Array.isArray(stored) ? stored : [];
};

const setImportedPages = (pages) => {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(IMPORTED_PAGES_KEY, JSON.stringify(pages || []));
};

const getProducts = () => {
  const deleted = new Set(getDeletedProductIds());
  const merged = new Map();
  PRODUCTS.forEach((p) => {
    if (!deleted.has(p.id)) merged.set(p.id, p);
  });
  getStoredProducts().forEach((p) => {
    if (!deleted.has(p.id)) merged.set(p.id, p);
  });
  return Array.from(merged.values()).filter(
    (product) => !CATEGORY_BLOCKLIST.includes((product.category || "").trim())
  );
};

const renderDynamicNav = () => {
  const nav = document.querySelector(".nav-links");
  if (!nav) return;
  let container = nav.querySelector("[data-dynamic-categories]");
  if (!container) {
    container = document.createElement("span");
    container.setAttribute("data-dynamic-categories", "");
    container.style.display = "contents";
    nav.appendChild(container);
  }
  let customContainer = nav.querySelector("[data-custom-nav]");
  if (!customContainer) {
    customContainer = document.createElement("span");
    customContainer.setAttribute("data-custom-nav", "");
    customContainer.style.display = "contents";
    nav.appendChild(customContainer);
  }
  const existingLabels = new Set(
    Array.from(nav.querySelectorAll("a"))
      .filter((a) => !container.contains(a) && !customContainer.contains(a))
      .map((a) => (a.textContent || "").trim().toLowerCase())
      .filter(Boolean)
  );
  const categories = Array.from(
    new Set(
      getProducts()
        .map((p) => (p.category || "").trim())
        .filter(Boolean)
    )
  )
    .filter((cat) => !existingLabels.has(cat.toLowerCase()))
    .filter((cat) => !CATEGORY_BLOCKLIST.includes(cat))
    .sort((a, b) => a.localeCompare(b));

  if (!categories.length) {
    container.innerHTML = "";
  } else {
    container.innerHTML = categories
      .map(
        (cat) =>
          `<a href="collection.html#category=${encodeURIComponent(cat)}" data-dynamic-category="${cat}">${cat}</a>`
      )
      .join("");
  }

  const customLinks = getStoredNavLinks().filter((link) => {
    const label = (link?.label || "").trim();
    return label && !existingLabels.has(label.toLowerCase());
  });
  customContainer.innerHTML = customLinks
    .map((link) => `<a href="${link.url}">${link.label}</a>`)
    .join("");
};

const productById = (id) => getProducts().find((p) => p.id === id);

const renderProductGrid = (container, list) => {
  if (!container) return;
  container.innerHTML = list
    .map((product) => {
      const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
      return `
      <div class="card fade-in" data-generated="true">
        <div style="position:relative">
          <span class="badge">${product.tag}</span>
          <button class="chip" data-wishlist-toggle="${product.id}">♡ Wishlist</button>
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </div>
        <div class="card-body">
          <h3>${product.name}</h3>
          <p>${product.category} • ${product.rating}★ (${product.reviews})</p>
          <div class="price">
            <span>${formatCurrency(product.price)}</span>
            <del>${formatCurrency(product.mrp)}</del>
            <span style="color: var(--brand-3)">${discount}% off</span>
          </div>
          <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn" data-add-to-cart="${product.id}">Add to Cart</button>
            <button class="btn secondary" data-quick-view="${product.id}">Quick View</button>
            <a class="btn secondary" href="product.html?id=${product.id}">View</a>
          </div>
        </div>
      </div>
      `;
    })
    .join("");

  container.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-add-to-cart");
      addToCart(id);
      alert("Added to cart");
    });
  });

  container.querySelectorAll("[data-wishlist-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-wishlist-toggle");
      const product = productById(id);
      const meta = product
        ? { name: product.name, price: product.price, mrp: product.mrp, image: product.image }
        : findProductMetaFromCard(btn);
      const added = toggleWishlist(id, meta || null);
      btn.textContent = added ? "♥ In Wishlist" : "♡ Wishlist";
    });
  });

  container.querySelectorAll("[data-quick-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openQuickView(btn.getAttribute("data-quick-view"));
    });
  });
};

const extractProductsFromDocument = (doc) => {
  const cards = Array.from(doc.querySelectorAll(".product-card, .grid .card")).filter(
    (card) => !card.hasAttribute("data-generated")
  );
  if (!cards.length) return [];
  const pageTitle =
    doc.querySelector(".section-title h1")?.textContent?.trim() || "Collection";
  const products = [];

  const text = (el) => (el?.textContent || "").trim();

  cards.forEach((card) => {
    const titleEl = card.querySelector("h4") || card.querySelector("h3");
    let name = text(titleEl);
    if (!name) {
      name = (card.querySelector("img")?.getAttribute("alt") || "").trim();
    }
    if (!name) return;
    const img = card.querySelector("img");
    const image = img?.getAttribute("src") || "assets/images/saree-1.svg";
    const priceEl = card.querySelector(".price strong") || card.querySelector(".price span");
    const mrpEl = card.querySelector(".price del");
    const price = Number((text(priceEl) || "").replace(/[^\d]/g, "")) || 0;
    const mrp = Number((text(mrpEl) || "").replace(/[^\d]/g, "")) || price || 0;
    const tag = text(card.querySelector(".badge")) || "Catalog";

    products.push({
      id: `import-${slugify(name)}`,
      name,
      price,
      mrp,
      rating: 4.6,
      reviews: 0,
      category: pageTitle,
      occasion: "Everyday",
      tag,
      fabric: "Silk blend",
      description: "Imported catalog product.",
      care: "Dry clean only",
      color: "Classic",
      image,
      gallery: [image]
    });
  });

  return products;
};

const mergeImportedProducts = (incoming) => {
  if (!incoming.length) return 0;
  const stored = getStoredProducts();
  const key = (p) =>
    `${(p.name || "").toLowerCase()}|${Number(p.price || 0)}|${(p.image || "").toLowerCase()}`;
  const existing = new Set([...PRODUCTS, ...stored].map(key));
  let added = 0;
  incoming.forEach((product) => {
    const k = key(product);
    if (existing.has(k)) return;
    existing.add(k);
    stored.push(product);
    added += 1;
  });
  if (added) setStoredProducts(stored);
  return added;
};

const purgeBlockedCategories = () => {
  if (typeof localStorage === "undefined") return;
  const done = safeJsonParse(localStorage.getItem(CATEGORY_PURGE_KEY) || "[]", []);
  if (Array.isArray(done) && done.length) return;

  const blocked = new Set(CATEGORY_BLOCKLIST.map((c) => c.toLowerCase()));
  const keepStored = getStoredProducts().filter(
    (p) => !blocked.has(String(p.category || "").toLowerCase().trim())
  );
  setStoredProducts(keepStored);

  const deleted = new Set(getDeletedProductIds());
  PRODUCTS.forEach((p) => {
    if (blocked.has(String(p.category || "").toLowerCase().trim())) {
      deleted.add(p.id);
    }
  });
  setDeletedProductIds(Array.from(deleted));
  localStorage.setItem(CATEGORY_PURGE_KEY, JSON.stringify(CATEGORY_BLOCKLIST));
};

const importProductsFromCurrentPage = () => {
  const page = window.location.pathname.split("/").pop() || "index.html";
  const imported = getImportedPages();
  if (imported.includes(page)) return;
  const products = extractProductsFromDocument(document);
  if (!products.length) return;
  mergeImportedProducts(products);
  setImportedPages([...imported, page]);
};

const renderAutoProductGrids = () => {
  const grids = Array.from(document.querySelectorAll("[data-product-grid]"));
  if (!grids.length) return;
  const allProducts = getProducts();
  grids.forEach((grid) => {
    renderProductGrid(grid, allProducts);
    const sectionTitle = grid.closest(".page")?.querySelector(".section-title > div");
    if (sectionTitle) sectionTitle.textContent = `${allProducts.length} products`;
    const countEl = grid.closest(".page")?.querySelector("[data-product-count]");
    if (countEl) countEl.textContent = `${allProducts.length} products`;
  });
};

const renderHero = () => {
  const heroTitle = document.querySelector("[data-hero-title]");
  const heroCopy = document.querySelector("[data-hero-copy]");
  const heroCta = document.querySelector("[data-hero-cta]");
  const heroImage = document.querySelector("[data-hero-image]");
  if (!heroTitle) return;

  let index = 0;
  const applySlide = () => {
    const slide = HERO_SLIDES[index];
    heroTitle.textContent = slide.title;
    heroCopy.textContent = slide.copy;
    heroCta.textContent = slide.cta;
    heroCta.setAttribute("href", slide.link);
    heroImage.setAttribute("src", slide.image);
    index = (index + 1) % HERO_SLIDES.length;
  };
  applySlide();
  setInterval(applySlide, 4500);
};

const renderProductPage = () => {
  const container = document.querySelector("[data-product-detail]");
  if (!container) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "bs-101";
  const product = productById(id);
  if (!product) return;

  const galleryHtml = product.gallery
    .map((img) => `<img src="${img}" alt="${product.name}" loading="lazy" />`)
    .join("");

  container.innerHTML = `
    <div class="two-col">
      <div>
        <div class="gallery zoom-gallery">
          ${galleryHtml}
        </div>
        <div class="panel" style="margin-top:16px;">
          <h3>Fabric & Care</h3>
          <p>${product.fabric}</p>
          <p>${product.care}</p>
        </div>
        <div class="video-card" style="margin-top:16px;">
          <div>
            <h3>Video Drape View</h3>
            <p>Replace with your saree reel. This section supports MP4/WebM videos.</p>
          </div>
          <div class="video-frame">
            <div class="video-placeholder">
              <img src="${product.image}" alt="Saree reel placeholder" />
              <span>Play Reel</span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <h1>${product.name}</h1>
        <p>${product.category} • ${product.rating}★ (${product.reviews} reviews)</p>
        <div class="price">
          <span>${formatCurrency(product.price)}</span>
          <del>${formatCurrency(product.mrp)}</del>
        </div>
        <p style="margin-top:12px">${product.description}</p>
        <div class="pill-row">
          <span class="chip">Color: ${product.color}</span>
          <span class="chip">Occasion: ${product.occasion}</span>
          <span class="chip">Delivery ETA: 2-4 days (metro)</span>
          <span class="chip">COD Available</span>
        </div>
        <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap; margin-top:16px;">
          <button class="btn" data-buy-now>Buy Now</button>
          <button class="btn secondary" data-add-to-cart="${product.id}">Add to Cart</button>
          <button class="btn secondary" data-wishlist-toggle="${product.id}">♡ Wishlist</button>
          <a class="btn secondary" href="https://web.whatsapp.com/send?phone=919000000000" target="_blank" rel="noreferrer">WhatsApp Order</a>
        </div>
        <div style="margin-top:20px" class="notice">Free shipping on orders above ₹1999. Easy 7-day return.</div>
        <div class="panel" style="margin-top:16px;">
          <h3>Occasion Styling Suggestion</h3>
          <p>Pair with temple jewelry and soft bun for wedding rituals. For receptions, add a statement belt.</p>
        </div>
        <div class="panel" style="margin-top:16px;">
          <h3>Style With This Blouse</h3>
          <div class="grid" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
            <div class="card" style="padding:12px;">
              <img src="assets/images/blouse-1.svg" alt="Blouse" />
              <p>Raw Silk Zari Blouse</p>
            </div>
            <div class="card" style="padding:12px;">
              <img src="assets/images/blouse-2.svg" alt="Blouse" />
              <p>Velvet Embroidered Blouse</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const recent = getRecent().filter((pid) => pid !== product.id);
  setRecent([product.id, ...recent]);

  container.querySelector("[data-add-to-cart]").addEventListener("click", () => {
    addToCart(product.id);
    alert("Added to cart");
  });

  container.querySelector("[data-buy-now]").addEventListener("click", () => {
    addToCart(product.id);
    window.location.href = "checkout.html";
  });

  container.querySelector("[data-wishlist-toggle]").addEventListener("click", (e) => {
    const added = toggleWishlist(product.id, {
      name: product.name,
      price: product.price,
      mrp: product.mrp,
      image: product.image
    });
    e.currentTarget.textContent = added ? "♥ In Wishlist" : "♡ Wishlist";
  });

  renderStickyBar(product);
  renderReviews(product);
  renderRecentlyViewed();
  renderProductSchema(product);
};

const renderStickyBar = (product) => {
  const bar = document.querySelector("[data-sticky-bar]");
  if (!bar) return;
  bar.querySelector("[data-sticky-price]").textContent = formatCurrency(product.price);
  bar.querySelector("[data-sticky-name]").textContent = product.name;
  bar.querySelector("[data-sticky-add]").onclick = () => {
    addToCart(product.id);
    alert("Added to cart");
  };
};

const renderReviews = (product) => {
  const container = document.querySelector("[data-product-reviews]");
  if (!container) return;
  container.innerHTML = `
    <div class="review-card">
      <img src="assets/images/review-1.svg" alt="Review" />
      <div>
        <strong>Neha K.</strong>
        <p>"The zari work is stunning. Arrived in 2 days."</p>
      </div>
    </div>
    <div class="review-card">
      <img src="assets/images/review-2.svg" alt="Review" />
      <div>
        <strong>Aditi S.</strong>
        <p>"Perfect for the wedding rituals. Premium box and safe delivery."</p>
      </div>
    </div>
    <div class="review-card">
      <img src="assets/images/review-3.svg" alt="Review" />
      <div>
        <strong>Riya P.</strong>
        <p>"Fabric quality is gorgeous. Got so many compliments."</p>
      </div>
    </div>
  `;
};

const renderRecentlyViewed = () => {
  const container = document.querySelector("[data-recently-viewed]");
  if (!container) return;
  const items = getRecent()
    .map((id) => productById(id))
    .filter(Boolean);
  renderProductGrid(container, items);
};

const renderProductSchema = (product) => {
  const schemaEl = document.querySelector("[data-product-schema]");
  if (!schemaEl) return;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.gallery,
    description: product.fabric,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: "Bharat Sarees"
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: "https://schema.org/InStock"
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews
    }
  };
  schemaEl.textContent = JSON.stringify(schema);
};

const renderCartPage = () => {
  const table = document.querySelector("[data-cart-table]");
  if (!table) return;
  const items = getCart();
  const tbody = table.querySelector("tbody");

  if (items.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5">Your cart is empty. <a href="collection.html">Continue shopping</a>.</td></tr>`;
    updateTotals();
    return;
  }

  tbody.innerHTML = items
    .map((item) => {
      const product = productById(item.id);
      const name = product ? product.name : item.name || "Saree";
      const price = product ? product.price : item.price || 0;
      return `
        <tr>
          <td>${name}</td>
          <td>${formatCurrency(price)}</td>
          <td>
            <input type="number" min="1" value="${item.qty}" data-qty="${item.id}" style="width:70px" />
          </td>
          <td>${formatCurrency(price * item.qty)}</td>
          <td><button class="btn secondary" data-remove="${item.id}">Remove</button></td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("[data-qty]").forEach((input) => {
    input.addEventListener("change", (e) => {
      const id = e.target.dataset.qty;
      const qty = Math.max(1, parseInt(e.target.value || "1", 10));
      const updated = getCart().map((item) =>
        item.id === id ? { ...item, qty } : item
      );
      setCart(updated);
      renderCartPage();
    });
  });

  tbody.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.remove;
      const updated = getCart().filter((item) => item.id !== id);
      setCart(updated);
      renderCartPage();
    });
  });

  updateTotals();
};

const updateTotals = () => {
  const subtotalEl = document.querySelector("[data-subtotal]");
  const shippingEl = document.querySelector("[data-shipping]");
  const discountEl = document.querySelector("[data-discount]");
  const totalEl = document.querySelector("[data-total]");
  if (!subtotalEl || !shippingEl || !totalEl) return;

  const items = getCart();
  const subtotal = items.reduce((sum, item) => {
    const product = productById(item.id);
    const price = product ? product.price : item.price || 0;
    return sum + price * item.qty;
  }, 0);
  const shipping = subtotal > 1999 ? 0 : items.length ? 99 : 0;
  const coupon = getCoupon();
  const discount = coupon === AUTO_COUPON.code ? Math.round((subtotal * AUTO_COUPON.discountPercent) / 100) : 0;
  const total = subtotal + shipping - discount;

  subtotalEl.textContent = formatCurrency(subtotal);
  shippingEl.textContent = shipping === 0 ? "Free" : formatCurrency(shipping);
  if (discountEl) {
    discountEl.textContent = discount ? `- ${formatCurrency(discount)}` : "- ₹0";
  }
  totalEl.textContent = formatCurrency(total);

  if (window.__updateUpiLinks) {
    window.__updateUpiLinks();
  }
};

const renderCheckoutSummary = () => {
  const container = document.querySelector("[data-checkout-summary]");
  if (!container) return;
  const items = getCart();
  if (items.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    updateTotals();
    return;
  }

  container.innerHTML = items
    .map((item) => {
      const product = productById(item.id);
      if (!product) return "";
      return `
        <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
          <span>${product.name} x${item.qty}</span>
          <span>${formatCurrency(product.price * item.qty)}</span>
        </div>
      `;
    })
    .join("");

  updateTotals();
};

const renderCollection = () => {
  const grid = document.querySelector("[data-collection-grid]");
  if (!grid) return;
  const searchInput = document.querySelector("[data-search]");
  const categorySelect = document.querySelector("[data-category]");

  const applyHashCategory = () => {
    const hash = window.location.hash.replace("#", "");
    const params = new URLSearchParams(hash);
    const category = params.get("category");
    if (category && categorySelect) {
      categorySelect.value = category;
    }
  };

  const render = () => {
    const query = searchInput ? searchInput.value.toLowerCase() : "";
    const category = categorySelect ? categorySelect.value : "All";
    const filtered = getProducts().filter((product) => {
      const matchQuery = product.name.toLowerCase().includes(query);
      const matchCategory =
        category === "All" ||
        product.category === category ||
        product.occasion === category;
      return matchQuery && matchCategory;
    });
    renderProductGrid(grid, filtered);
  };

  applyHashCategory();
  window.addEventListener("hashchange", () => {
    applyHashCategory();
    render();
  });

  if (searchInput) searchInput.addEventListener("input", render);
  if (categorySelect) categorySelect.addEventListener("change", render);
  render();
};

const initCheckoutForm = () => {
  const form = document.querySelector("[data-checkout-form]");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const customer = {
      name: `${formData.get("firstName") || ""} ${formData.get("lastName") || ""}`.trim(),
      email: formData.get("email") || "",
      phone: formData.get("phone") || "",
      address: `${formData.get("address") || ""}, ${formData.get("city") || ""}, ${formData.get("state") || ""} - ${formData.get("pincode") || ""}`
    };
    const paymentMethod = formData.get("paymentMethod") || "Cash on Delivery";
    const notes = formData.get("notes") || "";

    const cartItems = getCart();
    const items = cartItems.map((item) => {
      const product = productById(item.id);
      const name = product?.name || item.name || item.id;
      const price = product?.price || item.price || 0;
      return { id: item.id, name, price, qty: item.qty || 1 };
    });
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

    const paymentId =
      (paymentMethod || "").toLowerCase().includes("upi")
        ? localStorage.getItem("bharatPaymentId") || ""
        : "";

    fetch(`${API_BASE}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer,
        items,
        total,
        paymentMethod,
        notes,
        paymentId
      })
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.ok) throw new Error("Order failed");
        alert("Order placed. Payment confirmation will arrive on WhatsApp.");
        setCart([]);
        if (paymentId) localStorage.removeItem("bharatPaymentId");
        window.location.href = `order-confirmation.html?orderId=${encodeURIComponent(data.orderId)}`;
      })
      .catch(() => {
        alert("Unable to place order. Please try again.");
      });
  });
};

const initUPIPanel = () => {
  const select = document.querySelector("[data-payment-method]");
  const panel = document.querySelector("[data-upi-panel]");
  const amount = document.querySelector("[data-upi-amount]");
  const totalEl = document.querySelector("[data-total]");
  const providerButtons = document.querySelectorAll("[data-upi-provider]");
  if (!select || !panel) return;

  const buildUpiUrl = (amt, scheme = "upi") => {
    const pa = encodeURIComponent("7300212948@ptaxis");
    const pn = encodeURIComponent("Piyush Verma");
    const am = encodeURIComponent(String(amt));
    const tn = encodeURIComponent("Bharat Sarees Order");
    const tr = encodeURIComponent(`BS${Date.now()}`);
    return `${scheme}://pay?pa=${pa}&pn=${pn}&am=${am}&cu=INR&tn=${tn}&tr=${tr}`;
  };
  const buildProviderUrl = (amt) => {
    if (activeProvider === "paytm") return buildUpiUrl(amt, "paytmmp");
    if (activeProvider === "phonepe") return buildUpiUrl(amt, "phonepe");
    return buildUpiUrl(amt, "upi");
  };
  const openUpiUrl = (url, fallbackUrl, amountText) => {
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    if (isSafari) {
      const note = amountText ? `Amount: ₹${amountText}` : "";
      navigator.clipboard?.writeText("7300212948@ptaxis");
      alert(
        `Open Paytm and pay to UPI ID 7300212948@ptaxis. ${note} Once paid, return here to place the order.`
      );
      window.location.href = "https://paytm.com/upi";
      return;
    }
    const targetUrl = url;
    try {
      const anchor = document.createElement("a");
      anchor.setAttribute("href", targetUrl);
      anchor.setAttribute("rel", "noreferrer");
      anchor.style.display = "none";
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } catch {
      // ignore
    }
    setTimeout(() => {
      try {
        window.location.href = targetUrl;
      } catch {
        // ignore
      }
    }, 200);
    if (fallbackUrl && !isSafari) {
      setTimeout(() => {
        try {
          window.location.href = fallbackUrl;
        } catch {
          // ignore
        }
      }, 900);
    }
  };

  let activeProvider = localStorage.getItem("bharatUpiProvider") || "paytm";

  const setProvider = (value) => {
    activeProvider = value || "paytm";
    localStorage.setItem("bharatUpiProvider", activeProvider);
    providerButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-upi-provider") === activeProvider);
    });
  };

  const sync = () => {
    const method = (select.value || "").toLowerCase();
    panel.style.display = method.includes("upi") ? "block" : "none";
    if (amount && totalEl) {
      amount.textContent = totalEl.textContent || "₹0";
    }
    const upiPayBtn = document.querySelector("[data-upi-pay]");
    const upiVpa = document.querySelector("[data-upi-vpa]");
    if (upiPayBtn && totalEl) {
      const amt = (totalEl.textContent || "₹0").replace(/[^\d]/g, "");
      upiPayBtn.onclick = async (e) => {
        e.preventDefault();
        const vpa = (upiVpa?.value || "").trim();
        if (!vpa) {
          alert("Please enter your UPI ID.");
          return;
        }
        if (!/^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z0-9.\-_]{2,}$/.test(vpa)) {
          alert("Please enter a valid UPI ID (example@bank).");
          return;
        }
        try {
          const res = await fetch(`${API_BASE}/api/payments/upi`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              amount: Number(amt),
              vpa,
              provider: activeProvider
            })
          });
          const data = await res.json();
          if (!data.ok) throw new Error(data.error || "Payment failed");
          localStorage.setItem("bharatPaymentId", data.paymentId);
          const url = data.upiUrl || buildProviderUrl(amt);
          const fallbackUrl = buildUpiUrl(amt, "upi");
          openUpiUrl(url, fallbackUrl, amt);
          setTimeout(() => {
            alert("Payment initiated. Your order will confirm and dispatch details will be shared soon on WhatsApp.");
          }, 300);
        } catch (err) {
          alert(err.message || "Unable to start payment.");
        }
      };
    }
    if (upiVpa) {
      upiVpa.addEventListener("input", () => {
        localStorage.setItem("bharatCustomerUpi", upiVpa.value || "");
      });
      const saved = localStorage.getItem("bharatCustomerUpi") || "";
      if (saved && !upiVpa.value) upiVpa.value = saved;
    }
  };
  providerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setProvider(btn.getAttribute("data-upi-provider"));
    });
  });
  setProvider(activeProvider);
  select.addEventListener("change", sync);
  window.__updateUpiLinks = sync;
  sync();
};

const initCheckoutUI = () => {
  const steps = document.querySelectorAll(".checkout-step");
  const buttons = document.querySelectorAll("[data-step-button]");
  const nextButtons = document.querySelectorAll("[data-step-next]");
  const prevButtons = document.querySelectorAll("[data-step-prev]");
  const review = document.querySelector("[data-checkout-review]");
  const select = document.querySelector("[data-payment-method]");
  const tiles = document.querySelectorAll("[data-payment-pick]");
  const walletPanel = document.querySelector(".wallet-panel");
  const codPanel = document.querySelector(".cod-panel");
  const savedPanel = document.querySelector(".payment-panel");

  const setStep = (step) => {
    steps.forEach((section) => {
      section.classList.toggle("active", section.dataset.step === String(step));
    });
    buttons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.stepButton === String(step));
    });
    if (String(step) === "2") {
      updateReview();
    }
  };

  const updatePaymentPanels = () => {
    if (!select) return;
    const method = (select.value || "").toLowerCase();
    if (walletPanel) walletPanel.style.display = method.includes("wallet") ? "block" : "none";
    if (codPanel) codPanel.style.display = method.includes("cash") ? "block" : "none";
    if (savedPanel) savedPanel.style.display = method.includes("credit") ? "block" : "none";
  };

  const updateReview = () => {
    if (!review) return;
    const form = document.querySelector("[data-checkout-form]");
    const total = document.querySelector("[data-total]")?.textContent || "₹0";
    if (!form) return;
    const data = new FormData(form);
    const name = `${data.get("firstName") || ""} ${data.get("lastName") || ""}`.trim();
    const address = `${data.get("address") || ""}, ${data.get("city") || ""}, ${data.get("state") || ""} - ${data.get("pincode") || ""}`;
    const phone = data.get("phone") || "";
    const email = data.get("email") || "";
    const payment = data.get("paymentMethod") || "UPI";
    review.innerHTML = `
      <p><strong>Name:</strong> ${name || "-"}</p>
      <p><strong>Email:</strong> ${email || "-"}</p>
      <p><strong>Phone:</strong> ${phone || "-"}</p>
      <p><strong>Address:</strong> ${address || "-"}</p>
      <p><strong>Payment Method:</strong> ${payment}</p>
      <p><strong>Total Payable:</strong> ${total}</p>
    `;
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => setStep(btn.dataset.stepButton));
  });
  nextButtons.forEach((btn) => {
    btn.addEventListener("click", () => setStep(btn.dataset.stepNext));
  });
  prevButtons.forEach((btn) => {
    btn.addEventListener("click", () => setStep(btn.dataset.stepPrev));
  });

  tiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      const value = tile.dataset.paymentPick;
      if (select) {
        select.value = value;
        select.dispatchEvent(new Event("change"));
      }
      tiles.forEach((t) => t.classList.remove("active"));
      tile.classList.add("active");
    });
  });

  if (select) {
    select.addEventListener("change", updatePaymentPanels);
    updatePaymentPanels();
  }
  setStep(1);
};

const initSettingsForm = () => {
  const form = document.querySelector("[data-settings-form]");
  if (!form) return;

  const load = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("bharatPaymentSettings") || "{}");
      Object.entries(saved).forEach(([key, value]) => {
        const field = form.querySelector(`[name=\"${key}\"]`);
        if (field) field.value = value;
      });
    } catch {
      // ignore
    }
  };

  const resetBtn = document.querySelector("[data-settings-reset]");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      localStorage.removeItem("bharatPaymentSettings");
      form.reset();
      alert("Settings cleared.");
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const payload = {};
    for (const [key, value] of data.entries()) {
      payload[key] = value;
    }
    localStorage.setItem("bharatPaymentSettings", JSON.stringify(payload));
    alert("Settings saved locally.");
  });

  load();
};

const initBackendStatus = () => {
  const status = document.querySelector("[data-backend-status]");
  if (!status) return;
  fetch(`${API_BASE}/api/health`)
    .then((res) => res.json())
    .then((res) => {
      if (res.ok) {
        status.textContent = "Backend connected.";
        status.style.display = "block";
      } else {
        status.textContent = "Backend not responding. Start the server on port 3001.";
        status.style.display = "block";
      }
    })
    .catch(() => {
      status.textContent = "Backend not reachable. Start the server on port 3001.";
      status.style.display = "block";
    });
};
const initAuthForms = () => {
  const signupForm = document.querySelector("[data-signup-form]");
  const signupStatus = document.querySelector("[data-signup-status]");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(signupForm);
      const accountType = document.querySelector("input[name=\"accountType\"]:checked")?.value || "customer";
      fetch(`${API_BASE}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          password: data.get("password"),
          role: accountType
        })
      })
        .then((res) => res.json())
        .then((res) => {
          if (!res.ok) throw new Error(res.error || "Signup failed");
          if (signupStatus) {
            signupStatus.style.display = "block";
            signupStatus.textContent = "Account created successfully. Please login.";
          } else {
            alert("Account created successfully. Please login.");
          }
          setTimeout(() => {
            window.location.href = "login.html";
          }, 800);
        })
        .catch((err) =>
          signupStatus
            ? ((signupStatus.style.display = "block"),
              (signupStatus.textContent =
                err.message || "Signup failed. Please start the backend server."))
            : alert(err.message || "Signup failed. Please start the backend server.")
        );
    });
  }

  const loginForm = document.querySelector("[data-login-form]");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(loginForm);
      const role = document.querySelector("input[name=\"loginType\"]:checked")?.value || "customer";
      fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          password: data.get("password"),
          role
        })
      })
        .then((res) => res.json())
        .then((res) => {
          if (!res.ok) throw new Error(res.error || "Login failed");
          localStorage.setItem("bharatAuthToken", res.token);
          localStorage.setItem("bharatAuthRole", res.user.role);
          localStorage.setItem("bharatAuthName", res.user.name || "");
          localStorage.setItem("bharatAuthEmail", res.user.email || "");
          localStorage.setItem("bharatLastLogin", new Date().toISOString());
          alert(`Welcome ${res.user.name}`);
          window.location.href = role === "owner" ? "seller-dashboard.html" : "customer-dashboard.html";
        })
        .catch((err) =>
          alert(err.message || "Login failed. Please start the backend server.")
        );
    });
  }
};

const initProductManager = () => {
  const form = document.querySelector("[data-product-form]");
  const listEl = document.querySelector("[data-product-list]");
  const countEl = document.querySelector("[data-product-count]");
  if (!form || !listEl) return;

  const baseIds = new Set(PRODUCTS.map((p) => p.id));
  let editId = null;

  const slugify = (value) =>
    String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const generateId = (name) => {
    const base = slugify(name) || "product";
    const existing = new Set(getProducts().map((p) => p.id));
    let id = `custom-${base}`;
    let i = 1;
    while (existing.has(id)) {
      id = `custom-${base}-${i}`;
      i += 1;
    }
    return id;
  };

  const render = () => {
    const products = getProducts();
    if (countEl) countEl.textContent = `${products.length} products`;
    if (!products.length) {
      listEl.innerHTML = "<p>No products yet.</p>";
      renderDynamicNav();
      return;
    }
    listEl.innerHTML = `
      <div style="display:grid; gap:10px;">
        ${products
          .map((product) => {
            const isBase = baseIds.has(product.id);
            if (!isBase && editId === product.id) {
              return `
            <div class="panel" style="padding:12px;">
              <div style="display:grid; gap:10px;">
                <label class="input-block">Name
                  <input class="input" type="text" value="${product.name || ""}" data-edit-name>
                </label>
                <div style="display:grid; gap:10px; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));">
                  <label class="input-block">Price (₹)
                    <input class="input" type="number" min="0" step="1" value="${product.price || 0}" data-edit-price>
                  </label>
                  <label class="input-block">MRP (₹)
                    <input class="input" type="number" min="0" step="1" value="${product.mrp || 0}" data-edit-mrp>
                  </label>
                  <label class="input-block">Category
                    <input class="input" type="text" value="${product.category || ""}" data-edit-category>
                  </label>
                  <label class="input-block">Occasion
                    <input class="input" type="text" value="${product.occasion || ""}" data-edit-occasion>
                  </label>
                  <label class="input-block">Tag
                    <input class="input" type="text" value="${product.tag || ""}" data-edit-tag>
                  </label>
                  <label class="input-block">Color
                    <input class="input" type="text" value="${product.color || ""}" data-edit-color>
                  </label>
                  <label class="input-block">Image URL
                    <input class="input" type="text" value="${product.image || ""}" data-edit-image>
                  </label>
                </div>
                <label class="input-block">Description
                  <textarea class="input" rows="2" data-edit-description>${product.description || ""}</textarea>
                </label>
                <label class="input-block">Fabric
                  <input class="input" type="text" value="${product.fabric || ""}" data-edit-fabric>
                </label>
                <label class="input-block">Care
                  <input class="input" type="text" value="${product.care || ""}" data-edit-care>
                </label>
                <label class="input-block">Gallery (comma separated URLs)
                  <input class="input" type="text" value="${(product.gallery || []).join(", ")}" data-edit-gallery>
                </label>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                  <button class="btn" data-product-save="${product.id}">Save</button>
                  <button class="btn secondary" data-product-cancel>Cancel</button>
                </div>
              </div>
            </div>
            `;
            }
            return `
            <div class="panel" style="padding:12px;">
              <div style="display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <div>
                  <strong>${product.name}</strong>
                  <div class="muted" style="font-size:13px;">${product.category || "-"} • ${product.occasion || "Everyday"} • ${product.tag || "Standard"}</div>
                  <div class="muted" style="font-size:12px;">Page: ${getPagesForCategory(product.category).join(", ")}</div>
                </div>
                <div style="display:flex; gap:10px; align-items:center;">
                  <div><strong>${formatCurrency(product.price || 0)}</strong></div>
                  <span class="chip">${isBase ? "Catalog" : "Custom"}</span>
                  ${isBase ? "" : `<button class="btn secondary" data-product-edit="${product.id}">Edit</button>`}
                  <button class="btn secondary" data-product-delete="${product.id}">Delete</button>
                </div>
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
    `;

    listEl.querySelectorAll("[data-product-delete]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-product-delete");
        if (!id) return;
        if (!confirm("Delete this product?")) return;
        if (baseIds.has(id)) {
          const deleted = new Set(getDeletedProductIds());
          deleted.add(id);
          setDeletedProductIds(Array.from(deleted));
        } else {
          const stored = getStoredProducts().filter((p) => p.id !== id);
          setStoredProducts(stored);
        }
        if (editId === id) editId = null;
        render();
      });
    });

    listEl.querySelectorAll("[data-product-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-product-edit");
        if (!id) return;
        editId = id;
        render();
      });
    });

    const cancelBtn = listEl.querySelector("[data-product-cancel]");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", (e) => {
        e.preventDefault();
        editId = null;
        render();
      });
    }

    listEl.querySelectorAll("[data-product-save]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const id = btn.getAttribute("data-product-save");
        if (!id) return;
        const stored = getStoredProducts();
        const idx = stored.findIndex((p) => p.id === id);
        if (idx === -1) {
          alert("Only custom products can be edited.");
          editId = null;
          render();
          return;
        }
        const name = listEl.querySelector("[data-edit-name]")?.value?.trim() || "";
        const price = Number(listEl.querySelector("[data-edit-price]")?.value || 0);
        const mrp = Number(listEl.querySelector("[data-edit-mrp]")?.value || 0) || price;
        const category = listEl.querySelector("[data-edit-category]")?.value?.trim() || "";
        if (!name || !category || !price) {
          alert("Please add product name, price, and category.");
          return;
        }
        const image = listEl.querySelector("[data-edit-image]")?.value?.trim() || "assets/images/saree-1.svg";
        const gallery = (listEl.querySelector("[data-edit-gallery]")?.value || "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);

        stored[idx] = {
          ...stored[idx],
          name,
          price,
          mrp,
          category,
          occasion: listEl.querySelector("[data-edit-occasion]")?.value?.trim() || "Everyday",
          tag: listEl.querySelector("[data-edit-tag]")?.value?.trim() || "New",
          color: listEl.querySelector("[data-edit-color]")?.value?.trim() || "Classic",
          image,
          description:
            listEl.querySelector("[data-edit-description]")?.value?.trim() || "New catalog addition.",
          fabric: listEl.querySelector("[data-edit-fabric]")?.value?.trim() || "Silk blend",
          care: listEl.querySelector("[data-edit-care]")?.value?.trim() || "Dry clean only",
          gallery: gallery.length ? gallery : [image]
        };
        setStoredProducts(stored);
        editId = null;
        render();
        alert("Product updated.");
      });
    });
    renderDynamicNav();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const price = Number(data.get("price") || 0);
    const mrpValue = Number(data.get("mrp") || 0);
    const category = String(data.get("category") || "").trim();
    if (!name || !category || !price) {
      alert("Please add product name, price, and category.");
      return;
    }

    const imageInput = String(data.get("image") || "").trim();
    const gallery = String(data.get("gallery") || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const image = imageInput || gallery[0] || "assets/images/saree-1.svg";

    const product = {
      id: generateId(name),
      name,
      price,
      mrp: mrpValue || price,
      rating: 4.6,
      reviews: 0,
      category,
      occasion: String(data.get("occasion") || "").trim() || "Everyday",
      tag: String(data.get("tag") || "").trim() || "New",
      fabric: String(data.get("fabric") || "").trim() || "Silk blend",
      description: String(data.get("description") || "").trim() || "New catalog addition.",
      care: String(data.get("care") || "").trim() || "Dry clean only",
      color: String(data.get("color") || "").trim() || "Classic",
      image,
      gallery: gallery.length ? gallery : [image]
    };

    const stored = getStoredProducts();
    stored.unshift(product);
    setStoredProducts(stored);
    form.reset();
    render();
    alert("Product added.");
  });

  render();
};

const importProductsFromPages = async () => {
  const responses = await Promise.all(
    IMPORT_PAGES.map((page) =>
      fetch(page, { cache: "no-store" })
        .then((res) => (res.ok ? res.text() : ""))
        .catch(() => "")
    )
  );
  let added = 0;
  const imported = new Set(getImportedPages());
  responses.forEach((html, index) => {
    if (!html) return;
    const doc = new DOMParser().parseFromString(html, "text/html");
    const products = extractProductsFromDocument(doc);
    added += mergeImportedProducts(products);
    imported.add(IMPORT_PAGES[index]);
  });
  setImportedPages(Array.from(imported));
  return added;
};

const getPagesForCategory = (category) => {
  const value = String(category || "").trim().toLowerCase();
  if (!value) return ["collection.html"];
  const mappings = [
    { match: ["celebrity sarees", "celebrity"], page: "celebrity-sarees.html" },
    { match: ["indian heritage", "heritage"], page: "indian-heritage.html" },
    { match: ["sale", "offers"], page: "sale.html" },
    { match: ["sarees saturday", "saturday"], page: "sarees-saturday.html" },
    { match: ["shark tank"], page: "shark-tank.html" },
    { match: ["valentine's day", "valentines day", "valentine"], page: "valentines-day.html" },
    { match: ["ready to wear sarees", "ready to wear", "ready-to-wear"], page: "ready-to-wear.html" },
    { match: ["silk saree sale", "silk sale"], page: "silk-saree-sale.html" },
    { match: ["bharat gold", "sudathi gold", "gold"], page: "sudathi-gold.html" },
    { match: ["collections"], page: "collections.html" },
    { match: ["collection"], page: "collection.html" }
  ];
  const hit = mappings.find((m) => m.match.some((key) => value === key));
  if (hit) return [hit.page];
  return ["collection.html"];
};

const initNavManager = () => {
  const form = document.querySelector("[data-nav-form]");
  const listEl = document.querySelector("[data-nav-list]");
  const countEl = document.querySelector("[data-nav-count]");
  if (!form || !listEl) return;
  let editIndex = null;

  const render = () => {
    const links = getStoredNavLinks();
    if (countEl) countEl.textContent = `${links.length} links`;
    if (!links.length) {
      listEl.innerHTML = "<p>No custom navbar links yet.</p>";
      renderDynamicNav();
      return;
    }
    listEl.innerHTML = `
      <div style="display:grid; gap:10px;">
        ${links
          .map(
            (link, index) => {
              if (index === editIndex) {
                return `
          <div class="panel" style="padding:12px;">
            <div style="display:grid; gap:10px;">
              <label class="input-block">Label
                <input class="input" type="text" value="${link.label || ""}" data-nav-edit-label="${index}">
              </label>
              <label class="input-block">URL
                <input class="input" type="text" value="${link.url || ""}" data-nav-edit-url="${index}">
              </label>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button class="btn" data-nav-save="${index}">Save</button>
                <button class="btn secondary" data-nav-cancel>Cancel</button>
              </div>
            </div>
          </div>
        `;
              }
              return `
          <div class="panel" style="padding:12px;">
            <div style="display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap;">
              <div>
                <strong>${link.label}</strong>
                <div class="muted" style="font-size:13px;">${link.url}</div>
              </div>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button class="btn secondary" data-nav-edit="${index}">Edit</button>
                <button class="btn secondary" data-nav-delete="${index}">Delete</button>
              </div>
            </div>
          </div>
        `;
            }
          )
          .join("")}
      </div>
    `;

    listEl.querySelectorAll("[data-nav-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = Number(btn.getAttribute("data-nav-edit"));
        if (Number.isNaN(index)) return;
        editIndex = index;
        render();
      });
    });

    listEl.querySelectorAll("[data-nav-delete]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = Number(btn.getAttribute("data-nav-delete"));
        if (Number.isNaN(index)) return;
        if (!confirm("Delete this navbar link?")) return;
        const next = getStoredNavLinks().filter((_, i) => i !== index);
        setStoredNavLinks(next);
        if (editIndex === index) editIndex = null;
        render();
      });
    });

    const cancelBtn = listEl.querySelector("[data-nav-cancel]");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", (e) => {
        e.preventDefault();
        editIndex = null;
        render();
      });
    }

    listEl.querySelectorAll("[data-nav-save]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const index = Number(btn.getAttribute("data-nav-save"));
        if (Number.isNaN(index)) return;
        const label = listEl.querySelector(`[data-nav-edit-label="${index}"]`)?.value?.trim() || "";
        const url = listEl.querySelector(`[data-nav-edit-url="${index}"]`)?.value?.trim() || "";
        if (!label || !url) {
          alert("Please add both label and URL.");
          return;
        }
        const links = getStoredNavLinks();
        links[index] = { label, url };
        setStoredNavLinks(links);
        editIndex = null;
        render();
        alert("Navbar link updated.");
      });
    });

    renderDynamicNav();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const label = String(data.get("label") || "").trim();
    const url = String(data.get("url") || "").trim();
    if (!label || !url) {
      alert("Please add both label and URL.");
      return;
    }
    const links = getStoredNavLinks();
    links.push({ label, url });
    setStoredNavLinks(links);
    form.reset();
    render();
    alert("Navbar link added.");
  });

  render();
};

const initSellerDashboard = () => {
  const table = document.querySelector("[data-orders-table]");
  if (!table) return;
  const refreshBtn = document.querySelector("[data-refresh-orders]");
  const searchInput = document.querySelector("[data-orders-search]");
  const statusSelect = document.querySelector("[data-orders-status]");
  const fromInput = document.querySelector("[data-orders-from]");
  const toInput = document.querySelector("[data-orders-to]");
  const exportBtn = document.querySelector("[data-export-orders]");
  const kpiGrid = document.querySelector("[data-orders-kpis]");
  const pagePrev = document.querySelector("[data-page-prev]");
  const pageNext = document.querySelector("[data-page-next]");
  const pageInfo = document.querySelector("[data-page-info]");
  const productForm = document.querySelector("[data-product-form]");
  const productList = document.querySelector("[data-product-list]");
  const importBtn = document.querySelector("[data-import-products]");
  const navForm = document.querySelector("[data-nav-form]");
  const navList = document.querySelector("[data-nav-list]");
  const sellerName = document.querySelector("[data-seller-name]");
  const sellerEmail = document.querySelector("[data-seller-email]");
  const sellerRole = document.querySelector("[data-seller-role]");
  const sellerLastLogin = document.querySelector("[data-seller-last-login]");
  const editSellerBtn = document.querySelector("[data-edit-seller]");
  const token = localStorage.getItem("bharatAuthToken") || "";
  const role = localStorage.getItem("bharatAuthRole") || "";
  const name = localStorage.getItem("bharatAuthName") || "Piyush Verma";
  const email = localStorage.getItem("bharatAuthEmail") || "";
  const lastLogin = localStorage.getItem("bharatLastLogin") || "";
  if (role !== "owner") {
    table.innerHTML = `
      <div class="panel" style="padding:16px;">
        <p style="margin:0 0 10px;">Owner access only. Please login as owner to view orders.</p>
        <a class="btn" href="login.html">Login as Owner</a>
      </div>
    `;
    if (productList) {
      productList.innerHTML = "<p>Owner access only. Please login as owner to manage products.</p>";
    }
    if (productForm) {
      productForm.style.display = "none";
    }
    if (navList) {
      navList.innerHTML = "<p>Owner access only. Please login as owner to manage navbar links.</p>";
    }
    if (navForm) {
      navForm.style.display = "none";
    }
    return;
  }
  if (!token) {
    table.innerHTML = "<p>Please login as owner to view orders.</p>";
    return;
  }

  if (sellerName) sellerName.textContent = name || "Owner";
  if (sellerEmail) sellerEmail.textContent = email ? `Email: ${email}` : "";
  if (sellerRole) sellerRole.textContent = role || "owner";
  if (sellerLastLogin) {
    sellerLastLogin.textContent = lastLogin
      ? new Date(lastLogin).toLocaleString("en-IN")
      : "—";
  }
  if (editSellerBtn) {
    editSellerBtn.addEventListener("click", () => {
      const current = localStorage.getItem("bharatAuthName") || "Piyush Verma";
      const next = prompt("Update seller name", current);
      if (!next) return;
      localStorage.setItem("bharatAuthName", next.trim());
      if (sellerName) sellerName.textContent = next.trim();
    });
  }

  initProductManager();
  initNavManager();
  if (importBtn) {
    importBtn.addEventListener("click", async () => {
      importBtn.disabled = true;
      importBtn.textContent = "Importing...";
      const added = await importProductsFromPages();
      importBtn.disabled = false;
      importBtn.textContent = "Import Page Products";
      if (added) {
        alert(`Imported ${added} products.`);
      } else {
        alert("No new products found to import.");
      }
      renderDynamicNav();
      renderAutoProductGrids();
      initProductManager();
    });
  }

  let allOrders = [];
  let page = 1;
  const pageSize = 6;

  const renderKpis = (orders) => {
    if (!kpiGrid) return;
    const total = orders.length;
    const paid = orders.filter((o) => (o.status || "").toLowerCase() === "paid").length;
    const revenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
    const pendingTracking = orders.filter((o) => !(o.trackingId || o.tracking_id)).length;
    kpiGrid.innerHTML = `
      <div class="kpi-card"><strong>${total}</strong><span>Total Orders</span></div>
      <div class="kpi-card"><strong>${paid}</strong><span>Paid Orders</span></div>
      <div class="kpi-card"><strong>${formatCurrency(revenue)}</strong><span>Revenue</span></div>
      <div class="kpi-card"><strong>${pendingTracking}</strong><span>Pending Tracking</span></div>
    `;
  };

  const applyFilters = () => {
    let filtered = [...allOrders];
    const q = (searchInput?.value || "").toLowerCase().trim();
    const status = (statusSelect?.value || "").toLowerCase();
    const from = fromInput?.value ? new Date(fromInput.value) : null;
    const to = toInput?.value ? new Date(toInput.value) : null;
    if (q) {
      filtered = filtered.filter((o) => {
        const hay = `${o.id} ${o.customer_name || ""} ${o.phone || ""} ${o.email || ""}`.toLowerCase();
        return hay.includes(q);
      });
    }
    if (status) {
      filtered = filtered.filter((o) => (o.status || "created").toLowerCase() === status);
    }
    if (from) {
      filtered = filtered.filter((o) => new Date(o.created_at) >= from);
    }
    if (to) {
      const end = new Date(to);
      end.setHours(23, 59, 59, 999);
      filtered = filtered.filter((o) => new Date(o.created_at) <= end);
    }
    renderKpis(filtered);
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (page > totalPages) page = totalPages;
    const start = (page - 1) * pageSize;
    const pageItems = filtered.slice(start, start + pageSize);
    render(pageItems);
    if (pageInfo) pageInfo.textContent = `Page ${page} of ${totalPages}`;
    if (pagePrev) pagePrev.disabled = page <= 1;
    if (pageNext) pageNext.disabled = page >= totalPages;
  };

  const render = (orders) => {
    if (!orders.length) {
      table.innerHTML = "<p>No orders yet.</p>";
      return;
    }
    table.innerHTML = `
      <div style="display:grid; gap:10px;">
        ${orders
          .map(
            (order) => `
          <div class="panel" style="padding:12px;">
            <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
              <strong>${order.id}</strong>
              <span class="badge-status ${(order.status || "created").toLowerCase()}">${(order.status || "created").toUpperCase()}</span>
            </div>
            <div style="margin-top:6px; font-size:14px;">
              <div><strong>Customer:</strong> ${order.customer_name || "-"}</div>
              <div><strong>Phone:</strong> ${order.phone || "-"}</div>
              <div><strong>Email:</strong> ${order.email || "-"}</div>
              <div><strong>Address:</strong> ${order.address || "-"}</div>
              <div><strong>Payment:</strong> ${order.payment_method || "-"}</div>
              <div><strong>Notes:</strong> ${order.notes || "-"}</div>
              <div><strong>Total:</strong> ${formatCurrency(order.total || 0)}</div>
            </div>
            <div style="margin-top:10px;">
              <strong>Items</strong>
              <div style="font-size:13px; color:var(--muted);">
                ${(order.items || [])
                  .map((item) => `${item.name} x${item.qty} (${formatCurrency(item.price)})`)
                  .join("<br>") || "No items"}
              </div>
            </div>
            <div style="margin-top:10px;">
              <label class="input-block">Tracking ID\n                <input type="text" value="${order.trackingId || ""}" data-track-id="${order.id}">\n              </label>\n              <label class="input-block">Carrier\n                <input type="text" value="${order.carrier || ""}" data-track-carrier="${order.id}">\n              </label>\n              <button class="btn secondary" data-track-save="${order.id}">Send Tracking to Customer</button>\n            </div>
            <div style="margin-top:10px;">
              <label class="input-block">Status\n                <select data-status-select="${order.id}">\n                  <option value="created"${(order.status || "created") === "created" ? " selected" : ""}>Created</option>\n                  <option value="paid"${order.status === "paid" ? " selected" : ""}>Paid</option>\n                  <option value="shipped"${order.status === "shipped" ? " selected" : ""}>Shipped</option>\n                  <option value="delivered"${order.status === "delivered" ? " selected" : ""}>Delivered</option>\n                  <option value="cancelled"${order.status === "cancelled" ? " selected" : ""}>Cancelled</option>\n                  <option value="refunded"${order.status === "refunded" ? " selected" : ""}>Refunded</option>\n                </select>\n              </label>\n              <label class="chip" style="display:inline-flex; align-items:center; gap:6px;">\n                <input type="checkbox" data-notify="${order.id}" /> Notify WhatsApp\n              </label>\n              <div class="order-actions">\n                <button class="btn" data-status-save="${order.id}">Update Status</button>\n                <button class="btn secondary" data-cancel="${order.id}">Cancel</button>\n                <button class="btn secondary" data-refund="${order.id}">Refund</button>\n              </div>\n            </div>
            <div class="order-actions">
              <button class="btn secondary" data-copy-order="${order.id}">Copy Order ID</button>
              <a class="btn secondary" href="track-order.html?orderId=${order.id}">Open Track Page</a>
            </div>
          </div>`
          )
          .join("")}
      </div>
    `;

    table.querySelectorAll("[data-track-save]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-track-save");
        const trackingId = table.querySelector(`[data-track-id=\"${id}\"]`)?.value || "";
        const carrier = table.querySelector(`[data-track-carrier=\"${id}\"]`)?.value || "";
        fetch(`${API_BASE}/api/orders/${id}/track`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ trackingId, carrier })
        })
          .then((res) => res.json())
          .then((res) => {
            if (!res.ok) throw new Error(res.error || "Failed");
            alert("Tracking sent to customer via WhatsApp.");
          })
          .catch(() => alert("Failed to send tracking."));
      });
    });

    table.querySelectorAll("[data-status-save]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-status-save");
        const status = table.querySelector(`[data-status-select=\"${id}\"]`)?.value || "created";
        const notify = !!table.querySelector(`[data-notify=\"${id}\"]`)?.checked;
        const trackingId = table.querySelector(`[data-track-id=\"${id}\"]`)?.value || "";
        const carrier = table.querySelector(`[data-track-carrier=\"${id}\"]`)?.value || "";
        if (status === "shipped" && !trackingId) {
          alert("Please add a tracking ID before marking as shipped.");
          return;
        }
        fetch(`${API_BASE}/api/orders/${id}/status`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ status, notify, trackingId, carrier })
        })
          .then((res) => res.json())
          .then((res) => {
            if (!res.ok) throw new Error(res.error || "Failed");
            load();
          })
          .catch(() => alert("Failed to update status."));
      });
    });

    table.querySelectorAll("[data-cancel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-cancel");
        if (!confirm("Cancel this order?")) return;
        fetch(`${API_BASE}/api/orders/${id}/status`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ status: "cancelled", notify: true })
        })
          .then((res) => res.json())
          .then((res) => {
            if (!res.ok) throw new Error(res.error || "Failed");
            load();
          })
          .catch(() => alert("Failed to cancel order."));
      });
    });

    table.querySelectorAll("[data-refund]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-refund");
        if (!confirm("Mark this order as refunded?")) return;
        fetch(`${API_BASE}/api/orders/${id}/status`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ status: "refunded", notify: true })
        })
          .then((res) => res.json())
          .then((res) => {
            if (!res.ok) throw new Error(res.error || "Failed");
            load();
          })
          .catch(() => alert("Failed to refund order."));
      });
    });

    table.querySelectorAll("[data-copy-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-copy-order");
        navigator.clipboard?.writeText(id || "");
        alert("Order ID copied.");
      });
    });
  };

  const load = () => {
    fetch(`${API_BASE}/api/orders`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((res) => {
        allOrders = (res.orders || []).sort((a, b) =>
          String(b.created_at || "").localeCompare(String(a.created_at || ""))
        );
        applyFilters();
      })
      .catch(() => {
        table.innerHTML = "<p>Unable to load orders.</p>";
      });
  };

  if (refreshBtn) refreshBtn.addEventListener("click", load);
  if (searchInput) searchInput.addEventListener("input", applyFilters);
  if (statusSelect) statusSelect.addEventListener("change", applyFilters);
  if (fromInput) fromInput.addEventListener("change", applyFilters);
  if (toInput) toInput.addEventListener("change", applyFilters);
  if (pagePrev)
    pagePrev.addEventListener("click", () => {
      if (page > 1) {
        page -= 1;
        applyFilters();
      }
    });
  if (pageNext)
    pageNext.addEventListener("click", () => {
      page += 1;
      applyFilters();
    });
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      if (!allOrders.length) return;
      const headers = ["Order ID", "Customer", "Phone", "Email", "Total", "Status", "Tracking ID", "Carrier"];
      const rows = allOrders.map((o) => [
        o.id,
        o.customer_name || "",
        o.phone || "",
        o.email || "",
        o.total || 0,
        o.status || "created",
        o.trackingId || "",
        o.carrier || ""
      ]);
      const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `orders_${new Date().toISOString().slice(0,10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }
  load();
};

const initTrackOrder = () => {
  const form = document.querySelector("[data-track-form]");
  const result = document.querySelector("[data-track-result]");
  if (!form || !result) return;

  const render = (order) => {
    result.style.display = "block";
    if (!order) {
      result.innerHTML = "Order not found.";
      return;
    }
    result.innerHTML = `
      <p><strong>Order ID:</strong> ${order.id}</p>
      <p><strong>Status:</strong> ${order.status || "created"}</p>
      <p><strong>Tracking ID:</strong> ${order.trackingId || "-"}</p>
      <p><strong>Carrier:</strong> ${order.carrier || "-"}</p>
    `;
  };

  const params = new URLSearchParams(window.location.search);
  const preset = params.get("orderId");
  if (preset) {
    form.querySelector("[name=\"orderId\"]").value = preset;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const orderId = data.get("orderId");
    const phone = data.get("phone");
    fetch(`${API_BASE}/api/orders/${orderId}?phone=${encodeURIComponent(phone)}`)
      .then((res) => res.json())
      .then((res) => render(res.order))
      .catch(() => render(null));
  });
};

const initCustomerDashboard = () => {
  const nameEl = document.querySelector("[data-customer-name]");
  if (!nameEl) return;
  const emailEl = document.querySelector("[data-customer-email]");
  const ordersEl = document.querySelector("[data-customer-orders]");
  const logoutBtn = document.querySelector("[data-logout]");
  const role = localStorage.getItem("bharatAuthRole") || "";
  const token = localStorage.getItem("bharatAuthToken") || "";
  if (role && role !== "customer") {
    window.location.href = "seller-dashboard.html";
    return;
  }
  const name = localStorage.getItem("bharatAuthName") || "Customer";
  const email = localStorage.getItem("bharatAuthEmail") || "";
  nameEl.textContent = `Welcome, ${name}`;
  if (emailEl) emailEl.textContent = email;

  if (ordersEl) {
    ordersEl.innerHTML = `
      <div style="display:grid; gap:10px;">
        <div class="panel">No online orders yet. Orders will appear here after checkout.</div>
        <a class="btn secondary" href="track-order.html">Track an order</a>
      </div>
    `;
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("bharatAuthToken");
      localStorage.removeItem("bharatAuthRole");
      localStorage.removeItem("bharatAuthName");
      localStorage.removeItem("bharatAuthEmail");
      window.location.href = "index.html";
    });
  }
};
const initNewsletter = () => {
  const form = document.querySelector("[data-newsletter-form]");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thanks for subscribing. Your first-look invite is on the way.");
    form.reset();
  });
};

const initBackToTop = () => {
  const btn = document.querySelector("[data-back-to-top]");
  if (!btn) return;
  const toggle = () => {
    if (window.scrollY > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  };
  window.addEventListener("scroll", toggle);
  toggle();
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
};

const initFaq = () => {
  document.querySelectorAll("[data-faq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (item) item.classList.toggle("open");
    });
  });
};

const initPromoTicker = () => {
  const ticker = document.querySelector("[data-promo-ticker]");
  if (!ticker) return;
  ticker.addEventListener("click", () => {
    ticker.classList.toggle("collapsed");
  });
};

const initExitIntent = () => {
  const modal = document.querySelector("[data-exit-modal]");
  if (!modal) return;
  if (localStorage.getItem("bharatExitShown")) return;

  const show = () => {
    modal.classList.add("open");
    localStorage.setItem("bharatExitShown", "1");
  };

  document.addEventListener("mouseleave", (e) => {
    if (e.clientY < 10) show();
  });

  setTimeout(show, 15000);

  modal.querySelectorAll("[data-exit-close]").forEach((btn) => {
    btn.addEventListener("click", () => modal.classList.remove("open"));
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
};

const initCounters = () => {
  const counter = document.querySelector("[data-orders-counter]");
  if (!counter) return;
  let start = 8200;
  const target = 9650;
  const interval = setInterval(() => {
    start += 7;
    counter.textContent = `${start.toLocaleString("en-IN")}+ orders delivered this month`;
    if (start >= target) clearInterval(interval);
  }, 40);
};

const initAutoCoupon = () => {
  if (!getCoupon()) {
    setCoupon(AUTO_COUPON.code);
  }
  document.querySelectorAll("[data-coupon-code]").forEach((el) => {
    el.textContent = AUTO_COUPON.code;
  });
};

const openQuickView = (id) => {
  const modal = document.querySelector("[data-quick-view-modal]");
  if (!modal) return;
  const product = productById(id);
  if (!product) return;
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  modal.querySelector("[data-quick-title]").textContent = product.name;
  modal.querySelector("[data-quick-image]").setAttribute("src", product.image);
  modal.querySelector("[data-quick-rating]").textContent = `${product.rating}★ (${product.reviews})`;
  modal.querySelector("[data-quick-price]").textContent = formatCurrency(product.price);
  modal.querySelector("[data-quick-mrp]").textContent = formatCurrency(product.mrp);
  modal.querySelector("[data-quick-discount]").textContent = `${discount}% off`;

  modal.classList.add("open");
  const addBtn = modal.querySelector("[data-quick-add]");
  const viewBtn = modal.querySelector("[data-quick-view]");
  addBtn.onclick = () => {
    addToCart(product.id);
    modal.classList.remove("open");
  };
  viewBtn.setAttribute("href", `product.html?id=${product.id}`);
};

const initQuickView = () => {
  const modal = document.querySelector("[data-quick-view-modal]");
  if (!modal) return;
  modal.querySelectorAll("[data-quick-close]").forEach((btn) => {
    btn.addEventListener("click", () => modal.classList.remove("open"));
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
};

const init = () => {
  purgeBlockedCategories();
  importProductsFromCurrentPage();
  updateCartCount();
  updateWishlistCount();
  renderDynamicNav();
  renderHero();
  renderCollection();
  renderAutoProductGrids();
  const allProducts = getProducts();
  renderProductGrid(document.querySelector("[data-home-grid]"), allProducts.slice(0, 4));
  renderProductGrid(document.querySelector("[data-home-grid-2]"), allProducts.slice(4, 8));
  renderProductPage();
  renderCartPage();
  renderCheckoutSummary();
  initCheckoutForm();
  initNewsletter();
  initBackToTop();
  initFaq();
  initPromoTicker();
  initQuickView();
  initExitIntent();
  initCounters();
  initAutoCoupon();
};

window.addEventListener("DOMContentLoaded", init);

window.addEventListener("storage", (event) => {
  if (!event.key) return;
  if (
    event.key === PRODUCT_STORAGE_KEY ||
    event.key === PRODUCT_DELETED_KEY ||
    event.key === NAV_STORAGE_KEY
  ) {
    renderDynamicNav();
    renderCollection();
    renderAutoProductGrids();
  }
});


// Review slider
document.querySelectorAll('[data-review-track]').forEach((track) => {
  const container = track;
  const prev = track.parentElement.querySelector('[data-review-prev]');
  const next = track.parentElement.querySelector('[data-review-next]');
  const scrollByAmount = () => Math.min(container.clientWidth, 360);
  if (prev) {
    prev.addEventListener('click', () => {
      container.scrollBy({ left: -scrollByAmount(), behavior: 'smooth' });
    });
  }
  if (next) {
    next.addEventListener('click', () => {
      container.scrollBy({ left: scrollByAmount(), behavior: 'smooth' });
    });
  }
});


// Theme toggle (light/dark)
const themeToggleButtons = document.querySelectorAll('[data-theme-toggle]');
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', initialTheme);
document.body.setAttribute('data-theme', initialTheme);

themeToggleButtons.forEach((btn) => {
  btn.setAttribute('aria-pressed', initialTheme === 'dark');
  btn.addEventListener('click', () => {
    const current = document.body.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    document.body.setAttribute('data-theme', next);
    btn.setAttribute('aria-pressed', next === 'dark');
    localStorage.setItem('theme', next);
  });
});

// Global add-to-cart for static buttons
document.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-add-to-cart')) return;
  const label = button.textContent.trim().toLowerCase();
  if (label !== 'add to cart') return;
  const meta = findProductMetaFromCard(button);
  if (!meta) return;
  const id = slugify(meta.name || 'saree');
  addToCart(id, 1, meta);
  alert('Added to cart');
});

document.addEventListener("DOMContentLoaded", () => {
  ensureWishlistButtons();
  renderWishlistPage();
});

const initCatalogFilters = () => {
  const filterLayout = document.querySelector(".filter-layout");
  if (!filterLayout) return;
  const sidebar = filterLayout.querySelector(".sidebar");
  const grid = filterLayout.querySelector(".grid");
  if (!sidebar || !grid) return;
  if (sidebar.dataset.filtersInit === "true") return;
  sidebar.dataset.filtersInit = "true";

  const searchInput = document.querySelector("[data-search]");
  const countTarget =
    document.querySelector(".section-title > div") ||
    document.querySelector("[data-product-count]");

  const KEYWORDS = [
    "ready to wear",
    "handsfree",
    "saree",
    "blouse",
    "shapewear",
    "baluchari",
    "banarasi",
    "bandhani",
    "embellished",
    "embroidery",
    "foil printed",
    "kanjivaram",
    "lace",
    "paithani",
    "floral printed",
    "printed",
    "geometric",
    "ikkat",
    "sequence",
    "stone work",
    "top dyed",
    "zari",
    "woven",
    "nivi",
    "bengali",
    "gujarati",
    "chanderi",
    "chanderi cotton",
    "chiffon",
    "chinnon",
    "cotton",
    "cotton blend",
    "dola silk",
    "georgette",
    "linen",
    "silk",
    "organza",
    "net",
    "shimmer",
    "khadi",
    "tissue",
    "tussar",
    "satin",
    "crush",
    "mirror work",
    "madhubani",
    "warli",
    "patola"
  ];

  const COLORS = [
    "beige",
    "black",
    "blue",
    "brown",
    "cream",
    "golden",
    "gold",
    "green",
    "grey",
    "gray",
    "khaki",
    "pink",
    "red",
    "maroon",
    "purple",
    "orange",
    "yellow",
    "white",
    "mint",
    "teal",
    "navy",
    "peach",
    "lavender",
    "magenta",
    "wine",
    "coral",
    "pista",
    "mustard",
    "parrot"
  ];

  const normalize = (value) =>
    value
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();

  const cards = Array.from(grid.querySelectorAll(".product-card"));
  if (!cards.length) return;

  cards.forEach((card) => {
    const title = card.querySelector("h4")?.textContent || "";
    const titleLower = normalize(title);
    const tagSet = new Set();
    KEYWORDS.forEach((key) => {
      if (titleLower.includes(key)) tagSet.add(key);
    });
    COLORS.forEach((color) => {
      if (titleLower.includes(color)) tagSet.add(color);
    });

    const priceNode =
      card.querySelector(".price strong") || card.querySelector(".price");
    const priceValue = priceNode
      ? Number(priceNode.textContent.replace(/[^\d]/g, "")) || 0
      : 0;
    const badgeText = card.querySelector(".badge")?.textContent || "";
    const availability = badgeText.toLowerCase().includes("out")
      ? "out of stock"
      : "in stock";

    card.dataset.tags = Array.from(tagSet).join("|");
    card.dataset.price = String(priceValue);
    card.dataset.availability = availability;
  });

  const buildFilterGroup = (titleNode, items) => {
    if (!items.length) return;
    const wrap = document.createElement("div");
    wrap.className = "filter-group";
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill";
      btn.dataset.group = normalize(titleNode.textContent);
      btn.dataset.value = normalize(item);
      btn.textContent = item;
      wrap.appendChild(btn);
    });
    titleNode.insertAdjacentElement("afterend", wrap);
  };

  const hideNode = (node) => {
    node.style.display = "none";
  };

  const headings = Array.from(sidebar.querySelectorAll("h3"));
  headings.forEach((heading) => {
    if (normalize(heading.textContent) === "price") {
      let node = heading.nextElementSibling;
      while (node && node.tagName !== "H3") {
        if (node.tagName === "P") hideNode(node);
        node = node.nextElementSibling;
      }
      return;
    }
    const items = [];
    let node = heading.nextElementSibling;
    while (node && node.tagName !== "H3") {
      if (node.tagName === "HR") {
        node = node.nextElementSibling;
        continue;
      }
      if (node.tagName === "P") {
        const text = node.textContent.replace(/\s+/g, " ").trim();
        if (text) {
          if (text.includes(",")) {
            text
              .split(",")
              .map((part) => part.trim())
              .filter(Boolean)
              .forEach((value) => items.push(value));
          } else {
            items.push(text);
          }
        }
        hideNode(node);
      }
      node = node.nextElementSibling;
    }
    buildFilterGroup(heading, items);
  });

  const quickPills = Array.from(
    filterLayout.querySelectorAll(".pill-row .chip")
  );
  quickPills.forEach((chip) => {
    const text = chip.textContent.replace(/\s+/g, " ").trim();
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill filter-pill-quick";
    btn.dataset.group = "quick";
    btn.dataset.value = normalize(text);
    const match = text.match(/Under\s*₹\s*(\d+)/i);
    if (match) btn.dataset.price = match[1];
    btn.textContent = text;
    chip.replaceWith(btn);
  });

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "filter-clear";
  clearBtn.textContent = "Clear filters";
  sidebar.appendChild(clearBtn);

  const state = {
    groups: new Map(),
    priceMin: null,
    priceMax: null
  };

  const prices = cards.map((card) => Number(card.dataset.price || 0)).filter((p) => !Number.isNaN(p));
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;

  const priceHeading = headings.find(
    (heading) => normalize(heading.textContent) === "price"
  );
  if (priceHeading) {
    const sliderWrap = document.createElement("div");
    sliderWrap.className = "price-slider";
    sliderWrap.innerHTML = `
      <div class="price-slider-track">
        <input type="range" min="${minPrice}" max="${maxPrice}" value="${minPrice}" step="50" data-price-min />
        <input type="range" min="${minPrice}" max="${maxPrice}" value="${maxPrice}" step="50" data-price-max />
      </div>
      <div class="price-values">
        <span data-price-min-label>₹${minPrice}</span>
        <span data-price-max-label>₹${maxPrice}</span>
      </div>
    `;
    priceHeading.insertAdjacentElement("afterend", sliderWrap);
  }

  const applyFilters = () => {
    const query = searchInput ? normalize(searchInput.value) : "";
    let visible = 0;
    cards.forEach((card) => {
      const tags = card.dataset.tags || "";
      const price = Number(card.dataset.price || 0);
      const availability = card.dataset.availability || "in stock";
      let ok = true;

      if (query && !normalize(card.textContent).includes(query)) ok = false;

      if (state.priceMin !== null && price < state.priceMin) ok = false;
      if (state.priceMax !== null && price > state.priceMax) ok = false;

      for (const [group, values] of state.groups.entries()) {
        if (!values.size) continue;
        if (group === "availability") {
          const match = Array.from(values).some(
            (val) => availability === val
          );
          if (!match) ok = false;
          continue;
        }
        const match = Array.from(values).some((val) => tags.includes(val));
        if (!match) ok = false;
      }

      card.style.display = ok ? "" : "none";
      if (ok) visible += 1;
    });

    if (countTarget) countTarget.textContent = `${visible} products`;
    const emptyNote = filterLayout.querySelector(".filter-empty");
    if (emptyNote) emptyNote.style.display = visible ? "none" : "block";
  };

  filterLayout.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-pill");
    if (!btn) return;
    const value = btn.dataset.value || "";
    const group = btn.dataset.group || "";
    const priceValue = btn.dataset.price ? Number(btn.dataset.price) : null;

    if (priceValue) {
      const isActive = btn.classList.contains("active");
      document
        .querySelectorAll(".filter-pill[data-price]")
        .forEach((pill) => pill.classList.remove("active"));
      btn.classList.toggle("active", !isActive);
      state.priceMin = null;
      state.priceMax = isActive ? null : priceValue;
      applyFilters();
      return;
    }

    if (!state.groups.has(group)) {
      state.groups.set(group, new Set());
    }
    const set = state.groups.get(group);
    if (btn.classList.contains("active")) {
      btn.classList.remove("active");
      set.delete(value);
    } else {
      btn.classList.add("active");
      set.add(value);
    }
    applyFilters();
  });

  clearBtn.addEventListener("click", () => {
    state.groups.clear();
    state.priceMin = null;
    state.priceMax = null;
    filterLayout.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.remove("active");
    });
    const minInput = filterLayout.querySelector("[data-price-min]");
    const maxInput = filterLayout.querySelector("[data-price-max]");
    if (minInput) minInput.value = minPrice;
    if (maxInput) maxInput.value = maxPrice;
    const minLabel = filterLayout.querySelector("[data-price-min-label]");
    const maxLabel = filterLayout.querySelector("[data-price-max-label]");
    if (minLabel) minLabel.textContent = `₹${minPrice}`;
    if (maxLabel) maxLabel.textContent = `₹${maxPrice}`;
    applyFilters();
  });

  if (searchInput) searchInput.addEventListener("input", applyFilters);

  const emptyNote = document.createElement("div");
  emptyNote.className = "filter-empty";
  emptyNote.textContent = "No matching sarees found. Try clearing filters.";
  emptyNote.style.display = "none";
  grid.parentElement.appendChild(emptyNote);

  const minInput = filterLayout.querySelector("[data-price-min]");
  const maxInput = filterLayout.querySelector("[data-price-max]");
  const minLabel = filterLayout.querySelector("[data-price-min-label]");
  const maxLabel = filterLayout.querySelector("[data-price-max-label]");

  const syncPrice = () => {
    if (!minInput || !maxInput) return;
    let minVal = Number(minInput.value);
    let maxVal = Number(maxInput.value);
    if (minVal > maxVal) {
      const temp = minVal;
      minVal = maxVal;
      maxVal = temp;
    }
    state.priceMin = minVal;
    state.priceMax = maxVal;
    if (minLabel) minLabel.textContent = `₹${minVal}`;
    if (maxLabel) maxLabel.textContent = `₹${maxVal}`;
    applyFilters();
  };

  if (minInput) minInput.addEventListener("input", syncPrice);
  if (maxInput) maxInput.addEventListener("input", syncPrice);

  applyFilters();
};

document.addEventListener("DOMContentLoaded", () => {
  initCatalogFilters();
  initUPIPanel();
  initCheckoutUI();
  initSettingsForm();
  initAuthForms();
  initSellerDashboard();
  initTrackOrder();
  initCustomerDashboard();
  initBackendStatus();
});

const initOrderConfirmation = () => {
  const target = document.querySelector("[data-order-id]");
  if (!target) return;
  const params = new URLSearchParams(window.location.search);
  const orderId = params.get("orderId");
  if (orderId) target.textContent = orderId;
};

document.addEventListener("DOMContentLoaded", () => {
  initOrderConfirmation();
});


const renderWishlistPage = () => {
  const grid = document.querySelector("[data-wishlist-grid]");
  const empty = document.querySelector("[data-wishlist-empty]");
  const savedGrid = document.querySelector("[data-saved-grid]");
  const sortSelect = document.querySelector("[data-wishlist-sort]");
  const shareBtn = document.querySelector("[data-wishlist-share]");
  if (!grid) return;
  const ids = getWishlist();
  const metaMap = getWishlistMeta();
  if (!ids.length) {
    grid.innerHTML = "";
    if (empty) empty.style.display = "block";
  } else if (empty) {
    empty.style.display = "none";
  }
  let items = ids.map((id) => {
    const product = productById(id);
    if (product) {
      return {
        id,
        name: product.name,
        price: product.price,
        mrp: product.mrp,
        image: product.image,
        rating: product.rating,
        reviews: product.reviews,
        addedAt: metaMap[id]?.addedAt || Date.now(),
        priceDrop: metaMap[id]?.priceDrop || false
      };
    }
    const meta = metaMap[id] || { name: id, price: 0, image: "assets/images/saree-1.svg" };
    return {
      id,
      name: meta.name || id,
      price: meta.price || 0,
      mrp: meta.mrp || 0,
      image: meta.image || "assets/images/saree-1.svg",
      rating: 4.5,
      reviews: 12,
      addedAt: meta.addedAt || Date.now(),
      priceDrop: meta.priceDrop || false
    };
  });

  const sortValue = sortSelect ? sortSelect.value : "new";
  if (sortValue === "price-asc") {
    items = items.sort((a, b) => a.price - b.price);
  } else if (sortValue === "price-desc") {
    items = items.sort((a, b) => b.price - a.price);
  } else {
    items = items.sort((a, b) => b.addedAt - a.addedAt);
  }

  grid.innerHTML = items.length
    ? items
    .map((item) => {
      return `
      <article class="card product-card">
        <div class="product-media">
          <img src="${item.image}" alt="${item.name}" />
          <button class="wishlist-btn active" data-wishlist-remove="${item.id}" aria-label="Remove from wishlist">♥</button>
          ${item.priceDrop ? `<span class="badge">Price drop</span>` : ""}
        </div>
        <div class="card-body">
          <h4>${item.name}</h4>
          <div>${item.rating}★ (${item.reviews})</div>
          <div class="price">
            <strong>${formatCurrency(item.price)}</strong>
            ${item.mrp ? `<del>${formatCurrency(item.mrp)}</del>` : ""}
          </div>
          <div style="margin-top:10px; display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn" data-add-to-cart="${item.id}">Add to Cart</button>
            <button class="btn secondary" data-buy-now="${item.id}">Buy Now</button>
            <button class="btn secondary" data-save-later="${item.id}">Save for later</button>
            <a class="btn secondary" href="product.html?id=${item.id}">View</a>
          </div>
        </div>
      </article>`;
    })
    .join("")
    : "";

  grid.querySelectorAll("[data-wishlist-remove]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const id = btn.getAttribute("data-wishlist-remove");
      toggleWishlist(id, null);
      renderWishlistPage();
    });
  });

  grid.querySelectorAll("[data-save-later]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-save-later");
      const saved = getSavedForLater();
      if (!saved.includes(id)) {
        setSavedForLater([...saved, id]);
      }
      toggleWishlist(id, null);
      renderWishlistPage();
    });
  });

  grid.querySelectorAll("[data-buy-now]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-buy-now");
      const meta = metaMap[id] || findProductMetaFromCard(btn);
      addToCart(id, 1, meta || null);
      window.location.href = "checkout.html";
    });
  });

  if (shareBtn) {
    shareBtn.onclick = shareWishlist;
  }

  if (sortSelect) {
    sortSelect.onchange = renderWishlistPage;
  }

  if (savedGrid) {
    const saved = getSavedForLater();
    const savedItems = saved.map((id) => {
      const product = productById(id);
      if (product) {
        return {
          id,
          name: product.name,
          price: product.price,
          mrp: product.mrp,
          image: product.image
        };
      }
      const meta = metaMap[id] || { name: id, price: 0, image: "assets/images/saree-1.svg" };
      return {
        id,
        name: meta.name || id,
        price: meta.price || 0,
        mrp: meta.mrp || 0,
        image: meta.image || "assets/images/saree-1.svg"
      };
    });
    savedGrid.innerHTML = savedItems
      .map((item) => {
        return `
        <article class="card product-card">
          <div class="product-media">
            <img src="${item.image}" alt="${item.name}" />
          </div>
          <div class="card-body">
            <h4>${item.name}</h4>
            <div class="price">
              <strong>${formatCurrency(item.price)}</strong>
              ${item.mrp ? `<del>${formatCurrency(item.mrp)}</del>` : ""}
            </div>
            <div style="margin-top:10px; display:flex; gap:10px; flex-wrap:wrap;">
              <button class="btn" data-move-to-wishlist="${item.id}">Move to Wishlist</button>
              <button class="btn secondary" data-remove-saved="${item.id}">Remove</button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    savedGrid.querySelectorAll("[data-move-to-wishlist]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-move-to-wishlist");
        const savedList = getSavedForLater().filter((pid) => pid !== id);
        setSavedForLater(savedList);
        const meta = metaMap[id] || findProductMetaFromCard(btn);
        toggleWishlist(id, meta || null);
        renderWishlistPage();
      });
    });
    savedGrid.querySelectorAll("[data-remove-saved]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-remove-saved");
        const savedList = getSavedForLater().filter((pid) => pid !== id);
        setSavedForLater(savedList);
        renderWishlistPage();
      });
    });
  }
};

// Global add-to-cart for static buttons
document.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-add-to-cart')) return;
  const label = button.textContent.trim().toLowerCase();
  if (label !== 'add to cart') return;
  const meta = findProductMetaFromCard(button);
  if (!meta) return;
  const id = slugify(meta.name || 'saree');
  addToCart(id, 1, meta);
  alert('Added to cart');
});

document.addEventListener("DOMContentLoaded", () => {
  ensureWishlistButtons();
  renderWishlistPage();
});
