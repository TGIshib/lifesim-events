import { Event } from "../../types/game.js";

export default [
  {
    id: "flu",
    title: "You feel a strange illness coming on",
    description: "You start to feel weak and dizzy. Something is not right.",
    weight: 0.2,
    options: [
      {
        label: "See a doctor",
        moneyCost: 50,
        outcomes: [
          {
            description: "You went to the doctor and got medicine.",
            probability: 1,
            effects: {
              statsDelta: {
                health: 10,
              },
            },
          },
        ],
      },
      {
        label: "Wait it out",
        outcomes: [
          {
            description: "You rested and recovered on your own.",
            probability: 0.7,
            effects: {
              statsDelta: {
                health: 5,
                happiness: 1,
              },
            },
          },
          {
            description: "Your condition worsened.",
            probability: 0.3,
            effects: {
              statsDelta: {
                health: -10,
                happiness: -5,
              },
              flagsAdd: ["sick"],
            },
          },
        ],
      },
    ],
  },
] as Event[];
