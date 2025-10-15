// General miscellaneous events that can happen at various ages
// and situations. These events are not tied to specific life stages or
// careers, making them versatile for different points in the game.
// Examples: finding money, losing items, random encounters.

import { Event } from "../../types/game.js";

export default [
  {
    id: "event_found_money",
    title: "Found Money",
    description:
      "You spot a crumpled bill on the sidewalk. No one seems to be looking.",
    requirements: {
      ageMin: 8,
    },
    weight: 5,
    options: [
      {
        label: "Pick it up",
        outcomes: [
          {
            description: "You picked up the money.",
            effects: {
              statsDelta: { money: 20, happiness: 2 },
              flagsAdd: [],
              flagsRemove: [],
              relationshipLevelUpdates: [],
            },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Ignore it",
        outcomes: [
          {
            description: "You ignored the money and walked away.",
            effects: {
              statsDelta: { discipline: 1 },
              flagsAdd: [],
              flagsRemove: [],
              relationshipLevelUpdates: [],
            },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_lose_wallet",
    title: "Lost Wallet",
    description: "You realize your wallet is missing.",
    requirements: {
      ageMin: 10,
    },
    weight: 6,
    options: [
      {
        label: "Search carefully",
        outcomes: [
          {
            description: "You found it quickly",
            effects: { statsDelta: { money: 0, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.5,
          },
          {
            description: "You searched for a while but couldn't find it",
            effects: { statsDelta: { money: -50, happiness: -3 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.5,
          },
        ],
      },
      {
        label: "Give up",
        outcomes: [
          {
            description: "You gave up searching, feeling frustrated",
            effects: { statsDelta: { money: -50, happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_help_stranger",
    title: "Helping Hand",
    description: "An elderly person drops their groceries.",
    requirements: {
      ageMin: 5,
    },
    weight: 7,
    options: [
      {
        label: "Help them",
        outcomes: [
          {
            description:
              "You helped the elderly person with their groceries, you feel good about your kindness.",
            effects: { statsDelta: { happiness: 3, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Walk away",
        outcomes: [
          {
            description: "You walked away without helping.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_random_compliment",
    title: "Random Compliment",
    description: "Someone compliments your appearance.",
    requirements: {
      ageMin: 5,
    },
    weight: 5,
    options: [
      {
        label: "Smile back",
        outcomes: [
          {
            description: "You smiled back, feeling a bit more confident.",
            effects: { statsDelta: { happiness: 2, looks: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Ignore",
        outcomes: [
          {
            description: "You ignored the compliment.",
            effects: { statsDelta: { discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_find_item",
    title: "Lost Item",
    description: "You notice a phone left on a bench.",
    requirements: {
      ageMin: 5,
    },
    weight: 6,
    options: [
      {
        label: "Return it",
        outcomes: [
          {
            description: "You returned the phone to its owner.",
            effects: { statsDelta: { discipline: 2, happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Keep it",
        outcomes: [
          {
            description: "You kept the phone, feeling a bit guilty.",
            effects: { statsDelta: { money: 50, discipline: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_sudden_rain",
    title: "Sudden Rain",
    description: "It starts pouring while you’re outside.",
    requirements: {
      ageMin: 5,
    },
    weight: 4,
    options: [
      {
        label: "Run for cover",
        outcomes: [
          {
            description: "You ran for cover and almost avoided getting wet.",
            effects: { statsDelta: { health: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Enjoy the rain",
        outcomes: [
          {
            description: "You enjoyed the rain, feeling refreshed.",
            effects: { statsDelta: { happiness: 2, health: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_oversleep",
    title: "Overslept",
    description: "You wake up later than expected.",
    requirements: {
      ageMin: 12,
    },
    weight: 6,
    options: [
      {
        label: "Rush the day",
        outcomes: [
          {
            description: "You rushed through your day, feeling stressed.",
            effects: { statsDelta: { discipline: -2, happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Take it easy",
        outcomes: [
          {
            description: "You took it easy and had a relaxing day.",
            effects: { statsDelta: { happiness: 2, discipline: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_junk_food_craving",
    title: "Junk Food Craving",
    description:
      "You suddenly have a strong craving for something greasy and unhealthy.",
    requirements: {
      ageMin: 8,
    },
    weight: 5,
    options: [
      {
        label: "Give in",
        outcomes: [
          {
            description:
              "You indulge in some delicious junk food. It was worth it.",
            effects: { statsDelta: { happiness: 3, health: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Resist the temptation",
        outcomes: [
          {
            description:
              "You resist the craving and stick to your healthy habits.",
            effects: { statsDelta: { discipline: 2, health: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_paper_cut",
    title: "Paper Cut",
    description: "Ouch! You get a nasty paper cut while handling documents.",
    requirements: {
      ageMin: 6,
    },
    weight: 3,
    options: [
      {
        label: "Find a bandage",
        outcomes: [
          {
            description: "You patched it up. It stings a little.",
            effects: { statsDelta: { health: -1, happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Ignore it",
        outcomes: [
          {
            description: "You ignore the cut, but it's surprisingly annoying.",
            effects: { statsDelta: { health: -1, discipline: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },

  // Family Events
  {
    id: "event_family_dinner",
    title: "Family Dinner",
    description: "Your family invites you to a special dinner at home.",
    requirements: { ageMin: 5 },
    weight: 7,
    options: [
      {
        label: "Join the dinner",
        outcomes: [
          {
            description: "You enjoyed a warm meal and good conversation.",
            effects: {
              statsDelta: { happiness: 3, discipline: 1 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "parent" }, delta: 5 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Skip the dinner",
        outcomes: [
          {
            description: "You missed out on family time.",
            effects: {
              statsDelta: { happiness: -2 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "parent" }, delta: -3 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_sibling_argument",
    title: "Sibling Argument",
    description: "You and your sibling have a disagreement over chores.",
    requirements: { ageMin: 7 },
    weight: 6,
    options: [
      {
        label: "Apologize",
        outcomes: [
          {
            description: "You apologized and made up quickly.",
            effects: {
              statsDelta: { happiness: 2 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "sibling" }, delta: 4 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Hold a grudge",
        outcomes: [
          {
            description: "You stayed upset, making things tense at home.",
            effects: {
              statsDelta: { happiness: -2 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "sibling" }, delta: -4 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
    ],
  },

  // Friends Events
  {
    id: "event_friend_sleepover",
    title: "Friend Sleepover",
    description: "Your friend invites you for a sleepover.",
    requirements: { ageMin: 8 },
    weight: 7,
    options: [
      {
        label: "Go to sleepover",
        outcomes: [
          {
            description: "You had a blast playing games and chatting all night.",
            effects: {
              statsDelta: { happiness: 4 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "friend" }, delta: 6 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Decline",
        outcomes: [
          {
            description: "You missed out on fun memories.",
            effects: {
              statsDelta: { happiness: -1 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "friend" }, delta: -2 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_friend_support",
    title: "Friend in Need",
    description: "Your friend is feeling down and reaches out to you.",
    requirements: { ageMin: 10 },
    weight: 6,
    options: [
      {
        label: "Listen and support",
        outcomes: [
          {
            description: "You comforted your friend and strengthened your bond.",
            effects: {
              statsDelta: { happiness: 2 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "friend" }, delta: 5 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Ignore their message",
        outcomes: [
          {
            description: "Your friend felt alone and distant.",
            effects: {
              statsDelta: { happiness: -2 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "friend" }, delta: -4 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
    ],
  },

  // Romance Events
  {
    id: "event_first_date",
    title: "First Date",
    description: "You get asked out on a first date.",
    requirements: { ageMin: 15 },
    weight: 5,
    options: [
      {
        label: "Say yes",
        outcomes: [
          {
            description: "You had a lovely time and felt butterflies.",
            effects: {
              statsDelta: { happiness: 5, looks: 1 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "friend" }, delta: 8 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Say no",
        outcomes: [
          {
            description: "You declined, but wondered what could have been.",
            effects: {
              statsDelta: { happiness: -1 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "friend" }, delta: -3 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_romantic_gesture",
    title: "Romantic Gesture",
    description: "Your partner surprises you with a sweet gesture.",
    requirements: { ageMin: 16 },
    weight: 5,
    options: [
      {
        label: "Show appreciation",
        outcomes: [
          {
            description: "You thanked your partner and felt closer than ever.",
            effects: {
              statsDelta: { happiness: 4 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "spouse" }, delta: 7 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Act indifferent",
        outcomes: [
          {
            description: "Your partner felt a little hurt by your reaction.",
            effects: {
              statsDelta: { happiness: -2 },
              relationshipLevelUpdates: [
                { npcQuery: { relationshipType: "spouse" }, delta: -5 },
              ],
              flagsAdd: [],
              flagsRemove: [],
            },
            probability: 1.0,
          },
        ],
      },
    ],
  },

  // Study Events
  {
    id: "event_exam_day",
    title: "Exam Day",
    description: "It's the day of your big exam at school.",
    requirements: { ageMin: 12 },
    weight: 7,
    options: [
      {
        label: "Study hard the night before",
        outcomes: [
          {
            description: "You felt prepared and did well on the exam.",
            effects: { statsDelta: { smarts: 3, happiness: 2, discipline: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Wing it",
        outcomes: [
          {
            description: "You struggled with some questions and felt stressed.",
            effects: { statsDelta: { smarts: -1, happiness: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_group_project",
    title: "Group Project",
    description: "You are assigned a group project at school.",
    requirements: { ageMin: 10 },
    weight: 6,
    options: [
      {
        label: "Take the lead",
        outcomes: [
          {
            description: "You organized your group and everyone contributed.",
            effects: { statsDelta: { discipline: 2, smarts: 2 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "friend" }, delta: 3 }], flagsAdd: [], flagsRemove: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Let others do the work",
        outcomes: [
          {
            description: "Your group was frustrated with you.",
            effects: { statsDelta: { discipline: -2 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "friend" }, delta: -2 }], flagsAdd: [], flagsRemove: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_teacher_praise",
    title: "Teacher's Praise",
    description: "Your teacher compliments your recent assignment.",
    requirements: { ageMin: 8 },
    weight: 5,
    options: [
      {
        label: "Thank your teacher",
        outcomes: [
          {
            description: "You felt proud and motivated to keep working hard.",
            effects: { statsDelta: { happiness: 2, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Brush it off",
        outcomes: [
          {
            description: "You didn't think much of it.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },

  // Work Events
  {
    id: "event_job_offer",
    title: "Job Offer",
    description: "You receive a job offer from a reputable company.",
    requirements: { ageMin: 18 },
    weight: 6,
    options: [
      {
        label: "Accept the offer",
        outcomes: [
          {
            description: "You start your new job with excitement.",
            effects: { statsDelta: { money: 100, happiness: 3, discipline: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Decline the offer",
        outcomes: [
          {
            description: "You decide to wait for something better.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_work_promotion",
    title: "Promotion Opportunity",
    description: "Your boss offers you a promotion at work.",
    requirements: { ageMin: 20 },
    weight: 5,
    options: [
      {
        label: "Accept the promotion",
        outcomes: [
          {
            description: "You take on new responsibilities and earn more.",
            effects: { statsDelta: { money: 200, happiness: 4, discipline: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Turn it down",
        outcomes: [
          {
            description: "You keep your current position and routine.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_work_conflict",
    title: "Workplace Conflict",
    description: "You have a disagreement with a coworker.",
    requirements: { ageMin: 18 },
    weight: 5,
    options: [
      {
        label: "Try to resolve it",
        outcomes: [
          {
            description: "You talked it out and improved your teamwork.",
            effects: { statsDelta: { happiness: 2, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Ignore the issue",
        outcomes: [
          {
            description: "The tension lingers and affects your mood.",
            effects: { statsDelta: { happiness: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },

  // Party Events
  {
    id: "event_party_dance",
    title: "Dance Floor",
    description: "Someone invites you to dance at a party.",
    requirements: { ageMin: 14 },
    weight: 5,
    options: [
      {
        label: "Join the dance",
        outcomes: [
          {
            description: "You let loose and have a great time.",
            effects: { statsDelta: { happiness: 3, looks: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Decline politely",
        outcomes: [
          {
            description: "You watch from the sidelines and enjoy the music.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_party_spill",
    title: "Spilled Drink",
    description: "Someone accidentally spills a drink on you at a party.",
    requirements: { ageMin: 12 },
    weight: 4,
    options: [
      {
        label: "Laugh it off",
        outcomes: [
          {
            description: "You laugh and make a new friend.",
            effects: { statsDelta: { happiness: 2 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "friend" }, delta: 2 }], flagsAdd: [], flagsRemove: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Get upset",
        outcomes: [
          {
            description: "You get annoyed and leave early.",
            effects: { statsDelta: { happiness: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_party_game",
    title: "Party Game",
    description: "A group starts a fun party game and invites you.",
    requirements: { ageMin: 10 },
    weight: 5,
    options: [
      {
        label: "Join the game",
        outcomes: [
          {
            description: "You have fun and share lots of laughs.",
            effects: { statsDelta: { happiness: 3 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "friend" }, delta: 2 }], flagsAdd: [], flagsRemove: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Sit out",
        outcomes: [
          {
            description: "You watch others play and relax.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },

  // Free Time Events
  {
    id: "event_free_time_hobby",
    title: "New Hobby",
    description: "You discover a new hobby during your free time.",
    requirements: { ageMin: 8 },
    weight: 6,
    options: [
      {
        label: "Try it out",
        outcomes: [
          {
            description: "You enjoy the new hobby and feel fulfilled.",
            effects: { statsDelta: { happiness: 3, smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Ignore it",
        outcomes: [
          {
            description: "You stick to your usual routine.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_free_time_walk",
    title: "Peaceful Walk",
    description: "You take a peaceful walk in the park.",
    requirements: { ageMin: 5 },
    weight: 5,
    options: [
      {
        label: "Enjoy the scenery",
        outcomes: [
          {
            description: "You feel refreshed and calm.",
            effects: { statsDelta: { happiness: 2, health: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Rush through",
        outcomes: [
          {
            description: "You finish quickly, barely noticing your surroundings.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_free_time_read",
    title: "Reading Time",
    description: "You find a quiet spot to read a book.",
    requirements: { ageMin: 7 },
    weight: 5,
    options: [
      {
        label: "Read for pleasure",
        outcomes: [
          {
            description: "You get lost in the story and feel smarter.",
            effects: { statsDelta: { happiness: 2, smarts: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Put the book away",
        outcomes: [
          {
            description: "You decide to do something else.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_pet_found",
    title: "Found a Stray Pet",
    description: "You find a stray animal wandering near your home.",
    requirements: { ageMin: 6 },
    weight: 5,
    options: [
      {
        label: "Take it in",
        outcomes: [
          {
            description: "You care for the pet and feel happy.",
            effects: { statsDelta: { happiness: 3, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Call animal services",
        outcomes: [
          {
            description: "The pet is safely picked up.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_birthday_party",
    title: "Birthday Party",
    description: "You are invited to a friend's birthday party.",
    requirements: { ageMin: 7 },
    weight: 6,
    options: [
      {
        label: "Attend the party",
        outcomes: [
          {
            description: "You have fun and strengthen your friendship.",
            effects: { statsDelta: { happiness: 4 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "friend" }, delta: 3 }], flagsAdd: [], flagsRemove: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Send a gift",
        outcomes: [
          {
            description: "Your friend appreciates your thoughtfulness.",
            effects: { statsDelta: { happiness: 2 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "friend" }, delta: 2 }], flagsAdd: [], flagsRemove: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_car_breakdown",
    title: "Car Breakdown",
    description: "Your car breaks down on the way to work.",
    requirements: { ageMin: 18 },
    weight: 4,
    options: [
      {
        label: "Call for help",
        outcomes: [
          {
            description: "You get help and arrive late.",
            effects: { statsDelta: { happiness: -1, discipline: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Try to fix it yourself",
        outcomes: [
          {
            description: "You manage to fix it and feel accomplished.",
            effects: { statsDelta: { happiness: 2, smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_lost_keys",
    title: "Lost Keys",
    description: "You can't find your house keys.",
    requirements: { ageMin: 10 },
    weight: 5,
    options: [
      {
        label: "Search everywhere",
        outcomes: [
          {
            description: "You find them after a long search.",
            effects: { statsDelta: { discipline: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Ask someone for help",
        outcomes: [
          {
            description: "Someone helps you and you find the keys.",
            effects: { statsDelta: { happiness: 1 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "family" }, delta: 2 }], flagsAdd: [], flagsRemove: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_library_visit",
    title: "Library Visit",
    description: "You visit the local library.",
    requirements: { ageMin: 8 },
    weight: 4,
    options: [
      {
        label: "Borrow a book",
        outcomes: [
          {
            description: "You find an interesting book to read.",
            effects: { statsDelta: { smarts: 2, happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Use the computer",
        outcomes: [
          {
            description: "You learn something new online.",
            effects: { statsDelta: { smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_rainbow",
    title: "Rainbow After Rain",
    description: "You spot a beautiful rainbow after a storm.",
    requirements: { ageMin: 5 },
    weight: 3,
    options: [
      {
        label: "Take a photo",
        outcomes: [
          {
            description: "You capture the moment and feel inspired.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Just enjoy it",
        outcomes: [
          {
            description: "You admire the rainbow and feel peaceful.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_lost_in_mall",
    title: "Lost in the Mall",
    description: "You lose track of your family in a crowded mall.",
    requirements: { ageMin: 6 },
    weight: 4,
    options: [
      {
        label: "Ask for help",
        outcomes: [
          {
            description: "A staff member helps you reunite with your family.",
            effects: { statsDelta: { happiness: 1, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Try to find them yourself",
        outcomes: [
          {
            description: "You wander for a while but eventually find them.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_win_contest",
    title: "Win a Contest",
    description: "You win a small contest at school or work.",
    requirements: { ageMin: 8 },
    weight: 5,
    options: [
      {
        label: "Celebrate",
        outcomes: [
          {
            description: "You celebrate your achievement.",
            effects: { statsDelta: { happiness: 3, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Stay humble",
        outcomes: [
          {
            description: "You thank everyone and stay modest.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_bake_cake",
    title: "Bake a Cake",
    description: "You decide to bake a cake for fun.",
    requirements: { ageMin: 7 },
    weight: 4,
    options: [
      {
        label: "Share with others",
        outcomes: [
          {
            description: "Everyone enjoys your cake.",
            effects: { statsDelta: { happiness: 3 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "family" }, delta: 2 }], flagsAdd: [], flagsRemove: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Eat it yourself",
        outcomes: [
          {
            description: "You enjoy the cake alone.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_garden_discovery",
    title: "Garden Discovery",
    description: "You find a rare flower in your garden.",
    requirements: { ageMin: 5 },
    weight: 3,
    options: [
      {
        label: "Show it to someone",
        outcomes: [
          {
            description: "They are impressed by your discovery.",
            effects: { statsDelta: { happiness: 2 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "family" }, delta: 1 }], flagsAdd: [], flagsRemove: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Keep it secret",
        outcomes: [
          {
            description: "You enjoy the flower privately.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_first_steps",
    title: "First Steps",
    description: "You take your very first steps!",
    requirements: { ageMin: 1, ageMax: 2 },
    weight: 8,
    options: [
      {
        label: "Wobble forward",
        outcomes: [
          {
            description: "You wobble and giggle as you walk.",
            effects: { statsDelta: { happiness: 2, health: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Sit back down",
        outcomes: [
          {
            description: "You sit down and look around curiously.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_first_word",
    title: "First Word",
    description: "You say your first word, delighting your family.",
    requirements: { ageMin: 1, ageMax: 3 },
    weight: 7,
    options: [
      {
        label: "Say 'Mama'",
        outcomes: [
          {
            description: "Your family cheers and hugs you.",
            effects: { statsDelta: { happiness: 3 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "parent" }, delta: 4 }], flagsAdd: [], flagsRemove: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Say 'Dada'",
        outcomes: [
          {
            description: "Your family laughs and celebrates.",
            effects: { statsDelta: { happiness: 3 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "parent" }, delta: 4 }], flagsAdd: [], flagsRemove: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },
  {
    id: "event_play_with_toy",
    title: "Play With Toy",
    description: "You discover a colorful toy and start playing.",
    requirements: { ageMin: 0, ageMax: 4 },
    weight: 6,
    options: [
      {
        label: "Shake the toy",
        outcomes: [
          {
            description: "You shake the toy and it makes a fun sound.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
      {
        label: "Chew on it",
        outcomes: [
          {
            description: "You chew on the toy, exploring its texture.",
            effects: { statsDelta: { health: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 1.0,
          },
        ],
      },
    ],
  },

  {
    id: "event_lost_ball",
    title: "Lost Ball",
    description: "You accidentally kick your ball over the neighbor's fence.",
    requirements: { ageMin: 4, ageMax: 12 },
    weight: 5,
    options: [
      {
        label: "Ask neighbor for help",
        outcomes: [
          {
            description: "The neighbor returns your ball with a smile.",
            effects: { statsDelta: { happiness: 2, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "The neighbor isn't home, so you have to wait.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
      {
        label: "Climb the fence",
        outcomes: [
          {
            description: "You retrieve the ball but get a small scratch.",
            effects: { statsDelta: { health: -1, happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You get caught by the neighbor and feel embarrassed.",
            effects: { statsDelta: { happiness: -1, discipline: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_science_fair",
    title: "Science Fair",
    description: "Your school is hosting a science fair.",
    requirements: { ageMin: 8, ageMax: 17 },
    weight: 6,
    options: [
      {
        label: "Participate",
        outcomes: [
          {
            description: "You present your project and feel proud.",
            effects: { statsDelta: { smarts: 2, happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "Your project doesn't work as planned, but you learn a lot.",
            effects: { statsDelta: { smarts: 1, happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
      {
        label: "Skip it",
        outcomes: [
          {
            description: "You miss out on the fun and learning.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You spend the day relaxing at home.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_school_bully",
    title: "School Bully",
    description: "A bully tries to take your lunch money.",
    requirements: { ageMin: 7, ageMax: 16 },
    weight: 5,
    options: [
      {
        label: "Stand up to them",
        outcomes: [
          {
            description: "You stand your ground and the bully backs off.",
            effects: { statsDelta: { discipline: 2, happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.6,
          },
          {
            description: "The bully gets angry and pushes you.",
            effects: { statsDelta: { health: -2, happiness: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.4,
          },
        ],
      },
      {
        label: "Give them your money",
        outcomes: [
          {
            description: "You give up your money and feel upset.",
            effects: { statsDelta: { money: -5, happiness: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.85,
          },
          {
            description: "A teacher sees and intervenes.",
            effects: { statsDelta: { happiness: 1, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.15,
          },
        ],
      },
    ],
  },
  {
    id: "event_art_competition",
    title: "Art Competition",
    description: "There's an art competition at your school.",
    requirements: { ageMin: 6, ageMax: 17 },
    weight: 4,
    options: [
      {
        label: "Submit your artwork",
        outcomes: [
          {
            description: "Your art is appreciated by classmates.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You don't win, but you feel proud for trying.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
      {
        label: "Don't participate",
        outcomes: [
          {
            description: "You watch others show their art.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You regret not joining in.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_first_crush",
    title: "First Crush",
    description: "You develop a crush on a classmate.",
    requirements: { ageMin: 10, ageMax: 16 },
    weight: 5,
    options: [
      {
        label: "Tell your friends",
        outcomes: [
          {
            description: "Your friends tease you, but it's all in good fun.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "Your friends encourage you to talk to your crush.",
            effects: { statsDelta: { happiness: 3, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Keep it secret",
        outcomes: [
          {
            description: "You keep your feelings to yourself.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You write about your crush in your diary.",
            effects: { statsDelta: { happiness: 2, smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_broken_bone",
    title: "Broken Bone",
    description: "You fall while playing and break a bone.",
    requirements: { ageMin: 4, ageMax: 15 },
    weight: 3,
    options: [
      {
        label: "Go to the doctor",
        outcomes: [
          {
            description: "You get a cast and recover over time.",
            effects: { statsDelta: { health: -5, happiness: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.9,
          },
          {
            description: "You are scared of the doctor but get a cool cast.",
            effects: { statsDelta: { health: -5, happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.1,
          },
        ],
      },
      {
        label: "Try to hide it",
        outcomes: [
          {
            description: "It hurts more and you eventually need help.",
            effects: { statsDelta: { health: -8, happiness: -4 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "A friend notices and tells an adult.",
            effects: { statsDelta: { health: -6, happiness: -2, discipline: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_school_trip",
    title: "School Trip",
    description: "Your class is going on a field trip.",
    requirements: { ageMin: 7, ageMax: 17 },
    weight: 6,
    options: [
      {
        label: "Join the trip",
        outcomes: [
          {
            description: "You have fun and learn something new.",
            effects: { statsDelta: { happiness: 3, smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.85,
          },
          {
            description: "You get lost for a bit but find your group.",
            effects: { statsDelta: { happiness: 0, discipline: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.15,
          },
        ],
      },
      {
        label: "Stay at school",
        outcomes: [
          {
            description: "You miss out on the adventure.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You get extra attention from your teacher.",
            effects: { statsDelta: { smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_lost_toy",
    title: "Lost Toy",
    description: "You can't find your favorite toy.",
    requirements: { ageMin: 3, ageMax: 10 },
    weight: 4,
    options: [
      {
        label: "Search everywhere",
        outcomes: [
          {
            description: "You find your toy under the bed.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You can't find it and feel sad.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Ask a parent for help",
        outcomes: [
          {
            description: "Your parent helps you and you find it together.",
            effects: { statsDelta: { happiness: 2, discipline: 1 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "parent" }, delta: 1 }], flagsAdd: [], flagsRemove: [] },
            probability: 0.7,
          },
          {
            description: "Your parent is busy and can't help right now.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_sleepover_scary_story",
    title: "Scary Story",
    description: "Someone tells a scary story at a sleepover.",
    requirements: { ageMin: 7, ageMax: 15 },
    weight: 4,
    options: [
      {
        label: "Laugh it off",
        outcomes: [
          {
            description: "You laugh and pretend you're not scared.",
            effects: { statsDelta: { happiness: 1, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.75,
          },
          {
            description: "You laugh but secretly feel a bit spooked.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.25,
          },
        ],
      },
      {
        label: "Admit you're scared",
        outcomes: [
          {
            description: "Your friends comfort you and you all feel closer.",
            effects: { statsDelta: { happiness: 2 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "friend" }, delta: 2 }], flagsAdd: [], flagsRemove: [] },
            probability: 0.8,
          },
          {
            description: "Your friends tease you a little, but it's harmless.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_report_card",
    title: "Report Card",
    description: "You receive your school report card.",
    requirements: { ageMin: 6, ageMax: 17 },
    weight: 5,
    options: [
      {
        label: "Show your parents",
        outcomes: [
          {
            description: "Your parents are proud of your hard work.",
            effects: { statsDelta: { happiness: 2, discipline: 1 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "parent" }, delta: 3 }], flagsAdd: [], flagsRemove: [] },
            probability: 0.85,
          },
          {
            description: "Your parents encourage you to do even better.",
            effects: { statsDelta: { discipline: 2 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "parent" }, delta: 1 }], flagsAdd: [], flagsRemove: [] },
            probability: 0.15,
          },
        ],
      },
      {
        label: "Hide it",
        outcomes: [
          {
            description: "You hide your grades and feel anxious.",
            effects: { statsDelta: { happiness: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "Your parents find out anyway and are disappointed.",
            effects: { statsDelta: { happiness: -3, discipline: -2 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "parent" }, delta: -2 }], flagsAdd: [], flagsRemove: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_college_acceptance",
    title: "College Acceptance",
    description: "You receive an acceptance letter from your dream college.",
    requirements: { ageMin: 16, ageMax: 22 },
    weight: 7,
    options: [
      {
        label: "Accept the offer",
        outcomes: [
          {
            description: "You celebrate your achievement and prepare for college life.",
            effects: { statsDelta: { happiness: 4, smarts: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You feel anxious about leaving home, but excited.",
            effects: { statsDelta: { happiness: 2, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
      {
        label: "Decline and take a gap year",
        outcomes: [
          {
            description: "You decide to take a break and explore other opportunities.",
            effects: { statsDelta: { happiness: 2, discipline: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You feel uncertain about your future.",
            effects: { statsDelta: { happiness: 0, smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_first_job",
    title: "First Job",
    description: "You land your very first part-time job.",
    requirements: { ageMin: 15, ageMax: 25 },
    weight: 6,
    options: [
      {
        label: "Work hard",
        outcomes: [
          {
            description: "You impress your boss and earn some extra cash.",
            effects: { statsDelta: { money: 50, discipline: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You get exhausted from the workload.",
            effects: { statsDelta: { health: -2, happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Slack off",
        outcomes: [
          {
            description: "You get a warning for poor performance.",
            effects: { statsDelta: { discipline: -2, happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You get fired from your job.",
            effects: { statsDelta: { money: -20, happiness: -3 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_move_out",
    title: "Moving Out",
    description: "You consider moving out of your family home.",
    requirements: { ageMin: 17, ageMax: 28 },
    weight: 5,
    options: [
      {
        label: "Move out",
        outcomes: [
          {
            description: "You enjoy your independence but face new responsibilities.",
            effects: { statsDelta: { happiness: 3, discipline: 1, money: -100 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You feel homesick and miss your family.",
            effects: { statsDelta: { happiness: -1, discipline: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
      {
        label: "Stay home",
        outcomes: [
          {
            description: "You save money but crave more freedom.",
            effects: { statsDelta: { money: 50, happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You grow closer to your family.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_first_car",
    title: "First Car",
    description: "You have the chance to buy your first car.",
    requirements: { ageMin: 16, ageMax: 25 },
    weight: 4,
    options: [
      {
        label: "Buy the car",
        outcomes: [
          {
            description: "You enjoy the freedom of driving.",
            effects: { statsDelta: { happiness: 2, money: -200 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "The car needs unexpected repairs.",
            effects: { statsDelta: { money: -100, happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Wait and save more",
        outcomes: [
          {
            description: "You save money but rely on public transport.",
            effects: { statsDelta: { money: 100, happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You find a better deal later.",
            effects: { statsDelta: { money: 150, happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_roommate_conflict",
    title: "Roommate Conflict",
    description: "You and your roommate argue over chores.",
    requirements: { ageMin: 18, ageMax: 29 },
    weight: 5,
    options: [
      {
        label: "Talk it out",
        outcomes: [
          {
            description: "You resolve the issue and strengthen your friendship.",
            effects: { statsDelta: { happiness: 2, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "The conversation gets heated and nothing is resolved.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Ignore the problem",
        outcomes: [
          {
            description: "Tension grows and living together becomes harder.",
            effects: { statsDelta: { happiness: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "Your roommate eventually apologizes.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_graduation",
    title: "Graduation Day",
    description: "You graduate from high school or college.",
    requirements: { ageMin: 17, ageMax: 25 },
    weight: 6,
    options: [
      {
        label: "Celebrate with friends",
        outcomes: [
          {
            description: "You make lasting memories with your friends.",
            effects: { statsDelta: { happiness: 4 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You party too hard and feel sick the next day.",
            effects: { statsDelta: { health: -2, happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Skip the ceremony",
        outcomes: [
          {
            description: "You miss out on the celebration.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You spend a quiet day reflecting on your achievements.",
            effects: { statsDelta: { happiness: 1, smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_first_apartment",
    title: "First Apartment",
    description: "You find an apartment to rent on your own.",
    requirements: { ageMin: 18, ageMax: 28 },
    weight: 5,
    options: [
      {
        label: "Sign the lease",
        outcomes: [
          {
            description: "You move in and enjoy your own space.",
            effects: { statsDelta: { happiness: 3, money: -150 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You struggle with the first rent payment.",
            effects: { statsDelta: { money: -200, happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Keep searching",
        outcomes: [
          {
            description: "You wait for a better deal.",
            effects: { statsDelta: { happiness: 0, money: 50 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You miss out on a great apartment.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_first_vacation",
    title: "First Vacation",
    description: "You plan your first vacation with friends.",
    requirements: { ageMin: 16, ageMax: 29 },
    weight: 4,
    options: [
      {
        label: "Go on vacation",
        outcomes: [
          {
            description: "You have an amazing time and make great memories.",
            effects: { statsDelta: { happiness: 4, money: -100 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You lose your wallet during the trip.",
            effects: { statsDelta: { money: -50, happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Stay home",
        outcomes: [
          {
            description: "You save money but feel a bit left out.",
            effects: { statsDelta: { money: 50, happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You discover a new hobby at home.",
            effects: { statsDelta: { happiness: 2, smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_social_media_viral",
    title: "Viral Post",
    description: "One of your social media posts goes viral.",
    requirements: { ageMin: 13, ageMax: 29 },
    weight: 3,
    options: [
      {
        label: "Embrace the fame",
        outcomes: [
          {
            description: "You gain followers and feel popular.",
            effects: { statsDelta: { happiness: 3 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You get overwhelmed by the attention.",
            effects: { statsDelta: { happiness: -1, discipline: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Stay private",
        outcomes: [
          {
            description: "You keep your life private and avoid attention.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You regret missing out on new opportunities.",
            effects: { statsDelta: { happiness: 0, smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_first_breakup",
    title: "First Breakup",
    description: "You go through your first breakup.",
    requirements: { ageMin: 13, ageMax: 28 },
    weight: 5,
    options: [
      {
        label: "Talk to friends",
        outcomes: [
          {
            description: "Your friends support you and help you move on.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "Your friends are busy and can't help much.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Keep it to yourself",
        outcomes: [
          {
            description: "You feel sad but learn from the experience.",
            effects: { statsDelta: { happiness: -2, smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You focus on self-improvement.",
            effects: { statsDelta: { happiness: 1, discipline: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_lost_shoe",
    title: "Lost Shoe",
    description: "You lose one of your shoes while playing outside.",
    requirements: { ageMin: 3, ageMax: 9 },
    weight: 5,
    options: [
      {
        label: "Look for it",
        outcomes: [
          {
            description: "You find your shoe in the bushes.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You can't find it and feel sad.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
      {
        label: "Go home barefoot",
        outcomes: [
          {
            description: "Your feet get dirty but you laugh about it.",
            effects: { statsDelta: { happiness: 1, health: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You step on a sharp rock and cry.",
            effects: { statsDelta: { happiness: -2, health: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_find_bug",
    title: "Found a Bug",
    description: "You spot an interesting bug crawling on the ground.",
    requirements: { ageMin: 2, ageMax: 8 },
    weight: 4,
    options: [
      {
        label: "Pick it up",
        outcomes: [
          {
            description: "You show it to your friends and everyone is amazed.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "The bug crawls away quickly.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
      {
        label: "Leave it alone",
        outcomes: [
          {
            description: "You watch it for a while and feel curious.",
            effects: { statsDelta: { smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You get bored and walk away.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_spilled_drink",
    title: "Spilled Drink",
    description: "You accidentally spill your drink at lunch.",
    requirements: { ageMin: 4, ageMax: 9 },
    weight: 5,
    options: [
      {
        label: "Clean it up",
        outcomes: [
          {
            description: "You clean up the mess and feel responsible.",
            effects: { statsDelta: { discipline: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You try to clean it but need help from an adult.",
            effects: { statsDelta: { discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
      {
        label: "Ignore it",
        outcomes: [
          {
            description: "Someone slips and you feel bad.",
            effects: { statsDelta: { happiness: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.6,
          },
          {
            description: "A teacher notices and helps you clean up.",
            effects: { statsDelta: { discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.4,
          },
        ],
      },
    ],
  },
  {
    id: "event_make_new_friend",
    title: "Make a New Friend",
    description: "You meet someone new at the playground.",
    requirements: { ageMin: 5, ageMax: 9 },
    weight: 6,
    options: [
      {
        label: "Say hello",
        outcomes: [
          {
            description: "You become friends and play together.",
            effects: { statsDelta: { happiness: 3 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "friend" }, delta: 3 }], flagsAdd: [], flagsRemove: [] },
            probability: 0.8,
          },
          {
            description: "They're shy but smile at you.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Ignore them",
        outcomes: [
          {
            description: "You play alone and feel a bit lonely.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You find another group to play with.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_lunch_trade",
    title: "Lunch Trade",
    description: "A classmate offers to trade lunches with you.",
    requirements: { ageMin: 6, ageMax: 9 },
    weight: 4,
    options: [
      {
        label: "Trade lunches",
        outcomes: [
          {
            description: "You love the new food and make a friend.",
            effects: { statsDelta: { happiness: 2 }, relationshipLevelUpdates: [{ npcQuery: { relationshipType: "friend" }, delta: 2 }], flagsAdd: [], flagsRemove: [] },
            probability: 0.7,
          },
          {
            description: "You don't like the food but appreciate the gesture.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
      {
        label: "Keep your own lunch",
        outcomes: [
          {
            description: "You enjoy your favorite meal.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You wish you had tried something new.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_tree_climb",
    title: "Tree Climb",
    description: "You see a tall tree and want to climb it.",
    requirements: { ageMin: 5, ageMax: 9 },
    weight: 5,
    options: [
      {
        label: "Climb the tree",
        outcomes: [
          {
            description: "You reach a high branch and feel proud.",
            effects: { statsDelta: { happiness: 2, health: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.75,
          },
          {
            description: "You slip and get a small scrape.",
            effects: { statsDelta: { health: -1, happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.25,
          },
        ],
      },
      {
        label: "Stay on the ground",
        outcomes: [
          {
            description: "You watch others climb and feel safe.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You feel left out of the fun.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_art_class",
    title: "Art Class",
    description: "You have art class at school today.",
    requirements: { ageMin: 5, ageMax: 9 },
    weight: 4,
    options: [
      {
        label: "Paint a picture",
        outcomes: [
          {
            description: "Your teacher praises your creativity.",
            effects: { statsDelta: { happiness: 2, smarts: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You spill paint but laugh it off.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
      {
        label: "Doodle instead",
        outcomes: [
          {
            description: "You enjoy doodling quietly.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You get bored and stop drawing.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_birthday_candle",
    title: "Birthday Candle",
    description: "It's your birthday and you get to blow out the candles.",
    requirements: { ageMin: 3, ageMax: 9 },
    weight: 6,
    options: [
      {
        label: "Make a wish",
        outcomes: [
          {
            description: "You make a wish and feel hopeful.",
            effects: { statsDelta: { happiness: 3 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You forget your wish but enjoy the cake.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Let someone else blow",
        outcomes: [
          {
            description: "You share the moment and feel generous.",
            effects: { statsDelta: { happiness: 2, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You feel a little left out.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
  {
    id: "event_rain_puddle",
    title: "Rain Puddle",
    description: "It rained and there are puddles everywhere.",
    requirements: { ageMin: 3, ageMax: 9 },
    weight: 5,
    options: [
      {
        label: "Jump in puddles",
        outcomes: [
          {
            description: "You splash around and have a blast.",
            effects: { statsDelta: { happiness: 3, health: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.75,
          },
          {
            description: "You slip and get your clothes muddy.",
            effects: { statsDelta: { happiness: 0, health: -2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.25,
          },
        ],
      },
      {
        label: "Stay dry",
        outcomes: [
          {
            description: "You stay clean and dry.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You wish you had joined the fun.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_lost_hat",
    title: "Lost Hat",
    description: "A gust of wind blows your hat away.",
    requirements: { ageMin: 4, ageMax: 9 },
    weight: 4,
    options: [
      {
        label: "Chase after it",
        outcomes: [
          {
            description: "You catch your hat and feel triumphant.",
            effects: { statsDelta: { happiness: 2, discipline: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You can't catch it and feel disappointed.",
            effects: { statsDelta: { happiness: -1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
      {
        label: "Let it go",
        outcomes: [
          {
            description: "You shrug it off and keep playing.",
            effects: { statsDelta: { happiness: 1 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You miss your favorite hat.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
    ],
  },
  {
    id: "event_hide_and_seek",
    title: "Hide and Seek",
    description: "You play hide and seek with friends.",
    requirements: { ageMin: 5, ageMax: 9 },
    weight: 6,
    options: [
      {
        label: "Find a great hiding spot",
        outcomes: [
          {
            description: "No one finds you and you win the game.",
            effects: { statsDelta: { happiness: 3 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.8,
          },
          {
            description: "You get bored waiting and come out early.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.2,
          },
        ],
      },
      {
        label: "Be the seeker",
        outcomes: [
          {
            description: "You find everyone and feel proud.",
            effects: { statsDelta: { happiness: 2 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.7,
          },
          {
            description: "You can't find your friends and feel silly.",
            effects: { statsDelta: { happiness: 0 }, flagsAdd: [], flagsRemove: [], relationshipLevelUpdates: [] },
            probability: 0.3,
          },
        ],
      },
    ],
  },
];
