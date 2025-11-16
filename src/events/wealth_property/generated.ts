// Auto-generated life simulation events for wealth/property category
// Generated on: 2025-10-26T23:54:22.543Z
// Language: russian
// Category: Buying/selling houses or cars, home upgrades, renting, eviction, property management.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "property_neighbor_renovation_chaos",
    "title": "Соседский ремонт-апокалипсис",
    "description": "Ты только что устроился поудобнее с книжкой и чаем, как вдруг... ДРЕЛЬ! СОСЕДИ СВЕРХУ РЕШИЛИ, ЧТО СЕГОДНЯ ОТЛИЧНЫЙ ДЕНЬ ДЛЯ СНОСА СТЕН. И так уже третью неделю! Голова кругом, а стены дрожат, как при землетрясении. Ну сколько можно?!",
    "requirements": {
      "ageMin": 20,
      "stats": {
        "moneyMin": 100,
        "happinessMax": 70,
        "disciplineMin": 30
      }
    },
    "weight": 65,
    "options": [
      {
        "label": "Пойти разобраться по-соседски",
        "requirements": {
          "smarts": 40
        },
        "outcomes": [
          {
            "description": "Соседи оказались милейшими людьми! Извинились, пообещали шуметь меньше и даже угостили пирожками. Ремонт, конечно, не остановить, но теперь хотя бы знаешь, когда будет 'тихий час'.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": 5,
                "discipline": 2,
                "money": -10
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Дверь открыл хмурый тип с перфоратором в руке. Выслушал тебя сквозь зубы и захлопнул дверь. Шум стал еще сильнее, кажется, назло. Ну и зачем только ходил?",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": -10,
                "health": -5,
                "discipline": -3
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "Написать жалобу куда следует",
        "moneyCost": 30,
        "requirements": {
          "smarts": 50
        },
        "outcomes": [
          {
            "description": "Твоя жалоба дошла до нужных инстанций. Шум заметно стих, и теперь дрель слышно только в рабочее время. Правда, соседи теперь смотрят на тебя косо, но зато в тишине!",
            "probability": 0.5,
            "effects": {
              "statsDelta": {
                "happiness": 8,
                "discipline": 5,
                "money": -20
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Бюрократическая машина закрутилась, но результатов пока нет. Соседи получили предупреждение, но им, похоже, все равно. Зато ты потратил нервы, время и деньги. Теперь шумит не только дрель, но и голова от мысли, как все это бессмысленно.",
            "probability": 0.5,
            "effects": {
              "statsDelta": {
                "happiness": -5,
                "discipline": -2,
                "smarts": -2,
                "money": -50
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
