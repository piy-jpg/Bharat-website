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

const addToCart = (id, qty = 1) => {
  const items = getCart();
  const existing = items.find((item) => item.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    items.push({ id, qty });
  }
  setCart(items);
};

const toggleWishlist = (id) => {
  const items = getWishlist();
  const exists = items.includes(id);
  const updated = exists ? items.filter((pid) => pid !== id) : [...items, id];
  setWishlist(updated);
  return !exists;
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

const productById = (id) => PRODUCTS.find((p) => p.id === id);

const renderProductGrid = (container, list) => {
  if (!container) return;
  container.innerHTML = list
    .map((product) => {
      const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
      return `
      <div class="card fade-in">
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
      const added = toggleWishlist(id);
      btn.textContent = added ? "♥ In Wishlist" : "♡ Wishlist";
    });
  });

  container.querySelectorAll("[data-quick-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openQuickView(btn.getAttribute("data-quick-view"));
    });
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
          <a class="btn secondary" href="https://wa.me/919000000000" target="_blank" rel="noreferrer">WhatsApp Order</a>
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
    const added = toggleWishlist(product.id);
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
      if (!product) return "";
      return `
        <tr>
          <td>${product.name}</td>
          <td>${formatCurrency(product.price)}</td>
          <td>
            <input type="number" min="1" value="${item.qty}" data-qty="${item.id}" style="width:70px" />
          </td>
          <td>${formatCurrency(product.price * item.qty)}</td>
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
    return sum + (product ? product.price * item.qty : 0);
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
    const filtered = PRODUCTS.filter((product) => {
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
    alert("Order placed successfully. We will email your confirmation shortly.");
    setCart([]);
    window.location.href = "order-confirmation.html";
  });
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
  updateCartCount();
  updateWishlistCount();
  renderHero();
  renderCollection();
  renderProductGrid(document.querySelector("[data-home-grid]"), PRODUCTS.slice(0, 4));
  renderProductGrid(document.querySelector("[data-home-grid-2]"), PRODUCTS.slice(4, 8));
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
