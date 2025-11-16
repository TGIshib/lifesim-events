// Auto-generated life simulation events for age/teen category
// Generated on: 2025-10-29T20:22:50.529Z
// Language: russian
// Category: Puberty & appearance changes, school relationships, bullying, crime/rebellion, first love, career interests. Age range: 13-17.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "teen_growth_spurt_clothes_crisis",
    "title": "Внезапный Стрибок!",
    "description": "Утро началось как обычно, но когда ты попытался натянуть свои любимые джинсы... о нет. Они предательски короткие! Или, того хуже, ты почувствовал, как они врезаются в тебя там, где раньше было свободно. Кажется, ты за ночь вымахал! Теперь все старые шмотки сидят как на вешалке, или, наоборот, трещат по швам. Ну и сюрприз! И как теперь в школу идти?",
    "requirements": {
      "ageMin": 13,
      "ageMax": 17,
      "flagsNot": [
        "had_recent_growth_spurt"
      ],
      "stats": {
        "moneyMin": 0
      }
    },
    "weight": 70,
    "options": [
      {
        "label": "Попробовать что-то из старого, надеясь на чудо",
        "outcomes": [
          {
            "description": "Чудо не произошло. Ты весь день чувствовал себя не в своей тарелке, то и дело поправляя то, что топорщится или натягивается. Немного неловко, но ты продержался.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": -5,
                "looks": -3,
                "discipline": -1
              },
              "flagsAdd": [
                "had_recent_growth_spurt"
              ],
              "flagsRemove": []
            }
          },
          {
            "description": "Удивительно, но как-то удалось выкрутиться! Да, не идеально, но сойдет. Главное, никто ничего не заметил (или сделал вид, что не заметил).",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": 2,
                "looks": 1,
                "smarts": 1
              },
              "flagsAdd": [
                "had_recent_growth_spurt"
              ],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "Срочно просить денег на обновки у родителей/близких",
        "requirements": {
          "relationships": {
            "hasAny": [
              "parent"
            ]
          }
        },
        "outcomes": [
          {
            "description": "Родители, конечно, поворчали про то, как быстро растут дети, но денег дали. Ура! Теперь можно пойти на шоппинг и чувствовать себя человеком.",
            "probability": 0.5,
            "effects": {
              "statsDelta": {
                "money": 50,
                "happiness": 7,
                "looks": 5
              },
              "flagsAdd": [
                "had_recent_growth_spurt"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "parent"
                  },
                  "delta": 2
                }
              ]
            }
          },
          {
            "description": "Денег дали, но с условием – придется помочь по дому или учиться лучше. Что ж, честная сделка. Зато не голым, и совесть чиста!",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "money": 30,
                "happiness": 4,
                "looks": 3,
                "discipline": 3
              },
              "flagsAdd": [
                "had_recent_growth_spurt"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "parent"
                  },
                  "delta": 1
                }
              ]
            }
          },
          {
            "description": "Родители сказали, что сейчас денег нет, и придется подождать до зарплаты. Ну вот, блин! Придется как-то выкручиваться в старом хламе, пока не купишь что-то новенькое...",
            "probability": 0.2,
            "effects": {
              "statsDelta": {
                "happiness": -8,
                "looks": -5
              },
              "flagsAdd": [
                "had_recent_growth_spurt"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "parent"
                  },
                  "delta": -3
                }
              ]
            }
          }
        ]
      }
    ]
  }
] as Event[];
