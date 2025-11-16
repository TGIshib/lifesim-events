// Auto-generated life simulation events for age/elder category
// Generated on: 2025-10-29T20:22:50.530Z
// Language: russian
// Category: Health decline, retirement, grandchildren, legacy reflection, death-related events. Age range: 65+.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "elderly_back_pain_surprise",
    "title": "Утро не задалось: Привет от поясницы!",
    "description": "Просыпаешься как обычно, тянешься за чашечкой ароматного кофе, и тут... Ой! Прострелило в пояснице так, что аж искры из глаз. Ну вот, блин, а вчера же ничего не предвещало! Теперь каждый шаг – это целый квест, а носок надеть – вообще акробатический этюд. Возраст, что ли, подкрался незаметно? Или просто неудобно спал? Главное, чтобы это не надолго, а то дел-то невпроворот!",
    "requirements": {
      "ageMin": 65,
      "stats": {
        "healthMin": 30,
        "healthMax": 80,
        "moneyMin": 100
      }
    },
    "weight": 50,
    "options": [
      {
        "label": "Нужно расходиться! Движение – жизнь!",
        "outcomes": [
          {
            "description": "Ты с кряхтением заставляешь себя двигаться. Постепенно боль отступает, и ты чувствуешь себя чуть лучше. Может, просто засиделся вчера, и никакой это не возраст, а просто лень!",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "health": 3,
                "happiness": 2,
                "discipline": 2
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Стало только хуже. Каждый шаг отдается эхом в голове, а желание двигаться пропало напрочь. Ну, зато ты попытался! Теперь только лежать и стонать.",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "health": -5,
                "happiness": -5
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "Полежать, помазать, посмотреть телик.",
        "outcomes": [
          {
            "description": "Отдых – лучшее лекарство! После пары часов лежания с теплой грелкой и любимым сериалом боль утихла, и ты готов к новым свершениям. Ух, пронесло!",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "health": 5,
                "happiness": 3
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Боль немного отступила, но полностью не ушла. Зато ты отлично выспался под любимый сериал и успел посмотреть все новости. Ну, хоть какой-то плюс.",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "health": 1,
                "happiness": 1
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "Сразу к врачу, нечего тянуть!",
        "moneyCost": 100,
        "outcomes": [
          {
            "description": "Врач внимательно осмотрел и выписал что-то волшебное! Уже к вечеру ты чувствуешь себя почти новеньким, а боль исчезла, как будто ее и не было. Фух, хорошо, что не затянул!",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "health": 8,
                "happiness": 5
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Врач ничего серьезного не нашел, сказал, что это возрастное. Выписал мазь, покой и порекомендовал не нервничать. Ну, хоть успокоился, что не что-то страшное. Деньги, конечно, жалко, но спокойствие дороже.",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "health": 2,
                "happiness": 1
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
