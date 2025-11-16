// Auto-generated life simulation events for age/adult category
// Generated on: 2025-10-29T20:22:50.529Z
// Language: russian
// Category: College, job hunting, relationships, marriage, parenting, financial responsibilities, random major life events. Age range: 18-64.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "colleague_startup_pitch",
    "title": "Гениальная идея коллеги?",
    "description": "Твой коллега из соседнего отдела, вечный генератор 'прорывных' идей, подкатывает к тебе с горящими глазами. Он только что придумал (или ему так кажется) стартап, который 'точно выстрелит' и сделает вас миллионерами. Ну, или хотя бы озолотит по-мелкому. В воздухе витает аромат авантюры и… немного сырого бизнес-плана. Он ждет от тебя 'небольших' инвестиций, чтобы 'помочь будущему'.",
    "requirements": {
      "ageMin": 25,
      "stats": {
        "moneyMin": 1000
      },
      "relationships": {
        "hasAny": [
          "friend"
        ]
      }
    },
    "weight": 70,
    "options": [
      {
        "label": "Рискнуть по-крупному: вложиться на всю котлету!",
        "moneyCost": 1000,
        "outcomes": [
          {
            "description": "Удача! Его стартап неожиданно взлетает, и твои инвестиции возвращаются в десятикратном размере. Вы теперь не просто коллеги, а почти партнеры по успеху!",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "money": 9000,
                "happiness": 10,
                "smarts": 3,
                "looks": 2
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": 8
                }
              ]
            }
          },
          {
            "description": "Пшик. Стартап лопается как мыльный пузырь, а твой коллега теперь избегает тебя в коридорах. Деньги тю-тю, а осадочек остался.",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "money": -1000,
                "happiness": -8,
                "smarts": -5
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": -8
                }
              ]
            }
          }
        ]
      },
      {
        "label": "Дать немножко, на пробу, вдруг повезет.",
        "moneyCost": 200,
        "outcomes": [
          {
            "description": "Чудеса случаются! Стартап приносит скромный, но приятный доход. Не яхта, конечно, но на пару хороших ужинов хватит. Коллега доволен, ты доволен.",
            "probability": 0.5,
            "effects": {
              "statsDelta": {
                "money": 300,
                "happiness": 5
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": 3
                }
              ]
            }
          },
          {
            "description": "Ну, так себе. Проект не выгорел, но и денег потеряно немного. Коллега извинился, и вы оба быстро забыли об этом 'бизнесе'.",
            "probability": 0.5,
            "effects": {
              "statsDelta": {
                "money": -200,
                "happiness": -2
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": -2
                }
              ]
            }
          }
        ]
      },
      {
        "label": "Вежливо отказаться. 'Спасибо, но нет'.",
        "outcomes": [
          {
            "description": "Фух, пронесло! Узнаешь позже, что его стартап провалился с треском. Радуешься своей мудрости и сохраненным нервам.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": 5,
                "smarts": 2
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": -1
                }
              ]
            }
          },
          {
            "description": "Коллега, конечно, немного расстроился, но быстро понял твою позицию. Ваши отношения не пострадали. А жаль, вдруг это был бы твой шанс на миллион?",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": 1
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": 0
                }
              ]
            }
          }
        ]
      }
    ]
  }
] as Event[];
