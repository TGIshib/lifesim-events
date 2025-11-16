// Auto-generated life simulation events for occupation/special category
// Generated on: 2025-10-29T20:22:50.532Z
// Language: russian
// Category: Military service, crime-based "jobs", fame careers (influencer, actor, athlete, musician), unique career paths.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "viral_video_explosion",
    "title": "Твой видос хайпанул!",
    "description": "Ты выложил(а) в сеть какое-то видео, ну, просто так, по приколу. Может, как кошка смешно чихает, или как ты пытаешься приготовить суп по особому рецепту. И тут… БАЦ! Телефон начинает разрываться от уведомлений. Ты открываешь приложение, а там – сотни тысяч просмотров, тысячи лайков и комментариев! Твой простенький видосик буквально 'взорвал' интернет! Люди обсуждают, репостят, и кажется, хотят продолжения. Прямо из ниоткуда свалилась какая-то неожиданная слава, и ты теперь нарасхват. Ну вот это да!",
    "requirements": {
      "ageMin": 16,
      "stats": {
        "happinessMin": 20,
        "smartsMin": 30
      }
    },
    "weight": 70,
    "options": [
      {
        "label": "Давай, буду звездой интернета!",
        "outcomes": [
          {
            "description": "Ты решил(а) не упускать момент! Начал(а) активно снимать новый контент, общаться с подписчиками. И вот уже предложения от рекламодателей посыпались, аудитория растет как на дрожжах. Жизнь заиграла новыми красками, хоть и добавилось суеты.",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "money": 1500,
                "happiness": 15,
                "looks": 5,
                "smarts": 8,
                "discipline": 5
              },
              "flagsAdd": [
                "Internet_Star"
              ],
              "flagsRemove": []
            }
          },
          {
            "description": "Ты попытался(ась) поймать волну, но оказалось, что быть на виду не так-то просто. Постоянные комментарии, хейт, давление… Ты устал(а) от публичности и понял(а), что это не твоё. Слава принесла больше головной боли, чем радости.",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "money": 300,
                "happiness": -10,
                "health": -5,
                "discipline": -3
              },
              "flagsAdd": [],
              "flagsRemove": [
                "Internet_Star"
              ]
            }
          }
        ]
      },
      {
        "label": "Нет, спасибо, мне мое спокойствие дороже.",
        "outcomes": [
          {
            "description": "Ты решил(а) не поддаваться соблазну и просто продолжил(а) жить своей обычной жизнью. Отключил(а) уведомления, перестал(а) следить за хайпом. И хотя ты мог(ла) бы стать звездой, внутреннее спокойствие для тебя оказалось важнее.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": 10,
                "discipline": 7
              },
              "flagsAdd": [],
              "flagsRemove": [
                "Internet_Star"
              ]
            }
          },
          {
            "description": "Ты сознательно отказался(лась) от публичности, но со временем начал(а) жалеть об упущенных возможностях. Другие 'звезды' из ниоткуда гребут деньги лопатой, а ты мог(ла) бы быть на их месте. Немного грустно от мысли 'а что если бы?'",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "money": -200,
                "happiness": -8,
                "discipline": -2
              },
              "flagsAdd": [],
              "flagsRemove": [
                "Internet_Star"
              ]
            }
          }
        ]
      }
    ]
  }
] as Event[];
