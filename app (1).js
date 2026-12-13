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
      news_title: "📰 Новости Москвы", news_upd: "Обновлено {t}",
      news_err: "Новости недоступны — попробуем позже",
      just_now: "только что", min_ago: "{n} мин назад", hour_ago: "{n} ч назад",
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
      news_title: "📰 Moscow news", news_upd: "Updated {t}",
      news_err: "News unavailable — we'll try later",
      just_now: "just now", min_ago: "{n}m ago", hour_ago: "{n}h ago",
    },
  };

  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) { try { tg.ready(); tg.expand(); } catch (e) {} }

  let LANG = "ru";
  try {
    const code = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.language_code) || "ru";
    LANG = code && code.indexOf("ru") === 0 ? "ru" : "en";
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
          const lab = (c[LANG] || c.ru).replace(/\s*\(\+?\d+ ?₽\)\s*$/, "");
          parts.push((g[LANG] || g.ru) + ": " + lab);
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
      b.textContent = DATA.categories[cid][LANG] || DATA.categories[cid].ru;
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
    head.querySelector(".card-name").textContent = p[LANG] || p.ru;
    card.appendChild(head);

    const desc = document.createElement("div");
    desc.className = "card-desc";
    desc.textContent = p["desc_" + LANG] || p.desc_ru || "";
    card.appendChild(desc);

    const tags = (p.tags || []).map(function (t) {
      const e = DATA.tags[t]; return e ? (e[LANG] || e.ru) : "";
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
      lab.textContent = g[LANG] || g.ru;
      wrap.appendChild(lab);
      const pills = document.createElement("div");
      pills.className = "pills";
      g.choices.forEach(function (c) {
        const pill = document.createElement("button");
        pill.className = "pill" + (selOf(p.id)[gid] === c.id ? " active" : "");
        pill.textContent = c[LANG] || c.ru;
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
      nameEl.textContent = p ? (p[LANG] || p.ru) : l.pid;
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
    document.getElementById("langBtn").textContent = LANG === "ru" ? "EN" : "RU";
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
    LANG = LANG === "ru" ? "en" : "ru";
    SEL = {};
    applyLang();
    renderNewsIfAny();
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


  // ---------- новости Москвы (v4) ----------
  const NEWS_FEEDS = [
    "https://www.mos.ru/rss",
    "https://www.m24.ru/rss.xml",
    "https://vm.ru/rss",
    "https://tass.ru/rss/v2.xml"
  ];
  let NEWS_ITEMS = null, NEWS_TS = 0;
  function newsAgo(s) {
    let d = new Date(s);
    if (isNaN(d.getTime())) return "";
    const diff = (Date.now() - d.getTime()) / 60000;
    if (diff < 5) return T().just_now;
    if (diff < 60) return T().min_ago.replace("{n}", Math.floor(diff));
    if (diff < 1440) return T().hour_ago.replace("{n}", Math.floor(diff / 60));
    return d.toLocaleDateString([], { day: "2-digit", month: "2-digit" });
  }
  function renderNews(items, ts) {
    NEWS_ITEMS = items; NEWS_TS = ts;
    const sec = document.getElementById("news");
    const list = document.getElementById("newsList");
    if (!sec || !list) return;
    document.getElementById("newsTitle").textContent = T().news_title;
    sec.classList.remove("hidden");
    list.innerHTML = "";
    items.slice(0, 5).forEach(function (it) {
      const a = document.createElement(it.l ? "a" : "div");
      a.className = "news-item";
      const time = document.createElement("span");
      time.className = "news-time";
      time.textContent = newsAgo(it.d);
      const ttl = document.createElement("span");
      ttl.className = "news-text";
      ttl.textContent = it.t;
      a.appendChild(time);
      a.appendChild(ttl);
      if (it.l) {
        a.href = it.l;
        a.target = "_blank";
        a.rel = "noopener";
        a.onclick = function (ev) {
          if (tg && typeof tg.openLink === "function") { ev.preventDefault(); tg.openLink(it.l); }
        };
      }
      list.appendChild(a);
    });
    const upd = document.getElementById("newsUpd");
    if (upd) upd.textContent = T().news_upd.replace("{t}", new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  }
  function renderNewsIfAny() {
    if (NEWS_ITEMS && NEWS_ITEMS.length) renderNews(NEWS_ITEMS, NEWS_TS);
  }
  function fetchNews() {
    let cache = null;
    try { cache = JSON.parse(localStorage.getItem("nom_news") || "null"); } catch (e) {}
    const now = Date.now();
    const fresh = cache && cache.items && cache.items.length && (now - cache.ts < 5 * 60 * 1000);
    if (fresh) { renderNews(cache.items, cache.ts); return; }
    let i = 0;
    const load = function () {
      if (i >= NEWS_FEEDS.length) {
        if (cache && cache.items && cache.items.length) { renderNews(cache.items, cache.ts); return; }
        const sec = document.getElementById("news");
        if (sec) {
          sec.classList.remove("hidden");
          const upd = document.getElementById("newsUpd");
          if (upd) upd.textContent = T().news_err;
        }
        return;
      }
      const u = "https://api.allorigins.win/raw?url=" + encodeURIComponent(NEWS_FEEDS[i]);
      fetch(u).then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        return r.text();
      }).then(function (xml) {
        const doc = new DOMParser().parseFromString(xml, "text/xml");
        const nodes = doc.querySelectorAll("item");
        const items = [];
        for (let k = 0; k < nodes.length && items.length < 5; k++) {
          const el = nodes[k];
          const tt = ((el.querySelector("title") || {}).textContent || "").trim();
          const ln = ((el.querySelector("link") || {}).textContent || "").trim();
          const pd = ((el.querySelector("pubDate") || {}).textContent || "").trim();
          if (!tt) continue;
          items.push({ t: tt, l: ln, d: pd });
        }
        if (!items.length) throw new Error("empty");
        renderNews(items, Date.now());
        try { localStorage.setItem("nom_news", JSON.stringify({ items: items, ts: Date.now() })); } catch (e) {}
      }).catch(function () { i += 1; load(); });
    };
    load();
  }

  applyLang();
  fetchNews();
})();
