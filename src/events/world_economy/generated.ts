// Auto-generated life simulation events for world/economy category
// Generated on: 2025-10-26T23:54:22.546Z
// Language: russian
// Category: Recession, inflation, job market effects, economic crashes, financial bubbles.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "economy_local_bakery_struggle",
    "title": "Любимая пекарня на грани?!",
    "description": "Ходишь ты, значит, в свою любимую пекарню за свежими плюшками каждое утро... А тут вдруг бац! Объявление на двери: 'Цены растут, аренда душит, выживаем как можем'. И бариста, Сашка, с которым ты уже сто лет здороваешься, выглядит совсем поникшим. Неужели эти чудесные круассаны скоро станут историей? Сердце сжимается, ведь это же не просто пекарня, это целый ритуал, частичка твоей жизни!",
    "requirements": {
      "ageMin": 20,
      "stats": {
        "moneyMin": 300
      }
    },
    "weight": 55,
    "options": [
      {
        "label": "Нужно поддержать родное заведение!",
        "moneyCost": 200,
        "outcomes": [
          {
            "description": "Ты начинаешь покупать там чаще, рассказываешь всем друзьям. Пекарня держится на плаву, но чувствуется, что это лишь капля в море. Зато на душе тепло от того, что ты не остался в стороне.",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "happiness": 5,
                "money": -50,
                "discipline": 3
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Ты не только покупаешь больше, но и организуешь мини-кампанию поддержки среди знакомых. Даже местная газета что-то там написала! Сашка улыбается тебе, как никогда. Есть надежда!",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "happiness": 10,
                "money": -100,
                "discipline": 5,
                "smarts": 2
              },
              "flagsAdd": [
                "local_bakery_supporter"
              ],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "Эх, грустно, но что поделать?",
        "outcomes": [
          {
            "description": "Ты продолжаешь брать свои привычные плюшки, но каждый раз с тяжелым сердцем. Чувство безысходности нарастает, но ты ничего не меняешь.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": -3,
                "discipline": -2
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "В итоге ты решаешь, что 'спасение утопающих — дело рук самих утопающих' и начинаешь искать пекарню подешевле. Прощай, Сашка и твои круассаны, теперь мой путь лежит в 'Пятерочку'...",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": -5,
                "money": 20,
                "discipline": -3
              },
              "flagsAdd": [
                "abandoned_local_bakery"
              ],
              "flagsRemove": []
            }
          }
        ]
      }
    ]
  }
] as Event[];
