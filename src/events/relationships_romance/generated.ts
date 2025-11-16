// Auto-generated life simulation events for relationships/romance category
// Generated on: 2025-10-26T23:54:22.542Z
// Language: russian
// Category: Dating, breakups, marriage, cheating, divorce, proposals, pregnancy, infertility, relationship milestones.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "partner_quirky_hobby_gnomes",
    "title": "Гномы, гномы повсюду!",
    "description": "Твой(я) партнер(ша), {partnerName}, вдруг ударился(ась) в совершенно фееричное хобби – коллекционирование садовых гномов. Сначала это было мило, ну, один-два симпатяги на полке. Но теперь эти бородатые товарищи оккупировали буквально каждый свободный уголок! На подоконниках, в ванной, даже на прикроватной тумбочке, где должна была стоять твоя книжка! И он(а) с таким огнем в глазах рассказывает про каждого, что ты просто теряешься – как вообще на это реагировать? Это же… это уже не смешно, это целая армия!",
    "requirements": {
      "ageMin": 20,
      "relationships": {
        "hasAny": [
          "partner"
        ]
      },
      "flagsNot": [
        "partner_gnome_enthusiast_resolved_positive",
        "partner_gnome_enthusiast_resolved_negative"
      ]
    },
    "weight": 55,
    "options": [
      {
        "label": "Сделать вид, что это круто!",
        "outcomes": [
          {
            "description": "Ну, не каждый день увидишь столько энтузиазма! Ты героически делаешь вид, что это самое интересное хобби на свете. Партнер(ша) в восторге, а ты... ну, ты теперь эксперт по гномам. И, кажется, в вашей коллекции появился новый экземпляр – 'Гном-собеседник'.",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "happiness": 5,
                "discipline": 3
              },
              "flagsAdd": [
                "partner_gnome_enthusiast_resolved_positive"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "partner"
                  },
                  "delta": 7
                }
              ]
            }
          },
          {
            "description": "Ты стараешься изо всех сил, но твоему лицу не хватает искренности. Партнер(ша) это чувствует, но все равно ценит попытку. Гномов меньше не стало, но ты хотя бы попытался(ась)!",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "happiness": 2,
                "discipline": 1
              },
              "flagsAdd": [
                "partner_gnome_enthusiast_tolerated"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "partner"
                  },
                  "delta": 3
                }
              ]
            }
          }
        ]
      },
      {
        "label": "Аккуратно намекнуть, что места уже маловато",
        "outcomes": [
          {
            "description": "Ты очень деликатно, почти шепотом, спрашиваешь, не кажется ли, что гномы начинают теснить вас из квартиры. Партнер(ша) немного смутился(лась), но, кажется, понял(а) намек. Возможно, скоро в вашей коллекции появятся мини-версии или гномы начнут 'переезжать' на дачу.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": 3,
                "discipline": 3,
                "smarts": 2
              },
              "flagsAdd": [
                "partner_gnome_enthusiast_negotiated"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "partner"
                  },
                  "delta": 2
                }
              ]
            }
          },
          {
            "description": "Твоя тактичная фраза про 'дефицит квадратных метров' не сработала. Партнер(ша) обиделся(лась), ведь это же 'искусство'! Теперь ты не только живешь среди гномов, но еще и чувствуешь себя виноватым(ой).",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": -5,
                "discipline": -2
              },
              "flagsAdd": [
                "partner_gnome_enthusiast_conflict"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "partner"
                  },
                  "delta": -6
                }
              ]
            }
          }
        ]
      },
      {
        "label": "Игнорировать и надеяться, что это пройдет",
        "outcomes": [
          {
            "description": "Ты делаешь вид, что гномов не существует. Очень сложно, но ты справляешься! Партнер(ша) замечает твое отстраненное поведение, но ничего не говорит. Пока. Атмосфера немного напряженная, но зато не было ссоры.",
            "probability": 0.5,
            "effects": {
              "statsDelta": {
                "happiness": 1,
                "discipline": -1
              },
              "flagsAdd": [
                "partner_gnome_problem_ignored"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "partner"
                  },
                  "delta": -3
                }
              ]
            }
          },
          {
            "description": "Твое игнорирование привело к обратному эффекту. Партнер(ша) решил(а), что ты просто не до конца понимаешь всю прелесть гномов, и теперь их стало еще больше! А еще он(а) записал(а) вас на 'Клуб любителей садовых гномов', ведь 'вам это пойдет на пользу'.",
            "probability": 0.5,
            "effects": {
              "statsDelta": {
                "happiness": -7,
                "discipline": -3
              },
              "flagsAdd": [
                "partner_gnome_problem_escalated",
                "partner_gnome_enthusiast_unhappy"
              ],
              "flagsRemove": [],
              "relationshipLevelUpdates": [
                {
                  "npcQuery": {
                    "relationshipType": "partner"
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
