// Auto-generated life simulation events for world/social category
// Generated on: 2025-10-26T23:54:22.546Z
// Language: russian
// Category: New technology adoption, political events, pandemics, social movements, cultural changes.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "social_viral_challenge",
    "title": "Этот челлендж повсюду!",
    "description": "Кажется, все твои знакомые помешались на новом вирусном челлендже. Сплошные видосики в соцсетях: кто-то пытается танцевать в смешных костюмах, кто-то ест что-то странное на камеру... А тут еще и твой друг/подруга тебе пишет: 'Ну что, участвуем? Будет угарно!' Ну вот, блин, и как теперь быть?",
    "requirements": {
      "ageMin": 13,
      "ageMax": 30,
      "stats": {
        "happinessMin": 30
      },
      "relationships": {
        "hasAny": [
          "friend"
        ]
      }
    },
    "weight": 70,
    "options": [
      {
        "label": "Да погнали, чего уж там! Один раз живем!",
        "outcomes": [
          {
            "description": "Ваш видос прям залетел! Куча лайков, комментов, все друзья ржут и репостят. Было весело, и настроение сразу подскочило! Вы стали локальной звездой интернета, и твой друг/подруга тобой гордится!",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": 8,
                "looks": 2,
                "smarts": 1
              },
              "flagsAdd": [
                "viral_challenge_success"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": 7
                }
              ]
            }
          },
          {
            "description": "Ну, сняли, выложили... Не то чтобы прям вирус, но поржали знатно. Немного неловко, когда пересматриваешь, но зато есть что вспомнить. Твой друг/подруга доволен, что ты поддержал(а) его/ее безумную идею!",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": 3,
                "discipline": -3
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": 3
                }
              ]
            }
          }
        ]
      },
      {
        "label": "Не, это не мое. Я лучше со стороны посмотрю.",
        "outcomes": [
          {
            "description": "Ты решил(а) не рисковать и, похоже, правильно сделал(а)! Потом видел(а), как другие лажают, и подумал(а): 'Фух, пронесло!'. Хотя твой друг/подруга немного расстроился(ась), что ты не составил(а) ему/ей компанию в этом балагане.",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "happiness": 5,
                "smarts": 3,
                "discipline": 2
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
            "description": "Потом смотрел(а) на веселые видосы друзей и как-то грустно стало... Может, стоило все-таки попробовать? Чувствуешь себя немного за бортом, и твой друг/подруга, кажется, теперь чуть меньше пишет, увлеченный(ая) новыми челленджами.",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "happiness": -5
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "friend"
                  },
                  "delta": -4
                }
              ]
            }
          }
        ]
      }
    ]
  }
] as Event[];
