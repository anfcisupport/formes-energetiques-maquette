/* Formes Énergétiques — maquette : données, en-tête, pied de page, pages boutique */
(function () {
  const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
  const LOREM2 = "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

  /* ---------- Catégories ---------- */
  const CATS = {
    "ondes-bien-etre": { name: "Ondes & bien-être", img: "img/lampe-dodecaedre-couleur-changeante.jpg" },
    "geobioharmonie": { name: "Géobioharmonie", img: "img/duo-compteur-electrique.jpg" },
    "djed": { name: "Djed", img: "img/pilier-djed-t16-pour-les-lieux-de-vie.jpg" },
    "solides-de-platon": { name: "Solides de Platon", img: "img/dodecone-t120-le-8eme-chakra.jpg" },
    "stages": { name: "Stages", img: "img/stage-solides.jpg" },
  };

  /* ---------- Déclinaisons (attributs WooCommerce) ---------- */
  const CORDELETTE = { type: "swatch", values: [["Noir", "#1d1d1d"], ["Marron", "#6b4a2f"], ["Turquoise", "#57cfca"], ["Bleu nuit", "#1f2f5a"], ["Bordeaux", "#6d1f2c"], ["Naturel", "#d9c7a3"]] };
  const ATTR = {
    cordelette: { label: "Couleur cordelette", ...CORDELETTE },
    cordelette2: { label: "Couleur cordelette 2", ...CORDELETTE },
    longueur: { label: "Longueur", type: "chip", values: ["45 cm", "50 cm", "55 cm", "60 cm", "70 cm"] },
    dode: { label: "Couleur dodé", type: "swatch", values: [["Or", "#c9a54a"], ["Argent", "#c4c7cc"], ["Cuivre", "#b36b3d"], ["Turquoise", "#57cfca"], ["Violet", "#7b4fa3"]] },
    nord: { label: "Couleur repère nord", type: "chip", values: ["Rouge", "Blanc", "Noir"] },
    stageSdp1: { label: "Date stage Solides de Platon 1", type: "date", values: [["Sam. 14 mars 2027", "Anduze · 6 places"], ["Sam. 23 mai 2027", "Anduze · 4 places"], ["Sam. 19 sept. 2027", "En ligne · 12 places"]] },
    stageSdp2: { label: "Date stage Solides de Platon 2", type: "date", values: [["Dim. 15 mars 2027", "Anduze · 6 places"], ["Dim. 24 mai 2027", "Anduze · 4 places"]] },
    stageDjed1: { label: "Date stage Djed 1", type: "date", values: [["Sam. 10 avril 2027", "Anduze · 8 places"], ["Sam. 12 juin 2027", "Anduze · 8 places"]] },
    stageDjed2: { label: "Date stage Djed 2", type: "date", values: [["Dim. 11 avril 2027", "Anduze · 8 places"], ["Dim. 13 juin 2027", "Anduze · 8 places"]] },
  };

  /* ---------- Produits ---------- */
  const P = (slug, name, price, cats, img, attrs, extra) => ({ slug, name, price, cats, img, attrs: attrs || [], ...(extra || {}) });
  const PRODUCTS = [
    P("pilier-djed-t16", "Pilier DJED T16 – lieux de vie", 369, ["djed", "geobioharmonie"], "pilier-djed-t16-pour-les-lieux-de-vie.jpg", [], { badge: "Best-seller" }),
    P("pendentif-djed-t369", "Pendentif pilier DJED T3.69 plaqué or", 140, ["djed", "ondes-bien-etre"], "pendentif-pilier-djed-t369-plaque-or.jpg", ["cordelette", "cordelette2", "longueur"]),
    P("dodecone-t120", "DodéCône T120 – le 8ᵉ chakra", 1600, ["solides-de-platon"], "dodecone-t120-le-8eme-chakra.jpg", [], { badge: "Pièce d'exception" }),
    P("pendentif-dodecone-t24", "Pendentif DodéCône T24 plaqué or", 340, ["solides-de-platon", "ondes-bien-etre"], "pendentif-dodecone-t24-plaque-or.jpg", ["cordelette", "longueur"]),
    P("lampe-dodecaedre", "Lampe dodécaèdre couleur changeante", 96, ["solides-de-platon", "ondes-bien-etre"], "lampe-dodecaedre-couleur-changeante.jpg", ["dode"]),
    P("dodecaedre-666", "Dodécaèdre 666 – harmoniser l'astral", 50, ["solides-de-platon", "geobioharmonie"], "dodecaedre-666-harmoniser-lastral-et-le-commerce.jpg", ["dode"]),
    P("dode-harmo-atmospherique", "Dodé Harmo ATmosphérique (DHAT)", 72, ["geobioharmonie", "solides-de-platon"], "dode-harmo-atmospherique-dhat.jpg", ["dode", "nord"], { badge: "Nouveau" }),
    P("duo-compteur-electrique", "DUO compteur électrique", 136, ["geobioharmonie", "ondes-bien-etre"], "duo-compteur-electrique.jpg", ["nord"]),
    P("stage-solides-de-platon", "Stage Solides de Platon – 2 jours", 290, ["stages"], "stage-solides.jpg", ["stageSdp1", "stageSdp2"], { stage: true }),
    P("stage-djed", "Stage pilier Djed – 2 jours", 290, ["stages", "djed"], "stage-djed.jpg", ["stageDjed1", "stageDjed2"], { stage: true }),
  ];
  const bySlug = s => PRODUCTS.find(p => p.slug === s);
  const euro = n => n.toLocaleString("fr-FR", { minimumFractionDigits: 2 }) + " €";

  /* ---------- Icônes ---------- */
  const I = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l-1 13H6Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    fr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2 4 6v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6Z"/><path d="m9 12 2 2 4-4"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12Z"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 6h12v10H2zM14 9h4l4 4v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    left: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>',
  };
  const REAS = [
    [I.fr, "Produits 100 % français", "Réalisés par nos soins"],
    [I.chat, "Service client en ligne", "06 82 89 38 29"],
    [I.truck, "Livraison rapide", "Et suivi de colis"],
  ];

  /* ---------- Panier (simulé, localStorage) ---------- */
  const store = {
    get() { try { return JSON.parse(localStorage.getItem("fe-cart")) || []; } catch (e) { return []; } },
    set(v) { try { localStorage.setItem("fe-cart", JSON.stringify(v)); } catch (e) {} updateCount(); },
  };
  function updateCount() {
    const n = store.get().reduce((a, l) => a + l.qty, 0);
    document.querySelectorAll(".cart-count").forEach(el => (el.textContent = n));
  }
  function addToCart(slug, qty, opts) {
    const cart = store.get();
    const key = slug + JSON.stringify(opts || {});
    const line = cart.find(l => l.key === key);
    if (line) line.qty += qty; else cart.push({ key, slug, qty, opts: opts || {} });
    store.set(cart);
    openSideCart();
  }
  function openSideCart() {
    const cart = store.get();
    const sub = cart.reduce((a, l) => a + bySlug(l.slug).price * l.qty, 0);
    const left = Math.max(0, 150 - sub);
    document.querySelector(".sidecart__body").innerHTML = cart.length ? cart.map((l, i) => { const p = bySlug(l.slug); return `
      <div class="sc-item"><img src="img/${p.img}" alt=""><div><a href="produit.html?p=${p.slug}">${p.name}</a>${Object.entries(l.opts).map(([k, v]) => `<small>${k} : ${v}</small>`).join("")}<small>Qté : ${l.qty} × ${euro(p.price)}</small></div>
      <button class="remove" data-sc-rm="${i}" aria-label="Retirer">×</button></div>`; }).join("") : '<p class="muted" style="text-align:center;padding:40px 0">Votre panier est vide.</p>';
    document.querySelector(".sidecart__ship").innerHTML = left ? `Plus que <strong>${euro(left)}</strong> pour la livraison offerte` : "<strong>Livraison offerte !</strong>";
    document.querySelector(".sidecart__bar i").style.width = Math.min(100, sub / 1.5) + "%";
    document.querySelector(".sidecart__total").textContent = euro(sub);
    document.querySelectorAll("[data-sc-rm]").forEach(b => b.onclick = () => { const c = store.get(); c.splice(b.dataset.scRm, 1); store.set(c); openSideCart(); if (page === "panier") renderCart(); });
    document.body.classList.add("sc-open");
  }
  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.innerHTML = msg + ' <a href="panier.html">Voir le panier</a>';
    t.classList.add("is-on");
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("is-on"), 3500);
  }

  /* ---------- En-tête & pied de page ---------- */
  const page = document.body.dataset.page || "";
  const params = new URLSearchParams(location.search);
  const activeCat = params.get("c") || (page === "produit" && bySlug(params.get("p")) ? bySlug(params.get("p")).cats[0] : "");

  const header = `
  <div class="mock-note">Maquette de présentation — textes provisoires, non contractuels</div>
  <div class="topbar"><div class="wrap">
    <a class="phone" href="tel:+33682893829">${I.phone}06 82 89 38 29</a>
    <span class="topbar__tag">Formes Énergétiques – Piliers Djed et Solides de Platon</span>
    <nav><a href="mon-compte.html">${I.user}Mon compte</a><a href="panier.html" class="js-open-cart">${I.bag}Panier</a></nav>
  </div></div>
  <header class="header"><div class="wrap">
    <button class="burger" aria-label="Menu">${I.menu}</button>
    <a class="logo" href="index.html"><img src="img/logo.png" alt="Formes Énergétiques – la boutique AGAV" width="310" height="88"></a>
    <nav class="mainnav">
      ${Object.entries(CATS).map(([k, c]) => `<a href="categorie.html?c=${k}" class="${activeCat === k ? "is-active" : ""}">${c.name}</a>`).join("")}
    </nav>
    <form class="search" action="categorie.html"><input name="q" type="search" placeholder="Rechercher un produit…" value="${(params.get("q") || "").replace(/"/g, "")}"><button aria-label="Rechercher">${I.search}</button></form>
  </div></header>`;

  const footer = `
  <footer class="footer">
    <div class="footer__reas"><div class="wrap">${REAS.map(r => `<div>${r[0]}<strong>${r[1]}</strong><span>${r[2]}</span></div>`).join("")}</div></div>
    <div class="wrap footer__cols">
      <div class="footer__brand">
        <img src="img/logo.png" alt="Formes Énergétiques" width="310" height="88">
        <p>${LOREM.slice(0, 120)}…</p>
        <h4 style="margin-top:22px">Horaires</h4>
        <div class="hours"><div><span>Lundi – vendredi</span><span>9h – 18h</span></div><div><span>Samedi</span><span>9h – 12h</span></div><div><span>Dimanche</span><span>Fermé</span></div></div>
      </div>
      <div><h4>Catégories</h4><ul>${Object.entries(CATS).map(([k, c]) => `<li><a href="categorie.html?c=${k}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h4>Informations</h4><ul><li><a href="#">Mentions légales</a></li><li><a href="#">CGU / CGV</a></li><li><a href="#">Données personnelles</a></li><li><a href="#">Passer commande</a></li></ul>
        <h4 style="margin-top:24px">Paiements sécurisés</h4><div class="pay-logos"><span>CB</span><span>VISA</span><span>PayPal</span></div></div>
      <div><h4>À propos</h4><ul><li><a href="a-propos-djed.html">Le Djed vu par l'asso AGAV</a></li><li><a href="#">Les Solides de Platon par Formes Énergétiques AGAV</a></li><li><a href="#">Mon parcours</a></li><li><a href="#">Contact</a></li></ul></div>
      <div><h4>Contact</h4><ul><li>Asso AGAV – Formes Énergétiques</li><li>Lorem ipsum, 30000 Ville</li><li><a href="tel:+33682893829">06 82 89 38 29</a></li><li><a href="#">contact@formes-energetiques.fr</a></li></ul>
        <a class="btn btn--primary" href="#" style="margin-top:16px;padding:10px 20px">Nous écrire</a></div>
    </div>
    <div class="footer__bottom"><div class="wrap"><span>© ${new Date().getFullYear()} Formes Énergétiques – Asso AGAV</span><span>${I.lock.replace("<svg", '<svg width="14" height="14" style="vertical-align:-2px;margin-right:6px"')}Paiement 100 % sécurisé</span></div></div>
  </footer>`;

  document.getElementById("site-header").innerHTML = header;
  document.getElementById("site-footer").innerHTML = footer + `
  <button class="sc-fab js-open-cart" aria-label="Ouvrir le panier">${I.bag}<span class="cart-count">0</span></button>
  <div class="sc-overlay"></div>
  <aside class="sidecart" aria-label="Panier"><header><strong>Votre panier</strong><button class="sc-close" aria-label="Fermer">×</button></header>
    <div class="sidecart__free"><span class="sidecart__ship"></span><div class="sidecart__bar"><i></i></div></div>
    <div class="sidecart__body"></div>
    <footer><div class="row"><span>Sous-total</span><strong class="sidecart__total"></strong></div>
      <a class="btn btn--ghost btn--block" href="panier.html">Voir le panier</a>
      <a class="btn btn--dark btn--block" href="panier.html">Commander</a>
      <button class="paypal-btn" type="button">Payer avec <b>Pay<span>Pal</span></b></button></footer></aside>`;
  document.querySelectorAll(".js-open-cart").forEach(a => a.addEventListener("click", e => { if (page === "panier") return; e.preventDefault(); openSideCart(); }));
  document.querySelector(".sc-close").onclick = document.querySelector(".sc-overlay").onclick = () => document.body.classList.remove("sc-open");
  document.querySelector(".burger").addEventListener("click", () => document.querySelector(".mainnav").classList.toggle("is-open"));
  updateCount();

  /* ---------- Composants ---------- */
  function card(p) {
    const cat = CATS[p.cats[0]].name;
    const varies = p.attrs.length;
    return `<article class="product-card">
      <a class="product-card__img" href="produit.html?p=${p.slug}">
        <img src="img/${p.img}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="badge ${p.badge === "Nouveau" ? "badge--teal" : ""}">${p.badge}</span>` : ""}
        ${p.stage ? `<span class="badge badge--teal">Stage</span>` : ""}
        <span class="product-card__quick"><span class="btn btn--dark btn--block">${varies ? "Choisir les options" : "Ajouter au panier"}</span></span>
      </a>
      <div class="product-card__cat">${cat}</div>
      <a class="product-card__title" href="produit.html?p=${p.slug}">${p.name}</a>
      <div class="price">${varies && !p.stage ? "<small>à partir de </small>" : ""}${euro(p.price)}</div>
    </article>`;
  }
  const reassuranceBand = `<section class="reassurance"><div class="wrap">${REAS.map(r => `<div class="reas"><span class="reas__ico">${r[0]}</span><div><strong>${r[1]}</strong><span>${r[2]}</span></div></div>`).join("")}</div></section>`;

  /* ---------- Page : accueil ---------- */
  function renderHome() {
    const une = [
      { eyebrow: "Pendentifs & piliers", title: "Le pilier Djed", text: "Symbole de stabilité depuis l'Égypte ancienne. " + LOREM.slice(0, 60) + "…", img: "img/pilier-djed-t16-pour-les-lieux-de-vie.jpg", bg: "linear-gradient(120deg,#1b1a17,#3a3226)", glow: "rgba(201,165,74,.35)", link: "categorie.html?c=djed", cta: "Découvrir les Djed" },
      { eyebrow: "Pièce d'exception", title: "Le DodéCône", text: "Se connecter à la source de l'origine, harmoniser les champs d'énergie des sons. " + LOREM.slice(0, 30) + "…", img: "img/dodecone-t120-le-8eme-chakra.jpg", bg: "linear-gradient(120deg,#0f1d24,#173a40)", glow: "rgba(87,207,202,.35)", link: "produit.html?p=dodecone-t120", cta: "À expérimenter" },
      { eyebrow: "Géométrie sacrée", title: "Les Solides de Platon", text: "Les cinq formes fondamentales, fabriquées par nos soins. " + LOREM.slice(0, 50) + "…", img: "img/lampe-dodecaedre-couleur-changeante.jpg", bg: "linear-gradient(120deg,#22262c,#363a42)", glow: "rgba(87,207,202,.3)", link: "categorie.html?c=solides-de-platon", cta: "Voir la collection" },
      { eyebrow: "Stages 2027", title: "Nos stages", text: "Deux journées pour comprendre et ressentir les formes. " + LOREM.slice(0, 50) + "…", img: "img/stage-solides.jpg", bg: "linear-gradient(120deg,#123332,#2c8f8a)", glow: "rgba(255,255,255,.18)", link: "categorie.html?c=stages", cta: "Voir les dates" },
    ];
    const featured = ["pilier-djed-t16", "pendentif-djed-t369", "dodecone-t120", "pendentif-dodecone-t24", "lampe-dodecaedre", "dode-harmo-atmospherique", "duo-compteur-electrique", "dodecaedre-666"].map(bySlug);
    document.getElementById("main").innerHTML = `
    <section class="une" aria-label="À la une"><div class="wrap une__grid">${une.map((u, i) => `
      <a class="une-card" href="${u.link}" style="--bg:${u.bg};--glow:${u.glow}">
        <div class="une-card__txt"><div class="eyebrow">${u.eyebrow}</div><h2>${u.title}</h2><p>${u.text}</p><span class="btn btn--primary">${u.cta}</span></div>
        <div class="une-card__img"><img src="${u.img}" alt="" ${i > 1 ? 'loading="lazy"' : ""}></div>
      </a>`).join("")}
    </div></section>

    ${reassuranceBand}

    <section class="section"><div class="wrap">
      <div class="section-head"><div><div class="eyebrow">Nos univers</div><h2>Explorer par catégorie</h2></div></div>
      <div class="cats">${Object.entries(CATS).map(([k, c]) => `<a class="cat" href="categorie.html?c=${k}"><img src="${c.img}" alt="" loading="lazy"><span>${c.name}<small>${PRODUCTS.filter(p => p.cats.includes(k)).length} produits</small></span></a>`).join("")}</div>
    </div></section>

    <section class="section section--soft"><div class="wrap">
      <div class="section-head"><div><div class="eyebrow">La boutique</div><h2>Produits populaires</h2></div><a class="link-arrow" href="categorie.html">Tous les produits</a></div>
      <div class="products">${featured.map(card).join("")}</div>
    </div></section>


    <section class="section section--soft"><div class="wrap seo">
      <div><div class="eyebrow">Formes Énergétiques</div><h2>Piliers Djed et Solides de Platon, fabriqués en France</h2><p>${LOREM}</p></div>
      <div><p>${LOREM2}</p><p>${LOREM}</p><a class="link-arrow" href="#">En savoir plus sur l'asso AGAV</a></div>
    </div></section>`;
  }

  /* ---------- Page : catégorie / recherche ---------- */
  function renderCategory() {
    const c = params.get("c"), q = (params.get("q") || "").trim().toLowerCase();
    let list = PRODUCTS.filter(p => (!c || p.cats.includes(c)) && (!q || p.name.toLowerCase().includes(q)));
    const title = q ? `Résultats pour « ${params.get("q")} »` : c && CATS[c] ? CATS[c].name : "Boutique";
    document.title = title + " | Formes Énergétiques";
    document.getElementById("main").innerHTML = `
    <section class="page-head"><div class="wrap">
      <div class="breadcrumb"><a href="index.html">Accueil</a><span>/</span>${c ? `<a href="categorie.html">Boutique</a><span>/</span>` : ""}${title}</div>
      <h1>${title}</h1><p class="cat-intro">${LOREM.slice(0, 180)}…</p>
    </div></section>
    <div class="wrap shop">
      <aside class="sidebar">
        <div class="widget"><h3>Prix</h3><input class="price-range" type="range" min="0" max="1600" value="1600">
          <div class="price-inputs"><input value="0" aria-label="Prix min"><span>–</span><input value="1600" aria-label="Prix max"><span>€</span></div></div>
        <div class="widget"><h3>Catégorie</h3>
          ${Object.entries(CATS).map(([k, v]) => `<label><input type="checkbox" data-cat="${k}" ${c === k ? "checked" : ""}> ${v.name} <span class="muted">(${PRODUCTS.filter(p => p.cats.includes(k)).length})</span></label>`).join("")}</div>
        <div class="widget"><h3>Trier par</h3><select class="select sort" style="width:100%"><option>Par défaut</option><option>Popularité</option><option>Prix croissant</option><option>Prix décroissant</option><option>Nouveautés</option></select></div>
        <div class="widget" style="border:0"><h3>Promotion</h3><label><input type="checkbox"> En promo</label></div>
      </aside>
      <div>
        <div class="shop-bar"><button class="btn btn--ghost filter-toggle" style="padding:8px 16px">Filtres</button><span>Affichage de 1–${list.length} sur ${list.length} résultats</span></div>
        ${list.length ? `<div class="products">${list.map(card).join("")}</div>` : `<p class="empty">Aucun produit ne correspond à votre recherche.</p>`}
        ${list.length > 2 ? `<nav class="pagination"><a href="#" class="is-active">1</a><a href="#">2</a><a href="#">→</a></nav>` : ""}
      </div>
    </div>`;
    document.querySelector(".filter-toggle").onclick = () => document.querySelector(".sidebar").classList.toggle("is-open");
    const draw = () => (document.querySelector(".shop .products").innerHTML = list.map(card).join(""));
    document.querySelectorAll("[data-cat]").forEach(cb => cb.onchange = () => {
      const on = [...document.querySelectorAll("[data-cat]:checked")].map(x => x.dataset.cat);
      list = PRODUCTS.filter(p => (!on.length || p.cats.some(k => on.includes(k))) && (!q || p.name.toLowerCase().includes(q))); draw();
      document.querySelector(".shop-bar span").textContent = `Affichage de 1–${list.length} sur ${list.length} résultats`;
    });
    document.querySelector(".price-range").oninput = e => { document.querySelectorAll(".price-inputs input")[1].value = e.target.value; };
    document.querySelector(".sort").onchange = e => {
      const v = e.target.selectedIndex;
      if (v === 2) list.sort((a, b) => a.price - b.price); else if (v === 3) list.sort((a, b) => b.price - a.price);
      document.querySelector(".shop .products").innerHTML = list.map(card).join("");
    };
  }

  /* ---------- Page : fiche produit ---------- */
  function renderProduct() {
    const p = bySlug(params.get("p")) || PRODUCTS[1];
    const cat = CATS[p.cats[0]];
    document.title = p.name + " | Formes Énergétiques";
    const gallery = [p.img, ...PRODUCTS.filter(x => x !== p && x.cats.includes(p.cats[0])).slice(0, 3).map(x => x.img)];
    const attrHtml = `<table class="variations-table">${p.attrs.map(k => {
      const a = ATTR[k];
      const opts = a.values.map(v => Array.isArray(v) ? (a.type === "date" ? [v[0], v[0] + " — " + v[1]] : [v[0], v[0]]) : [v, v]);
      return `<tr class="variation" data-attr="${a.label}"><th><label>${a.label}</label></th><td>${a.type === "swatch" ? `<span class="dot"></span>` : ""}<select class="select"><option value="">Choisir une option</option>${opts.map(o => `<option value="${o[0]}" data-color="${(a.values.find(v => Array.isArray(v) && v[0] === o[0]) || [])[1] || ""}">${o[1]}</option>`).join("")}</select></td></tr>`;
    }).join("")}</table><a href="#" class="reset-variations">Effacer</a>`;
    const specs = [["Référence", p.slug.toUpperCase().slice(0, 12)], ["Catégorie", p.cats.map(k => CATS[k].name).join(", ")], ...(p.stage ? [["Durée", "2 jours (14 h)"], ["Lieu", "Lorem ipsum, Gard"], ["Niveau", "Tous niveaux"]] : [["Matière", "Laiton massif usiné"], ["Dimensions", "Lorem ipsum"], ["Poids", "Lorem ipsum"], ["Fabrication", "France, par nos soins"]]), ...p.attrs.map(k => ["Déclinaison", ATTR[k].label])];
    const related = PRODUCTS.filter(x => x !== p && x.cats.some(c => p.cats.includes(c))).slice(0, 4);

    document.getElementById("main").innerHTML = `
    <section class="page-head" style="padding:20px 0"><div class="wrap"><div class="breadcrumb"><a href="index.html">Accueil</a><span>/</span><a href="categorie.html?c=${p.cats[0]}">${cat.name}</a><span>/</span>${p.name}</div></div></section>
    <div class="wrap product">
      <div class="gallery">
        <div class="gallery__main"><img src="img/${gallery[0]}" alt="${p.name}"></div>
        <div class="gallery__thumbs">${gallery.map((g, i) => `<button class="${i ? "" : "is-active"}" data-src="img/${g}"><img src="img/${g}" alt=""></button>`).join("")}</div>
      </div>
      <div class="summary">
        <div class="eyebrow">${cat.name}</div>
        <h1>${p.name}</h1>
        <div class="price">${euro(p.price)} <small>TTC</small></div>
        <ul class="bullets">${(p.stage ? ["Durée : 2 jours (14 h)", "Lieu : Lorem ipsum, Gard", "Niveau : tous niveaux", "Support de cours inclus"] : ["Matière : laiton massif usiné", "Dimensions : lorem ipsum", "Fabriqué en France par nos soins", "Livré dans son écrin"]).map(b => `<li>${b}</li>`).join("")}</ul>
        <p class="lead">${LOREM}</p>
        <div class="stock">${p.stage ? "Places disponibles" : "En stock – expédié sous 48 h"}</div>
        ${p.attrs.length ? `<div class="variations">${attrHtml}</div>` : ""}
        <div class="buy">
          <div class="qty"><button type="button" data-q="-1">−</button><input value="1" aria-label="Quantité"><button type="button" data-q="1">+</button></div>
          <button class="btn btn--dark add" ${p.attrs.length ? "disabled" : ""}>${p.stage ? "Réserver ma place" : "Ajouter au panier"}</button>
        </div>
        <button class="paypal-btn" type="button">Payer avec <b>Pay<span>Pal</span></b></button>
        <div class="mini-reas">${REAS.map(r => `<div>${r[0]}${r[1]}</div>`).join("")}</div>
        <div class="product-meta">UGS : ${p.slug.toUpperCase().slice(0, 12)} · Catégories : ${p.cats.map(k => `<a href="categorie.html?c=${k}">${CATS[k].name}</a>`).join(", ")}</div>
      </div>
    </div>

    <div class="wrap tabs">
      <div class="tabs__nav" role="tablist">
        ${["Caractéristiques & déclinaisons", "Utilisation", "Précautions", "Transporteurs", "Paiements"].map((t, i) => `<button class="${i ? "" : "is-active"}" data-tab="${i}">${t}</button>`).join("")}
      </div>
      <div class="tabs__panel is-active"><p>${LOREM}</p><table class="spec">${specs.map(s => `<tr><th>${s[0]}</th><td>${s[1]}</td></tr>`).join("")}</table></div>
      <div class="tabs__panel"><h3>Comment l'utiliser ?</h3><p>${LOREM}</p><p>${LOREM2}</p></div>
      <div class="tabs__panel"><div class="alert"><strong>Précaution d'emploi.</strong> ${LOREM.slice(0, 140)}…</div><p>${LOREM2}</p></div>
      <div class="tabs__panel"><p>${LOREM.slice(0, 120)}…</p><div class="carriers">
        <div class="carrier"><strong>Colissimo suivi</strong><span class="muted">48 h – 72 h · à partir de 6,90 €</span></div>
        <div class="carrier"><strong>Mondial Relay</strong><span class="muted">3 – 5 jours · à partir de 4,90 €</span></div>
        <div class="carrier"><strong>Retrait sur place</strong><span class="muted">Sur rendez-vous · gratuit</span></div></div></div>
      <div class="tabs__panel"><p>Paiement 100 % sécurisé. ${LOREM.slice(0, 110)}…</p><div class="pay-logos"><span>CB</span><span>VISA</span><span>MASTERCARD</span><span>PayPal</span><span>Virement</span><span>Chèque</span></div></div>
    </div>

    <section class="section"><div class="wrap">
      <div class="section-head"><div><div class="eyebrow">Vous aimerez aussi</div><h2>Produits apparentés</h2></div></div>
      <div class="products">${related.map(card).join("")}</div>
    </div></section>`;

    document.querySelectorAll(".gallery__thumbs button").forEach(b => b.onclick = () => {
      document.querySelector(".gallery__main img").src = b.dataset.src;
      document.querySelectorAll(".gallery__thumbs button").forEach(x => x.classList.toggle("is-active", x === b));
    });
    const addBtn = document.querySelector(".add"), sels = [...document.querySelectorAll(".variation select")];
    const check = () => { addBtn.disabled = sels.some(s => !s.value); document.querySelector(".reset-variations")?.classList.toggle("is-on", sels.some(s => s.value)); };
    sels.forEach(s => s.onchange = () => { const d = s.parentNode.querySelector(".dot"); if (d) d.style.background = s.selectedOptions[0].dataset.color || "transparent"; check(); });
    const rv = document.querySelector(".reset-variations"); if (rv) rv.onclick = e => { e.preventDefault(); sels.forEach(s => { s.value = ""; s.onchange(); }); };
    const qi = document.querySelector(".qty input");
    document.querySelectorAll(".qty button").forEach(b => b.onclick = () => (qi.value = Math.max(1, (+qi.value || 1) + +b.dataset.q)));
    document.querySelectorAll(".tabs__nav button").forEach(b => b.onclick = () => {
      document.querySelectorAll(".tabs__nav button").forEach(x => x.classList.toggle("is-active", x === b));
      document.querySelectorAll(".tabs__panel").forEach((x, i) => x.classList.toggle("is-active", i === +b.dataset.tab));
    });
    document.querySelector(".add").onclick = () => {
      const opts = {}; document.querySelectorAll(".variation").forEach(v => (opts[v.dataset.attr] = v.querySelector("select").value));
      addToCart(p.slug, Math.max(1, +qi.value || 1), opts);
    };
    document.querySelector(".paypal-btn").onclick = () => toast("Démo : redirection vers PayPal dans la version WooCommerce.");
  }

  /* ---------- Page : panier ---------- */
  function renderCart() {
    let cart = store.get();
    if (!cart.length) { cart = [{ key: "a", slug: "pendentif-djed-t369", qty: 1, opts: { "Couleur cordelette": "Turquoise", "Longueur": "50 cm" } }, { key: "b", slug: "lampe-dodecaedre", qty: 2, opts: { "Couleur dodé": "Or" } }]; store.set(cart); }
    const draw = () => {
      cart = store.get();
      const sub = cart.reduce((a, l) => a + bySlug(l.slug).price * l.qty, 0);
      const ship = sub >= 150 || !cart.length ? 0 : 6.9;
      document.getElementById("main").innerHTML = `
      <section class="page-head"><div class="wrap"><div class="breadcrumb"><a href="index.html">Accueil</a><span>/</span>Panier</div><h1>Panier</h1></div></section>
      ${cart.length ? `<div class="wrap cart">
        <div><table class="cart-table"><thead><tr><th>Produit</th><th>Prix</th><th>Quantité</th><th>Sous-total</th><th></th></tr></thead><tbody>
        ${cart.map((l, i) => { const p = bySlug(l.slug); return `<tr>
          <td><div class="cart-item"><img src="img/${p.img}" alt=""><div><a href="produit.html?p=${p.slug}" class="product-card__title" style="font-size:1.1rem">${p.name}</a>${Object.entries(l.opts).map(([k, v]) => `<small>${k} : ${v}</small>`).join("")}</div></div></td>
          <td>${euro(p.price)}</td>
          <td><div class="qty" style="display:inline-flex"><button data-i="${i}" data-q="-1">−</button><input value="${l.qty}" readonly><button data-i="${i}" data-q="1">+</button></div></td>
          <td><strong>${euro(p.price * l.qty)}</strong></td>
          <td><button class="remove" data-rm="${i}" aria-label="Retirer">×</button></td></tr>`; }).join("")}
        </tbody></table>
        <div class="coupon"><input placeholder="Code promo"><button class="btn btn--ghost">Appliquer</button></div></div>
        <aside class="totals"><h3>Total panier</h3>
          <div class="row"><span>Sous-total</span><span>${euro(sub)}</span></div>
          <div class="row"><span>Expédition</span><span>${ship ? "Colissimo : " + euro(ship) : "Offerte"}</span></div>
          <div class="row row--total"><span>Total TTC</span><span>${euro(sub + ship)}</span></div>
          <a class="btn btn--dark btn--block" href="#" style="margin-top:10px">Valider la commande</a>
          <button class="paypal-btn" style="margin-top:10px">Payer avec <b>Pay<span>Pal</span></b></button>
          <p class="muted" style="font-size:.78rem;margin-top:14px;text-align:center">${I.lock.replace("<svg", '<svg width="13" height="13" style="display:inline;vertical-align:-2px"')} Paiement sécurisé · livraison offerte dès 150 €</p>
        </aside></div>` : `<div class="wrap empty"><h2>Votre panier est vide</h2><p class="muted">${LOREM.slice(0, 80)}…</p><a class="btn btn--primary" href="categorie.html">Retour à la boutique</a></div>`}
