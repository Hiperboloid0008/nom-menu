window.NOM_DATA = {
  "categories": {
    "coffee": {
      "ru": "☕ Кофе",
      "en": "☕ Coffee",
      "desc_ru": "Варим на свежем зерне прямо перед выдачей",
      "desc_en": "Brewed on fresh beans right before handout",
      "fr": "☕ Café",
      "es": "☕ Café"
    },
    "tea": {
      "ru": "🍵 Чай и какао",
      "en": "🍵 Tea & cocoa",
      "desc_ru": "Согревает вечер после пар",
      "desc_en": "Warms up your evening",
      "fr": "🍵 Thé & cacao",
      "es": "🍵 Té y cacao"
    },
    "cool": {
      "ru": "🥤 Освежающее",
      "en": "🥤 Fresh drinks",
      "desc_ru": "Домашние напитки без консервантов",
      "desc_en": "Homemade drinks, no preservatives",
      "fr": "🥤 Boissons fraîches",
      "es": "🥤 Bebidas frescas"
    },
    "night": {
      "ru": "🌙 Ночь страны",
      "en": "🌙 Country night",
      "desc_ru": "Вечерний набор: попробуй вкус другой страны",
      "desc_en": "Evening set: taste another culture",
      "fr": "🌙 Nuit du pays",
      "es": "🌙 Noche del país"
    }
  },
  "tags": {
    "hot": {
      "ru": "🔥 Горячее",
      "en": "🔥 Hot",
      "fr": "🔥 Chaud",
      "es": "🔥 Caliente"
    },
    "cold": {
      "ru": "🧊 Со льдом",
      "en": "🧊 Served cold",
      "fr": "🧊 Glacé",
      "es": "🧊 Frío"
    },
    "caff": {
      "ru": "⚡ С кофеином",
      "en": "⚡ Caffeine",
      "fr": "⚡ Caféine",
      "es": "⚡ Cafeína"
    },
    "decaf": {
      "ru": "🌙 Без кофеина",
      "en": "🌙 Caffeine-free",
      "fr": "🌙 Sans caféine",
      "es": "🌙 Sin cafeína"
    },
    "halal": {
      "ru": "✅ Халяль",
      "en": "✅ Halal",
      "fr": "✅ Halal",
      "es": "✅ Halal"
    },
    "veg": {
      "ru": "🌿 Вегетарианское",
      "en": "🌿 Veg",
      "fr": "🌿 Végétarien",
      "es": "🌿 Vegetariano"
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
              "delta": 0,
              "fr": "Sans lait",
              "es": "Sin leche"
            },
            {
              "id": "reg",
              "ru": "Добавить молоко (+15 ₽)",
              "en": "Add regular milk (+15 ₽)",
              "delta": 15,
              "fr": "Ajouter du lait (+15 ₽)",
              "es": "Añadir leche (+15 ₽)"
            },
            {
              "id": "oat",
              "ru": "Овсяное (+30 ₽)",
              "en": "Oat milk (+30 ₽)",
              "delta": 30,
              "fr": "Lait d'avoine (+30 ₽)",
              "es": "Leche de avena (+30 ₽)"
            }
          ],
          "fr": "Lait",
          "es": "Leche"
        },
        "sugar": {
          "ru": "Сахар",
          "en": "Sugar",
          "choices": [
            {
              "id": "s0",
              "ru": "Без сахара",
              "en": "No sugar",
              "delta": 0,
              "fr": "Sans sucre",
              "es": "Sin azúcar"
            },
            {
              "id": "s1",
              "ru": "1 пакетик",
              "en": "1 packet",
              "delta": 0,
              "fr": "1 sachet",
              "es": "1 sobre"
            },
            {
              "id": "s2",
              "ru": "2 пакетика",
              "en": "2 packets",
              "delta": 0,
              "fr": "2 sachets",
              "es": "2 sobres"
            }
          ],
          "fr": "Sucre",
          "es": "Azúcar"
        }
      },
      "price": 100,
      "stock": 20,
      "fr": "Américano",
      "es": "Americano",
      "desc_fr": "Café fraîchement moulu, torréfaction foncée, 250 ml dans un gobelet en papier. Puissant et profond — réveille mieux qu'un réveil.",
      "desc_es": "Café de molienda fresca, tueste oscuro, 250 ml en vaso de papel. Intenso y profundo — despierta mejor que cualquier alarma."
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
              "delta": 0,
              "fr": "Ordinaire",
              "es": "Normal"
            },
            {
              "id": "oat",
              "ru": "Овсяное (+30 ₽)",
              "en": "Oat milk (+30 ₽)",
              "delta": 30,
              "fr": "Lait d'avoine (+30 ₽)",
              "es": "Leche de avena (+30 ₽)"
            }
          ],
          "fr": "Lait",
          "es": "Leche"
        },
        "sugar": {
          "ru": "Сахар",
          "en": "Sugar",
          "choices": [
            {
              "id": "s0",
              "ru": "Без сахара",
              "en": "No sugar",
              "delta": 0,
              "fr": "Sans sucre",
              "es": "Sin azúcar"
            },
            {
              "id": "s1",
              "ru": "1 пакетик",
              "en": "1 packet",
              "delta": 0,
              "fr": "1 sachet",
              "es": "1 sobre"
            },
            {
              "id": "s2",
              "ru": "2 пакетика",
              "en": "2 packets",
              "delta": 0,
              "fr": "2 sachets",
              "es": "2 sobres"
            }
          ],
          "fr": "Sucre",
          "es": "Azúcar"
        }
      },
      "price": 130,
      "stock": 20,
      "fr": "Cappuccino",
      "es": "Capuchino",
      "desc_fr": "Espresso + lait chaud avec une mousse veloutée. Parfait quand la soirée est longue et l'énergie courte.",
      "desc_es": "Espresso + leche caliente con espuma aterciopelada. Perfecto cuando la noche es larga y las fuerzas pocas."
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
              "delta": 0,
              "fr": "Doux",
              "es": "Suave"
            },
            {
              "id": "med",
              "ru": "Средне",
              "en": "Medium",
              "delta": 0,
              "fr": "Moyen",
              "es": "Medio"
            },
            {
              "id": "hot",
              "ru": "Остро",
              "en": "Hot",
              "delta": 0,
              "fr": "Fort",
              "es": "Fuerte"
            }
          ],
          "fr": "Piquant",
          "es": "Picante"
        },
        "milk": {
          "ru": "Молоко",
          "en": "Milk",
          "choices": [
            {
              "id": "reg",
              "ru": "Обычное",
              "en": "Regular",
              "delta": 0,
              "fr": "Ordinaire",
              "es": "Normal"
            },
            {
              "id": "oat",
              "ru": "Овсяное (+30 ₽)",
              "en": "Oat milk (+30 ₽)",
              "delta": 30,
              "fr": "Lait d'avoine (+30 ₽)",
              "es": "Leche de avena (+30 ₽)"
            }
          ],
          "fr": "Lait",
          "es": "Leche"
        }
      },
      "price": 120,
      "stock": 15,
      "fr": "Thé masala",
      "es": "Té masala",
      "desc_fr": "Thé indien aux épices : cardamome, cannelle, gingembre et lait. Un vrai masala, comme dans les rues de Delhi.",
      "desc_es": "Té indio con especias: cardamomo, canela, jengibre y leche. Un masala auténtico, como en las calles de Delhi."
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
              "delta": 0,
              "fr": "Sans sucre",
              "es": "Sin azúcar"
            },
            {
              "id": "s1",
              "ru": "1 пакетик",
              "en": "1 packet",
              "delta": 0,
              "fr": "1 sachet",
              "es": "1 sobre"
            },
            {
              "id": "s2",
              "ru": "2 пакетика",
              "en": "2 packets",
              "delta": 0,
              "fr": "2 sachets",
              "es": "2 sobres"
            }
          ],
          "fr": "Sucre",
          "es": "Azúcar"
        },
        "lemon": {
          "ru": "Лимон",
          "en": "Lemon",
          "choices": [
            {
              "id": "nolemon",
              "ru": "Без лимона",
              "en": "No lemon",
              "delta": 0,
              "fr": "Sans citron",
              "es": "Sin limón"
            },
            {
              "id": "lemon",
              "ru": "С долькой лимона",
              "en": "With a lemon slice",
              "delta": 0,
              "fr": "Avec une tranche de citron",
              "es": "Con una rodaja de limón"
            }
          ],
          "fr": "Citron",
          "es": "Limón"
        }
      },
      "price": 60,
      "stock": 30,
      "fr": "Thé noir",
      "es": "Té negro",
      "desc_fr": "Thé noir classique en sachet, 300 ml. Rapide, familier, parfait avant une session d'étude nocturne.",
      "desc_es": "Té negro clásico en saquito, 300 ml. Rápido, familiar, ideal antes de una sesión nocturna de estudio."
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
              "delta": 0,
              "fr": "Sans sucre",
              "es": "Sin azúcar"
            },
            {
              "id": "s1",
              "ru": "1 пакетик",
              "en": "1 packet",
              "delta": 0,
              "fr": "1 sachet",
              "es": "1 sobre"
            },
            {
              "id": "s2",
              "ru": "2 пакетика",
              "en": "2 packets",
              "delta": 0,
              "fr": "2 sachets",
              "es": "2 sobres"
            }
          ],
          "fr": "Sucre",
          "es": "Azúcar"
        }
      },
      "price": 60,
      "stock": 30,
      "fr": "Thé vert",
      "es": "Té verde",
      "desc_fr": "Thé vert léger — un moment de calme avant la deadline.",
      "desc_es": "Té verde suave — un momento de calma antes de la entrega."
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
              "delta": 0,
              "fr": "Ordinaire",
              "es": "Normal"
            },
            {
              "id": "oat",
              "ru": "Овсяное (+30 ₽)",
              "en": "Oat milk (+30 ₽)",
              "delta": 30,
              "fr": "Lait d'avoine (+30 ₽)",
              "es": "Leche de avena (+30 ₽)"
            }
          ],
          "fr": "Lait",
          "es": "Leche"
        },
        "sugar": {
          "ru": "Сахар",
          "en": "Sugar",
          "choices": [
            {
              "id": "s0",
              "ru": "Без сахара",
              "en": "No sugar",
              "delta": 0,
              "fr": "Sans sucre",
              "es": "Sin azúcar"
            },
            {
              "id": "s1",
              "ru": "1 пакетик",
              "en": "1 packet",
              "delta": 0,
              "fr": "1 sachet",
              "es": "1 sobre"
            },
            {
              "id": "s2",
              "ru": "2 пакетика",
              "en": "2 packets",
              "delta": 0,
              "fr": "2 sachets",
              "es": "2 sobres"
            }
          ],
          "fr": "Sucre",
          "es": "Azúcar"
        }
      },
      "price": 100,
      "stock": 15,
      "fr": "Cacao",
      "es": "Cacao",
      "desc_fr": "Chocolat chaud au lait — exactement ce qu'il faut après une promenade à -15 °C.",
      "desc_es": "Chocolate caliente con leche — justo lo que necesitas tras un paseo a -15 °C."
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
              "delta": 0,
              "fr": "Avec glace",
              "es": "Con hielo"
            },
            {
              "id": "noice",
              "ru": "Без льда",
              "en": "No ice",
              "delta": 0,
              "fr": "Sans glace",
              "es": "Sin hielo"
            }
          ],
          "fr": "Glace",
          "es": "Hielo"
        }
      },
      "price": 80,
      "stock": 15,
      "fr": "Limonade maison",
      "es": "Limonada casera",
      "desc_fr": "Citron, menthe et une pointe de sucre. Préparé maison chaque matin — sans conservateurs.",
      "desc_es": "Limón, menta y un toque de azúcar. Lo preparamos cada mañana — sin conservantes."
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
              "delta": 0,
              "fr": "Avec glace",
              "es": "Con hielo"
            },
            {
              "id": "noice",
              "ru": "Без льда",
              "en": "No ice",
              "delta": 0,
              "fr": "Sans glace",
              "es": "Sin hielo"
            }
          ],
          "fr": "Glace",
          "es": "Hielo"
        }
      },
      "price": 80,
      "stock": 15,
      "fr": "Mors de canneberges",
      "es": "Mors de arándanos",
      "desc_fr": "Mors de canneberges maison, légèrement acidulé. Aigrelet, sain, typiquement russe.",
      "desc_es": "Mors casero de arándanos rojos. Ácido, saludable, auténticamente ruso."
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
      "stock": 10,
      "fr": "Set « Nuit du pays »",
      "es": "Set « Noche del país »",
      "desc_fr": "Thé, douceurs et porte-clés avec le drapeau d'un pays aléatoire. Chaque soir — une nouvelle culture dans ta chambre.",
      "desc_es": "Té, dulces y un llavero con la bandera de un país al azar. Cada noche — una cultura nueva en tu habitación."
    }
  ]
};
