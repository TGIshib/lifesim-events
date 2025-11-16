// Auto-generated life simulation events for age/child category
// Generated on: 2025-10-29T20:22:50.527Z
// Language: russian
// Category: School start, friendships forming, childhood illnesses/accidents, family vacations, pets, siblings. Age range: 5-12.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "hamster_great_escape",
    "title": "Побег Хомячка-Проказника!",
    "description": "Утро началось не с привычного «кусь-кусь» из клетки, а с леденящей душу пустоты. Твой любимый хомячок, Пуфик, сбежал! Дверка клетки нараспашку, а внутри – ни души. Сердце ухнуло куда-то в пятки. Как он умудрился? И что теперь делать? Родители пока спят, но если они узнают... Ой-ой-ой! Надо срочно найти этого пушистого авантюриста!",
    "requirements": {
      "ageMin": 5,
      "ageMax": 12,
      "flagsHas": [
        "has_pet_hamster"
      ],
      "relationships": {
        "hasAny": [
          "parent"
        ]
      }
    },
    "weight": 70,
    "options": [
      {
        "label": "Тихонько искать самому, пока никто не проснулся",
        "outcomes": [
          {
            "description": "Осторожно заглядываешь под кровать, потом за шкаф... И вот он! Сидит, набивает щеки крошками печенья, которые ты вчера забыл убрать. Хитрюга! Сажаешь его обратно, и никто ничего не узнал. Фух, пронесло!",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "happiness": 5,
                "discipline": 3,
                "smarts": 2
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Ищешь-ищешь, а Пуфика нигде нет. Время идёт, и вот уже слышишь шаги родителей. Паника! Придётся признаться, что ты сам не справился, и к тому же разбудил их...",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "happiness": -3,
                "discipline": -2,
                "smarts": -1
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "parent"
                  },
                  "delta": -5
                }
              ]
            }
          }
        ]
      },
      {
        "label": "Разбудить одного из родителей и попросить помочь",
        "outcomes": [
          {
            "description": "Аккуратно будишь маму или папу, объясняешь ситуацию. Вздохнув, родитель встает и помогает. Через десять минут Пуфик найден за диваном, цел и невредим! Родитель немного ворчит про ответственность, но ты рад, что всё обошлось.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": 4,
                "discipline": 2
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "parent"
                  },
                  "delta": 3
                }
              ]
            }
          },
          {
            "description": "Родитель просыпается не в духе. Сначала ругает за невнимательность и за то, что ты разбудил, а потом уже вместе ищете беглеца. Пуфика нашли, но настроение испорчено у всех, и ты чувствуешь себя виноватым.",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": -5,
                "discipline": -3
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "parent"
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
