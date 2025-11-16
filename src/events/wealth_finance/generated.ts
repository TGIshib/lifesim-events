// Auto-generated life simulation events for wealth/finance category
// Generated on: 2025-10-26T23:54:22.543Z
// Language: russian
// Category: Investments, taxes, inheritance, lottery, theft, gambling, bankruptcy, major financial decisions.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "finance_unexpected_inheritance",
    "title": "Дядюшкин Сюрприз!",
    "description": "Звонок от нотариуса! Оказывается, твой троюродный дядя по бабушкиной линии, которого ты и в глаза не видел, оставил тебе в наследство... ну, не царские палаты, но вполне себе кругленькую сумму! Теперь вот сидишь, чешешь затылок и думаешь: а что теперь с этим счастьем делать?",
    "requirements": {
      "ageMin": 25,
      "ageMax": 60,
      "stats": {
        "moneyMin": 0
      },
      "flagsNot": [
        "inherited_money_before"
      ]
    },
    "weight": 50,
    "options": [
      {
        "label": "Вложить в дело, как настоящий акула!",
        "requirements": {
          "smarts": 40
        },
        "outcomes": [
          {
            "description": "Рискнул — и сорвал куш! Твои инвестиции оказались золотой жилой, теперь ты чувствуешь себя на коне!",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "money": 15000,
                "happiness": 15,
                "smarts": 5,
                "discipline": 5
              },
              "flagsAdd": [
                "successful_investor"
              ],
              "flagsRemove": []
            }
          },
          {
            "description": "Ну, не все акулы Уолл-стрит. Дело прогорело, остались одни воспоминания о сумме, но хоть не в минусе...",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "money": 2000,
                "happiness": -8,
                "smarts": -3
              },
              "flagsAdd": [
                "failed_investment_once"
              ],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "Оплатить долги или купить что-то нужное",
        "outcomes": [
          {
            "description": "Закрыл все хвосты, купил давно желанную вещь. Плечи расправились, жизнь заиграла новыми красками!",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "money": 8000,
                "happiness": 10,
                "discipline": 5
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Потратил на необходимое, но радость быстро улетучилась, а деньги как-то быстро закончились. Эх...",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "money": 5000,
                "happiness": 3,
                "discipline": -2
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "Пуститься во все тяжкие! (На время)",
        "requirements": {
          "happiness": 50
        },
        "outcomes": [
          {
            "description": "Отлично повеселился! Купил себе всяких безделушек, съездил куда-то. Жизнь одна, надо брать от нее все!",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "money": 4000,
                "happiness": 20,
                "discipline": -5
              },
              "flagsAdd": [
                "had_a_blast_with_inheritance"
              ],
              "flagsRemove": []
            }
          },
          {
            "description": "Веселье было, но короткое и пустое. Деньги улетели, а в душе какая-то пустота... Стоило ли оно того?",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "money": 1000,
                "happiness": -5,
                "discipline": -8
              },
              "flagsAdd": [
                "inheritance_regrets"
              ],
              "flagsRemove": []
            }
          }
        ]
      }
    ]
  }
] as Event[];
