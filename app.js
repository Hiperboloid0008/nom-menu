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
      qn_facts: "Факты", qn_orders: "Заказы", qn_info: "Инфо",
      facts_title: "Факты о напитках", orders_title: "Мои заказы", info_title: "Инфо",
      no_orders: "Заказов пока нет — собери корзину и оформи первый!",
      orders_hint: "Здесь сохраняются заказы, оформленные в этом приложении.",
      status_sent: "Отправлен в бот ✅",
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
      qn_facts: "Facts", qn_orders: "Orders", qn_info: "Info",
      facts_title: "Drink facts", orders_title: "My orders", info_title: "Info",
      no_orders: "No orders yet — fill your cart and make the first one!",
      orders_hint: "Orders placed in this app are saved here.",
      status_sent: "Sent to the bot ✅",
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
      qn_facts: "Faits", qn_orders: "Commandes", qn_info: "Infos",
      facts_title: "Faits sur les boissons", orders_title: "Mes commandes", info_title: "Infos",
      no_orders: "Pas encore de commandes — remplis le panier et lance la première !",
      orders_hint: "Les commandes passées dans cette app sont enregistrées ici.",
      status_sent: "Envoyé au bot ✅",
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
      qn_facts: "Datos", qn_orders: "Pedidos", qn_info: "Info",
      facts_title: "Datos sobre bebidas", orders_title: "Mis pedidos", info_title: "Info",
      no_orders: "Todavía no hay pedidos: ¡llena el carrito y haz el primero!",
      orders_hint: "Aquí se guardan los pedidos hechos en esta app.",
      status_sent: "Enviado al bot ✅",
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
    try {
      const hist = JSON.parse(localStorage.getItem("nom_orders") || "[]");
      hist.unshift({ ts: Date.now(), items: items.map(function (l) {
        const pp = byId(l.pid);
        return { id: l.pid, name: pp ? (pp[LANG] || pp.ru || pp.en || l.pid) : l.pid, sel: optionsText(l.pid, l.sel), qty: l.qty, sum: unitPrice(l.pid, l.sel) * l.qty };
      }), total: cartTotal() });
      localStorage.setItem("nom_orders", JSON.stringify(hist.slice(0, 20)));
    } catch (e) {}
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
    if (window.NOM_PAGES) window.NOM_PAGES.refresh();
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

  /* ================= NOM PAGES v6: факты · заказы · инфо ================= */
  const FACTS = {
    americano: {
      ru: "Американо родился в Италии во время Второй мировой: солдатам из США эспрессо показался слишком крепким, и они разбавили его горячей водой. Случайность стала классикой.",
      en: "Americano was born in Italy during WWII: American soldiers found espresso too strong and diluted it with hot water. An accident became a classic.",
      fr: "L'americano est né en Italie pendant la Seconde Guerre mondiale : les soldats américains trouvaient l'espresso trop fort et l'ont allongé d'eau chaude. Un accident devenu classique.",
      es: "El americano nació en Italia durante la Segunda Guerra Mundial: a los soldados estadounidenses les parecía demasiado fuerte el espresso y lo alargaron con agua caliente. Un accidente convertido en clásico."
    },
    cappuccino: {
      ru: "Капучино назван в честь монахов-капуцинов: цвет напитка с пенкой напоминает цвет их рясы.",
      en: "Cappuccino is named after the Capuchin friars: the colour of the drink with foam resembles their robes.",
      fr: "Le cappuccino doit son nom aux moines capucins : la couleur de la boisson avec sa mousse rappelle celle de leur robe.",
      es: "El capuchino debe su nombre a los monjes capuchinos: el color de la bebida con espuma recuerda el de sus hábitos."
    },
    masala: {
      ru: "В Индии нет единого рецепта масала-чая: у каждой семьи свой баланс кардамона, корицы и имбиря. Кардамон индийцы называют «царицей специй».",
      en: "In India there is no single masala chai recipe: every family balances cardamom, cinnamon and ginger in its own way. Indians call cardamom the queen of spices.",
      fr: "En Inde, il n'existe pas une seule recette de masala chai : chaque famille dose cardamome, cannelle et gingembre à sa façon. Les Indiens appellent la cardamome « la reine des épices ».",
      es: "En India no existe una única receta de té masala: cada familia dosifica cardamomo, canela y jengibre a su manera. Los indios llaman al cardamomo «la reina de las especias»."
    },
    blacktea: {
      ru: "Чёрный и зелёный чай делают из одного и того же листа — вся разница только в ферментации.",
      en: "Black and green tea come from the very same leaf — the only difference is fermentation.",
      fr: "Thé noir et thé vert proviennent de la même feuille — la seule différence est la fermentation.",
      es: "El té negro y el té verde provienen de la misma hoja: la única diferencia es la fermentación."
    },
    greentea: {
      ru: "В Японии зелёный чай пьют перед медитацией: L-теанин в его составе бодрит тело и успокаивает голову одновременно.",
      en: "In Japan green tea is drunk before meditation: its L-theanine energizes the body and calms the mind at the same time.",
      fr: "Au Japon, on boit du thé vert avant la méditation : la L-théanine qu'il contient dynamise le corps et apaise l'esprit en même temps.",
      es: "En Japón se bebe té verde antes de meditar: su L-teanina activa el cuerpo y calma la mente al mismo tiempo."
    },
    cocoa: {
      ru: "Ацтеки считали какао подарком богов и пили его холодным с перцем чили — сахар в напитке появился гораздо позже.",
      en: "The Aztecs considered cocoa a gift from the gods and drank it cold with chili peppers — sugar arrived in the drink much later.",
      fr: "Les Aztèques considéraient le cacao comme un don des dieux et le buvaient froid avec du piment — le sucre n'est arrivé dans la boisson que bien plus tard.",
      es: "Los aztecas consideraban el cacao un regalo de los dioses y lo bebían frío con chile: el azúcar llegó a la bebida mucho después."
    },
    lemonade: {
      ru: "Лимонад появился во Франции в XVII веке, когда лимонный сок начали смешивать с медовой газированной водой.",
      en: "Lemonade appeared in 17th-century France, when lemon juice was first mixed with honeyed sparkling water.",
      fr: "La limonade est née en France au XVIIe siècle, quand on a commencé à mélanger le jus de citron à de l'eau pétillante au miel.",
      es: "La limonada nació en Francia en el siglo XVII, cuando se empezó a mezclar el jugo de limón con agua con gas y miel."
    },
    mors: {
      ru: "Морс — древнерусский напиток: его варили из ягод и подавали даже на царских пирах.",
      en: "Mors is an ancient Russian drink: it was brewed from berries and served even at the tsar's feasts.",
      fr: "Le mors est une boisson russe ancienne : préparée à partir de baies, elle était servie même aux banquets des tsars.",
      es: "El mors es una bebida rusa antigua: se preparaba con bayas y se servía incluso en los banquetes de los zares."
    },
    nightset: {
      ru: "Вечерний чай — ритуал многих культур: в Турции его пьют из стаканов-тюльпанов, а в Марокко наливают с мятой в три захода.",
      en: "Evening tea is a ritual across cultures: in Turkey it is drunk from tulip-shaped glasses, in Morocco it is poured with mint in three rounds.",
      fr: "Le thé du soir est un rituel dans de nombreuses cultures : en Turquie on le boit dans des verres tulipe, au Maroc on le verse à la menthe en trois tours.",
      es: "El té de la noche es un ritual en muchas culturas: en Turquía se bebe en vasos de tulipán y en Marruecos se sirve con menta en tres rondas."
    }
  };
  const INFO_HTML = {
    ru: "<div class='info-block'><b>NOM — еда в общагу</b>Мини-магазин от основателей: выбирай напитки в меню, оформляй заказ — и мы приносим его к двери в вечерний слот 19:00–23:00.</div><div class='info-block'><b>Как это работает</b>1. Собери заказ в меню<br>2. Оформи — он уйдёт в бота<br>3. Подтверди слот доставки в чате<br>4. Ждём стук в твою дверь</div><div class='info-block'><b>Оплата</b>Перевод по СБП. Реквизиты бот присылает вместе с подтверждением заказа.</div><div class='info-block'><b>Контакты</b>Бот: @nom_dorm_bot<br>Вопросы, идеи, пожелания (халяль, вег) — пиши в чат бота.</div>",
    en: "<div class='info-block'><b>NOM — snacks to your door</b>A mini-shop run by residents: pick your drinks in the menu, place the order — we bring it to your door in the evening slot 19:00–23:00.</div><div class='info-block'><b>How it works</b>1. Build your order in the menu<br>2. Checkout — it goes to the bot<br>3. Confirm the delivery slot in chat<br>4. Wait for the knock at your door</div><div class='info-block'><b>Payment</b>SBP instant transfer. The bot sends the payment details together with the order confirmation.</div><div class='info-block'><b>Contacts</b>Bot: @nom_dorm_bot<br>Questions, ideas, special requests (halal, veg) — just write in the bot chat.</div>",
    fr: "<div class='info-block'><b>NOM — à manger à ta porte</b>Un mini-magasin tenu par les résidents : choisis tes boissons dans le menu, valide la commande — on te l'apporte à la porte dans le créneau du soir 19:00–23:00.</div><div class='info-block'><b>Comment ça marche</b>1. Compose ta commande dans le menu<br>2. Valide — elle part vers le bot<br>3. Confirme le créneau de livraison dans le chat<br>4. On frappe à ta porte</div><div class='info-block'><b>Paiement</b>Virement instantané SBP. Le bot envoie les coordonnées de paiement avec la confirmation de la commande.</div><div class='info-block'><b>Contacts</b>Bot : @nom_dorm_bot<br>Questions, idées, demandes spéciales (halal, végé) — écris dans le chat du bot.</div>",
    es: "<div class='info-block'><b>NOM — comida a tu puerta</b>Una mini-tienda gestionada por residentes: elige tus bebidas en el menú, haz el pedido — te lo llevamos a la puerta en la franja nocturna 19:00–23:00.</div><div class='info-block'><b>Cómo funciona</b>1. Arma tu pedido en el menú<br>2. Confirma — va al bot<br>3. Elige la franja de entrega en el chat<br>4. Espera el toque en tu puerta</div><div class='info-block'><b>Pago</b>Transferencia instantánea SBP. El bot envía los datos de pago junto con la confirmación del pedido.</div><div class='info-block'><b>Contactos</b>Bot: @nom_dorm_bot<br>Preguntas, ideas y peticiones (halal, veg) — escribe en el chat del bot.</div>"
  };

  function openPage(id) {
    document.querySelectorAll(".page").forEach(function (pg) { pg.classList.add("hidden"); });
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove("hidden");
      el.scrollTop = 0;
      if (tg && tg.HapticFeedback) { try { tg.HapticFeedback.impactOccurred("light"); } catch (e) {} }
    }
  }
  function closePages() {
    document.querySelectorAll(".page").forEach(function (pg) { pg.classList.add("hidden"); });
  }

  function renderFacts() {
    const box = document.getElementById("factsList");
    if (!box) return;
    box.innerHTML = "";
    DATA.products.forEach(function (p) {
      const card = document.createElement("div");
      card.className = "fact-card";
      const img = document.createElement("img");
      img.src = "drinks/" + p.id + ".gif";
      img.alt = p.ru || p.en || p.id;
      img.loading = "lazy";
      card.appendChild(img);
      const meta = document.createElement("div");
      const nameEl = document.createElement("div");
      nameEl.className = "fc-name";
      nameEl.textContent = (EMOJI[p.id] || "🥤") + " " + (p[LANG] || p.en || p.ru);
      const txt = document.createElement("div");
      txt.className = "fc-text";
      const f = FACTS[p.id];
      txt.textContent = f ? (f[LANG] || f.en || f.ru) : "";
      meta.appendChild(nameEl);
      meta.appendChild(txt);
      card.appendChild(meta);
      box.appendChild(card);
    });
  }

  function renderOrders() {
    const box = document.getElementById("ordersList");
    if (!box) return;
    box.innerHTML = "";
    let hist = [];
    try { hist = JSON.parse(localStorage.getItem("nom_orders") || "[]"); } catch (e) {}
    if (!hist.length) {
      const d = document.createElement("div");
      d.className = "hint";
      d.textContent = T().no_orders;
      box.appendChild(d);
      const ob = document.createElement("button");
      ob.className = "primary";
      ob.textContent = T().open_bot;
      ob.onclick = openBot;
      box.appendChild(ob);
      return;
    }
    const h = document.createElement("div");
    h.className = "hint";
    h.textContent = T().orders_hint;
    box.appendChild(h);
    hist.forEach(function (o) {
      const line = document.createElement("div");
      line.className = "order-line";
      const head = document.createElement("div");
      head.style.cssText = "display:flex;justify-content:space-between;gap:10px;align-items:baseline;";
      const dt = document.createElement("span");
      dt.className = "ol-date";
      const dd = new Date(o.ts);
      dt.textContent = dd.toLocaleDateString() + " " + dd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const st = document.createElement("span");
      st.className = "ol-status";
      st.textContent = T().status_sent;
      head.appendChild(dt);
      head.appendChild(st);
      line.appendChild(head);
      const ul = document.createElement("div");
      ul.className = "order-items";
      ul.textContent = o.items.map(function (it) { return "• " + it.name + (it.sel ? " (" + it.sel + ")" : "") + " × " + it.qty; }).join("\n");
      line.appendChild(ul);
      const sum = document.createElement("div");
      sum.className = "ol-sum";
      sum.textContent = T().total + ": " + o.total + " ₽";
      line.appendChild(sum);
      box.appendChild(line);
    });
  }

  function renderInfo() {
    const box = document.getElementById("infoBody");
    if (!box) return;
    box.innerHTML = INFO_HTML[LANG] || INFO_HTML.en || INFO_HTML.ru;
  }

  function refreshPages() {
    const map = { qnFacts: "qn_facts", qnOrders: "qn_orders", qnInfo: "qn_info", factsTitle: "facts_title", ordersTitle: "orders_title", infoTitle: "info_title" };
    Object.keys(map).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.textContent = T()[map[id]];
    });
    renderFacts();
    renderOrders();
    renderInfo();
  }
  window.NOM_PAGES = { refresh: refreshPages, open: openPage, close: closePages };

  document.querySelectorAll(".qbtn").forEach(function (b) {
    b.onclick = function () { openPage(b.getAttribute("data-page")); };
  });
  document.querySelectorAll(".backbtn").forEach(function (b) {
    b.onclick = closePages;
  });
  /* параметры из кнопок бота: ?page=facts / ?page=orders / ?page=info */
  try {
    const q = new URLSearchParams(location.search);
    const start = (q.get("page") || "").toLowerCase();
    if (start === "facts") setTimeout(function () { openPage("pageFacts"); }, 350);
    else if (start === "orders") setTimeout(function () { openPage("pageOrders"); }, 350);
    else if (start === "info") setTimeout(function () { openPage("pageInfo"); }, 350);
  } catch (e) {}


  applyLang();
})();
