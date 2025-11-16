// Auto-generated life simulation events for crime/major category
// Generated on: 2025-10-26T23:54:22.545Z
// Language: russian
// Category: Robbery, fraud, murder, gang involvement, serious criminal activities with major consequences.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "crime_major_shady_biz_offer",
    "title": "Крупная Рыба на Крючке? Или на Скользкой Дорожке?",
    "description": "Твой старый знакомый, Андрей, который вечно придумывает какие-то 'гениальные' схемы, снова объявился. Звонит, голос таинственный, зовет на 'очень важный разговор'. Встречаетесь в какой-то полутемной кафешке, он заказывает двойной эспрессо и, оглядываясь по сторонам, начинает шептать про 'тему века'. Мол, есть способ провернуть одну финансовую махинацию, где можно 'поднять' целое состояние, причем 'без пыли и шума'. Уверяет, что всё продумано до мелочей, риски 'минимальны, как комариный укус', а выгода – как джекпот в лотерее. Глаза у Андрея горят, он явно уже в грезах о миллионах. Чувствуешь, как адреналин потихоньку начинает подпрыгивать. Что будешь делать с этим 'золотым' предложением?",
    "requirements": {
      "ageMin": 25,
      "stats": {
        "moneyMin": 5000,
        "disciplineMax": 70
      },
      "flagsNot": [
        "in_prison_flag",
        "has_criminal_record_major_fraud"
      ],
      "relationships": {
        "hasAny": [
          "friend"
        ]
      }
    },
    "weight": 30,
    "options": [
      {
        "label": "Вписаться в аферу – рискнем по-крупному!",
        "requirements": {
          "discipline": 0,
          "money": 500
        },
        "outcomes": [
          {
            "description": "Невероятно, но факт! Схема сработала как часы. Бабло льется рекой, и ты чувствуешь себя на вершине мира. Конечно, постоянно оглядываешься, но пока что всё чисто. Правда, сон стал немного беспокойным, но кто об этом думает, когда на счету столько нулей?",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "money": 10000,
                "happiness": 5,
                "health": -5,
                "discipline": -5
              },
              "flagsAdd": [
                "has_criminal_record_major_fraud",
                "under_watch_by_authorities"
              ],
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
            "description": "Схема вроде сработала, но не так гладко, как обещал Андрей. Денег пришло меньше, чем ожидалось, да ещё и какие-то мутные личности начали крутиться вокруг. Нервы на пределе, но кое-что урвать всё же удалось. Постоянно кажется, что кто-то дышит в затылок.",
            "probability": 0.2,
            "effects": {
              "statsDelta": {
                "money": 3000,
                "happiness": -5,
                "health": -8,
                "smarts": 3
              },
              "flagsAdd": [
                "has_criminal_record_major_fraud",
                "under_watch_by_authorities"
              ],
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
          },
          {
            "description": "Полный провал! Схема рухнула, как карточный домик, а полиция уже стучит в дверь. Андрея и след простыл, а тебе светит долгий срок. Прощай, свобода, здравствуй, казенный дом! И все эти мечты о миллионах теперь лишь горькое воспоминание...",
            "probability": 0.2,
            "effects": {
              "statsDelta": {
                "money": -5000,
                "happiness": -30,
                "health": -15,
                "smarts": -5,
                "discipline": -10
              },
              "flagsAdd": [
                "in_prison_flag",
                "has_criminal_record_major_fraud"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": -10
                }
              ]
            }
          }
        ]
      },
      {
        "label": "Отказаться – совесть дороже.",
        "requirements": {
          "discipline": 40,
          "smarts": 30
        },
        "outcomes": [
          {
            "description": "Ты категорически отказываешься, объясняя Андрею, что 'такое' тебе не по душе. Он долго пыхтит, пытается давить на жадность, но ты стоишь на своём. Уходишь из кафешки с чувством легкого облегчения и гордости за себя. Пусть денег меньше, зато спишь спокойно.",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "happiness": 10,
                "discipline": 8,
                "smarts": 3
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
          },
          {
            "description": "Андрей обиженно молчит, но ты не жалеешь. Через некоторое время до тебя доходят слухи: 'тема века' накрылась медным тазом, а сам Андрей теперь где-то скрывается от кредиторов и полиции. Ух, как же хорошо, что ты тогда вовремя одумался!",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "happiness": 15,
                "smarts": 5,
                "discipline": 5
              },
              "flagsAdd": [
                "avoided_major_trouble"
              ],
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
      }
    ]
  }
] as Event[];
