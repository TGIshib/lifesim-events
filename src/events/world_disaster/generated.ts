// Auto-generated life simulation events for world/disaster category
// Generated on: 2025-10-26T23:54:22.547Z
// Language: russian
// Category: Natural disasters, accidents, wars, terrorist attacks, major external catastrophes.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "disaster_city_blackout",
    "title": "Темнота – друг молодежи? Или все-таки нет?",
    "description": "Ой-ой-ой! Только что вырубило свет во всем районе, да что там, кажется, и во всем городе! Ни интернета, ни телевизора, холодильник грустно замолчал... Ну вот, приплыли. Теперь что, свечки доставать? Или на улицу бежать, пока есть чем?",
    "requirements": {
      "ageMin": 14,
      "stats": {
        "moneyMin": 70
      }
    },
    "weight": 60,
    "options": [
      {
        "label": "Засесть дома, свечки искать",
        "outcomes": [
          {
            "description": "Ура! Нашла старые свечи и даже фонарик, который, о чудо, работает! Вечер при свечах – это, конечно, романтично, но холодильник жалко, да и зарядка на телефоне тает... Ну, хоть книжку почитаю, отвлекусь от дум о бренном.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": -3,
                "discipline": 4,
                "smarts": 2,
                "money": -20
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Вот блин! Все свечи куда-то запропастились, телефон почти сел, а в кромешной темноте еще и на косяк наткнулась, чуть ногу не сломала. Ну, просто 'везуха' на ровном месте! Теперь еще и синяк, наверное, будет.",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": -7,
                "health": -5,
                "money": -50
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "На разведку, к соседям!",
        "outcomes": [
          {
            "description": "Ого! На улице столпотворение! Соседи вытащили мангал во двор, кто-то гитару достал, дети носятся с палками-факелами. В итоге – незапланированная вечеринка во дворе! И настроение поднялось, и с новыми людьми поболтала, и даже шашлыка чуть-чуть перепало.",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "happiness": 8,
                "health": 3,
                "looks": 2
              },
              "flagsAdd": [
                "met_neighbors_blackout"
              ],
              "flagsRemove": []
            }
          },
          {
            "description": "Ну и зачем я вышла? На улице только злые собаки да нервные прохожие, которые ругаются на чем свет стоит. Ничего интересного, только наслушалась недовольства. Зато поняла, что дома, пусть и в темноте, все-таки безопаснее и спокойнее.",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "happiness": -5,
                "health": -2,
                "discipline": 3
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          }
        ]
      }
    ]
  }
] as Event[];
