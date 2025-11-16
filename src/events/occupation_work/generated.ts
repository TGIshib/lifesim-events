// Auto-generated life simulation events for occupation/work category
// Generated on: 2025-10-29T20:22:50.532Z
// Language: russian
// Category: Job offers, promotions, workplace drama, firings, business travel, side hustles, career advancement.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "acquaintance_shabashka_offer",
    "title": "Шабашка от знакомого: 'Ой, помоги, браток!'",
    "description": "Сидишь себе, никого не трогаешь, а тут звонит твой старый знакомый, который вечно во что-то вляпывается, но всегда с выгодой. Говорит: 'Слушай, есть тема! Надо срочно перевезти кое-что ценное в соседний город на моей 'Газели'. Работа на пару дней, плачу хорошо, все расходы на мне. Ну что, выручишь?' Вроде и сомнительно, но денежки-то лишними не бывают, да и приключение, может быть, не такое уж и опасное? И знакомый этот звучит так убедительно, что аж самому интересно становится.",
    "requirements": {
      "ageMin": 20,
      "stats": {
        "moneyMin": 150,
        "disciplineMin": 40,
        "smartsMin": 40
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
        "label": "Почему бы и нет? Деньги не пахнут!",
        "outcomes": [
          {
            "description": "Удивительно, но все прошло гладко, как по маслу! И знакомый доволен, и ты в хорошем плюсе. Еще и по дороге живописные места видел – почти отпуск, только с пользой!",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "money": 1000,
                "happiness": 5,
                "smarts": 3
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
            "description": "Ох, без приключений не обошлось. То 'Газель' капризничала, то гаишник подозрительный остановил, пришлось 'решать вопросы'. Немного понервничал и на бензин докинуть пришлось, но в итоге все разрулил и груз доставил. Считай, опыт получил.",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "money": 150,
                "happiness": -5,
                "discipline": 5,
                "smarts": 2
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
        "label": "Нет, увольте! Мутные делишки не по мне.",
        "outcomes": [
          {
            "description": "Какое облегчение! Потом узнал, что у знакомого этого были реальные проблемы с тем грузом, чуть сам не влип. Вот интуиция не подвела, а то потом отмывайся!",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": 5,
                "discipline": 3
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
          },
          {
            "description": "Знакомый немного обиделся на твой отказ, а ты сидишь и думаешь: а вдруг упустил золотую жилу? Ну, зато спокойно, никто мозг не выносит. Только легкое чувство упущенной выгоды.",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": -3,
                "discipline": 1
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": -5
                }
              ]
            }
          }
        ]
      }
    ]
  }
] as Event[];