`;
      document.querySelectorAll("[data-q][data-i]").forEach(b => b.onclick = () => { const c = store.get(); c[b.dataset.i].qty = Math.max(1, c[b.dataset.i].qty + +b.dataset.q); store.set(c); draw(); });
      document.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { const c = store.get(); c.splice(b.dataset.rm, 1); store.set(c); draw(); });
    };
    draw();
  }

  /* ---------- Page : mon compte ---------- */
  function renderAccount() {
    document.getElementById("main").innerHTML = `
    <section class="page-head"><div class="wrap"><div class="breadcrumb"><a href="index.html">Accueil</a><span>/</span>Mon compte</div><h1>Mon compte</h1></div></section>
    <div class="wrap account">
      <form class="form-card" onsubmit="return false"><h2>Connexion</h2>
        <div class="field"><label>Identifiant ou e-mail</label><input type="text"></div>
        <div class="field"><label>Mot de passe</label><input type="password"></div>
        <label style="display:flex;gap:8px;font-size:.85rem;margin-bottom:18px"><input type="checkbox" style="accent-color:var(--teal-dark)"> Se souvenir de moi</label>
        <button class="btn btn--dark">Se connecter</button> <a href="#" class="muted" style="font-size:.85rem;margin-left:12px">Mot de passe perdu ?</a></form>
      <form class="form-card" onsubmit="return false" style="background:var(--bg-soft);border:0"><h2>Créer un compte</h2>
        <div class="field"><label>Adresse e-mail</label><input type="email"></div>
        <div class="field"><label>Mot de passe</label><input type="password"></div>
        <p class="muted" style="font-size:.82rem">${LOREM.slice(0, 130)}…</p>
        <button class="btn btn--primary">S'inscrire</button></form>
    </div>`;
  }


  /* ---------- Page : à propos (Le Djed vu par l'asso AGAV) ---------- */
  function renderAbout() {
    const djed = PRODUCTS.filter(p => p.cats.includes("djed"));
    document.getElementById("main").innerHTML = `
    <section class="ab-hero"><div class="wrap ab-hero__grid">
      <div>
        <div class="breadcrumb"><a href="index.html">Accueil</a><span>/</span>À propos<span>/</span>Le Djed vu par l'asso AGAV</div>
        <div class="eyebrow" style="margin-top:28px">À propos · Asso AGAV</div>
        <h1>Le Djed, colonne de stabilité</h1>
        <p class="ab-lead">Symbole millénaire venu d'Égypte, le pilier Djed est au cœur du travail de l'association. ${LOREM.slice(0, 120)}…</p>
        <div class="ab-meta"><span>Lecture 4 min</span><span>Asso AGAV – Formes Énergétiques</span></div>
      </div>
      <figure class="ab-arch"><img src="img/djed-paysage.jpg" alt="Pilier Djed en aluminium posé sur un muret face aux cyprès"></figure>
    </div></section>

    <section class="ab-section"><div class="wrap ab-prose">
      <p class="ab-drop">${LOREM} ${LOREM2}</p>
      <p>${LOREM2} ${LOREM.slice(0, 150)}…</p>
    </div></section>

    <section class="ab-section ab-section--soft"><div class="wrap ab-split">
      <figure class="ab-photo"><img src="img/stage-djed.jpg" alt="Pilier Djed devant un bas-relief égyptien" loading="lazy"><figcaption>Le Djed, tel qu'il apparaît sur les bas-reliefs de Dendérah.</figcaption></figure>
      <div><div class="eyebrow">01 · Les origines</div><h2>Un symbole venu de l'Égypte ancienne</h2><p>${LOREM}</p><p>${LOREM2}</p></div>
    </div></section>

    <section class="ab-quote"><div class="wrap">
      <blockquote>« Lorem ipsum dolor sit amet, consectetur adipiscing elit : le Djed ne se regarde pas, il se ressent. »<cite>— Lorem Ipsum, fondateur de l'asso AGAV</cite></blockquote>
    </div></section>

    <section class="ab-section"><div class="wrap ab-split ab-split--rev">
      <div><div class="eyebrow">02 · Notre approche</div><h2>Usiné en France, pensé pour les lieux de vie</h2><p>${LOREM}</p>
        <ul class="ab-list"><li><strong>Proportions</strong> ${LOREM.slice(0, 70)}…</li><li><strong>Matières</strong> ${LOREM.slice(0, 70)}…</li><li><strong>Fabrication</strong> ${LOREM.slice(0, 70)}…</li></ul></div>
      <figure class="ab-photo ab-photo--tall"><img src="img/pilier-djed-t16-pour-les-lieux-de-vie.jpg" alt="Pilier Djed T16 en laiton poli" loading="lazy"></figure>
    </div></section>

    <section class="ab-range"><div class="wrap">
      <div class="eyebrow">03 · La gamme</div><h2>Du T3.2 au T3.69 : une famille de pendentifs</h2>
      <p class="muted" style="max-width:640px">${LOREM.slice(0, 160)}…</p>
      <figure><img src="img/bandeau-djed.jpg" alt="Sept pendentifs Djed, des tailles 3.2 à 3.69" loading="lazy"></figure>
    </div></section>

    <section class="ab-section"><div class="wrap">
      <div class="ab-pillars">
        ${[["Stabilité", "Ancrer un lieu, une personne."], ["Circulation", "Laisser l'énergie se déployer."], ["Harmonie", "Rééquilibrer les espaces de vie."]].map((x, i) => `<div><span class="ab-num">0${i + 1}</span><h3>${x[0]}</h3><p><em>${x[1]}</em> ${LOREM.slice(0, 110)}…</p></div>`).join("")}
      </div>
    </div></section>

    <section class="ab-section ab-section--soft"><div class="wrap">
      <div class="section-head"><div><div class="eyebrow">La collection</div><h2>Les Djed de la boutique</h2></div><a class="link-arrow" href="categorie.html?c=djed">Voir tous les Djed</a></div>
      <div class="products">${djed.map(card).join("")}</div>
    </div></section>

    <section class="ab-cta"><div class="wrap">
      <div><h2>Une question sur le Djed ?</h2><p>${LOREM.slice(0, 100)}…</p></div>
      <div class="ab-cta__btns"><a class="btn btn--primary" href="categorie.html?c=stages">Participer à un stage</a><a class="btn btn--ghost" href="tel:+33682893829" style="color:#fff">06 82 89 38 29</a></div>
    </div></section>`;
  }

  ({ apropos: renderAbout, home: renderHome, categorie: renderCategory, produit: renderProduct, panier: renderCart, compte: renderAccount })[page]?.();
})();
