// Auto-generated life simulation events for law/legal category
// Generated on: 2025-10-26T23:54:22.545Z
// Language: russian
// Category: Arrest, trial, prison, parole, lawyer interactions, sentence outcomes, legal system navigation.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "legal_parking_ticket_woe",
    "title": "Желтый конверт под дворником: Привет от парковочного бога!",
    "description": "Ох, уж этот день! Ты выходишь из любимого магазинчика с пакетом вкусняшек, довольный жизнью, и тут... под дворником твоей ласточки лежит ОНО. Зловещий желтый конверт! Сердце ёкнуло до пяток – неужели штраф? Оглядываешься по сторонам, но ни одного инспектора и в помине нет, только твоя машина, одиноко 'отдыхающая' в каком-то подозрительном месте. Ну вот, блин, и как теперь быть?",
    "requirements": {
      "ageMin": 18,
      "stats": {
        "moneyMin": 2800
      }
    },
    "weight": 70,
    "options": [
      {
        "label": "Заплатить, пока не поздно",
        "moneyCost": 1250,
        "outcomes": [
          {
            "description": "Ну вот, минус из бюджета. Зато никаких нервов и головной боли. В следующий раз буду умнее (наверное).",
            "probability": 0.8,
            "effects": {
              "statsDelta": {
                "money": -1250,
                "happiness": -5,
                "discipline": 3
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Заплатил, но весь день думал, что где-то меня все-таки обманули. И нашел в интернете, что там был знак, который вообще не видно! Обидно, да?",
            "probability": 0.2,
            "effects": {
              "statsDelta": {
                "money": -1250,
                "happiness": -8,
                "smarts": -1,
                "discipline": -1
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "Попробовать оспорить – я не виноват!",
        "requirements": {
          "smarts": 40,
          "discipline": 30
        },
        "outcomes": [
          {
            "description": "О, чудо! После долгих препирательств и кучи бумаг, твой штраф отменили! Вот это победа! Чувствуешь себя адвокатом года.",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "happiness": 10,
                "smarts": 5,
                "discipline": 3
              },
              "flagsAdd": [
                "parking_ticket_successfully_contested"
              ],
              "flagsRemove": []
            }
          },
          {
            "description": "Ну, попытка не пытка. Но в этот раз не прокатило. Пришлось заплатить полную сумму, да еще и время на эти бюрократические танцы потерял. Уф.",
            "probability": 0.5,
            "effects": {
              "statsDelta": {
                "money": -2500,
                "happiness": -10,
                "discipline": -2
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Мало того, что не отменили, так еще и в процессе выяснилось, что ты должен был заплатить гораздо больше из-за просрочки, пока оспаривал! И нервы потрепал, и денег больше отдал.",
            "probability": 0.2,
            "effects": {
              "statsDelta": {
                "money": -2800,
                "happiness": -15,
                "health": -5,
                "discipline": -5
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
