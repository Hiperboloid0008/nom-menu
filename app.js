(function () {
  const DATA = window.NOM_DATA;
  const EMOJI = {americano:"☕", cappuccino:"☕", masala:"🫖", blacktea:"🫖", greentea:"🍵", cocoa:"🍫", lemonade:"🍋", mors:"🫐", nightset:"🌙"};
  const I18N = {
    ru: {
      tagline: "Доставка к двери · 19:00–23:00",
      add: "В корзину", cart: "Корзина", total: "Итого",
      checkout: "Оформить заказ", clear: "Очистить",
      empty: "Корзина пуста", in_cart: "Добавлено ✅",
      sent: "Заказ отправлен в бота ✅ Открой чат — выбери слот доставки.",
      copy_hint: "Скопируй заказ и отправь боту в чат:",
      send_fail: "Заказ не отправился автоматически. Я скопировал его в буфер обмена — открой приложение заново через кнопку «Меню NOM» в чате с ботом.",
      open_bot: "Открыть бота", stock_left: "осталось",
    },
    en: {
      tagline: "Door delivery · 19:00–23:00",
      add: "Add to cart", cart: "Cart", total: "Total",
      checkout: "Checkout", clear: "Clear",
      empty: "Cart is empty", in_cart: "Added ✅",
      sent: "Order sent to the bot ✅ Open the chat — pick a delivery slot.",
      copy_hint: "Copy your order and send it to the bot:",
      send_fail: "The order was not sent automatically. I copied it to the clipboard — reopen the app via the «Меню NOM» button in the bot chat.",
      open_bot: "Open the bot", stock_left: "left",
    },
    fr: {
      tagline: "Livraison à la porte · 19:00–23:00",
      add: "Ajouter", cart: "Panier", total: "Total",
      checkout: "Commander", clear: "Vider",
      empty: "Panier vide", in_cart: "Ajouté ✅",
      sent: "Commande envoyée au bot ✅ Ouvre le chat — choisis le créneau de livraison.",
      copy_hint: "Copie ta commande et envoie-la au bot :",
      send_fail: "La commande n'a pas été envoyée automatiquement. Je l'ai copiée dans le presse-papiers — rouvre l'app via le bouton « Menu NOM » dans le chat du bot.",
      open_bot: "Ouvrir le bot", stock_left: "restant",
    },
    es: {
      tagline: "Entrega a la puerta · 19:00–23:00",
      add: "Añadir", cart: "Carrito", total: "Total",
      checkout: "Realizar pedido", clear: "Vaciar",
      empty: "Carrito vacío", in_cart: "Añadido ✅",
      sent: "Pedido enviado al bot ✅ Abre el chat — elige la franja de entrega.",
      copy_hint: "Copia tu pedido y envíalo al bot:",
      send_fail: "El pedido no se envió automáticamente. Lo he copiado al portapapeles: vuelve a abrir la app con el botón «Menú NOM» en el chat del bot.",
      open_bot: "Abrir el bot", stock_left: "quedan",
    },
  };

  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) { try { tg.ready(); tg.expand(); } catch (e) {} }

  const LANGS = ["ru", "en", "fr", "es"];
  const FLAGS = { ru: "🇷🇺", en: "🇬🇧", fr: "🇫🇷", es: "🇪🇸" };
  let LANG = "ru";
  try {
    const code = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.language_code) || "";
    let pref = "en";
    if (!code) pref = "ru";
    else if (LANGS.indexOf(code) >= 0) pref = code;
    else if (code.indexOf("ru") === 0) pref = "ru";
    else if (code.indexOf("fr") === 0) pref = "fr";
    else if (code.indexOf("es") === 0) pref = "es";
    LANG = pref;
  } catch (e) {}
  try {
    const saved = localStorage.getItem("nom_lang");
    if (saved && LANGS.indexOf(saved) >= 0) LANG = saved;
  } catch (e) {}
  const T = function () { return I18N[LANG]; };

  const themeBtn = document.getElementById("themeBtn");
  let THEME = "";
  try { THEME = localStorage.getItem("nom_theme") || ""; } catch (e) {}
  function sysLight() { return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches; }
  function resolvedTheme() {
    if (THEME === "light" || THEME === "dark") return THEME;
    return sysLight() ? "light" : "dark";
  }
  function applyTheme() {
    const cur = resolvedTheme();
    document.body.classList.toggle("theme-light", cur === "light");
    document.body.classList.toggle("theme-dark", cur === "dark");
    if (themeBtn) themeBtn.textContent = cur === "light" ? "🌙" : "☀️";
  }
  if (themeBtn) themeBtn.onclick = function () {
    THEME = resolvedTheme() === "light" ? "dark" : "light";
    try { localStorage.setItem("nom_theme", THEME); } catch (e) {}
    applyTheme();
  };
  try {
    window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", function () { if (!THEME) applyTheme(); });
  } catch (e) {}
  applyTheme();

  const P = {};
  DATA.products.forEach(function (p) { P[p.id] = p; });
  const CATS = Object.keys(DATA.categories);

  function byId(pid) { return P[pid]; }
  function delta(pid, gid, cid) {
    const g = (P[pid].options || {})[gid];
    if (!g) return 0;
    for (let i = 0; i < g.choices.length; i++) {
      if (g.choices[i].id === cid) return g.choices[i].delta || 0;
    }
    return 0;
  }
  function defaults(pid) {
    const sel = {};
    Object.keys(P[pid].options || {}).forEach(function (gid) {
      const ch = P[pid].options[gid].choices;
      if (ch && ch.length) sel[gid] = ch[0].id;
    });
    return sel;
  }
  function unitPrice(pid, sel) {
    let d = 0;
    Object.keys(sel).forEach(function (gid) { d += delta(pid, gid, sel[gid]); });
    return P[pid].price + d;
  }
  function optionsText(pid, sel) {
    const parts = [];
    Object.keys(P[pid].options || {}).forEach(function (gid) {
      const g = P[pid].options[gid];
      g.choices.forEach(function (c) {
        if (c.id === sel[gid]) {
          const lab = (c[LANG] || c.en || c.ru).replace(/\s*\(\+?\d+ ?₽\)\s*$/, "");
          parts.push((g[LANG] || g.en || g.ru) + ": " + lab);
        }
      });
    });
    return parts.join(" · ");
  }

  let SEL = {};
  let CART = {};
  try { CART = JSON.parse(localStorage.getItem("nom_cart") || "{}"); } catch (e) {}
  try {
    if (localStorage.getItem("nom_pending_order")) {
      CART = {};
      localStorage.removeItem("nom_pending_order");
    }
  } catch (e) {}
  function saveCart() { try { localStorage.setItem("nom_cart", JSON.stringify(CART)); } catch (e) {} }
  function cartKey(pid, sel) {
    return pid + "|" + Object.keys(sel).sort().map(function (g) { return g + ":" + sel[g]; }).join(",");
  }
  function cartCount() {
    return Object.values(CART).reduce(function (s, l) { return s + l.qty; }, 0);
  }
  function cartTotal() {
    return Object.values(CART).reduce(function (s, l) { return s + unitPrice(l.pid, l.sel) * l.qty; }, 0);
  }
  function selOf(pid) {
    if (!SEL[pid]) SEL[pid] = defaults(pid);
    return SEL[pid];
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    setTimeout(function () { el.classList.add("hidden"); }, 1900);
  }

  let activeCat = CATS[0];

  function renderCats() {
    const nav = document.getElementById("cats");
    nav.innerHTML = "";
    CATS.forEach(function (cid) {
      const b = document.createElement("button");
      b.className = "chip" + (cid === activeCat ? " active" : "");
      b.textContent = DATA.categories[cid][LANG] || DATA.categories[cid].en || DATA.categories[cid].ru;
      b.onclick = function () { activeCat = cid; renderCats(); renderList(); };
      nav.appendChild(b);
    });
  }

  function renderList() {
    const list = document.getElementById("list");
    list.innerHTML = "";
    DATA.products.filter(function (p) { return p.cat === activeCat; }).forEach(function (p) {
      list.appendChild(cardEl(p));
    });
  }

  function cardEl(p) {
    const card = document.createElement("div");
    card.className = "card";

    const head = document.createElement("div");
    head.className = "card-head";
    head.innerHTML = '<span class="card-emoji">' + (EMOJI[p.id] || "🍽") + '</span>'
      + '<span class="card-name"></span>'
      + '<span class="card-price" data-price="' + p.id + '">' + unitPrice(p.id, selOf(p.id)) + ' ₽</span>';
    head.querySelector(".card-name").textContent = p[LANG] || p.en || p.ru;
    card.appendChild(head);

    const desc = document.createElement("div");
    desc.className = "card-desc";
    desc.textContent = p["desc_" + LANG] || p.desc_en || p.desc_ru || "";
    card.appendChild(desc);

    const tags = (p.tags || []).map(function (t) {
      const e = DATA.tags[t]; return e ? (e[LANG] || e.en || e.ru) : "";
    }).filter(Boolean).join(" · ");
    if (tags) {
      const t = document.createElement("div");
      t.className = "card-tags";
      t.textContent = tags;
      card.appendChild(t);
    }

    Object.keys(p.options || {}).forEach(function (gid) {
      const g = p.options[gid];
      const wrap = document.createElement("div");
      wrap.className = "optgroup";
      const lab = document.createElement("div");
      lab.className = "optgroup-label";
      lab.textContent = g[LANG] || g.en || g.ru;
      wrap.appendChild(lab);
      const pills = document.createElement("div");
      pills.className = "pills";
      g.choices.forEach(function (c) {
        const pill = document.createElement("button");
        pill.className = "pill" + (selOf(p.id)[gid] === c.id ? " active" : "");
        pill.textContent = c[LANG] || c.en || c.ru;
        pill.onclick = function () {
          SEL[p.id][gid] = c.id;
          Array.prototype.forEach.call(pills.children, function (x) { x.classList.remove("active"); });
          pill.classList.add("active");
          card.querySelector('[data-price="' + p.id + '"]').textContent = unitPrice(p.id, selOf(p.id)) + " ₽";
        };
        pills.appendChild(pill);
      });
      wrap.appendChild(pills);
      card.appendChild(wrap);
    });

    const actions = document.createElement("div");
    actions.className = "card-actions";
    const qty = document.createElement("div");
    qty.className = "qty";
    qty.innerHTML = '<button data-a="minus">−</button><span data-qty="' + p.id + '">1</span><button data-a="plus">＋</button>';
    let q = 1;
    qty.querySelector('[data-a="minus"]').onclick = function () {
      q = Math.max(1, q - 1);
      qty.querySelector('[data-qty="' + p.id + '"]').textContent = q;
    };
    qty.querySelector('[data-a="plus"]').onclick = function () {
      q = Math.min(p.stock || 50, q + 1);
      qty.querySelector('[data-qty="' + p.id + '"]').textContent = q;
    };
    const add = document.createElement("button");
    add.className = "addbtn";
    add.textContent = T().add;
    add.onclick = function () {
      const sel = Object.assign({}, selOf(p.id));
      const key = cartKey(p.id, sel);
      const stock = p.stock || 50;
      const used = Object.values(CART).filter(function (l) { return l.pid === p.id; })
        .reduce(function (s, l) { return s + l.qty; }, 0);
      const room = stock - (used - (CART[key] ? CART[key].qty : 0));
      const cur = CART[key] || { pid: p.id, sel: sel, qty: 0 };
      cur.qty = Math.min(cur.qty + q, Math.max(0, room));
      if (cur.qty <= 0) { toast(T().stock_left + ": 0"); return; }
      CART[key] = cur;
      saveCart();
      refreshBar();
      toast(T().in_cart);
    };
    actions.appendChild(qty);
    actions.appendChild(add);
    card.appendChild(actions);
    return card;
  }

  function refreshBar() {
    const n = cartCount();
    const bar = document.getElementById("cartbar");
    if (n <= 0) { bar.classList.add("hidden"); return; }
    bar.classList.remove("hidden");
    document.getElementById("cartCount").textContent = n;
    document.getElementById("cartTotal").textContent = cartTotal();
  }

  function renderCart() {
    const box = document.getElementById("cartLines");
    box.innerHTML = "";
    const lines = Object.values(CART);
    if (!lines.length) {
      box.innerHTML = '<div class="cartline"><span class="meta"></span></div>';
      box.querySelector(".meta").textContent = T().empty;
    }
    lines.forEach(function (l) {
      const p = byId(l.pid);
      const row = document.createElement("div");
      row.className = "cartline";
      const meta = document.createElement("div");
      meta.className = "meta";
      const nameEl = document.createElement("b");
      nameEl.textContent = p ? (p[LANG] || p.en || p.ru) : l.pid;
      meta.appendChild(nameEl);
      const opts = optionsText(l.pid, l.sel);
      if (opts) {
        const optEl = document.createElement("div");
        optEl.className = "opts";
        optEl.textContent = opts;
        meta.appendChild(optEl);
      }
      const qtyIn = document.createElement("div");
      qtyIn.className = "qty-in";
      const minus = document.createElement("button");
      minus.textContent = "−";
      const span = document.createElement("span");
      span.textContent = l.qty;
      const plus = document.createElement("button");
      plus.textContent = "＋";
      function ch(d) {
        const line = CART[cartKey(l.pid, l.sel)];
        if (!line) return;
        line.qty += d;
        if (line.qty <= 0) delete CART[cartKey(l.pid, l.sel)]; else CART[cartKey(l.pid, l.sel)] = line;
        saveCart();
        renderCart();
        refreshBar();
      }
      minus.onclick = function () { ch(-1); };
      plus.onclick = function () { ch(1); };
      qtyIn.appendChild(minus); qtyIn.appendChild(span); qtyIn.appendChild(plus);
      const sum = document.createElement("div");
      sum.className = "sum";
      sum.textContent = unitPrice(l.pid, l.sel) * l.qty + " ₽";
      row.appendChild(meta);
      row.appendChild(qtyIn);
      row.appendChild(sum);
      box.appendChild(row);
    });
    document.getElementById("cartTotal2").textContent = cartTotal() + " ₽";
  }

  function orderText() {
    const lines = Object.values(CART).map(function (l) {
      const p = byId(l.pid);
      const opts = optionsText(l.pid, l.sel);
      return "• " + (p ? (p.ru + "/" + p.en) : l.pid) + (opts ? " (" + opts + ")" : "") + " × " + l.qty;
    });
    return lines.join("\n") + "\nИтого: " + cartTotal() + " ₽";
  }

  function openBot() {
    if (tg && typeof tg.openTelegramLink === "function") { tg.openTelegramLink("https://t.me/nom_dorm_bot"); }
    else { window.open("https://t.me/nom_dorm_bot", "_blank"); }
  }
  function checkout() {
    if (cartCount() <= 0) { toast(T().empty); return; }
    const items = Object.values(CART).map(function (l) { return { pid: l.pid, sel: l.sel, qty: l.qty }; });
    const payload = { type: "nom_order", items: items, total: cartTotal(), lang: LANG };
    if (tg && typeof tg.sendData === "function") {
      try { localStorage.setItem("nom_pending_order", JSON.stringify(payload)); } catch (e) {}
      try { tg.sendData(JSON.stringify(payload)); } catch (e) {}
      setTimeout(function () {
        try { localStorage.removeItem("nom_pending_order"); } catch (e) {}
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(orderText()).catch(function () {});
        }
        toast(T().send_fail);
        openBot();
      }, 1500);
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(orderText()).catch(function () {});
    }
    toast(T().copy_hint);
    openBot();
  }

  function applyLang() {
    document.documentElement.lang = LANG;
    document.getElementById("langBtn").textContent = FLAGS[LANG];
    document.getElementById("tagline").textContent = T().tagline;
    document.getElementById("cartLabel").textContent = T().cart;
    document.getElementById("cartTitle").textContent = T().cart;
    document.getElementById("totalLabel").textContent = T().total;
    document.getElementById("checkoutBtn").textContent = T().checkout;
    document.getElementById("clearCartBtn").textContent = T().clear;
    renderCats();
    renderList();
    renderCart();
    refreshBar();
  }

  document.getElementById("langBtn").onclick = function () {
    LANG = LANGS[(LANGS.indexOf(LANG) + 1) % LANGS.length];
    try { localStorage.setItem("nom_lang", LANG); } catch (e) {}
    SEL = {};
    applyLang();
  };
  document.getElementById("cartBtn").onclick = function () {
    document.getElementById("cartSheet").classList.remove("hidden");
    document.getElementById("sheetOverlay").classList.remove("hidden");
    renderCart();
  };
  document.getElementById("sheetOverlay").onclick = closeSheet;
  document.getElementById("closeCart").onclick = closeSheet;
  function closeSheet() {
    document.getElementById("cartSheet").classList.add("hidden");
    document.getElementById("sheetOverlay").classList.add("hidden");
  }
  document.getElementById("clearCartBtn").onclick = function () {
    CART = {}; saveCart(); renderCart(); refreshBar(); closeSheet();
  };
  document.getElementById("checkoutBtn").onclick = checkout;



  applyLang();
})();
