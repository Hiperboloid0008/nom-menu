window.NOM_DATA = {
 "categories": {
  "coffee": {
   "ru": "☕ Кофе",
   "en": "☕ Coffee",
   "desc_ru": "Варим на свежем зерне прямо перед выдачей",
   "desc_en": "Brewed on fresh beans right before handout"
  },
  "tea": {
   "ru": "🍵 Чай и какао",
   "en": "🍵 Tea & cocoa",
   "desc_ru": "Согревает вечер после пар",
   "desc_en": "Warms up your evening"
  },
  "cool": {
   "ru": "🥤 Освежающее",
   "en": "🥤 Fresh drinks",
   "desc_ru": "Домашние напитки без консервантов",
   "desc_en": "Homemade drinks, no preservatives"
  },
  "night": {
   "ru": "🌙 Ночь страны",
   "en": "🌙 Country night",
   "desc_ru": "Вечерний набор: попробуй вкус другой страны",
   "desc_en": "Evening set: taste another culture"
  }
 },
 "tags": {
  "hot": {
   "ru": "🔥 Горячее",
   "en": "🔥 Hot"
  },
  "cold": {
   "ru": "🧊 Со льдом",
   "en": "🧊 Served cold"
  },
  "caff": {
   "ru": "⚡ С кофеином",
   "en": "⚡ Caffeine"
  },
  "decaf": {
   "ru": "🌙 Без кофеина",
   "en": "🌙 Caffeine-free"
  },
  "halal": {
   "ru": "✅ Халяль",
   "en": "✅ Halal"
  },
  "veg": {
   "ru": "🌿 Вегетарианское",
   "en": "🌿 Veg"
  }
 },
 "products": [
  {
   "id": "americano",
   "cat": "coffee",
   "ru": "Американо",
   "en": "Americano",
   "desc_ru": "Свежемолотый зерно тёмной обжарки, 250 мл в бумажном стакане. Плотный и глубокий — бодрит лучше будильника.",
   "desc_en": "Freshly ground dark roast, 250 ml in a paper cup. Bold and deep — wakes you up better than any alarm.",
   "tags": [
    "hot",
    "caff",
    "halal",
    "veg"
   ],
   "options": {
    "milk": {
     "ru": "Молоко",
     "en": "Milk",
     "choices": [
      {
       "id": "none",
       "ru": "Без молока",
       "en": "No milk",
       "delta": 0
      },
      {
       "id": "reg",
       "ru": "Добавить молоко (+15 ₽)",
       "en": "Add regular milk (+15 ₽)",
       "delta": 15
      },
      {
       "id": "oat",
       "ru": "Овсяное (+30 ₽)",
       "en": "Oat milk (+30 ₽)",
       "delta": 30
      }
     ]
    },
    "sugar": {
     "ru": "Сахар",
     "en": "Sugar",
     "choices": [
      {
       "id": "s0",
       "ru": "Без сахара",
       "en": "No sugar",
       "delta": 0
      },
      {
       "id": "s1",
       "ru": "1 пакетик",
       "en": "1 packet",
       "delta": 0
      },
      {
       "id": "s2",
       "ru": "2 пакетика",
       "en": "2 packets",
       "delta": 0
      }
     ]
    }
   },
   "price": 100,
   "stock": 20
  },
  {
   "id": "cappuccino",
   "cat": "coffee",
   "ru": "Капучино",
   "en": "Cappuccino",
   "desc_ru": "Эспрессо + подогретое молоко с бархатной пенкой. Идеален, когда вечер длинный, а сил мало.",
   "desc_en": "Espresso + steamed milk with velvety foam. Perfect when the evening is long and the energy is short.",
   "tags": [
    "hot",
    "caff",
    "halal",
    "veg"
   ],
   "options": {
    "milk": {
     "ru": "Молоко",
     "en": "Milk",
     "choices": [
      {
       "id": "reg",
       "ru": "Обычное",
       "en": "Regular",
       "delta": 0
      },
      {
       "id": "oat",
       "ru": "Овсяное (+30 ₽)",
       "en": "Oat milk (+30 ₽)",
       "delta": 30
      }
     ]
    },
    "sugar": {
     "ru": "Сахар",
     "en": "Sugar",
     "choices": [
      {
       "id": "s0",
       "ru": "Без сахара",
       "en": "No sugar",
       "delta": 0
      },
      {
       "id": "s1",
       "ru": "1 пакетик",
       "en": "1 packet",
       "delta": 0
      },
      {
       "id": "s2",
       "ru": "2 пакетика",
       "en": "2 packets",
       "delta": 0
      }
     ]
    }
   },
   "price": 130,
   "stock": 20
  },
  {
   "id": "masala",
   "cat": "tea",
   "ru": "Масала-чай",
   "en": "Masala tea",
   "desc_ru": "Индийский чай со специями: кардамон, корица, имбирь и молоко. Настоящий масала — как на улицах Дели.",
   "desc_en": "Indian tea with spices: cardamom, cinnamon, ginger and milk. Real masala — like on the streets of Delhi.",
   "tags": [
    "hot",
    "decaf",
    "halal",
    "veg"
   ],
   "options": {
    "spice": {
     "ru": "Острота",
     "en": "Spice level",
     "choices": [
      {
       "id": "mild",
       "ru": "Мягко",
       "en": "Mild",
       "delta": 0
      },
      {
       "id": "med",
       "ru": "Средне",
       "en": "Medium",
       "delta": 0
      },
      {
       "id": "hot",
       "ru": "Остро",
       "en": "Hot",
       "delta": 0
      }
     ]
    },
    "milk": {
     "ru": "Молоко",
     "en": "Milk",
     "choices": [
      {
       "id": "reg",
       "ru": "Обычное",
       "en": "Regular",
       "delta": 0
      },
      {
       "id": "oat",
       "ru": "Овсяное (+30 ₽)",
       "en": "Oat milk (+30 ₽)",
       "delta": 30
      }
     ]
    }
   },
   "price": 120,
   "stock": 15
  },
  {
   "id": "blacktea",
   "cat": "tea",
   "ru": "Чай чёрный",
   "en": "Black tea",
   "desc_ru": "Классический чёрный в пакетике, 300 мл. Быстро, привычно, бодрит перед ночной сессией.",
   "desc_en": "Classic black tea bag, 300 ml. Quick, familiar, perfect before a night study session.",
   "tags": [
    "hot",
    "caff",
    "halal",
    "veg"
   ],
   "options": {
    "sugar": {
     "ru": "Сахар",
     "en": "Sugar",
     "choices": [
      {
       "id": "s0",
       "ru": "Без сахара",
       "en": "No sugar",
       "delta": 0
      },
      {
       "id": "s1",
       "ru": "1 пакетик",
       "en": "1 packet",
       "delta": 0
      },
      {
       "id": "s2",
       "ru": "2 пакетика",
       "en": "2 packets",
       "delta": 0
      }
     ]
    },
    "lemon": {
     "ru": "Лимон",
     "en": "Lemon",
     "choices": [
      {
       "id": "nolemon",
       "ru": "Без лимона",
       "en": "No lemon",
       "delta": 0
      },
      {
       "id": "lemon",
       "ru": "С долькой лимона",
       "en": "With a lemon slice",
       "delta": 0
      }
     ]
    }
   },
   "price": 60,
   "stock": 30
  },
  {
   "id": "greentea",
   "cat": "tea",
   "ru": "Чай зелёный",
   "en": "Green tea",
   "desc_ru": "Лёгкий зелёный чай — тишина в голове перед дедлайном.",
   "desc_en": "Light green tea — a moment of calm before the deadline.",
   "tags": [
    "hot",
    "caff",
    "halal",
    "veg"
   ],
   "options": {
    "sugar": {
     "ru": "Сахар",
     "en": "Sugar",
     "choices": [
      {
       "id": "s0",
       "ru": "Без сахара",
       "en": "No sugar",
       "delta": 0
      },
      {
       "id": "s1",
       "ru": "1 пакетик",
       "en": "1 packet",
       "delta": 0
      },
      {
       "id": "s2",
       "ru": "2 пакетика",
       "en": "2 packets",
       "delta": 0
      }
     ]
    }
   },
   "price": 60,
   "stock": 30
  },
  {
   "id": "cocoa",
   "cat": "tea",
   "ru": "Какао",
   "en": "Cocoa",
   "desc_ru": "Горячий шоколад с молоком — как после прогулки в минус пятнадцать.",
   "desc_en": "Hot chocolate with milk — exactly what you need after a walk in -15°C.",
   "tags": [
    "hot",
    "decaf",
    "halal",
    "veg"
   ],
   "options": {
    "milk": {
     "ru": "Молоко",
     "en": "Milk",
     "choices": [
      {
       "id": "reg",
       "ru": "Обычное",
       "en": "Regular",
       "delta": 0
      },
      {
       "id": "oat",
       "ru": "Овсяное (+30 ₽)",
       "en": "Oat milk (+30 ₽)",
       "delta": 30
      }
     ]
    },
    "sugar": {
     "ru": "Сахар",
     "en": "Sugar",
     "choices": [
      {
       "id": "s0",
       "ru": "Без сахара",
       "en": "No sugar",
       "delta": 0
      },
      {
       "id": "s1",
       "ru": "1 пакетик",
       "en": "1 packet",
       "delta": 0
      },
      {
       "id": "s2",
       "ru": "2 пакетика",
       "en": "2 packets",
       "delta": 0
      }
     ]
    }
   },
   "price": 100,
   "stock": 15
  },
  {
   "id": "lemonade",
   "cat": "cool",
   "ru": "Домашний лимонад",
   "en": "Homemade lemonade",
   "desc_ru": "Лимон, мята и чуть-чуть сахара. Готовим сами каждое утро — без консервантов.",
   "desc_en": "Lemon, mint and a touch of sugar. Made fresh every morning — no preservatives.",
   "tags": [
    "cold",
    "decaf",
    "halal",
    "veg"
   ],
   "options": {
    "ice": {
     "ru": "Лёд",
     "en": "Ice",
     "choices": [
      {
       "id": "with",
       "ru": "С льдом",
       "en": "With ice",
       "delta": 0
      },
      {
       "id": "noice",
       "ru": "Без льда",
       "en": "No ice",
       "delta": 0
      }
     ]
    }
   },
   "price": 80,
   "stock": 15
  },
  {
   "id": "mors",
   "cat": "cool",
   "ru": "Морс клюквенный",
   "en": "Cranberry mors",
   "desc_ru": "Терпкий клюквенный морс домашнего приготовления. Кисло, полезно, по-русски.",
   "desc_en": "Tart homemade cranberry drink. Sour, healthy, authentically Russian.",
   "tags": [
    "cold",
    "decaf",
    "halal",
    "veg"
   ],
   "options": {
    "ice": {
     "ru": "Лёд",
     "en": "Ice",
     "choices": [
      {
       "id": "with",
       "ru": "С льдом",
       "en": "With ice",
       "delta": 0
      },
      {
       "id": "noice",
       "ru": "Без льда",
       "en": "No ice",
       "delta": 0
      }
     ]
    }
   },
   "price": 80,
   "stock": 15
  },
  {
   "id": "nightset",
   "cat": "night",
   "ru": "Набор «Ночь страны»",
   "en": "Country night set",
   "desc_ru": "Чай, сладости и брелок с флагом случайной страны. Каждый вечер — новая культура в твоей комнате.",
   "desc_en": "Tea, sweets and a random country flag keychain. Every evening — a new culture in your room.",
   "tags": [
    "hot",
    "halal",
    "veg"
   ],
   "price": 180,
   "stock": 10
  }
 ]
};
