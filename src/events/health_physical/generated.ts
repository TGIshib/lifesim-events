// Auto-generated life simulation events for health/physical category
// Generated on: 2025-10-26T23:54:22.544Z
// Language: russian
// Category: Illnesses, injuries, aging effects, treatments, gym/fitness, surgeries, medical procedures.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "adult_embarrassing_fall",
    "title": "Эпический Спуск по Лестнице (или Просто Подскользнулся)",
    "description": "Ну вот, идешь ты себе спокойно, никого не трогаешь, а тут, бац – нога поехала! И ты уже не идешь, а совершаешь какой-то акробатический этюд, который с грохотом заканчивается на полу. Колено болит, самолюбие страдает, а вокруг, кажется, все видели твой позорный кульбит. Ну, что делать будем? Придётся как-то выбираться из этой неловкой ситуации.",
    "requirements": {
      "ageMin": 18,
      "stats": {
        "moneyMin": 500
      }
    },
    "weight": 50,
    "options": [
      {
        "label": "Сделать вид, что ничего не случилось, и потихоньку подняться.",
        "outcomes": [
          {
            "description": "Болит, конечно, но ты молодец, поднялся, отряхнулся. Зато никто не видел, как ты скулил. Просто ушиб, жить можно! Правда, слегка хромаешь.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "health": -5,
                "happiness": -3,
                "discipline": 2
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Ой, кажется, зря ты геройствовал. Колено разболелось ещё сильнее, и теперь хромаешь как пират. А тот парень из соседнего подъезда всё-таки видел! Позор.",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "health": -10,
                "happiness": -7
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "Позвонить другу и попросить помощи/совета.",
        "requirements": {
          "relationships": {
            "hasAny": [
              "friend"
            ]
          }
        },
        "outcomes": [
          {
            "description": "Твой друг примчался как скорая помощь, помог подняться, даже пошутил, чтобы подбодрить. Стало полегче, и на душе теплее, хоть колено и ноет.",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "health": -3,
                "happiness": 7
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": 5
                }
              ]
            }
          },
          {
            "description": "Ну, друг был занят, посоветовал приложить лёд и не паниковать. Не то чтобы совсем не помог, но осадочек остался. Пришлось ковылять домой одному.",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "health": -5,
                "happiness": -3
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
        "label": "Отправиться к врачу/в травмпункт. Мало ли что там с коленом!",
        "moneyCost": 500,
        "outcomes": [
          {
            "description": "Врач осмотрел, сказал, что это просто сильный ушиб, выписал мазь. Фух, обошлось! Зато теперь ты уверен, что всё норм, и это того стоило.",
            "probability": 0.75,
            "effects": {
              "statsDelta": {
                "health": -2,
                "money": -500,
                "happiness": 5
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Диагноз чуть серьёзнее – растяжение связок! Придется ходить в бандаже какое-то время. Неприятно, конечно, но хорошо, что сразу обратился. Могло быть и хуже.",
            "probability": 0.25,
            "effects": {
              "statsDelta": {
                "health": -15,
                "money": -500,
                "happiness": -5
              },
              "flagsAdd": [
                "knee_injury_bandaged"
              ],
              "flagsRemove": []
            }
          }
        ]
      }
    ]
  }
] as Event[];
