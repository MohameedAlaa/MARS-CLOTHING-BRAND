/* ==========================================================================
   MARS — STOREFRONT ENGINE (script.js)
   - Persistent localStorage CartManager + Live Cross-Page Badge + Luxury Toasts
   - Live Client-Side Search, Category Pills & Price Sorting (Men & Women)
   - Dynamic Single Product Detail Hydration (sproduct.html & wsproduct.html)
   - Mobile Editorial Drawer & Contact Form Demo Handler
   ========================================================================== */

(function (global) {
  const FREE_SHIPPING_THRESHOLD = 1500;
  const STANDARD_SHIPPING = 120;

  /* ---- Currency Helper ---- */
  function formatPrice(val) {
    if (global.MARS_CATALOG && global.MARS_CATALOG.formatEGP) {
      return global.MARS_CATALOG.formatEGP(val);
    }
    return (
      'EGP ' +
      Number(val || 0).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  }

  /* ---- Escape HTML ---- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---- Toast Notification Engine ---- */
  function showToast({ eyebrow = 'Added to Bag', title = '', image = '', linkHref = 'cart.html', linkText = 'View Bag →' }) {
    let stack = document.getElementById('mars-toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'mars-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }

    const toast = document.createElement('div');
    toast.className = 'mars-toast';
    toast.innerHTML = `
      ${image ? `<img src="${escapeHtml(image)}" alt="">` : ''}
      <div class="mars-toast-body">
        <div class="mars-toast-eyebrow">${escapeHtml(eyebrow)}</div>
        <div class="mars-toast-title">${escapeHtml(title)}</div>
        ${linkHref ? `<a class="mars-toast-link" href="${escapeHtml(linkHref)}">${escapeHtml(linkText)}</a>` : ''}
      </div>
    `;

    stack.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('is-visible'));

    const remove = () => {
      toast.classList.remove('is-visible');
      setTimeout(() => toast.remove(), 380);
    };

    setTimeout(remove, 3600);
  }

  /* ---- Persistent localStorage Cart Manager ---- */
  const CartManager = {
    key: 'marsCart',
    promoCode: null,

    getItems() {
      try {
        const raw = localStorage.getItem(this.key);
        const parsed = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(parsed)) return [];
        return parsed.map((item) => ({
          id: item.id || item.name,
          name: item.name || 'MARS Garment',
          price: Number(item.price) || 0,
          image: item.image || '',
          size: item.size || 'M',
          category: item.category || 'Archive',
          quantity: Math.max(1, parseInt(item.quantity, 10) || 1)
        }));
      } catch (_err) {
        return [];
      }
    },

    saveItems(items) {
      localStorage.setItem(this.key, JSON.stringify(items));
      this.updateBadge(true);
      if (document.getElementById('cart-items-container')) {
        renderCartPage();
      }
    },

    addItem(product, qty = 1) {
      const items = this.getItems();
      const size = product.size || 'M';
      const id = product.id || product.name;
      const quantity = Math.max(1, parseInt(qty, 10) || 1);

      const existing = items.find((i) => i.id === id && i.size === size);
      if (existing) {
        existing.quantity += quantity;
      } else {
        items.push({
          id,
          name: product.name,
          price: Number(product.price) || 0,
          image: product.image,
          size,
          category: product.category || 'Archive',
          quantity
        });
      }

      this.saveItems(items);
      showToast({
        eyebrow: `Added · Size ${size}`,
        title: product.name,
        image: product.image,
        linkHref: 'cart.html',
        linkText: `View Bag (${this.getCount()}) →`
      });
    },

    updateQuantity(id, size, delta) {
      let items = this.getItems();
      const target = items.find((i) => i.id === id && i.size === size);
      if (!target) return;

      target.quantity += delta;
      if (target.quantity <= 0) {
        items = items.filter((i) => !(i.id === id && i.size === size));
      }
      this.saveItems(items);
    },

    removeItem(id, size) {
      const items = this.getItems().filter((i) => !(i.id === id && i.size === size));
      this.saveItems(items);
    },

    clear() {
      this.promoCode = null;
      this.saveItems([]);
    },

    getCount() {
      return this.getItems().reduce((sum, item) => sum + item.quantity, 0);
    },

    getSubtotal() {
      return this.getItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
    },

    getDiscount() {
      if (this.promoCode === 'MARS10') {
        return this.getSubtotal() * 0.1;
      }
      return 0;
    },

    getShipping() {
      const subtotal = this.getSubtotal();
      if (subtotal === 0) return 0;
      return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
    },

    getTotal() {
      return Math.max(0, this.getSubtotal() - this.getDiscount() + this.getShipping());
    },

    updateBadge(animate = false) {
      const count = this.getCount();
      document.querySelectorAll('.bag-count').forEach((badge) => {
        badge.textContent = String(count);
        badge.classList.toggle('is-empty', count === 0);
        if (animate && count > 0) {
          badge.classList.remove('is-bumped');
          void badge.offsetWidth;
          badge.classList.add('is-bumped');
          setTimeout(() => badge.classList.remove('is-bumped'), 320);
        }
      });
    }
  };

  /* ---- Mobile Drawer Navigation ---- */
  function toggleMenu(forceState) {
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    if (!drawer || !backdrop) return;

    const shouldOpen = typeof forceState === 'boolean' ? forceState : !drawer.classList.contains('open');
    drawer.classList.toggle('open', shouldOpen);
    backdrop.classList.toggle('open', shouldOpen);
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
  }

  /* ---- Render Product Card HTML ---- */
  function createProductCardHTML(product) {
    const url = global.MARS_CATALOG.getProductUrl(product);
    return `
      <article class="pro-card" data-product-id="${escapeHtml(product.id)}" data-product-url="${escapeHtml(url)}">
        <div class="pro-media">
          <div class="pro-badge-row">
            <span class="pro-sku">${escapeHtml(product.sku)}</span>
            <span class="pro-cat-pill">${escapeHtml(product.category)}</span>
          </div>
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
          <button
            type="button"
            class="pro-quick-add"
            data-quick-add="${escapeHtml(product.id)}"
            aria-label="Add ${escapeHtml(product.name)} to bag"
          >
            <span>Quick Add · M</span>
            <span>+</span>
          </button>
        </div>
        <div class="pro-body">
          <div class="pro-meta-line">
            <span>${escapeHtml(product.color)}</span>
            <span>${escapeHtml(product.fit)}</span>
          </div>
          <h3 class="pro-title">${escapeHtml(product.name)}</h3>
          <div class="pro-price-row">
            <span class="pro-price">${formatPrice(product.price)}</span>
            <span class="pro-detail-hint">Inspect →</span>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductGridInteractions(container) {
    if (!container || container.dataset.bound === 'true') return;
    container.dataset.bound = 'true';

    container.addEventListener('click', (e) => {
      const quickBtn = e.target.closest('[data-quick-add]');
      if (quickBtn) {
        e.preventDefault();
        e.stopPropagation();
        const product = global.MARS_CATALOG && global.MARS_CATALOG.getById(quickBtn.dataset.quickAdd);
        if (product) {
          CartManager.addItem(product, 1);
        }
        return;
      }

      const card = e.target.closest('.pro-card');
      if (card && card.dataset.productUrl) {
        window.location.href = card.dataset.productUrl;
      }
    });
  }

  /* ---- Home Featured Grid ---- */
  function initHomeFeaturedGrid() {
    const container = document.getElementById('featured-products-grid');
    if (!container || !global.MARS_CATALOG) return;

    const featured = global.MARS_CATALOG.getFeatured();
    container.innerHTML = featured.map(createProductCardHTML).join('');
    bindProductGridInteractions(container);
  }

  /* ---- Live Search, Category Filter Pills & Price Sorting (Men & Women) ---- */
  function initCollectionCatalog() {
    const grid = document.getElementById('collection-products-grid');
    if (!grid || !global.MARS_CATALOG) return;

    const gender = grid.dataset.gender || 'men';
    const allItems = global.MARS_CATALOG.getByGender(gender);
    const categories = ['All', ...global.MARS_CATALOG.getCategories(gender)];

    const searchInput = document.getElementById('catalog-search');
    const clearBtn = document.getElementById('catalog-search-clear');
    const pillsWrap = document.getElementById('catalog-filter-pills');
    const sortSelect = document.getElementById('catalog-sort');
    const resultsCount = document.getElementById('catalog-results-count');

    const state = {
      query: '',
      category: 'All',
      sort: 'featured'
    };

    // Build category pills with accurate counts
    if (pillsWrap) {
      pillsWrap.innerHTML = categories
        .map((cat) => {
          const count =
            cat === 'All' ? allItems.length : allItems.filter((p) => p.category === cat).length;
          const activeClass = cat === 'All' ? ' active' : '';
          return `
            <button type="button" class="filter-pill${activeClass}" data-category="${escapeHtml(cat)}">
              <span>${escapeHtml(cat)}</span>
              <span class="pill-count">${count}</span>
            </button>
          `;
        })
        .join('');

      pillsWrap.addEventListener('click', (e) => {
        const pill = e.target.closest('.filter-pill');
        if (!pill) return;
        state.category = pill.dataset.category || 'All';
        pillsWrap.querySelectorAll('.filter-pill').forEach((btn) => {
          btn.classList.toggle('active', btn === pill);
        });
        applyFilters(true);
      });
    }

    function applyFilters(animate = false) {
      const q = state.query.trim().toLowerCase();

      let filtered = allItems.filter((item) => {
        const matchesCat = state.category === 'All' || item.category === state.category;
        if (!matchesCat) return false;
        if (!q) return true;
        const haystack = `${item.name} ${item.category} ${item.color} ${item.fit} ${item.sku} ${item.fabric}`.toLowerCase();
        return haystack.includes(q);
      });

      if (state.sort === 'price-asc') {
        filtered = [...filtered].sort((a, b) => a.price - b.price);
      } else if (state.sort === 'price-desc') {
        filtered = [...filtered].sort((a, b) => b.price - a.price);
      } else if (state.sort === 'name-asc') {
        filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      }

      if (resultsCount) {
        resultsCount.textContent = `Showing ${filtered.length} of ${allItems.length} pieces`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="catalog-empty-state">
            <h3>No matching silhouettes</h3>
            <p>Adjust your search term or clear active category filters to inspect the full ${escapeHtml(gender)}'s archive.</p>
            <button type="button" class="btn btn-ghost" id="reset-catalog-filters">Reset Archive Filters</button>
          </div>
        `;
        const resetBtn = document.getElementById('reset-catalog-filters');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            state.query = '';
            state.category = 'All';
            state.sort = 'featured';
            if (searchInput) searchInput.value = '';
            if (clearBtn) clearBtn.classList.remove('visible');
            if (sortSelect) sortSelect.value = 'featured';
            if (pillsWrap) {
              pillsWrap.querySelectorAll('.filter-pill').forEach((btn) => {
                btn.classList.toggle('active', btn.dataset.category === 'All');
              });
            }
            applyFilters(true);
          });
        }
        return;
      }

      grid.innerHTML = filtered.map(createProductCardHTML).join('');
      if (animate && global.MarsMotion && global.MarsMotion.animateGridRefresh) {
        global.MarsMotion.animateGridRefresh(grid);
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.query = searchInput.value;
        if (clearBtn) {
          clearBtn.classList.toggle('visible', state.query.length > 0);
        }
        applyFilters(true);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.query = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        clearBtn.classList.remove('visible');
        applyFilters(true);
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        state.sort = sortSelect.value;
        applyFilters(true);
      });
    }

    bindProductGridInteractions(grid);
    applyFilters(false);
  }

  /* ---- Dynamic Single Product Detail Hydration (sproduct.html & wsproduct.html) ---- */
  function initProductDetailPage() {
    const root = document.getElementById('pdp-root');
    if (!root || !global.MARS_CATALOG) return;

    const defaultId = root.dataset.defaultId || 'm-01';
    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get('id') || defaultId;
    const product = global.MARS_CATALOG.getById(requestedId) || global.MARS_CATALOG.getById(defaultId);
    if (!product) return;

    document.title = `${product.name} — MARS`;

    const mainImg = document.getElementById('MainImg');
    const thumbsWrap = document.getElementById('pdp-thumbs');
    const crumbDept = document.getElementById('pdp-crumb-dept');
    const crumbName = document.getElementById('pdp-crumb-name');
    const skuEl = document.getElementById('pdp-sku');
    const catEl = document.getElementById('pdp-category');
    const titleEl = document.getElementById('pdp-title');
    const priceEl = document.getElementById('pdp-price');
    const descEl = document.getElementById('pdp-desc');
    const fabricEl = document.getElementById('pdp-fabric');
    const fitEl = document.getElementById('pdp-fit');
    const colorEl = document.getElementById('pdp-color');

    if (crumbDept) {
      crumbDept.textContent = product.gender === 'women' ? 'Women' : 'Men';
      crumbDept.href = product.gender === 'women' ? 'women.html' : 'men.html';
    }
    if (crumbName) crumbName.textContent = product.name;
    if (skuEl) skuEl.textContent = product.sku;
    if (catEl) catEl.textContent = product.category;
    if (titleEl) titleEl.textContent = product.name;
    if (priceEl) priceEl.textContent = formatPrice(product.price);
    if (descEl) descEl.textContent = product.description;
    if (fabricEl) fabricEl.textContent = product.fabric;
    if (fitEl) fitEl.textContent = product.fit;
    if (colorEl) colorEl.textContent = product.color;

    const images = product.gallery && product.gallery.length ? product.gallery : [product.image];
    if (mainImg) {
      mainImg.src = images[0];
      mainImg.alt = product.name;
    }

    if (thumbsWrap) {
      if (images.length > 1) {
        thumbsWrap.style.display = 'grid';
        thumbsWrap.innerHTML = images
          .map(
            (src, i) => `
              <button type="button" class="pdp-thumb${i === 0 ? ' active' : ''}" data-thumb-src="${escapeHtml(src)}" aria-label="View angle ${i + 1}">
                <img src="${escapeHtml(src)}" alt="${escapeHtml(product.name)} angle ${i + 1}">
              </button>
            `
          )
          .join('');

        thumbsWrap.addEventListener('click', (e) => {
          const btn = e.target.closest('.pdp-thumb');
          if (!btn || !mainImg) return;
          mainImg.src = btn.dataset.thumbSrc;
          thumbsWrap.querySelectorAll('.pdp-thumb').forEach((t) => t.classList.toggle('active', t === btn));
        });
      } else {
        thumbsWrap.style.display = 'none';
      }
    }

    // Size picker
    let selectedSize = 'M';
    const sizePicker = document.getElementById('size-picker');
    if (sizePicker) {
      sizePicker.addEventListener('click', (e) => {
        const btn = e.target.closest('.size-opt');
        if (!btn) return;
        selectedSize = btn.dataset.size || 'M';
        sizePicker.querySelectorAll('.size-opt').forEach((s) => s.classList.toggle('active', s === btn));
      });
    }

    // Quantity stepper
    const qtyInput = document.getElementById('quantity-input');
    const decBtn = document.getElementById('qty-dec');
    const incBtn = document.getElementById('qty-inc');
    if (decBtn && qtyInput) {
      decBtn.addEventListener('click', () => {
        qtyInput.value = String(Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1));
      });
    }
    if (incBtn && qtyInput) {
      incBtn.addEventListener('click', () => {
        qtyInput.value = String(Math.min(10, (parseInt(qtyInput.value, 10) || 1) + 1));
      });
    }

    // Add to bag CTA
    const addBtn = document.getElementById('pdp-add-to-bag');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const qty = qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;
        CartManager.addItem(
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            size: selectedSize
          },
          qty
        );
      });
    }

    // Related pieces from same collection
    const relatedGrid = document.getElementById('pdp-related-grid');
    if (relatedGrid) {
      const related = global.MARS_CATALOG.getByGender(product.gender)
        .filter((p) => p.id !== product.id)
        .slice(0, 4);
      relatedGrid.innerHTML = related.map(createProductCardHTML).join('');
      bindProductGridInteractions(relatedGrid);
    }
  }

  /* ---- Render Full Cart Page (cart.html) ---- */
  function renderCartPage() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    const items = CartManager.getItems();
    const subtotalEl = document.getElementById('cart-subtotal');
    const shippingEl = document.getElementById('cart-shipping');
    const discountRow = document.getElementById('cart-discount-row');
    const discountEl = document.getElementById('cart-discount');
    const totalEl = document.getElementById('cart-total');
    const meterText = document.getElementById('shipping-meter-text');
    const meterFill = document.getElementById('shipping-bar-fill');

    if (items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty-panel">
          <h3>Your archive bag is empty.</h3>
          <p>Explore the Men's and Women's AW26 Red Horizon silhouettes to begin curating your order.</p>
          <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
            <a href="men.html" class="btn btn-primary">Explore Men</a>
            <a href="women.html" class="btn btn-ghost">Explore Women</a>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = items
        .map(
          (item) => `
            <div class="cart-item-row" data-id="${escapeHtml(item.id)}" data-size="${escapeHtml(item.size)}">
              <div class="cart-item-product">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
                <div class="cart-item-meta">
                  <h4>${escapeHtml(item.name)}</h4>
                  <span>${escapeHtml(item.category)} · Size ${escapeHtml(item.size)}</span>
                </div>
              </div>
              <div class="cart-cell-price">${formatPrice(item.price)}</div>
              <div>
                <div class="cart-qty-control">
                  <button type="button" data-cart-action="dec" aria-label="Decrease quantity">−</button>
                  <span>${item.quantity}</span>
                  <button type="button" data-cart-action="inc" aria-label="Increase quantity">+</button>
                </div>
              </div>
              <div class="cart-cell-subtotal">${formatPrice(item.price * item.quantity)}</div>
              <div>
                <button type="button" class="cart-remove-btn" data-cart-action="remove" aria-label="Remove item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>
              </div>
            </div>
          `
        )
        .join('');
    }

    const subtotal = CartManager.getSubtotal();
    const discount = CartManager.getDiscount();
    const shipping = CartManager.getShipping();
    const total = CartManager.getTotal();

    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (shippingEl) {
      shippingEl.textContent = subtotal === 0 ? '—' : shipping === 0 ? 'Complimentary' : formatPrice(shipping);
      shippingEl.style.color = shipping === 0 && subtotal > 0 ? 'var(--status-ok)' : '';
    }
    if (discountRow && discountEl) {
      discountRow.style.display = discount > 0 ? 'flex' : 'none';
      discountEl.textContent = '− ' + formatPrice(discount);
    }
    if (totalEl) totalEl.textContent = formatPrice(total);

    if (meterText && meterFill) {
      if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        meterText.innerHTML = '<strong>Complimentary courier shipping</strong> unlocked on your order.';
        meterFill.style.width = '100%';
      } else if (subtotal === 0) {
        meterText.innerHTML = `Complimentary express shipping on orders over <strong>${formatPrice(FREE_SHIPPING_THRESHOLD)}</strong>.`;
        meterFill.style.width = '0%';
      } else {
        const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
        const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
        meterText.innerHTML = `Add <strong>${formatPrice(remaining)}</strong> more for complimentary courier shipping.`;
        meterFill.style.width = `${pct}%`;
      }
    }
  }

  function initCartPageControls() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    container.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cart-action]');
      if (!btn) return;
      const row = btn.closest('.cart-item-row');
      if (!row) return;
      const id = row.dataset.id;
      const size = row.dataset.size;
      const action = btn.dataset.cartAction;

      if (action === 'inc') CartManager.updateQuantity(id, size, 1);
      if (action === 'dec') CartManager.updateQuantity(id, size, -1);
      if (action === 'remove') CartManager.removeItem(id, size);
    });

    const promoBtn = document.getElementById('apply-promo-btn');
    const promoInput = document.getElementById('promo-code-input');
    const promoFeedback = document.getElementById('promo-feedback');
    if (promoBtn && promoInput) {
      promoBtn.addEventListener('click', () => {
        const code = promoInput.value.trim().toUpperCase();
        if (code === 'MARS10') {
          CartManager.promoCode = 'MARS10';
          if (promoFeedback) {
            promoFeedback.textContent = 'Code MARS10 applied — 10% archive privilege.';
            promoFeedback.style.color = 'var(--status-ok)';
          }
          renderCartPage();
        } else {
          CartManager.promoCode = null;
          if (promoFeedback) {
            promoFeedback.textContent = 'Try demo code MARS10 for 10% off your bag.';
            promoFeedback.style.color = 'var(--accent-bronze)';
          }
          renderCartPage();
        }
      });
    }

    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutBanner = document.getElementById('demo-checkout-banner');
    const checkoutSummaryText = document.getElementById('demo-checkout-summary');
    if (checkoutBtn && checkoutBanner) {
      checkoutBtn.addEventListener('click', () => {
        const items = CartManager.getItems();
        if (items.length === 0) {
          showToast({
            eyebrow: 'Bag Empty',
            title: 'Add a garment before simulating checkout.',
            linkHref: 'men.html',
            linkText: 'Browse Archive →'
          });
          return;
        }
        const ref = 'MRS-' + Math.floor(100000 + Math.random() * 900000);
        if (checkoutSummaryText) {
          checkoutSummaryText.textContent = `Demo reference ${ref} prepared for ${CartManager.getCount()} item(s) totaling ${formatPrice(CartManager.getTotal())}. No real payment is processed in this static showcase.`;
        }
        checkoutBanner.classList.add('visible');
      });
    }

    renderCartPage();
  }

  /* ---- Contact Form Demo Submission ---- */
  function initContactForm() {
    const form = document.getElementById('atelier-contact-form');
    const statusBox = document.getElementById('contact-form-status');
    if (!form || !statusBox) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('c-name')?.value || '').trim();
      const email = (document.getElementById('c-email')?.value || '').trim();
      if (!name || !email) return;

      statusBox.textContent = `Thank you, ${name}. Your inquiry for ${email} has been validated client-side (front-end showcase — no message was transmitted to a server).`;
      statusBox.classList.add('visible');
      form.reset();
    });
  }

  /* ---- Global Init ---- */
  document.addEventListener('DOMContentLoaded', () => {
    CartManager.updateBadge(false);
    initHomeFeaturedGrid();
    initCollectionCatalog();
    initProductDetailPage();
    initCartPageControls();
    initContactForm();

    const backdrop = document.getElementById('mobile-drawer-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', () => toggleMenu(false));
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') toggleMenu(false);
    });

    window.addEventListener('storage', (e) => {
      if (e.key === CartManager.key) {
        CartManager.updateBadge(false);
        if (document.getElementById('cart-items-container')) {
          renderCartPage();
        }
      }
    });
  });

  global.CartManager = CartManager;
  global.toggleMenu = toggleMenu;
  global.showMarsToast = showToast;
})(window);
