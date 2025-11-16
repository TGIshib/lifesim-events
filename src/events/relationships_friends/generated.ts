// Auto-generated life simulation events for relationships/friends category
// Generated on: 2025-10-29T20:22:50.534Z
// Language: russian
// Category: Friendships forming/ending, betrayal, support, shared experiences, social circles, loyalty.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "friend_moving_emergency",
    "title": "Аврал у Вадика: переезд горит!",
    "description": "Твой приятель Вадик звонит в полном отчаянии. Оказалось, его грузовик с вещами сломался посреди дороги, а ключи от новой квартиры нужно сдать уже сегодня. Все остальные, кого он просил о помощи, 'внезапно заняты' или, как он выразился, 'слились, как незрелые арбузы'. Он умоляет тебя приехать и спасти его, клянется в вечной дружбе и обещает гору пиццы. Ну, или хотя бы поход в караоке за его счет, где он будет петь только для тебя.",
    "requirements": {
      "ageMin": 18,
      "stats": {
        "happinessMin": 20
      },
      "relationships": {
        "hasAny": [
          "friend"
        ]
      }
    },
    "weight": 60,
    "options": [
      {
        "label": "Конечно, выручу! Лечу на помощь!",
        "moneyCost": 0,
        "requirements": {
          "health": 30
        },
        "outcomes": [
          {
            "description": "Ты примчался, и хоть пришлось попотеть, таская коробки, вдвоем вы справились! Вадик сияет от счастья и клянется в верности до гроба. Пицца была божественной, а его благодарности хватит на год вперед.",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "health": -5,
                "happiness": 8,
                "discipline": 4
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
            "description": "Ты приехал, но все пошло наперекосяк. Грузчики опоздали, Вадик паниковал так, что ты сам чуть не запаниковал, и вы испачкались в какой-то неведомой субстанции. В итоге все сделали, но ты выжат как лимон, а Вадик был слишком нервный, чтобы оценить твои старания. Ну, хотя бы караоке будет.",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "health": -10,
                "happiness": -3,
                "discipline": 2
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": 2
                }
              ]
            }
          }
        ]
      },
      {
        "label": "Эх, Вадик, не могу. У меня свои планы...",
        "outcomes": [
          {
            "description": "Ты объяснил, что у тебя были свои планы, и сегодня никак. Вадик вздохнул, но вроде понял – не каждый же день спасать мир. Ну, он же знает, что ты не злодей, просто иногда у тебя тоже есть жизнь.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": -2
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": -4
                }
              ]
            }
          },
          {
            "description": "Вадик явно расстроился и даже немного обиделся. Ты чувствуешь себя неловко, ведь он так сильно рассчитывал на тебя. В следующий раз, наверное, он позвонит кому-то другому, кто 'не занят'.",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": -5,
                "discipline": -2
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": -7
                }
              ]
            }
          }
        ]
      }
    ]
  }
] as Event[];
