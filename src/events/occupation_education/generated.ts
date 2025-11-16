// Auto-generated life simulation events for occupation/education category
// Generated on: 2025-10-29T20:22:50.531Z
// Language: russian
// Category: School performance, dropout/graduation events, college choices, majors, student loans, academic achievements.

import { Event } from "../../types/game.js";

export default [
  {
    "id": "group_project_slacker",
    "title": "Тимбилдинг по-русски: Проект горит, а Петя в танчиках!",
    "description": "Сроки горят, дедлайн на носу, а твой сокомандник по универскому проекту, допустим, Петя (ну или как его там, этот бедолага), кажется, решил взять отпуск в самый ответственный момент. На звонки не отвечает, на сообщения – «прочитано», и тишина. Вся тяжесть работы ложится на твои плечи. Ну вот, блин, как так-то? И главное, зачем я его в команду взял(а)?!",
    "requirements": {
      "ageMin": 18,
      "ageMax": 25,
      "stats": {
        "smartsMin": 50,
        "disciplineMin": 40,
        "happinessMin": 20
      }
    },
    "weight": 70,
    "options": [
      {
        "label": "Засучить рукава и тащить все в одиночку.",
        "outcomes": [
          {
            "description": "Да, это было адски тяжело, но ты вытянул(а)! Проект сдан, оценка хорошая, правда, сил не осталось совсем. Зато совесть чиста и скиллы прокачались. И больше никогда не буду работать с этим Петей!",
            "probability": 0.7,
            "effects": {
              "statsDelta": {
                "health": -8,
                "happiness": -5,
                "smarts": 10,
                "discipline": 8
              },
              "flagsAdd": [
                "project_hero"
              ],
              "flagsRemove": []
            }
          },
          {
            "description": "Ты, конечно, сделал(а) максимум, но в одиночку все не успеть. Проект сдан, но не так блестяще, как мог бы. Усталость дикая, а осадочек остался. Чувствуешь себя выжатым лимоном.",
            "probability": 0.3,
            "effects": {
              "statsDelta": {
                "health": -10,
                "happiness": -7,
                "smarts": 5,
                "discipline": 5
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          }
        ]
      },
      {
        "label": "Пойти к преподу, рассказать о проблеме.",
        "outcomes": [
          {
            "description": "Преподаватель выслушал(а) тебя, кивнул(а), и, кажется, Петю ждет серьезный разговор. Тебе скинули часть нагрузки и дали немного больше времени. Справедливость восторжествовала, хоть и немного нервов потрепало.",
            "probability": 0.6,
            "effects": {
              "statsDelta": {
                "happiness": 5,
                "smarts": 3,
                "discipline": 2
              },
              "flagsAdd": [],
              "flagsRemove": []
            }
          },
          {
            "description": "Преподаватель, кажется, устал(а) от таких историй. Сказал(а), что 'вы взрослые люди, учитесь решать проблемы в команде'. Ну, спасибо за совет! Теперь и проект делать, и обиду грызть.",
            "probability": 0.4,
            "effects": {
              "statsDelta": {
                "happiness": -10,
                "discipline": -5,
                "smarts": -2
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
