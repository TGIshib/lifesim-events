// Auto-generated life simulation events for health/mental category
// Generated on: 2025-10-26T23:54:22.544Z
// Language: russian
// Category: Depression, addiction, burnout, therapy, meditation, lifestyle changes, mental health crises.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "mental_burnout_crisis",
    "title": "Кажется, я перегорел(а)...",
    "description": "Последние месяцы были просто адом на колесиках. Работа, быт, вечные дедлайны – всё слилось в один серый поток. Чувствую себя выжатым лимоном, а по утрам вообще хочется спрятаться под одеяло и не выходить. Кажется, что-то надо менять, иначе крыша поедет, честное слово!",
    "requirements": {
      "ageMin": 25,
      "stats": {
        "happinessMax": 35,
        "disciplineMax": 50,
        "healthMax": 55,
        "moneyMin": 400
      },
      "flagsNot": [
        "recently_rested",
        "got_support",
        "on_vacation",
        "seeking_therapy"
      ],
      "relationships": {
        "hasAny": [
          "friend",
          "partner"
        ]
      }
    },
    "weight": 70,
    "options": [
      {
        "label": "Забить на всё и взять небольшой отпуск/выходные. Да хоть на дачу!",
        "moneyCost": 300,
        "requirements": {
          "money": 300
        },
        "outcomes": [
          {
            "description": "Ура! Неделя безделья, вкусной еды и сна до обеда где-нибудь подальше от суеты. Отдохнул(а) душой и телом, словно заново родился(ась)! Появились новые силы и свежие идеи. Жизнь налаживается!",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "health": 15,
                "happiness": 25,
                "discipline": 10
              },
              "flagsAdd": [
                "recently_rested"
              ],
              "flagsRemove": [
                "stress_persists",
                "feeling_misunderstood"
              ]
            }
          },
          {
            "description": "Отпуск получился так себе. Вместо отдыха только и думал(а) о работе и неотложных делах. Вернулся(ась) ещё более уставшим(ей), чем был(а), да ещё и деньги потратил(а)... Ну, блин!",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "health": -5,
                "happiness": -15,
                "discipline": -5,
                "money": -100
              },
              "flagsAdd": [
                "stress_persists"
              ],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "Попробовать выговориться: другу, партнеру, или, может, найти психолога?",
        "outcomes": [
          {
            "description": "На удивление, оказалось, что просто выговориться – это уже половина дела! Друг/партнер внимательно выслушал(а), поддержал(а), а если был(а) психолог, то дал(а) пару дельных советов. Стало легче дышать, появилась надежда. Фух!",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": 15,
                "smarts": 5,
                "discipline": 5
              },
              "flagsAdd": [
                "got_support"
              ],
              "flagsRemove": [
                "stress_persists",
                "feeling_misunderstood"
              ],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": 5
                },
                {
                  "npcQuery": {
                    "relationshipType": "partner"
                  },
                  "delta": 5
                }
              ]
            }
          },
          {
            "description": "Попытался(ась) поделиться, но меня не поняли, или я сам(а) не смог(ла) сформулировать, что со мной. Чувство одиночества только усилилось, стало ещё грустнее. Зря только рот открывал(а)...",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": -10,
                "health": -5,
                "discipline": -5
              },
              "flagsAdd": [
                "feeling_misunderstood"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": -2
                },
                {
                  "npcQuery": {
                    "relationshipType": "partner"
                  },
                  "delta": -2
                }
              ]
            }
          }
        ]
      }
    ]
  }
] as Event[];
