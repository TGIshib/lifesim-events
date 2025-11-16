// Auto-generated life simulation events for age/baby category
// Generated on: 2025-10-29T20:22:50.519Z
// Language: russian
// Category: Birth circumstances, early health issues, parent relationships, adoption, family moves. Focus on passive events that happen TO the baby.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "baby_crib_assembly_fail",
    "title": "Папин конструктор: Эпизод первый",
    "description": "Ты совсем кроха, только-только начал(-а) познавать мир, а тут твои родители решили собрать тебе новую кроватку. Ох, и зрелище! Папа, кажется, перепутал инструкцию с комиксами, а мама пытается ему «помочь», что только усугубляет ситуацию. Слышны кряхтения, стук, и, кажется, где-то летает гаечный ключ. Ты лежишь в сторонке, завернутый(-ая) в пледик, и наблюдаешь за этим цирком.",
    "requirements": {
      "ageMax": 1,
      "stats": {
        "moneyMin": 50
      },
      "relationships": {
        "hasAll": [
          "parent"
        ]
      }
    },
    "weight": 70,
    "options": [
      {
        "label": "Просто наблюдать за цирком",
        "outcomes": [
          {
            "description": "Наконец-то, после часа пыхтения и пары сломанных саморезов, кроватка стоит! Правда, немного шатается, но родители горды собой до невозможности. Ты получаешь свое уютное местечко, хоть и слегка кривоватое.",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "health": 1,
                "happiness": 3,
                "discipline": 1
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
            "description": "Через полчаса папа сдается, а мама предлагает просто спать с ними. Кроватка так и лежит разобранная в углу, ожидая «профессионалов» или дедушку. Зато родители в очередной раз убедились, что они не мастера на все руки, а ты получаешь временное убежище в родительской постели.",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "health": -1,
                "happiness": -2,
                "money": -50
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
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
        "label": "Закатить истерику по всем правилам",
        "outcomes": [
          {
            "description": "Твой душераздирающий крик заставляет родителей отложить гайки и болты. Мама берет тебя на ручки, успокаивает. Папа вздыхает, но тоже подходит, чтобы погладить по головке. Кроватка подождет, главное — ты. Тебе хорошо, и родители это чувствуют.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": 5,
                "discipline": -1
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "parent"
                  },
                  "delta": 4
                }
              ]
            }
          },
          {
            "description": "Твой плач лишь добавляет шума к их строительной симфонии. Родители пытаются успокоить тебя одной рукой, другой – прикручивая что-то не туда. Нервы на пределе у всех, и, кажется, кто-то сейчас начнет плакать вместе с тобой. Да, это был папа.",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "health": -1,
                "happiness": -3
              },
              "flagsAdd": [],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "parent"
                  },
                  "delta": -3
                }
              ]
            }
          }
        ]
      }
    ]
  }
] as Event[];
