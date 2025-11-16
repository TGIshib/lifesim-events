// Auto-generated life simulation events for relationships/family category
// Generated on: 2025-10-29T20:22:50.533Z
// Language: russian
// Category: Parents aging, sibling dynamics, inheritance, family fights/reconciliation, childbirth, parenting events.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "dima_vase_debacle",
    "title": "Димина креативность, или 'Ой, что это было?'",
    "description": "Твой брат Дима звонит с таким энтузиазмом, что сразу понимаешь – что-то неладное. Оказывается, он решил 'обновить' ту самую старую вазу, что стояла у бабушки в серванте, ну, знаешь, ту, с цветочками, что никто не трогал лет сто. В общем, 'обновил' до состояния 'аварии на керамическом заводе'. Теперь он просит тебя помочь либо это как-то исправить, либо придумать, что сказать родителям. И денег на реставрацию, конечно. Ну, Дима...",
    "requirements": {
      "ageMin": 20,
      "relationships": {
        "hasAny": [
          "sibling",
          "parent"
        ]
      },
      "stats": {
        "moneyMin": 300
      }
    },
    "weight": 70,
    "options": [
      {
        "label": "Ладно, Дима, помогу тебе. Сколько там нужно?",
        "moneyCost": 300,
        "outcomes": [
          {
            "description": "Вы вдвоем провернули целую спецоперацию по спасению вазы, заклеили ее так, что и не отличишь, и держали оборону от родительских вопросов. Дима тебе благодарен до безумия, а ты доволен (-а), что удалось избежать семейного скандала. Правда, пришлось раскошелиться, но оно того стоило!",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "happiness": 7,
                "money": -300,
                "discipline": 3
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "sibling"
                  },
                  "delta": 8
                }
              ]
            }
          },
          {
            "description": "Вазу-то вы склеили, но Дима накосячил с клеем, и теперь она блестит, как новогодняя игрушка. Родители сразу заметили, но решили не развивать тему, только вздохнули тяжело. Дима чувствует себя виноватым, а ты немного разочарован (-а) его 'креативом'. Ну и денег жалко!",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "happiness": -4,
                "money": -300,
                "discipline": -2
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "sibling"
                  },
                  "delta": -5
                },
                {
                  "npcQuery": {
                    "relationshipType": "parent"
                  },
                  "delta": -2
                }
              ]
            }
          }
        ]
      },
      {
        "label": "Нет уж, Дима, сам заварил – сам и расхлёбывай!",
        "outcomes": [
          {
            "description": "Ты настоял (-а), чтобы Дима сам признался. Он поник, но всё рассказал. На удивление, родители сначала ахнули, потом долго ругались, а потом... посмеялись над его неуклюжестью и сказали, что ваза давно им надоела. Дима получил нагоняй, а ты – репутацию честного человека. С вазой, правда, пока не ясно, что делать.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": 5,
                "discipline": 4
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "sibling"
                  },
                  "delta": -7
                },
                {
                  "npcQuery": {
                    "relationshipType": "parent"
                  },
                  "delta": 5
                }
              ]
            }
          },
          {
            "description": "Дима, скрипя зубами, пошел каяться. Родители были в шоке, потом в ярости. Крики, слезы, угрозы лишить наследства – полный набор семейной драмы. Дима на тебя теперь смотрит волком, а у родителей давление поднялось. Ну вот, блин, зато честно!",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": -8,
                "discipline": -3
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "sibling"
                  },
                  "delta": -10
                },
                {
                  "npcQuery": {
                    "relationshipType": "parent"
                  },
                  "delta": -8
                }
              ]
            }
          }
        ]
      }
    ]
  }
] as Event[];
