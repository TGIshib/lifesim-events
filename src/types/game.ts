import z from "zod";

const AttributesSchema = z.object({
  health: z.number(),
  happiness: z.number(),
  money: z.number(),
  looks: z.number(),
  smarts: z.number(),
  discipline: z.number(),
});

const AttributesUpdateSchema = AttributesSchema.partial();

const GenderSchema = z.enum(["Male", "Female"]);

const RelationshipLevelSchema = z.number().min(-100).max(100);
const RelationshipLevelDeltaSchema = z.number().min(-200).max(200);

const NPCSchema = z.object({
  id: z.string(),
  name: z.string(),
  relationshipTypes: z.array(
    z.string().describe("Relationship type, e.g., 'friend', 'parent'")
  ),
  relationshipLevel: RelationshipLevelSchema,
});

const LogEntrySchema = z.object({
  id: z.string(),
  age: z.number().min(0),
  text: z.string(),
  timestamp: z.number().max(Date.now()).optional(),
});

const CharacterSchema = z.object({
  id: z.string(),
  name: z.string(),
  age: z.number().min(0),
  occupation: z.string().optional(),
  attributes: AttributesSchema,
  events: z.array(LogEntrySchema).optional(),

  country: z.string().optional(),
  gender: GenderSchema,
});

const GeneratedCharacterSchema = z.object({
  character: CharacterSchema,
  backstory: z.string(),
});

const OutcomeSchema = z.object({
  description: z.string().optional(),
  probability: z.number().min(0).max(1),

  effects: z.object({
    statsDelta: AttributesUpdateSchema,
    flagsAdd: z.array(z.string().describe("Flag identifier")),
    flagsRemove: z.array(z.string().describe("Flag identifier")),

    relationshipLevelUpdates: z
      .array(
        z.object({
          npcQuery: z.object({
            id: z.string().optional().describe("NPC ID"),
            relationshipType: z.string().optional().describe("e.g., 'friend'"),
          }),
          newLevel: RelationshipLevelSchema.optional().describe(
            "Set relationship level to"
          ),
          delta: RelationshipLevelDeltaSchema.optional().describe(
            "Change in relationship level"
          ),
        })
      )
      .optional(),
    relationshipsAdd: z.array(NPCSchema).optional(),
    relationshipsRemove: z.array(z.string().describe("NPC ID")).optional(),
  }),
});

const OptionSchema = z.object({
  label: z.string(),
  moneyCost: z
    .number()
    .min(0)
    .optional()
    .describe("Cost in money, will be charged when option is chosen"),
  requirements: AttributesUpdateSchema.optional().describe(
    "Minimum stats required"
  ),
  outcomes: z.array(OutcomeSchema),
});

const ActionEffectsSchema = z.object({
  relationshipLevelUpdates: z
    .array(
      z.object({
        npcQuery: z.object({
          id: z.string().optional().describe("NPC ID"),
          relationshipType: z.string().optional().describe("e.g., 'friend'"),
        }),
        newLevel: RelationshipLevelSchema.optional().describe(
          "Set relationship level to"
        ),
        delta: RelationshipLevelDeltaSchema.optional().describe(
          "Change in relationship level"
        ),
      })
    )
    .optional(),
  relationshipsAdd: z.array(NPCSchema).optional(),
  relationshipsRemove: z.array(z.string().describe("NPC ID")).optional(),
});

const ActionOutcomeSchema = z.object({
  chooseReason: z.string().describe("Reason for choosing this outcome"),
  responseMessage: z.string().describe("Message you receive from NPC after choosing this option"),
  playerResponseOptions: z.array(z.string().describe("Message a player can choose in response")).min(2).max(4),
  effects: ActionEffectsSchema,
});

const ActionSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  requirements: z.object({
    relationshipType: z.string().describe("e.g., 'friend'"),
    ageMin: z.number().min(0).optional(),
    ageMax: z.number().min(0).optional(),
  }).optional(),
  outcomes: z.array(ActionOutcomeSchema),
});

const EventSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  requirements: z
    .object({
      gender: GenderSchema.optional(),
      ageMin: z.number().min(0).optional(),
      ageMax: z.number().min(0).optional(),
      stats: z
        .object({
          healthMin: z
            .number()
            .min(0)
            .max(100)
            .optional()
            .describe("Minimum health required for event"),
          healthMax: z
            .number()
            .min(0)
            .max(100)
            .optional()
            .describe("Maximum health required for event"),
          moneyMin: z
            .number()
            .min(0)
            .optional()
            .describe("Minimum money required for event"),
          moneyMax: z
            .number()
            .min(0)
            .optional()
            .describe("Maximum money required for event"),
          happinessMin: z
            .number()
            .min(0)
            .max(100)
            .optional()
            .describe("Minimum happiness required for event"),
          happinessMax: z
            .number()
            .min(0)
            .max(100)
            .optional()
            .describe("Maximum happiness required for event"),
          looksMin: z
            .number()
            .min(0)
            .max(100)
            .optional()
            .describe("Minimum looks required for event"),
          looksMax: z
            .number()
            .min(0)
            .max(100)
            .optional()
            .describe("Maximum looks required for event"),
          smartsMin: z
            .number()
            .min(0)
            .max(100)
            .optional()
            .describe("Minimum smarts required for event"),
          smartsMax: z
            .number()
            .min(0)
            .max(100)
            .optional()
            .describe("Maximum smarts required for event"),
          disciplineMin: z
            .number()
            .min(0)
            .max(100)
            .optional()
            .describe("Minimum discipline required for event"),
          disciplineMax: z
            .number()
            .min(0)
            .max(100)
            .optional()
            .describe("Maximum discipline required for event"),
        })
        .optional(),
      flagsHas: z.array(z.string()).optional(),
      flagsNot: z.array(z.string()).optional(),
    })
    .optional()
    .describe("Requirements to trigger the event"),
  weight: z
    .number()
    .min(1)
    .max(100)
    .describe(
      "Relative likelihood of this event being chosen compared to others. " +
      "Use an integer from 1 (very rare) to 100 (very common). " +
      "Weights are normalized at runtime, so only their ratios matter. " +
      "Example: events with weights 10, 30, and 60 become 10%, 30%, 60%."
    ),

  priorityBoost: z.string().optional(),
  options: z.array(OptionSchema),
});

type Attributes = z.infer<typeof AttributesSchema>;
type AttributesUpdate = z.infer<typeof AttributesUpdateSchema>;
type Character = z.infer<typeof CharacterSchema>;
type GeneratedCharacter = z.infer<typeof GeneratedCharacterSchema>;
type Gender = z.infer<typeof GenderSchema>;
type Event = z.infer<typeof EventSchema>;
type Option = z.infer<typeof OptionSchema>;
type Outcome = z.infer<typeof OutcomeSchema>;
type Action = z.infer<typeof ActionSchema>;
type ActionEffects = z.infer<typeof ActionEffectsSchema>;
type ActionOutcome = z.infer<typeof ActionOutcomeSchema>;

export {
  AttributesSchema,
  AttributesUpdateSchema,
  CharacterSchema,
  GeneratedCharacterSchema,
  GenderSchema,
  EventSchema,
  OptionSchema,
  OutcomeSchema,
  ActionEffectsSchema,
  ActionSchema,
  ActionOutcomeSchema,
  type Event,
  type Option,
  type Outcome,
  type Attributes,
  type AttributesUpdate,
  type Character,
  type GeneratedCharacter,
  type Gender,
  type Action,
  type ActionEffects,
  type ActionOutcome,
};

export interface LogEntry {
  id: string;
  age: number;
  text: string;
  timestamp: string; // ISO string format
}

export interface NPC {
  id: string;
  name: string;
  relationship: string;
  relationshipLevel: number;
  mood?: string;
  chatIcon?: string;
}

export interface Asset {
  id: string;
  name: string;
  value: number;
  type: string;
  appreciationRate?: number;
}

export interface Message {
  id: string;
  text: string;
  from: string;
  to: string;
  timestamp: string;
}

export type Screen =
  | "main"
  | "activities"
  | "relationships"
  | "assets"
  | "occupation";
export type ActivityCategory =
  | "main"
  | "mind-body"
  | "love"
  | "crime"
  | "doctor";
