/* ============ HGTOSERBA — App Logic ============ */
(() => {
  const WA_NUMBER = "6281398055588";
  const SHOPEE_URL = "https://shopee.co.id/hgtoserba";

  /* ---------- Helpers ---------- */
  const rupiah = n => "Rp " + Math.round(n).toLocaleString("id-ID");

  function waLink(product, withText) {
    const name = product ? product.name : "produk HGTOSERBA";
    const msg = withText
      ? `Halo HGTOSERBA, saya mau pesan: *${name}* (Rp ${(product && product.price) || ""}). Apakah masih tersedia?`
      : `Halo HGTOSERBA, saya mau tanya-tanya produk.`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  const placeholder = (catKey) => {
    const c = CATEGORIES[catKey] || { emoji: "🛍️", name: "Produk" };
    return `<div class="ph"><span>${c.emoji}</span><small>${c.name}</small></div>`;
  };

  /* ---------- Render Kategori ---------- */
  function renderCategories() {
    const grid = document.getElementById("categoryGrid");
    const counts = {};
    PRODUCTS.forEach(p => counts[p.category] = (counts[p.category] || 0) + 1);
    grid.innerHTML = Object.entries(CATEGORIES).map(([key, c]) => `
      <button class="cat-card" data-cat="${key}" onclick="document.getElementById('produk').scrollIntoView(); window.__setFilter('${key}')">
        <span class="cat-emoji">${c.emoji}</span>
        <span class="cat-name">${c.name}</span>
        <span class="cat-count">${counts[key] || 0} produk</span>
      </button>`).join("");
  }

  /* ---------- Render Filter ---------- */
  function renderFilters() {
    const bar = document.getElementById("filterBar");
    const chips = [["all", "Semua"]].concat(Object.entries(CATEGORIES).map(([k, c]) => [k, c.name]));
    bar.innerHTML = chips.map(([k, label]) =>
      `<button class="filter-chip${k === "all" ? " active" : ""}" data-filter="${k}">${label}</button>`).join("");
    bar.querySelectorAll(".filter-chip").forEach(ch => ch.addEventListener("click", () => setFilter(ch.dataset.filter)));
  }

  let currentFilter = "all";
  function setFilter(key) {
    currentFilter = key;
    document.querySelectorAll(".filter-chip").forEach(ch =>
      ch.classList.toggle("active", ch.dataset.filter === key));
    renderProducts();
  }
  window.__setFilter = setFilter;

  /* ---------- Render Produk ---------- */
  function productCard(p) {
    const c = CATEGORIES[p.category] || { name: "Produk" };
    const img = p.img
      ? `<img src="${p.img}" alt="${p.name.replace(/"/g, "&quot;")}" loading="lazy" onerror="this.outerHTML='${placeholder(p.category).replace(/'/g, "\\'")}'">`
      : placeholder(p.category);
    return `
    <article class="product-card">
      <div class="product-thumb">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        ${img}
      </div>
      <div class="product-body">
        <span class="product-cat">${c.name}</span>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price-row">
          <span class="price-now">${rupiah(p.price)}</span>
          ${p.was ? `<span class="price-was">${rupiah(p.was)}</span>` : ""}
        </div>
        <div class="product-btns">
          <a class="btn-wa" target="_blank" rel="noopener" href="${waLink(p, true)}">💬 Pesan WA</a>
          <a class="btn-shopee" target="_blank" rel="noopener" href="${p.shopeeLink || SHOPEE_URL}">Beli di Shopee</a>
        </div>
      </div>
    </article>`;
  }

  function renderProducts() {
    const grid = document.getElementById("productGrid");
    const empty = document.getElementById("gridEmpty");
    const list = currentFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === currentFilter);
    grid.innerHTML = list.map(productCard).join("");
    empty.hidden = list.length > 0;
  }

  /* ---------- Modal ---------- */
  function openModal(p) {
    const c = CATEGORIES[p.category] || { name: "Produk" };
    document.getElementById("modalImg").innerHTML = p.img
      ? `<img src="${p.img}" alt="">`
      : `<div class="ph ph-lg">${c.emoji}</div>`;
    document.getElementById("modalCat").textContent = c.name;
    document.getElementById("modalTitle").textContent = p.name;
    document.getElementById("modalPrice").innerHTML =
      `<span class="price-now">${rupiah(p.price)}</span>` +
      (p.was ? `<span class="price-was">${rupiah(p.was)}</span>` : "");
    document.getElementById("modalMeta").innerHTML =
      (p.rating ? `<span>⭐ ${p.rating}</span>` : "") +
      (p.reviews ? `<span>${p.reviews} ulasan</span>` : "") +
      `<span>✓ Tersedia</span>`;
    document.getElementById("modalDesc").textContent = p.desc || "";
    document.getElementById("modalWa").href = waLink(p, true);
    document.getElementById("modalShopee").href = p.shopeeLink || SHOPEE_URL;
    document.getElementById("productModal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    document.getElementById("productModal").hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderCategories();
    renderFilters();
    renderProducts();

    // klik kartu produk → modal (kecuali tombol di dalamnya)
    document.getElementById("productGrid").addEventListener("click", e => {
      const card = e.target.closest(".product-card");
      if (!card) return;
      if (e.target.closest("a")) return;
      const idx = [...document.querySelectorAll(".product-card")].indexOf(card);
      const list = currentFilter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === currentFilter);
      if (list[idx]) openModal(list[idx]);
    });

    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("productModal").addEventListener("click", e => {
      if (e.target.id === "productModal") closeModal();
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

    // mobile nav
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("mainNav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open);
    });
    nav.querySelectorAll(".nav-link").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.classList.remove("open");
    }));

    document.getElementById("year").textContent = new Date().getFullYear();
  });

  /* placeholder CSS di-inject biar tidak perlu file terpisah */
  const st = document.createElement("style");
  st.textContent = `
    .ph{width:100%;height:100%;min-height:220px;display:grid;place-items:center;background:linear-gradient(135deg,var(--emerald-soft),#d8ebe3);color:var(--emerald);flex-direction:column;text-align:center}
    .ph span{font-size:3.4rem}
    .ph small{font-family:var(--font-head);font-weight:700;color:var(--emerald-dark);letter-spacing:.05em;text-transform:uppercase;font-size:.8rem}
    .ph-lg span{font-size:4.6rem}
  `;
  document.head.appendChild(st);
})();
