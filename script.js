/* ============================================================
   VIDE INDUSTRIES — APLIKASI
   Vanilla JavaScript. Tanpa framework, tanpa build step.
   ============================================================ */

(function () {
  "use strict";

  var C = window.VIDE_CONFIG;
  if (!C) {
    console.error("config.js belum dimuat.");
    return;
  }

  document.documentElement.classList.add("js");

  var UI = C.ui;
  var CART_KEY = "vide-industries:cart:v1";
  var NOTE_KEY = "vide-industries:note:v1";
  var OVERLAY_DELAY = 400;
  var MAX_QTY = 99;

  /* ---------- Utilitas ---------- */

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function fill(template, vars) {
    return String(template == null ? "" : template).replace(/\{(\w+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match;
    });
  }

  function icon(name, className) {
    return (
      '<svg class="' + esc(className || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<use href="#icon-' + esc(name) + '"></use></svg>'
    );
  }

  function normalize(value) {
    return String(value == null ? "" : value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* Penyimpanan dapat diblokir (mode privat, file://); keranjang
         tetap berfungsi untuk sesi berjalan. */
    }
  }

  function safeRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      /* abaikan */
    }
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function scrollToElement(element) {
    if (!element) return;
    var behavior = prefersReducedMotion() ? "auto" : "smooth";
    if (typeof element.scrollIntoView === "function") {
      try {
        element.scrollIntoView({ behavior: behavior, block: "start" });
      } catch (error) {
        element.scrollIntoView();
      }
      return;
    }
    window.scrollTo(0, (window.pageYOffset || 0) + (element.getBoundingClientRect().top || 0));
  }

  /* ---------- Data produk ---------- */

  function parsePrice(value) {
    if (value === null || value === undefined) return null;
    if (typeof value === "string" && !value.trim()) return null;
    var number = Number(value);
    return Number.isFinite(number) && number > 0 ? number : null;
  }

  function parseStock(value) {
    if (value === null || value === undefined) return null;
    if (typeof value === "string" && !value.trim()) return null;
    var number = Math.floor(Number(value));
    return Number.isFinite(number) && number >= 0 ? number : null;
  }

  var PRODUCTS = (Array.isArray(window.VIDE_PRODUCTS) ? window.VIDE_PRODUCTS : [])
    .filter(function (product) {
      return product && typeof product.id === "string" && typeof product.name === "string";
    })
    .map(function (product) {
      var sizes = Array.isArray(product.sizes)
        ? product.sizes.map(String).map(function (size) { return size.trim(); }).filter(Boolean)
        : [];
      var images = Array.isArray(product.images)
        ? product.images.filter(function (image) { return typeof image === "string" && image; })
        : [];
      return {
        id: product.id,
        name: product.name,
        category: product.category ? String(product.category) : "",
        price: parsePrice(product.price),
        sizes: Array.from(new Set(sizes)),
        images: images.length ? images : ["./images/placeholder.jpg"],
        description: product.description ? String(product.description) : "",
        stock: parseStock(product.stock)
      };
    });

  function findProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i += 1) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  var priceFormatter;
  try {
    priceFormatter = new Intl.NumberFormat(C.site.locale || "id-ID", {
      style: "currency",
      currency: C.site.currency || "IDR",
      maximumFractionDigits: 0,
      minimumFractionDigits: 0
    });
  } catch (error) {
    priceFormatter = null;
  }

  function formatPrice(value) {
    if (value === null || value === undefined) return null;
    var number = Number(value);
    if (!Number.isFinite(number) || number <= 0) return null;
    if (priceFormatter) return priceFormatter.format(number);
    return "Rp " + number.toLocaleString(C.site.locale || "id-ID");
  }

  function priceText(product) {
    return formatPrice(product.price) || UI.askPrice;
  }

  function stockText(product) {
    if (product.stock === null) return UI.stockAsk;
    if (product.stock === 0) return UI.stockOut;
    if (product.stock <= 5) return fill(UI.stockRemaining, { count: product.stock });
    return UI.stockAvailable;
  }

  function isSoldOut(product) {
    return product.stock === 0;
  }

  function maxQtyFor(product) {
    if (product.stock === null) return MAX_QTY;
    if (product.stock === 0) return 0;
    return Math.min(product.stock, MAX_QTY);
  }

  function productImageAlt(product) {
    return fill(UI.productImageAlt, { name: product.name, category: product.category || "-" });
  }

  /* ---------- WhatsApp ---------- */

  function whatsappUrl(message) {
    var digits = String(C.contact.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
  }

  function openWhatsApp(message) {
    var anchor = document.createElement("a");
    anchor.href = whatsappUrl(message);
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.setAttribute("aria-hidden", "true");
    anchor.tabIndex = -1;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }

  function generalWhatsAppUrl() {
    return whatsappUrl(C.messages.general);
  }

  /* ---------- Kontak ---------- */

  function instagramValue() {
    var instagram = C.contact.instagram || {};
    var handle = instagram.handle ? String(instagram.handle).trim() : "";
    if (instagram.url) {
      var label = handle ? (handle.charAt(0) === "@" ? handle : "@" + handle) : C.contactSection.labels.instagram;
      return '<a class="inline-link" href="' + esc(instagram.url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + "</a>";
    }
    if (handle) {
      return esc(handle.charAt(0) === "@" ? handle : "@" + handle);
    }
    return '<span class="is-placeholder">' + esc(C.contactSection.placeholders.instagram) + "</span>";
  }

  function contactValue(key) {
    var contact = C.contact;
    if (key === "whatsapp") {
      return (
        '<a class="inline-link" href="' + esc(generalWhatsAppUrl()) + '" target="_blank" rel="noopener noreferrer">' +
        esc(contact.whatsappDisplay || contact.whatsapp) + "</a>"
      );
    }
    if (key === "instagram") return instagramValue();
    if (key === "email") {
      if (contact.email) {
        return '<a class="inline-link" href="mailto:' + esc(contact.email) + '">' + esc(contact.email) + "</a>";
      }
      return '<span class="is-placeholder">' + esc(C.contactSection.placeholders.email) + "</span>";
    }
    if (key === "address") {
      return contact.address
        ? '<span class="contact-item__multiline">' + esc(contact.address) + "</span>"
        : '<span class="is-placeholder">' + esc(C.contactSection.placeholders.address) + "</span>";
    }
    if (key === "hours") {
      if (Array.isArray(contact.hours) && contact.hours.length) {
        return (
          '<span class="contact-hours">' +
          contact.hours
            .map(function (entry) {
              return (
                '<span class="contact-hours__row"><span>' + esc(entry.days || "") + "</span><span>" +
                esc(entry.time || "") + "</span></span>"
              );
            })
            .join("") +
          "</span>"
        );
      }
      return '<span class="is-placeholder">' + esc(C.contactSection.placeholders.hours) + "</span>";
    }
    return "";
  }

  function contactRowsHTML(keys) {
    var icons = {
      address: "pin",
      hours: "clock",
      instagram: "instagram",
      email: "mail",
      whatsapp: "whatsapp"
    };
    return (
      '<ul class="contact-list">' +
      keys
        .map(function (key) {
          return (
            '<li class="contact-item">' +
            '<span class="contact-item__icon" aria-hidden="true">' + icon(icons[key]) + "</span>" +
            '<div class="contact-item__text">' +
            '<span class="contact-item__label">' + esc(C.contactSection.labels[key]) + "</span>" +
            '<span class="contact-item__value">' + contactValue(key) + "</span>" +
            "</div></li>"
          );
        })
        .join("") +
      "</ul>"
    );
  }

  function mapHTML() {
    var mapsUrl = C.contact.mapsUrl;
    var embedUrl = C.contact.mapsEmbedUrl;
    var inner;

    if (embedUrl) {
      inner =
        '<iframe class="map__frame" src="' + esc(embedUrl) + '" title="' +
        esc(C.contactSection.map.embedTitle) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
    } else {
      inner =
        '<div class="map__placeholder">' +
        '<span class="map__grid" aria-hidden="true"></span>' +
        '<span class="map__pin" aria-hidden="true">' + icon("pin") + "</span>" +
        '<p class="map__placeholder-title">' + esc(C.contactSection.map.placeholderTitle) + "</p>" +
        '<p class="map__placeholder-text">' + esc(C.contactSection.map.placeholderText) + "</p>" +
        "</div>";
    }

    var link = mapsUrl
      ? '<a class="map__link" href="' + esc(mapsUrl) + '" target="_blank" rel="noopener noreferrer">' +
        esc(C.contactSection.map.openLabel) + icon("arrow") + "</a>"
      : '<span class="map__link is-disabled">' + esc(C.contactSection.placeholders.maps) + "</span>";

    return (
      '<div class="map-card">' +
      '<div class="map-card__head"><span class="map-card__title">' + esc(C.contactSection.map.title) + "</span>" +
      '<span class="map-card__ornament" aria-hidden="true">' + icon("ornament") + "</span></div>" +
      inner +
      '<div class="map-card__foot">' + link + "</div>" +
      "</div>"
    );
  }

  /* ---------- SEO / chrome ---------- */

  function renderChrome() {
    $("#skip-link").textContent = UI.skip;
    $("#announcement").innerHTML =
      '<span class="announcement__mark" aria-hidden="true">' + icon("ornament") + "</span>" +
      "<span>" + esc(C.brand.announcement) + "</span>" +
      '<span class="announcement__mark" aria-hidden="true">' + icon("ornament") + "</span>";

    var brandLink = $("#brand-link");
    brandLink.setAttribute("aria-label", C.brand.name);
    $("#brand-mark").textContent = C.brand.monogram || "V";
    $("#brand-text").textContent = C.brand.name;

    var navLinks = C.nav
      .map(function (item) {
        return '<a class="desktop-nav__link" href="' + esc(item.href) + '" data-nav-link>' + esc(item.label) + "</a>";
      })
      .join("");
    $("#desktop-nav").innerHTML = navLinks;
    $("#desktop-nav").setAttribute("aria-label", UI.navLabel);

    $("#mobile-nav").innerHTML = C.nav
      .map(function (item) {
        return '<a class="mobile-nav__link" href="' + esc(item.href) + '" data-nav-link>' +
          "<span>" + esc(item.label) + "</span>" + icon("arrow") + "</a>";
      })
      .join("");
    $("#mobile-nav").setAttribute("aria-label", UI.mobileNavLabel);

    $("#mobile-menu-meta").innerHTML =
      '<p class="mobile-menu__tagline">' + esc(C.brand.description) + "</p>" +
      '<div class="mobile-menu__contact">' +
      '<a class="button button--primary button--full" href="' + esc(generalWhatsAppUrl()) +
      '" target="_blank" rel="noopener noreferrer">' + icon("whatsapp") + esc(UI.contactWhatsapp) + "</a>" +
      '<p class="mobile-menu__phone">' + esc(C.contact.whatsappDisplay) + "</p>" +
      '<div class="mobile-menu__social">' +
      (C.contact.instagram.url
        ? '<a class="inline-link" href="' + esc(C.contact.instagram.url) + '" target="_blank" rel="noopener noreferrer">' +
          icon("instagram") + esc(C.contact.instagram.handle || C.contactSection.labels.instagram) + "</a>"
        : "") +
      "</div></div>";

    var cartTrigger = $("#cart-trigger");
    cartTrigger.setAttribute("aria-label", UI.cartOpen);
    cartTrigger.setAttribute("title", UI.cartOpen);

    var menuToggle = $("#menu-toggle");
    menuToggle.setAttribute("aria-label", UI.menuOpen);
    menuToggle.setAttribute("title", UI.menuOpen);

    $("#cart-close").setAttribute("aria-label", UI.closeCart);
    $("#product-close").setAttribute("aria-label", UI.closeModal);
    $("#cart-scrim").setAttribute("aria-hidden", "true");
    $("#product-scrim").setAttribute("aria-hidden", "true");

    $("#cart-eyebrow").textContent = C.cart.eyebrow;
    $("#cart-title").textContent = C.cart.title;

    var floatingWa = $("#floating-wa");
    floatingWa.href = generalWhatsAppUrl();
    floatingWa.setAttribute("aria-label", UI.whatsappFloat);
    floatingWa.setAttribute("title", UI.whatsappFloat);

    var backToTop = $("#back-to-top");
    backToTop.setAttribute("aria-label", UI.backToTop);
    backToTop.setAttribute("title", UI.backToTop);
  }

  function sectionHead(eyebrow, title, description, id, extraClass) {
    return (
      '<header class="section-head ' + esc(extraClass || "") + '" data-reveal>' +
      '<p class="eyebrow"><span class="eyebrow__line" aria-hidden="true"></span>' + esc(eyebrow) + "</p>" +
      '<h2 class="section-title" id="' + esc(id) + '">' + esc(title) + "</h2>" +
      (description ? '<p class="section-lead">' + esc(description) + "</p>" : "") +
      "</header>"
    );
  }

  /* ---------- Hero / tentang ---------- */

  function renderHero() {
    $("#hero-content").innerHTML =
      '<div class="hero__grid">' +
      '<div class="hero__copy">' +
      '<p class="eyebrow hero__eyebrow"><span class="eyebrow__line" aria-hidden="true"></span>' + esc(C.hero.eyebrow) + "</p>" +
      '<h1 class="hero__title" id="hero-title">' +
      '<span class="hero__title-line">' + esc(C.hero.titleLead) + "</span>" +
      '<em class="hero__title-accent">' + esc(C.hero.titleAccent) + "</em>" +
      "</h1>" +
      '<p class="hero__lead">' + esc(C.hero.lead) + "</p>" +
      '<div class="hero__actions">' +
      '<a class="button button--primary" href="' + esc(C.hero.primaryCta.href) + '">' +
      esc(C.hero.primaryCta.label) + icon("arrow") + "</a>" +
      '<a class="button button--quiet" href="' + esc(C.hero.secondaryCta.href) + '">' +
      esc(C.hero.secondaryCta.label) + "</a>" +
      "</div>" +
      '<p class="hero__signature"><span class="hero__signature-line" aria-hidden="true"></span>' +
      esc(C.brand.tagline) + "</p>" +
      "</div>" +
      '<figure class="hero__figure">' +
      '<span class="hero__frame" aria-hidden="true"></span>' +
      '<div class="hero__media">' +
      '<img src="' + esc(C.hero.image) + '" alt="' + esc(C.hero.imageAlt) +
      '" width="1200" height="1500" fetchpriority="high" decoding="async">' +
      '<span class="hero__media-shade" aria-hidden="true"></span>' +
      "</div>" +
      '<figcaption class="hero__caption"><span>' + esc(C.hero.caption) + "</span>" +
      '<span class="hero__caption-mark" aria-hidden="true">' + icon("ornament") + "</span></figcaption>" +
      "</figure>" +
      "</div>" +
      '<a class="hero__scroll" href="#tentang">' +
      '<span class="hero__scroll-label">' + esc(C.hero.scrollHint) + "</span>" +
      '<span class="hero__scroll-line" aria-hidden="true"></span></a>';
  }

  function renderAbout() {
    var paragraphs = C.about.paragraphs
      .map(function (text) { return "<p>" + esc(text) + "</p>"; })
      .join("");

    var pillars = C.about.pillars
      .map(function (pillar) {
        return (
          '<li class="pillar" data-reveal>' +
          '<span class="pillar__numeral" aria-hidden="true">' + esc(pillar.numeral) + "</span>" +
          '<h3 class="pillar__title">' + esc(pillar.title) + "</h3>" +
          '<p class="pillar__text">' + esc(pillar.text) + "</p>" +
          "</li>"
        );
      })
      .join("");

    $("#about-content").innerHTML =
      sectionHead(C.about.eyebrow, C.about.title, "", "about-title", "section-head--wide") +
      '<div class="about__grid">' +
      '<figure class="about__figure" data-reveal>' +
      '<div class="about__media"><img src="' + esc(C.about.image) + '" alt="' + esc(C.about.imageAlt) +
      '" width="1000" height="1250" loading="lazy" decoding="async"></div>' +
      '<span class="about__frame" aria-hidden="true"></span>' +
      '<figcaption class="about__caption">' + esc(C.brand.name) + "</figcaption>" +
      "</figure>" +
      '<div class="about__copy" data-reveal>' +
      '<p class="about__kicker">' + esc(C.brand.tagline) + "</p>" +
      paragraphs +
      '<blockquote class="about__quote">' + esc(C.about.quote) + "</blockquote>" +
      "</div></div>" +
      '<ul class="pillars">' + pillars + "</ul>";
  }

  /* ---------- Katalog ---------- */

  var catalogRendered = false;

  function renderCatalogShell() {
    var categories = Array.from(
      new Set(
        PRODUCTS.map(function (product) { return product.category; }).filter(Boolean)
      )
    );

    $("#catalog-content").innerHTML =
      sectionHead(C.catalog.eyebrow, C.catalog.title, C.catalog.description, "catalog-title") +
      '<div class="catalog__toolbar" data-reveal>' +
      '<div class="search-field">' +
      '<label class="search-field__label" for="product-search">' + esc(C.catalog.searchLabel) + "</label>" +
      '<span class="search-field__icon" aria-hidden="true">' + icon("search") + "</span>" +
      '<input class="search-field__input" id="product-search" type="search" autocomplete="off" ' +
      'placeholder="' + esc(C.catalog.searchPlaceholder) + '" aria-controls="product-grid">' +
      "</div>" +
      '<div class="filters" id="category-filters" role="group" aria-label="' + esc(C.catalog.filterLabel) + '">' +
      '<button class="filter" type="button" data-category="all" aria-pressed="true">' +
      esc(C.catalog.allCategories) + "</button>" +
      categories
        .map(function (category) {
          return '<button class="filter" type="button" data-category="' + esc(category) + '" aria-pressed="false">' +
            esc(category) + "</button>";
        })
        .join("") +
      "</div></div>" +
      '<p class="catalog__status" id="catalog-status" aria-live="polite"></p>' +
      '<div class="product-grid" id="product-grid"></div>' +
      '<div class="empty-state" id="catalog-empty" hidden>' +
      '<span class="empty-state__ornament" aria-hidden="true">' + icon("ornament") + "</span>" +
      '<h3 class="empty-state__title">' + esc(C.catalog.emptyTitle) + "</h3>" +
      '<p class="empty-state__text">' + esc(C.catalog.emptyText) + "</p>" +
      '<button class="button button--outline" type="button" id="catalog-reset">' +
      esc(C.catalog.emptyAction) + "</button></div>";
  }

  function productCardHTML(product) {
    var originalIndex = PRODUCTS.indexOf(product) + 1;
    var badge = "";

    if (product.stock !== null) {
      var badgeClass = product.stock === 0 ? " is-out" : product.stock <= 5 ? " is-low" : "";
      badge = '<span class="product-card__badge' + badgeClass + '">' + esc(stockText(product)) + "</span>";
    }

    return (
      '<article class="product-card" data-reveal>' +
      '<div class="product-card__media">' +
      '<img class="product-card__image" src="' + esc(product.images[0]) + '" alt="' + esc(productImageAlt(product)) +
      '" width="900" height="1200" loading="lazy" decoding="async">' +
      '<span class="product-card__veil" aria-hidden="true"></span>' +
      badge +
      "</div>" +
      '<div class="product-card__body">' +
      '<div class="product-card__meta"><span class="product-card__category">' + esc(product.category) + "</span>" +
      '<span class="product-card__index" aria-hidden="true">' + String(originalIndex).padStart(2, "0") + "</span></div>" +
      '<h3 class="product-card__name"><button class="product-card__button" type="button" data-product-id="' +
      esc(product.id) + '" aria-label="' + esc(fill(UI.viewProduct, { name: product.name })) + '">' +
      esc(product.name) + "</button></h3>" +
      '<p class="product-card__description">' + esc(product.description) + "</p>" +
      '<div class="product-card__foot"><span class="product-card__price">' + esc(priceText(product)) + "</span>" +
      '<span class="product-card__arrow" aria-hidden="true">' + icon("arrow") + "</span></div>" +
      "</div></article>"
    );
  }

  function renderProducts() {
    var grid = $("#product-grid");
    if (!grid) return;

    var term = normalize(catalogState.query);
    var filtered = PRODUCTS.filter(function (product) {
      var inCategory = catalogState.category === "all" || product.category === catalogState.category;
      if (!inCategory) return false;
      if (!term) return true;
      return normalize([product.name, product.category, product.description].join(" ")).indexOf(term) !== -1;
    });

    grid.innerHTML = filtered.map(productCardHTML).join("");
    $("#catalog-status").textContent = fill(C.catalog.results, { count: filtered.length });
    $("#catalog-empty").hidden = filtered.length !== 0;
    grid.hidden = filtered.length === 0;

    if (catalogRendered) {
      $$(".product-card", grid).forEach(function (card) { card.classList.add("is-visible"); });
    } else {
      observeReveals(grid);
    }
    catalogRendered = true;
    guardImages(grid);
  }

  var catalogState = {
    query: "",
    category: "all"
  };

  /* ---------- Cara pesan / FAQ ---------- */

  function renderOrder() {
    $("#order-content").innerHTML =
      sectionHead(C.order.eyebrow, C.order.title, C.order.description, "order-title") +
      '<ol class="steps">' +
      C.order.steps
        .map(function (step, index) {
          return (
            '<li class="step" data-reveal>' +
            '<span class="step__numeral" aria-hidden="true">' + esc(step.numeral) + "</span>" +
            '<span class="step__index" aria-hidden="true">' + String(index + 1).padStart(2, "0") + "</span>" +
            '<h3 class="step__title">' + esc(step.title) + "</h3>" +
            '<p class="step__text">' + esc(step.text) + "</p>" +
            "</li>"
          );
        })
        .join("") +
      "</ol>" +
      '<div class="order__note" data-reveal><p>' + esc(C.order.note) + "</p>" +
      '<a class="text-link" href="#kontak">' + esc(C.order.ctaLabel) + icon("arrow") + "</a></div>";
  }

  function renderFaq() {
    $("#faq-content").innerHTML =
      '<div class="faq__layout">' +
      '<div class="faq__intro">' +
      sectionHead(C.faq.eyebrow, C.faq.title, C.faq.description, "faq-title") +
      "</div>" +
      '<div class="faq__list" id="faq-list">' +
      C.faq.items
        .map(function (item, index) {
          var triggerId = "faq-trigger-" + index;
          var panelId = "faq-panel-" + index;
          var expanded = index === 0;
          return (
            '<div class="faq__item' + (expanded ? " is-open" : "") + '">' +
            '<h3 class="faq__heading"><button class="faq__trigger" id="' + triggerId + '" type="button" ' +
            'aria-expanded="' + String(expanded) + '" aria-controls="' + panelId + '">' +
            '<span class="faq__question">' + esc(item.question) + "</span>" +
            '<span class="faq__icon" aria-hidden="true">' + icon("plus") + "</span></button></h3>" +
            '<div class="faq__panel" id="' + panelId + '" role="region" aria-labelledby="' + triggerId + '" ' +
            'aria-hidden="' + String(!expanded) + '"><div class="faq__panel-inner"><p>' + esc(item.answer) + "</p></div></div>" +
            "</div>"
          );
        })
        .join("") +
      "</div></div>";
  }

  function toggleFaq(trigger) {
    var item = trigger.closest(".faq__item");
    if (!item) return;
    var isOpen = trigger.getAttribute("aria-expanded") === "true";
    var list = $("#faq-list");

    $$(".faq__trigger", list).forEach(function (other) {
      var otherItem = other.closest(".faq__item");
      var panel = document.getElementById(other.getAttribute("aria-controls"));
      other.setAttribute("aria-expanded", "false");
      otherItem.classList.remove("is-open");
      if (panel) panel.setAttribute("aria-hidden", "true");
    });

    if (!isOpen) {
      trigger.setAttribute("aria-expanded", "true");
      item.classList.add("is-open");
      var openPanel = document.getElementById(trigger.getAttribute("aria-controls"));
      if (openPanel) openPanel.setAttribute("aria-hidden", "false");
    }
  }

  /* ---------- Kontak ---------- */

  function renderContact() {
    var form = C.contactSection.form;
    var validation = C.contactSection.validation;

    $("#contact-content").innerHTML =
      sectionHead(
        C.contactSection.eyebrow,
        C.contactSection.title,
        C.contactSection.description,
        "contact-title"
      ) +
      '<div class="contact__grid">' +
      '<div class="contact__panel" data-reveal>' +
      '<h3 class="contact__heading">' + esc(C.contactSection.infoTitle) + "</h3>" +
      contactRowsHTML(["address", "hours", "instagram", "email", "whatsapp"]) +
      '<a class="contact__wa" href="' + esc(generalWhatsAppUrl()) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="contact__wa-icon" aria-hidden="true">' + icon("whatsapp") + "</span>" +
      '<span class="contact__wa-text"><span class="contact__wa-label">' + esc(UI.contactWhatsapp) + "</span>" +
      "<span class=\"contact__wa-number\">" + esc(C.contact.whatsappDisplay) + "</span></span>" +
      icon("arrow") + "</a>" +
      mapHTML() +
      "</div>" +
      '<form class="contact-form" id="contact-form" novalidate data-reveal>' +
      '<h3 class="contact__heading">' + esc(C.contactSection.formTitle) + "</h3>" +
      '<p class="contact-form__intro">' + esc(C.contactSection.formDescription) + "</p>" +
      '<div class="field">' +
      '<label class="field__label" for="contact-name">' + esc(form.nameLabel) +
      ' <span class="field__required" aria-hidden="true">*</span></label>' +
      '<input class="field__input" id="contact-name" name="name" type="text" autocomplete="name" required ' +
      'aria-describedby="contact-name-error" placeholder="' + esc(form.namePlaceholder) + '">' +
      '<p class="field__error" id="contact-name-error" aria-live="polite"></p>' +
      "</div>" +
      '<div class="field">' +
      '<label class="field__label" for="contact-phone">' + esc(form.phoneLabel) +
      ' <span class="field__required" aria-hidden="true">*</span></label>' +
      '<input class="field__input" id="contact-phone" name="phone" type="tel" autocomplete="tel" required ' +
      'aria-describedby="contact-phone-error" placeholder="' + esc(form.phonePlaceholder) + '">' +
      '<p class="field__error" id="contact-phone-error" aria-live="polite"></p>' +
      "</div>" +
      '<div class="field">' +
      '<label class="field__label" for="contact-message">' + esc(form.messageLabel) +
      ' <span class="field__required" aria-hidden="true">*</span></label>' +
      '<textarea class="field__input field__textarea" id="contact-message" name="message" rows="5" required ' +
      'aria-describedby="contact-message-error" placeholder="' + esc(form.messagePlaceholder) + '"></textarea>' +
      '<p class="field__error" id="contact-message-error" aria-live="polite"></p>' +
      "</div>" +
      '<button class="button button--primary button--full" type="submit">' +
      icon("whatsapp") + esc(form.submit) + "</button>" +
      '<p class="contact-form__hint">' + esc(form.hint) + "</p>" +
      "</form></div>" +
      '<p class="sr-only" id="contact-validation-data" data-name="' + esc(validation.name) +
      '" data-phone="' + esc(validation.phone) + '" data-message="' + esc(validation.message) + '"></p>';
  }

  function setFieldError(input, message) {
    var error = document.getElementById(input.id + "-error");
    input.setAttribute("aria-invalid", "true");
    if (error) error.textContent = message;
  }

  function clearFieldError(input) {
    var error = document.getElementById(input.id + "-error");
    input.removeAttribute("aria-invalid");
    if (error) error.textContent = "";
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    var form = event.currentTarget;
    var name = $("#contact-name");
    var phone = $("#contact-phone");
    var message = $("#contact-message");
    var data = $("#contact-validation-data");
    var firstInvalid = null;

    [name, phone, message].forEach(clearFieldError);

    if (name.value.trim().length < 2) {
      setFieldError(name, data.dataset.name);
      firstInvalid = firstInvalid || name;
    }

    var phoneValue = phone.value.trim();
    var digits = phoneValue.replace(/\D/g, "");
    var phonePattern = /^[+()\d\s.-]+$/;
    if (digits.length < 8 || digits.length > 16 || !phonePattern.test(phoneValue)) {
      setFieldError(phone, data.dataset.phone);
      firstInvalid = firstInvalid || phone;
    }

    if (message.value.trim().length < 5) {
      setFieldError(message, data.dataset.message);
      firstInvalid = firstInvalid || message;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    openWhatsApp(
      fill(C.messages.contact, {
        name: name.value.trim(),
        phone: phoneValue,
        message: message.value.trim()
      })
    );

    form.classList.add("is-sent");
    window.setTimeout(function () { form.classList.remove("is-sent"); }, 1600);
  }

  /* ---------- Footer ---------- */

  function renderFooter() {
    var footerLinks = C.nav
      .map(function (item) {
        return '<li><a class="footer__link" href="' + esc(item.href) + '">' + esc(item.label) + "</a></li>";
      })
      .join("");

    var social = [];
    if (C.contact.instagram.url) {
      social.push(
        '<a class="footer__social" href="' + esc(C.contact.instagram.url) +
        '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(C.contactSection.labels.instagram) + '">' +
        icon("instagram") + "</a>"
      );
    }
    if (C.contact.email) {
      social.push(
        '<a class="footer__social" href="mailto:' + esc(C.contact.email) + '" aria-label="' +
        esc(C.contactSection.labels.email) + '">' + icon("mail") + "</a>"
      );
    }
    social.push(
      '<a class="footer__social" href="' + esc(generalWhatsAppUrl()) +
      '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(C.contactSection.labels.whatsapp) + '">' +
      icon("whatsapp") + "</a>"
    );

    var year = new Date().getFullYear();

    $("#footer-content").innerHTML =
      '<div class="footer__top">' +
      '<div class="footer__brand">' +
      '<a class="footer__wordmark" href="#beranda">' + esc(C.brand.name) + "</a>" +
      '<p class="footer__blurb">' + esc(C.footer.blurb) + "</p>" +
      '<div class="footer__socials">' + social.join("") + "</div>" +
      "</div>" +
      '<nav class="footer__col" aria-label="' + esc(UI.footerNavLabel) + '">' +
      '<h2 class="footer__heading">' + esc(C.footer.navTitle) + "</h2>" +
      '<ul class="footer__links">' + footerLinks + "</ul></nav>" +
      '<div class="footer__col">' +
      '<h2 class="footer__heading">' + esc(C.footer.contactTitle) + "</h2>" +
      contactRowsHTML(["whatsapp", "instagram", "email"]) +
      "</div></div>" +
      '<div class="footer__bottom"><p>' + esc(fill(C.footer.copyright, { year: year })) + "</p>" +
      '<p>' + esc(C.footer.note) + "</p></div>";
  }

  /* ---------- Keranjang ---------- */

  var state = {
    cart: [],
    note: "",
    activeProductId: null,
    galleryIndex: 0,
    modalQty: 1,
    selectedSize: "",
    cartOpen: false,
    modalOpen: false,
    menuOpen: false,
    trapElement: null,
    menuLastFocus: null,
    cartLastFocus: null,
    modalLastFocus: null
  };

  function cartKey(id, size) {
    return id + "::" + size;
  }

  function loadCart() {
    var raw = safeGet(CART_KEY);
    if (!raw) return [];
    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      return [];
    }
    if (!Array.isArray(parsed)) return [];

    var merged = new Map();
    parsed.forEach(function (entry) {
      if (!entry || typeof entry.id !== "string") return;
      var product = findProduct(entry.id);
      if (!product) return;
      var size = typeof entry.size === "string" ? entry.size : "";
      if (product.sizes.length) {
        if (product.sizes.indexOf(size) === -1) size = product.sizes[0];
      } else {
        size = "";
      }
      var quantity = Math.floor(Number(entry.qty || entry.quantity || 1));
      if (!Number.isFinite(quantity) || quantity < 1) quantity = 1;
      var limit = maxQtyFor(product);
      if (limit === 0) return;
      quantity = Math.min(quantity, limit);
      var key = cartKey(product.id, size);
      if (merged.has(key)) {
        var current = merged.get(key);
        current.qty = Math.min(current.qty + quantity, limit);
      } else {
        merged.set(key, { id: product.id, size: size, qty: quantity });
      }
    });

    return Array.from(merged.values());
  }

  function loadNote() {
    var note = safeGet(NOTE_KEY);
    return typeof note === "string" ? note : "";
  }

  function saveCart() {
    safeSet(CART_KEY, JSON.stringify(state.cart));
  }

  function saveNote() {
    if (state.note) safeSet(NOTE_KEY, state.note);
    else safeRemove(NOTE_KEY);
  }

  function cartQuantity() {
    return state.cart.reduce(function (total, item) { return total + item.qty; }, 0);
  }

  function updateCartBadge() {
    var count = cartQuantity();
    var badge = $("#cart-count");
    var trigger = $("#cart-trigger");
    if (!badge || !trigger) return;
    badge.textContent = count > 99 ? "99+" : String(count);
    badge.hidden = count === 0;
    trigger.classList.toggle("has-items", count > 0);
    trigger.setAttribute("aria-label", count ? fill(UI.cartOpenCount, { count: count }) : UI.cartOpen);
    trigger.setAttribute("title", count ? fill(UI.cartOpenCount, { count: count }) : UI.cartOpen);
  }

  function bumpCart() {
    var trigger = $("#cart-trigger");
    trigger.classList.remove("is-bumped");
    void trigger.offsetWidth;
    trigger.classList.add("is-bumped");
    window.setTimeout(function () { trigger.classList.remove("is-bumped"); }, 500);
  }

  function cartItemHTML(item, index) {
    var product = findProduct(item.id);
    if (!product) return "";
    var size = item.size || UI.oneSize;
    var unit = formatPrice(product.price);
    var line = unit ? formatPrice(product.price * item.qty) : UI.askPrice;
    var limit = maxQtyFor(product) || 1;

    return (
      '<li class="cart-item">' +
      '<div class="cart-item__media"><img src="' + esc(product.images[0]) + '" alt="' +
      esc(productImageAlt(product)) + '" width="180" height="240" loading="lazy" decoding="async"></div>' +
      '<div class="cart-item__main">' +
      '<div class="cart-item__head"><div>' +
      '<p class="cart-item__category">' + esc(product.category) + "</p>" +
      '<h3 class="cart-item__name">' + esc(product.name) + "</h3>" +
      '<p class="cart-item__meta">' + esc(UI.sizeLabel) + ": " + esc(size) + " · " + esc(unit || UI.askPrice) + "</p>" +
      "</div>" +
      '<button class="cart-item__remove" type="button" data-cart-action="remove" data-index="' + index + '" aria-label="' +
      esc(fill(C.cart.removeLabel, { name: product.name, size: size })) + '">' + icon("trash") + "</button>" +
      "</div>" +
      '<div class="cart-item__foot">' +
      '<div class="quantity quantity--small">' +
      '<button class="quantity__button" type="button" data-cart-action="decrease" data-index="' + index +
      '" aria-label="' + esc(C.cart.decrease) + '"' + (item.qty <= 1 ? " disabled" : "") + ">" + icon("minus") + "</button>" +
      '<input class="quantity__input" type="number" inputmode="numeric" min="1" max="' + limit + '" value="' + item.qty +
      '" data-cart-input data-index="' + index + '" aria-label="' +
      esc(fill(C.cart.quantityLabel, { name: product.name, size: size })) + '">' +
      '<button class="quantity__button" type="button" data-cart-action="increase" data-index="' + index +
      '" aria-label="' + esc(C.cart.increase) + '"' + (item.qty >= limit ? " disabled" : "") + ">" + icon("plus") + "</button>" +
      "</div>" +
      '<span class="cart-item__line">' + esc(line) + "</span>" +
      "</div></div></li>"
    );
  }

  function renderCart() {
    var body = $("#cart-body");
    var foot = $("#cart-foot");
    if (!body || !foot) return;

    $("#cart-eyebrow").textContent = C.cart.eyebrow;
    $("#cart-title").textContent = C.cart.title;

    if (!state.cart.length) {
      body.innerHTML =
        '<div class="cart-empty">' +
        '<span class="cart-empty__ornament" aria-hidden="true">' + icon("ornament") + "</span>" +
        '<h3 class="cart-empty__title">' + esc(C.cart.emptyTitle) + "</h3>" +
        '<p class="cart-empty__text">' + esc(C.cart.emptyText) + "</p>" +
        '<button class="button button--outline" type="button" data-cart-action="browse">' +
        esc(C.cart.emptyAction) + "</button></div>";
      foot.innerHTML = "";
      foot.hidden = true;
      return;
    }

    var allPriced = state.cart.every(function (item) {
      var product = findProduct(item.id);
      return product && product.price !== null;
    });
    var total = state.cart.reduce(function (sum, item) {
      var product = findProduct(item.id);
      return sum + (product && product.price ? product.price * item.qty : 0);
    }, 0);

    body.innerHTML =
      '<ul class="cart-list">' +
      state.cart.map(cartItemHTML).join("") +
      "</ul>" +
      '<div class="cart-note">' +
      '<label class="field__label" for="cart-note">' + esc(C.cart.noteLabel) + "</label>" +
      '<textarea class="field__input field__textarea field__textarea--compact" id="cart-note" rows="3" ' +
      'placeholder="' + esc(C.cart.notePlaceholder) + '">' + esc(state.note) + "</textarea>" +
      '<p class="field__hint">' + esc(C.cart.noteHint) + "</p></div>";

    foot.hidden = false;
    foot.innerHTML =
      '<div class="cart-total"><div><span class="cart-total__label">' + esc(C.cart.totalLabel) + "</span>" +
      '<span class="cart-total__count">' + esc(fill(C.cart.itemCount, { count: cartQuantity() })) + "</span></div>" +
      '<strong class="cart-total__value">' + esc(allPriced ? formatPrice(total) : "—") + "</strong></div>" +
      (!allPriced ? '<p class="cart-total__note">' + esc(C.cart.totalUnknown) + "</p>" : "") +
      '<button class="button button--primary button--full" type="button" data-cart-action="send">' +
      icon("whatsapp") + esc(C.cart.send) + "</button>" +
      '<button class="button button--quiet button--full cart-clear" type="button" data-cart-action="clear">' +
      esc(C.cart.clear) + "</button>";

    guardImages(body);
  }

  function addToCart(product, size, quantity) {
    if (!product || isSoldOut(product)) return false;
    quantity = Math.floor(Number(quantity));
    if (!Number.isFinite(quantity) || quantity < 1) quantity = 1;
    var limit = maxQtyFor(product);
    var key = cartKey(product.id, size);
    var existing = null;

    for (var i = 0; i < state.cart.length; i += 1) {
      if (cartKey(state.cart[i].id, state.cart[i].size) === key) {
        existing = state.cart[i];
        break;
      }
    }

    if (existing) {
      existing.qty = Math.min(existing.qty + quantity, limit);
    } else {
      state.cart.push({ id: product.id, size: size, qty: Math.min(quantity, limit) });
    }

    saveCart();
    updateCartBadge();
    bumpCart();
    showToast(fill(UI.addedToast, { name: product.name }));
    if (state.cartOpen) renderCart();
    return true;
  }

  function changeCartQuantity(index, quantity) {
    var item = state.cart[index];
    if (!item) return;
    var product = findProduct(item.id);
    var limit = product ? maxQtyFor(product) : MAX_QTY;
    quantity = Math.floor(Number(quantity));
    if (!Number.isFinite(quantity) || quantity < 1) quantity = 1;
    item.qty = clamp(quantity, 1, limit || 1);
    saveCart();
    updateCartBadge();
    renderCart();
  }

  function removeCartItem(index) {
    var item = state.cart[index];
    if (!item) return;
    var product = findProduct(item.id);
    state.cart.splice(index, 1);
    saveCart();
    updateCartBadge();
    renderCart();
    if (product) showToast(fill(UI.removedToast, { name: product.name }));
  }

  function clearCart() {
    if (!state.cart.length) return;
    if (!window.confirm(C.cart.clearConfirm)) return;
    state.cart = [];
    state.note = "";
    saveCart();
    safeRemove(NOTE_KEY);
    updateCartBadge();
    renderCart();
    showToast(UI.clearedToast);
  }

  function buildOrderMessage() {
    var items = state.cart
      .map(function (item, index) {
        var product = findProduct(item.id);
        if (!product) return "";
        return fill(C.messages.orderItem, {
          index: index + 1,
          name: product.name,
          size: item.size || UI.oneSize,
          quantity: item.qty,
          price: priceText(product)
        });
      })
      .filter(Boolean);

    var parts = [C.messages.orderHeader, ""].concat(items);
    if (state.note.trim()) {
      parts.push("", fill(C.messages.orderNote, { note: state.note.trim() }));
    }
    parts.push("", C.messages.orderFooter);
    return parts.join("\n");
  }

  /* ---------- Modal produk ---------- */

  function renderProductModal() {
    var product = findProduct(state.activeProductId);
    if (!product) return;

    var sizesHTML = "";
    if (product.sizes.length) {
      sizesHTML =
        '<fieldset class="size-picker" data-size-picker>' +
        '<legend class="field__label">' + esc(UI.sizeLegend) + "</legend>" +
        '<div class="size-picker__options">' +
        product.sizes
          .map(function (size, index) {
            return (
              '<label class="size-option">' +
              '<input type="radio" name="product-size" value="' + esc(size) + '"' +
              (index === 0 ? " checked" : "") + ">" +
              '<span class="size-option__box">' + esc(size) + "</span></label>"
            );
          })
          .join("") +
        "</div></fieldset>";
    } else {
      sizesHTML = '<p class="size-single"><span class="field__label">' + esc(UI.sizeLegend) + "</span>" +
        '<span class="size-single__value">' + esc(UI.oneSize) + "</span></p>";
    }

    var gallery = product.images
      .map(function (image, index) {
        return (
          '<button class="gallery__thumb" type="button" data-gallery-index="' + index + '" aria-label="' +
          esc(fill(UI.galleryThumb, { count: index + 1 })) + '" aria-current="' + (index === 0 ? "true" : "false") + '">' +
          '<img src="' + esc(image) + '" alt="" width="160" height="200" loading="lazy" decoding="async"></button>'
        );
      })
      .join("");

    var galleryControls =
      product.images.length > 1
        ? '<button class="gallery__nav gallery__nav--prev" type="button" data-gallery-prev aria-label="' +
          esc(UI.galleryPrevious) + '">' + icon("arrow") + "</button>" +
          '<button class="gallery__nav gallery__nav--next" type="button" data-gallery-next aria-label="' +
          esc(UI.galleryNext) + '">' + icon("arrow") + "</button>"
        : "";

    var soldOut = isSoldOut(product);
    var limit = maxQtyFor(product) || 1;

    $("#product-modal-content").innerHTML =
      '<div class="modal__grid">' +
      '<div class="modal__gallery">' +
      '<div class="gallery__stage">' +
      '<img class="gallery__image" id="modal-main-image" src="' + esc(product.images[0]) + '" alt="' +
      esc(fill(UI.galleryAlt, { name: product.name, count: 1 })) +
      '" width="1000" height="1250" decoding="async">' +
      galleryControls +
      '<span class="gallery__counter" id="modal-gallery-counter" aria-hidden="true">1 / ' + product.images.length + "</span>" +
      "</div>" +
      '<div class="gallery__thumbs" aria-label="' + esc(fill(UI.galleryLabel, { name: product.name })) + '">' +
      gallery + "</div></div>" +
      '<div class="modal__info">' +
      '<p class="eyebrow modal__category"><span class="eyebrow__line" aria-hidden="true"></span>' +
      esc(product.category) + "</p>" +
      '<h2 class="modal__title" id="product-modal-title">' + esc(product.name) + "</h2>" +
      '<div class="modal__price-row"><span class="modal__price">' + esc(priceText(product)) + "</span>" +
      '<span class="modal__stock' + (soldOut ? " is-out" : "") + '">' + esc(stockText(product)) + "</span></div>" +
      '<div class="modal__description"><h3 class="modal__subheading">' + esc(UI.descriptionHeading) + "</h3>" +
      "<p>" + esc(product.description) + "</p></div>" +
      '<div class="modal__options">' + sizesHTML +
      '<div class="quantity-block"><label class="field__label" for="modal-quantity">' + esc(UI.quantityLegend) + "</label>" +
      '<div class="quantity"><button class="quantity__button" type="button" data-modal-step="-1" aria-label="' +
      esc(UI.quantityLegend) + ' — ' + esc(UI.decrease) + '"' + (soldOut ? " disabled" : "") + ">" + icon("minus") + "</button>" +
      '<input class="quantity__input" id="modal-quantity" type="number" inputmode="numeric" min="1" max="' + limit +
      '" value="1" aria-label="' + esc(UI.quantityLegend) + '"' + (soldOut ? " disabled" : "") + ">" +
      '<button class="quantity__button" type="button" data-modal-step="1" aria-label="' +
      esc(UI.quantityLegend) + ' — ' + esc(UI.increase) + '"' + (soldOut ? " disabled" : "") + ">" + icon("plus") + "</button>" +
      "</div></div></div>" +
      '<div class="modal__actions">' +
      '<button class="button button--primary button--full" id="modal-order" type="button"' + (soldOut ? " disabled" : "") + ">" +
      icon("whatsapp") + esc(UI.orderVia) + "</button>" +
      '<button class="button button--outline button--full" id="modal-add" type="button"' + (soldOut ? " disabled" : "") + ">" +
      icon("cart") + esc(UI.addToCart) + "</button>" +
      "</div></div></div>";

    guardImages($("#product-modal-content"));
  }

  function setGallery(index) {
    var product = findProduct(state.activeProductId);
    if (!product || !product.images.length) return;
    var total = product.images.length;
    state.galleryIndex = ((index % total) + total) % total;

    var image = $("#modal-main-image");
    if (image) {
      image.src = product.images[state.galleryIndex];
      image.alt = fill(UI.galleryAlt, { name: product.name, count: state.galleryIndex + 1 });
    }
    var counter = $("#modal-gallery-counter");
    if (counter) counter.textContent = state.galleryIndex + 1 + " / " + total;
    $$(".gallery__thumb").forEach(function (thumb) {
      var current = Number(thumb.dataset.galleryIndex) === state.galleryIndex;
      thumb.setAttribute("aria-current", current ? "true" : "false");
    });
  }

  function updateModalQuantity(value) {
    var product = findProduct(state.activeProductId);
    if (!product) return;
    var limit = maxQtyFor(product) || 1;
    state.modalQty = clamp(Math.floor(Number(value) || 1), 1, limit);
    var input = $("#modal-quantity");
    if (input) input.value = state.modalQty;
  }

  function openProduct(id) {
    var product = findProduct(id);
    if (!product) return;
    if (state.menuOpen) closeMenu(false, true);
    if (state.cartOpen) closeCart(false, true);

    state.activeProductId = product.id;
    state.galleryIndex = 0;
    state.modalQty = 1;
    state.selectedSize = product.sizes.length ? product.sizes[0] : "";
    state.modalLastFocus = document.activeElement;

    renderProductModal();

    var layer = $("#product-layer");
    var modal = $("#product-modal");
    state.modalOpen = true;
    layer.hidden = false;
    state.trapElement = modal;
    syncScrollLock();
    syncBackgroundInert();

    window.requestAnimationFrame(function () {
      layer.classList.add("is-open");
      $("#product-close").focus({ preventScroll: true });
    });
  }

  function closeProduct(restoreFocus, immediate) {
    if (!state.modalOpen) return;
    state.modalOpen = false;
    state.trapElement = null;
    var layer = $("#product-layer");

    if (immediate) {
      layer.classList.remove("is-open");
      layer.hidden = true;
    } else {
      layer.classList.remove("is-open");
      window.setTimeout(function () {
        if (!state.modalOpen) layer.hidden = true;
      }, OVERLAY_DELAY);
    }

    if (state.cartOpen) state.trapElement = $("#cart-drawer");
    syncScrollLock();
    syncBackgroundInert();

    if (restoreFocus !== false && state.modalLastFocus && document.contains(state.modalLastFocus)) {
      state.modalLastFocus.focus({ preventScroll: true });
    }
    state.modalLastFocus = null;
    state.activeProductId = null;
  }

  /* ---------- Drawer keranjang ---------- */

  function openCart() {
    if (state.modalOpen) closeProduct(false, true);
    if (state.menuOpen) closeMenu(false, true);
    state.cartLastFocus = document.activeElement;
    renderCart();
    var layer = $("#cart-layer");
    var drawer = $("#cart-drawer");
    state.cartOpen = true;
    layer.hidden = false;
    state.trapElement = drawer;
    syncScrollLock();
    syncBackgroundInert();

    window.requestAnimationFrame(function () {
      layer.classList.add("is-open");
      $("#cart-close").focus({ preventScroll: true });
    });
  }

  function closeCart(restoreFocus, immediate) {
    if (!state.cartOpen) return;
    state.cartOpen = false;
    state.trapElement = null;
    var layer = $("#cart-layer");

    if (immediate) {
      layer.classList.remove("is-open");
      layer.hidden = true;
    } else {
      layer.classList.remove("is-open");
      window.setTimeout(function () {
        if (!state.cartOpen) layer.hidden = true;
      }, OVERLAY_DELAY);
    }

    syncScrollLock();
    syncBackgroundInert();

    if (restoreFocus !== false && state.cartLastFocus && document.contains(state.cartLastFocus)) {
      state.cartLastFocus.focus({ preventScroll: true });
    }
    state.cartLastFocus = null;
  }

  /* ---------- Menu seluler ---------- */

  function setMenuLabel(open) {
    var toggle = $("#menu-toggle");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? UI.menuClose : UI.menuOpen);
    toggle.setAttribute("title", open ? UI.menuClose : UI.menuOpen);
    $("#site-header").classList.toggle("menu-is-open", open);
  }

  function openMenu() {
    if (state.menuOpen) return;
    state.menuLastFocus = document.activeElement;
    state.menuOpen = true;
    var menu = $("#mobile-menu");
    menu.hidden = false;
    state.trapElement = menu;
    setMenuLabel(true);
    syncScrollLock();
    window.requestAnimationFrame(function () {
      menu.classList.add("is-open");
      var firstLink = $("a", menu);
      if (firstLink) firstLink.focus({ preventScroll: true });
    });
  }

  function closeMenu(restoreFocus, immediate) {
    if (!state.menuOpen) return;
    state.menuOpen = false;
    state.trapElement = null;
    var menu = $("#mobile-menu");
    menu.classList.remove("is-open");
    setMenuLabel(false);
    syncScrollLock();

    if (immediate) {
      menu.hidden = true;
    } else {
      window.setTimeout(function () {
        if (!state.menuOpen) menu.hidden = true;
      }, OVERLAY_DELAY);
    }

    if (restoreFocus !== false && state.menuLastFocus && document.contains(state.menuLastFocus)) {
      state.menuLastFocus.focus({ preventScroll: true });
    }
    state.menuLastFocus = null;
  }

  /* ---------- Lapisan, fokus, kunci gulir ---------- */

  function syncScrollLock() {
    var locked = state.menuOpen || state.cartOpen || state.modalOpen;
    document.body.classList.toggle("is-locked", locked);
  }

  function syncBackgroundInert() {
    var hidden = state.cartOpen || state.modalOpen;
    var shell = $("#site-shell");
    var floating = $("#floating-actions");
    if ("inert" in HTMLElement.prototype) {
      shell.inert = hidden;
      floating.inert = hidden;
    }
  }

  function focusableElements(container) {
    return $$(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), ' +
      'select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      container
    ).filter(function (element) {
      return element.getClientRects().length > 0;
    });
  }

  function handleKeydown(event) {
    if (event.key === "Escape") {
      if (state.modalOpen) {
        event.preventDefault();
        closeProduct();
      } else if (state.cartOpen) {
        event.preventDefault();
        closeCart();
      } else if (state.menuOpen) {
        event.preventDefault();
        closeMenu();
      }
      return;
    }

    if (state.modalOpen && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        event.preventDefault();
        setGallery(state.galleryIndex + (event.key === "ArrowRight" ? 1 : -1));
      }
    }

    if (event.key !== "Tab" || !state.trapElement) return;
    var nodes = focusableElements(state.trapElement);
    if (!nodes.length) {
      event.preventDefault();
      state.trapElement.focus({ preventScroll: true });
      return;
    }
    var first = nodes[0];
    var last = nodes[nodes.length - 1];
    var active = document.activeElement;

    if (event.shiftKey && (active === first || !state.trapElement.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !state.trapElement.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- Toast ---------- */

  var toastTimer = null;
  var toastHideTimer = null;

  function showToast(message) {
    var toast = $("#toast");
    if (!toast) return;
    window.clearTimeout(toastTimer);
    window.clearTimeout(toastHideTimer);
    toast.textContent = message;
    toast.hidden = false;
    void toast.offsetWidth;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
      toastHideTimer = window.setTimeout(function () { toast.hidden = true; }, 320);
    }, 3200);
  }

  /* ---------- Animasi saat gulir ---------- */

  var revealObserver = null;

  function initRevealObserver() {
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) return;
    revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );
  }

  function observeReveals(root) {
    var nodes = $$("[data-reveal]:not(.is-visible)", root || document);
    if (!revealObserver) {
      nodes.forEach(function (node) { node.classList.add("is-visible"); });
      return;
    }
    nodes.forEach(function (node, index) {
      if (!node.style.getPropertyValue("--reveal-delay")) {
        node.style.setProperty("--reveal-delay", Math.min(index % 4, 3) * 70 + "ms");
      }
      revealObserver.observe(node);
    });
  }

  /* ---------- Gambar cadangan ---------- */

  function guardImages(root) {
    $$("img", root || document).forEach(function (image) {
      if (image.dataset.guarded) return;
      image.dataset.guarded = "true";
      image.addEventListener("error", function () {
        if (image.dataset.fallback === "true") {
          image.classList.add("is-missing");
          return;
        }
        image.dataset.fallback = "true";
        image.src = "./images/placeholder.jpg";
      });
    });
  }

  /* ---------- Navigasi aktif ---------- */

  function setActiveNav(hash) {
    $$("[data-nav-link]").forEach(function (link) {
      var active = link.getAttribute("href") === hash;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function initScrollSpy() {
    if (!("IntersectionObserver" in window)) return;
    var sections = ["beranda", "tentang", "katalog", "cara-pesan", "faq", "kontak"];
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          setActiveNav(entry.target.id === "beranda" ? "" : "#" + entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  /* ---------- Gulir ---------- */

  function initScrollEffects() {
    var header = $("#site-header");
    var bar = $("#scroll-progress-bar");
    var backToTop = $("#back-to-top");
    var ticking = false;

    function update() {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      var height = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = height > 0 ? clamp(scrollTop / height, 0, 1) : 0;

      header.classList.toggle("is-scrolled", scrollTop > 16);
      backToTop.hidden = scrollTop < 560;
      if (bar) bar.style.transform = "scaleX(" + ratio + ")";
      ticking = false;
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();

    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });
  }

  /* ---------- Formulir & interaksi ---------- */

  function bindEvents() {
    $("#menu-toggle").addEventListener("click", function () {
      if (state.menuOpen) closeMenu();
      else openMenu();
    });

    $("#cart-trigger").addEventListener("click", openCart);
    $("#cart-close").addEventListener("click", function () { closeCart(); });
    $("#cart-scrim").addEventListener("click", function () { closeCart(); });
    $("#product-close").addEventListener("click", function () { closeProduct(); });
    $("#product-scrim").addEventListener("click", function () { closeProduct(); });

    $("#mobile-menu").addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu(false, true);
    });

    var skip = $("#skip-link");
    skip.addEventListener("click", function (event) {
      event.preventDefault();
      var main = $("#main");
      main.focus({ preventScroll: true });
      scrollToElement(main);
      closeMenu(false, true);
    });

    $("#desktop-nav").addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu(false, true);
    });

    $("#category-filters").addEventListener("click", function (event) {
      var button = event.target.closest("[data-category]");
      if (!button) return;
      catalogState.category = button.dataset.category;
      $$("[data-category]", $("#category-filters")).forEach(function (filter) {
        filter.setAttribute("aria-pressed", filter === button ? "true" : "false");
      });
      renderProducts();
    });

    $("#product-search").addEventListener("input", function (event) {
      catalogState.query = event.target.value;
      renderProducts();
    });

    $("#catalog-reset").addEventListener("click", function () {
      catalogState.query = "";
      catalogState.category = "all";
      $("#product-search").value = "";
      $$("[data-category]", $("#category-filters")).forEach(function (filter) {
        filter.setAttribute("aria-pressed", filter.dataset.category === "all" ? "true" : "false");
      });
      renderProducts();
      $("#product-search").focus();
    });

    $("#product-grid").addEventListener("click", function (event) {
      var button = event.target.closest("[data-product-id]");
      if (button) openProduct(button.dataset.productId);
    });

    $("#faq-list").addEventListener("click", function (event) {
      var trigger = event.target.closest(".faq__trigger");
      if (trigger) toggleFaq(trigger);
    });

    var contactForm = $("#contact-form");
    contactForm.addEventListener("submit", handleContactSubmit);
    contactForm.addEventListener("input", function (event) {
      if (event.target.matches(".field__input")) clearFieldError(event.target);
    });

    var modal = $("#product-modal");
    modal.addEventListener("click", function (event) {
      var thumb = event.target.closest("[data-gallery-index]");
      if (thumb) {
        setGallery(Number(thumb.dataset.galleryIndex));
        return;
      }
      if (event.target.closest("[data-gallery-prev]")) {
        setGallery(state.galleryIndex - 1);
        return;
      }
      if (event.target.closest("[data-gallery-next]")) {
        setGallery(state.galleryIndex + 1);
        return;
      }
      var step = event.target.closest("[data-modal-step]");
      if (step) {
        updateModalQuantity(state.modalQty + Number(step.dataset.modalStep));
        return;
      }
      if (event.target.closest("#modal-add")) {
        var product = findProduct(state.activeProductId);
        if (product) addToCart(product, state.selectedSize, state.modalQty);
        return;
      }
      if (event.target.closest("#modal-order")) {
        var orderedProduct = findProduct(state.activeProductId);
        if (!orderedProduct) return;
        openWhatsApp(
          fill(C.messages.product, {
            product: orderedProduct.name,
            size: state.selectedSize || UI.oneSize,
            quantity: state.modalQty,
            price: priceText(orderedProduct)
          })
        );
      }
    });

    modal.addEventListener("change", function (event) {
      if (event.target.name === "product-size") {
        state.selectedSize = event.target.value;
      }
      if (event.target.id === "modal-quantity") {
        updateModalQuantity(event.target.value);
      }
    });

    modal.addEventListener("input", function (event) {
      if (event.target.id === "modal-quantity") {
        var value = Number(event.target.value);
        if (Number.isFinite(value) && value >= 1) updateModalQuantity(value);
      }
    });

    var cartBody = $("#cart-body");
    cartBody.addEventListener("click", function (event) {
      var action = event.target.closest("[data-cart-action]");
      if (!action) return;
      var index = Number(action.dataset.index);
      if (action.dataset.cartAction === "remove") removeCartItem(index);
      else if (action.dataset.cartAction === "increase") {
        changeCartQuantity(index, state.cart[index].qty + 1);
      } else if (action.dataset.cartAction === "decrease") {
        changeCartQuantity(index, state.cart[index].qty - 1);
      } else if (action.dataset.cartAction === "browse") {
        closeCart(false, true);
        scrollToElement($("#katalog"));
        $("#product-search").focus({ preventScroll: true });
      }
    });

    cartBody.addEventListener("change", function (event) {
      if (event.target.matches("[data-cart-input]")) {
        var index = Number(event.target.dataset.index);
        changeCartQuantity(index, Number(event.target.value));
      }
    });

    cartBody.addEventListener("input", function (event) {
      if (event.target.id === "cart-note") {
        state.note = event.target.value;
        saveNote();
      }
    });

    $("#cart-foot").addEventListener("click", function (event) {
      var action = event.target.closest("[data-cart-action]");
      if (!action) return;
      if (action.dataset.cartAction === "send") openWhatsApp(buildOrderMessage());
      else if (action.dataset.cartAction === "clear") clearCart();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1000 && state.menuOpen) closeMenu(false, true);
    });

    document.addEventListener("keydown", handleKeydown);
  }

  /* ---------- Inisialisasi ---------- */

  function init() {
    initRevealObserver();
    state.cart = loadCart();
    state.note = loadNote();

    renderChrome();
    renderHero();
    renderAbout();
    renderCatalogShell();
    renderProducts();
    renderOrder();
    renderFaq();
    renderContact();
    renderFooter();
    updateCartBadge();

    bindEvents();
    guardImages(document);
    observeReveals(document);
    initScrollSpy();
    initScrollEffects();
  }

  init();
})();
