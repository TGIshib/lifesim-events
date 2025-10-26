#!/usr/bin/env node

/**
 * Life Simulation Event Generation Script
 * Generates comprehensive life events and avoids duplicates
 * 
 * Usage: node relationship-event-generator.mjs [eventCount] [language]
 * 
 * Parameters:
 * - eventCount (optional): Number of events to generate (default: 100)
 * - language (optional): Language for event generation - "english" or "russian" (default: "english")
 * 
 * Examples:
 * - node relationship-event-generator.mjs 50 english
 * - node relationship-event-generator.mjs 200 russian
 * - node relationship-event-generator.mjs 100
 */

import { spawn } from 'child_process';
import { promises as fs } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

class RelationshipEventGenerator {
  constructor(language = 'english') {
    this.language = language.toLowerCase();
    if (!['english', 'russian'].includes(this.language)) {
      throw new Error('Supported languages: english, russian');
    }
    this.serverProcess = null;
    this.requestId = 1;
    this.generatedEvents = [];
    this.existingEventIds = new Set();
    this.categories = [
      // Age / Life Stage Events
      'age/baby', 'age/child', 'age/teen', 'age/adult', 'age/elder',
      // Occupation Events
      'occupation/education', 'occupation/work', 'occupation/special',
      // Relationship Events
      'relationships/family', 'relationships/friends', 'relationships/romance',
      // Wealth Events
      'wealth/finance', 'wealth/property',
      // Health Events
      'health/physical', 'health/mental',
      // Crime & Law Events
      'crime/minor', 'crime/major', 'law/legal',
      // World Events
      'world/economy', 'world/social', 'world/disaster'
    ];
    this.relationshipTypes = ['friend', 'sibling', 'parent', 'partner'];
  }

  async startServer() {
    console.log('🚀 Starting MCP Gemini Server...');
    
    this.serverProcess = spawn('npx', ['ts-node', join(__dirname, 'src/gemini-tool-server.ts')], {
      stdio: ['pipe', 'pipe', 'pipe'],
      env: { ...process.env }
    });

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Server startup timeout')), 15000);

      this.serverProcess.stdout.on('data', (data) => {
        const output = data.toString();
        console.log('Server:', output.trim());
        if (output.includes('MCP Server initialized')) {
          clearTimeout(timeout);
          resolve();
        }
      });

      this.serverProcess.stderr.on('data', (data) => {
        console.log('Server stderr:', data.toString().trim());
      });

      this.serverProcess.on('error', reject);
    });
  }

  async sendRequest(message) {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Request timeout')), 60000);

      let responseBuffer = '';
      const onData = (data) => {
        responseBuffer += data.toString();
        const lines = responseBuffer.split('\n').filter(line => line.trim());
        
        for (const line of lines) {
          try {
            const response = JSON.parse(line);
            if (response.id === message.id) {
              clearTimeout(timeout);
              this.serverProcess.stdout.off('data', onData);
              resolve(response);
              return;
            }
          } catch (e) {
            // Continue parsing
          }
        }
      };

      this.serverProcess.stdout.on('data', onData);
      this.serverProcess.stdin.write(JSON.stringify(message) + '\n');
    });
  }

  async initialize() {
    const initRequest = {
      jsonrpc: "2.0",
      id: this.requestId++,
      method: "initialize",
      params: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        clientInfo: { name: "relationship-event-generator", version: "1.0.0" }
      }
    };

    const response = await this.sendRequest(initRequest);
    if (response.error) {
      throw new Error(`Initialization failed: ${response.error.message}`);
    }
    console.log('✅ Server initialized successfully');
  }

  async getExistingEvents() {
    console.log('📋 Fetching existing event names...');
    
    for (const category of this.categories) {
      try {
        const request = {
          jsonrpc: "2.0",
          id: this.requestId++,
          method: "tools/call",
          params: {
            name: "get_events_names",
            arguments: { category_name: category }
          }
        };

        const response = await this.sendRequest(request);
        
        if (response.result && response.result.content) {
          const content = response.result.content[0].text;
          // Extract event names from the response
          const eventNameMatches = content.match(/- (\w+)/g);
          if (eventNameMatches) {
            eventNameMatches.forEach(match => {
              const eventName = match.replace('- ', '');
              this.existingEventIds.add(eventName);
            });
          }
        }
      } catch (error) {
        console.log(`Warning: Could not fetch events for ${category}:`, error.message);
      }
    }
    
    console.log(`📝 Found ${this.existingEventIds.size} existing events to avoid duplicating`);
  }

  async generateEventsForCategory(category, count) {
    console.log(`🎲 Generating ${count} ${this.language} events for category: ${category}`);
    
    const existingEventsList = Array.from(this.existingEventIds).join(', ');
    
    const languageInstructions = this.getLanguageInstructions();
    
    const prompt = `Generate ${count} unique game life simulation events for the "${category}" category.

${languageInstructions}

CATEGORY GUIDELINES:
${this.getCategoryGuidelines(category)}

GAME CONTEXT:
This is a life simulation game where players control a character from birth to death. Key game mechanics:

CORE STATS (0-100 range):
- health: Physical wellbeing and fitness
- happiness: Emotional state and life satisfaction  
- money: Financial resources (can go negative)
- looks: Physical appearance and attractiveness
- smarts: Intelligence and knowledge
- discipline: Self-control and work ethic

RELATIONSHIPS:
- NPCs have relationship types: "friend", "sibling", "parent", "partner", etc.
- Relationship levels range from -100 (hate) to 100 (love/close bond)
- Players can chat with NPCs, perform actions with them, and relationship levels change based on interactions
- Events can require specific NPCs to exist (e.g., family events need family members)

GAME FLOW:
- Players age up year by year using an "Age" button
- Each year, events are randomly selected based on character stats, age, gender, and available NPCs
- Events present choices with multiple possible outcomes based on probability
- Outcomes affect stats, relationships, and can add/remove flags or NPCs
- The game tracks a life log of all major events and decisions

SCREENS & ACTIVITIES:
- Main screen: Shows life log, stats, and age button
- Activities: Various actions to improve stats (mind-body, love, crime, doctor categories)
- Relationships: Chat and interact with NPCs
- Assets: Manage possessions and finances
- Occupation: Study/work-related actions

FLAGS SYSTEM:
- Boolean flags track persistent character states/achievements
- Events can require specific flags to be present or absent
- Outcomes can add or remove flags

CRITICAL REQUIREMENTS:
1. Events must NOT use any of these existing event IDs: ${existingEventsList}
2. Each option must have at least 2 outcomes with different probabilities
3. Only include relationshipLevelUpdates when the event specifically involves interaction with family/friends/partners
4. When events mention specific relationship types in description, add them to requirements.relationships.hasAny
5. Relationship level changes (delta) should be between -10 to +10 for realistic interactions
6. Use relationshipType in npcQuery only when NPCs are actually involved in the story
7. Many events should be personal/internal experiences without relationship updates

Event Schema:
\`\`\`typescript
{
  id: string; // MUST be unique and not in existing list above
  title: string;
  description: string;
  requirements?: {
    gender?: "Male" | "Female";
    ageMin?: number;
    ageMax?: number;
    stats?: {
      healthMin?: number; // 0-100
      healthMax?: number; // 0-100
      moneyMin?: number;
      moneyMax?: number;
      happinessMin?: number; // 0-100
      happinessMax?: number; // 0-100
      looksMin?: number; // 0-100
      looksMax?: number; // 0-100
      smartsMin?: number; // 0-100
      smartsMax?: number; // 0-100
      disciplineMin?: number; // 0-100
      disciplineMax?: number; // 0-100
    };
    flagsHas?: string[]; // Player must have these flags
    flagsNot?: string[]; // Player must NOT have these flags
    relationships?: {
      hasAny?: string[]; // Requires at least one NPC of these types: ["friend", "sibling", "parent", "partner"]
      hasAll?: string[]; // Requires NPCs of all these types
    };
  };
  weight: number; // 1-100 - Relative likelihood compared to other events
  priorityBoost?: string; // Optional priority boost condition
  options: Array<{
    label: string;
    moneyCost?: number; // Cost in money when option is chosen
    requirements?: {
      health?: number;
      happiness?: number;
      money?: number;
      looks?: number;
      smarts?: number;
      discipline?: number;
    }; // Minimum stats required to choose this option
    outcomes: Array<{ // MINIMUM 2 outcomes per option
      description?: string;
      probability: number; // must sum to 1.0 across outcomes for each option
      effects: {
        statsDelta: {
          health?: number;
          happiness?: number;
          money?: number;
          looks?: number;
          smarts?: number;
          discipline?: number;
        };
        flagsAdd: string[]; // Flags to add to player
        flagsRemove: string[]; // Flags to remove from player
        relationshipLevelUpdates?: Array<{
          npcQuery: {
            id?: string; // Specific NPC ID (optional)
            relationshipType?: string; // e.g., "friend", "sibling", "parent", "partner" (optional)
          };
          newLevel?: number; // Set relationship level to this value (-100 to 100)
          delta?: number; // Change relationship level by this amount (-200 to 200)
        }>;
        relationshipsAdd?: Array<{
          id: string;
          name: string;
          relationshipTypes: string[]; // e.g., ["friend"]
          relationshipLevel: number; // -100 to 100
        }>; // Add new NPCs
        relationshipsRemove?: string[]; // Remove NPCs by ID
      };
    }>;
  }>;
}
\`\`\`

EXAMPLES:

Event WITH relationship updates and NPC requirements:
\`\`\`json
{
  "id": "friend_surprise_visit",
  "title": "Unexpected Friend Visit",
  "description": "Your friend shows up at your door unannounced while you're having a tough day.",
  "requirements": {
    "relationships": {
      "hasAny": ["friend"]
    }
  },
  "weight": 40,
  "options": [
    {
      "label": "Welcome them in",
      "outcomes": [
        {
          "description": "You have a great time together and feel much better.",
          "probability": 0.8,
          "effects": {
            "statsDelta": { "happiness": 10 },
            "flagsAdd": [],
            "flagsRemove": [],
            "relationshipLevelUpdates": [
              { "npcQuery": { "relationshipType": "friend" }, "delta": 5 }
            ]
          }
        },
        {
          "description": "You try to be welcoming but you're clearly not in the mood.",
          "probability": 0.2,
          "effects": {
            "statsDelta": { "happiness": 2 },
            "flagsAdd": [],
            "flagsRemove": [],
            "relationshipLevelUpdates": [
              { "npcQuery": { "relationshipType": "friend" }, "delta": -2 }
            ]
          }
        }
      ]
    }
  ]
}
\`\`\`

Event with multiple relationship requirements:
\`\`\`json
{
  "id": "family_tv_channel_conflict",
  "title": "Family TV Channel Dispute",
  "description": "It's movie night and everyone in the family wants to watch something different on the one TV. Your sibling wants action movies, your parent wants the news, and you have your own preference.",
  "requirements": {
    "relationships": {
      "hasAll": ["sibling", "parent"]
    }
  },
  "weight": 45,
  "options": [
    {
      "label": "Suggest taking turns with different shows",
      "outcomes": [
        {
          "description": "Everyone agrees to the rotation schedule and you all enjoy a fun family evening together.",
          "probability": 0.6,
          "effects": {
            "statsDelta": { "happiness": 6, "discipline": 4 },
            "flagsAdd": [],
            "flagsRemove": [],
            "relationshipLevelUpdates": [
              { "npcQuery": { "relationshipType": "sibling" }, "delta": 5 },
              { "npcQuery": { "relationshipType": "parent" }, "delta": 5 }
            ]
          }
        },
        {
          "description": "The compromise works but everyone is slightly unsatisfied with their limited time.",
          "probability": 0.4,
          "effects": {
            "statsDelta": { "happiness": 2, "discipline": 2 },
            "flagsAdd": [],
            "flagsRemove": [],
            "relationshipLevelUpdates": [
              { "npcQuery": { "relationshipType": "sibling" }, "delta": 1 },
              { "npcQuery": { "relationshipType": "parent" }, "delta": 1 }
            ]
          }
        }
      ]
    },
    {
      "label": "Insist on your choice since you got to the TV first",
      "outcomes": [
        {
          "description": "You watch what you want but the family atmosphere becomes tense and uncomfortable.",
          "probability": 0.7,
          "effects": {
            "statsDelta": { "happiness": 3, "discipline": -2 },
            "flagsAdd": [],
            "flagsRemove": [],
            "relationshipLevelUpdates": [
              { "npcQuery": { "relationshipType": "sibling" }, "delta": -4 },
              { "npcQuery": { "relationshipType": "parent" }, "delta": -1 }
            ]
          }
        },
        {
          "description": "Your family reluctantly accepts but clearly isn't happy, creating an awkward evening.",
          "probability": 0.3,
          "effects": {
            "statsDelta": { "happiness": -1, "discipline": -1 },
            "flagsAdd": [],
            "flagsRemove": [],
            "relationshipLevelUpdates": [
              { "npcQuery": { "relationshipType": "sibling" }, "delta": -6 },
              { "npcQuery": { "relationshipType": "parent" }, "delta": -2 }
            ]
          }
        }
      ]
    }
  ]
}
\`\`\`

Event WITHOUT relationship updates (personal experience):
\`\`\`json
{
  "id": "morning_workout_motivation",
  "title": "Early Morning Motivation",
  "description": "You wake up early and consider whether to work out or sleep in.",
  "weight": 60,
  "options": [
    {
      "label": "Hit the gym",
      "outcomes": [
        {
          "description": "You have an energizing workout and feel great all day.",
          "probability": 0.7,
          "effects": {
            "statsDelta": { "health": 8, "happiness": 5, "discipline": 3 },
            "flagsAdd": [],
            "flagsRemove": []
          }
        },
        {
          "description": "You struggle through the workout but still feel accomplished.",
          "probability": 0.3,
          "effects": {
            "statsDelta": { "health": 3, "discipline": 2 },
            "flagsAdd": [],
            "flagsRemove": []
          }
        }
      ]
    },
    {
      "label": "Go back to sleep",
      "outcomes": [
        {
          "description": "You get extra rest and wake up refreshed later.",
          "probability": 0.6,
          "effects": {
            "statsDelta": { "health": 5, "happiness": 3 },
            "flagsAdd": [],
            "flagsRemove": []
          }
        },
        {
          "description": "You feel guilty about skipping the workout.",
          "probability": 0.4,
          "effects": {
            "statsDelta": { "happiness": -3, "discipline": -2 },
            "flagsAdd": [],
            "flagsRemove": []
          }
        }
      ]
    }
  ]
}
\`\`\`

Focus on realistic "${category}" scenarios that match the category guidelines above. 
Consider appropriate age ranges, stat requirements, and relationship dependencies for each event type.
Mix events with and without relationship interactions as appropriate for the category.

Respond with ONLY a valid JSON array of ${count} events. Start with [ and end with ].
            ]
          }
        }
      ]
    }
  ]
}
\`\`\`

Generate events focusing on realistic relationship scenarios like: conflicts, bonding activities, helping each other, celebrations, misunderstandings, support during difficult times, shared experiences, etc.

Respond with ONLY a valid JSON array of ${count} events. Start directly with [ and end with ].`;

    try {
      const toolCallRequest = {
        jsonrpc: "2.0",
        id: this.requestId++,
        method: "tools/call",
        params: {
          name: "ask_gemini",
          arguments: {
            prompt: prompt,
            temperature: 0.8
          }
        }
      };

      const response = await this.sendRequest(toolCallRequest);
      
      if (response.error) {
        throw new Error(`Tool call failed: ${response.error.message}`);
      }

      const content = response.result.content[0].text;
      
      // Extract JSON from response
      const modelUsedIndex = content.indexOf('Model Used:');
      const contentAfterModel = modelUsedIndex > -1 ? content.substring(modelUsedIndex) : content;
      
      const jsonMatch = contentAfterModel.match(/```json\s*(\[[\s\S]*?\])\s*```/) || 
                       contentAfterModel.match(/(\[[\s\S]*\])/);
      
      if (!jsonMatch) {
        console.error('Response content:', content.substring(0, 500) + '...');
        throw new Error('No valid JSON array found in response');
      }

      const events = JSON.parse(jsonMatch[1]);
      
      if (!Array.isArray(events)) {
        throw new Error('Response is not an array');
      }

      // Validate and filter unique events
      const validEvents = events.filter(event => {
        if (!event.id || this.existingEventIds.has(event.id)) {
          console.log(`⚠️ Skipping duplicate/invalid event: ${event.id || 'no-id'}`);
          return false;
        }
        
        // Add to existing set to prevent duplicates within this generation
        this.existingEventIds.add(event.id);
        
        // Validate structure
        if (!event.options || !Array.isArray(event.options)) return false;
        
        for (const option of event.options) {
          if (!option.outcomes || option.outcomes.length < 2) {
            console.log(`⚠️ Event ${event.id} has option with less than 2 outcomes`);
            return false;
          }
        }
        
        return true;
      });

      console.log(`✅ Generated ${validEvents.length} valid unique events for ${category}`);
      return validEvents.map(event => ({ ...event, category }));
      
    } catch (error) {
      console.error(`❌ Failed to generate events for ${category}:`, error.message);
      return [];
    }
  }

  getLanguageInstructions() {
    if (this.language === 'russian') {
      return `LANGUAGE INSTRUCTIONS:
Generate ALL content in RUSSIAN language, including:
- Event titles (title field)
- Event descriptions (description field)
- Choice titles (title field in choices array)
- Choice descriptions (description field in choices array)
- All text content must be in proper Russian with correct grammar and cultural context
- Use appropriate Russian names, places, and cultural references where relevant`;
    } else {
      return `LANGUAGE INSTRUCTIONS:
Generate ALL content in ENGLISH language with proper grammar and spelling.`;
    }
  }

  getCategoryGuidelines(category) {
    const guidelines = {
      'age/baby': 'Birth circumstances, early health issues, parent relationships, adoption, family moves. Focus on passive events that happen TO the baby.',
      'age/child': 'School start, friendships forming, childhood illnesses/accidents, family vacations, pets, siblings. Age range: 5-12.',
      'age/teen': 'Puberty & appearance changes, school relationships, bullying, crime/rebellion, first love, career interests. Age range: 13-17.',
      'age/adult': 'College, job hunting, relationships, marriage, parenting, financial responsibilities, random major life events. Age range: 18-64.',
      'age/elder': 'Health decline, retirement, grandchildren, legacy reflection, death-related events. Age range: 65+.',
      
      'occupation/education': 'School performance, dropout/graduation events, college choices, majors, student loans, academic achievements.',
      'occupation/work': 'Job offers, promotions, workplace drama, firings, business travel, side hustles, career advancement.',
      'occupation/special': 'Military service, crime-based "jobs", fame careers (influencer, actor, athlete, musician), unique career paths.',
      
      'relationships/family': 'Parents aging, sibling dynamics, inheritance, family fights/reconciliation, childbirth, parenting events.',
      'relationships/friends': 'Friendships forming/ending, betrayal, support, shared experiences, social circles, loyalty.',
      'relationships/romance': 'Dating, breakups, marriage, cheating, divorce, proposals, pregnancy, infertility, relationship milestones.',
      
      'wealth/finance': 'Investments, taxes, inheritance, lottery, theft, gambling, bankruptcy, major financial decisions.',
      'wealth/property': 'Buying/selling houses or cars, home upgrades, renting, eviction, property management.',
      
      'health/physical': 'Illnesses, injuries, aging effects, treatments, gym/fitness, surgeries, medical procedures.',
      'health/mental': 'Depression, addiction, burnout, therapy, meditation, lifestyle changes, mental health crises.',
      
      'crime/minor': 'Shoplifting, vandalism, pranks, minor rule-breaking, petty crimes with lower stakes.',
      'crime/major': 'Robbery, fraud, murder, gang involvement, serious criminal activities with major consequences.',
      'law/legal': 'Arrest, trial, prison, parole, lawyer interactions, sentence outcomes, legal system navigation.',
      
      'world/economy': 'Recession, inflation, job market effects, economic crashes, financial bubbles.',
      'world/social': 'New technology adoption, political events, pandemics, social movements, cultural changes.',
      'world/disaster': 'Natural disasters, accidents, wars, terrorist attacks, major external catastrophes.'
    };
    
    return guidelines[category] || 'General life events that fit the category theme.';
  }

  async generateAllEvents(totalCount = 100) {
    console.log(`🎯 Starting comprehensive life simulation event generation for ${totalCount} events...`);
    
    await this.getExistingEvents();
    
    const eventsPerCategory = Math.floor(totalCount / this.categories.length);
    const remainder = totalCount % this.categories.length;
    
    for (let i = 0; i < this.categories.length; i++) {
      const category = this.categories[i];
      const count = eventsPerCategory + (i < remainder ? 1 : 0);
      
      if (count > 0) {
        // Generate in small batches
        const batchSize = 3;
        const batches = Math.ceil(count / batchSize);
        
        for (let batch = 0; batch < batches; batch++) {
          const currentBatchSize = Math.min(batchSize, count - (batch * batchSize));
          if (currentBatchSize > 0) {
            const events = await this.generateEventsForCategory(category, currentBatchSize);
            this.generatedEvents.push(...events);
            
            // Delay between batches
            await new Promise(resolve => setTimeout(resolve, 2000));
          }
        }
      }
    }
    
    console.log(`🎉 Total relationship events generated: ${this.generatedEvents.length}`);
  }

  async saveEvents() {
    console.log('💾 Saving generated relationship events...');
    
    // Group events by category
    const eventsByCategory = {};
    this.generatedEvents.forEach(event => {
      const category = event.category;
      delete event.category;
      
      if (!eventsByCategory[category]) {
        eventsByCategory[category] = [];
      }
      eventsByCategory[category].push(event);
    });

    // Save events to category files
    for (const [category, events] of Object.entries(eventsByCategory)) {
      const categoryPath = category.replace('/', '_'); // Convert slash to underscore for file paths
      const categoryDir = join(__dirname, 'src', 'events', categoryPath);
      const filePath = join(categoryDir, 'generated.ts');
      
      await fs.mkdir(categoryDir, { recursive: true });
      
      const fileContent = `// Auto-generated life simulation events for ${category} category
// Generated on: ${new Date().toISOString()}
// Language: ${this.language}
// Category: ${this.getCategoryGuidelines(category)}

import { Event } from "../../types/game.js";

export default ${JSON.stringify(events, null, 2)} as Event[];
`;

      await fs.writeFile(filePath, fileContent);
      console.log(`✅ Saved ${events.length} events to ${filePath}`);
    }

    // Save combined file
    const combinedPath = join(__dirname, `generated-life-simulation-events-${this.language}.json`);
    await fs.writeFile(combinedPath, JSON.stringify(this.generatedEvents, null, 2));
    console.log(`✅ Saved all ${this.generatedEvents.length} ${this.language} life simulation events to ${combinedPath}`);
  }

  async cleanup() {
    if (this.serverProcess) {
      console.log('🧹 Cleaning up server process...');
      this.serverProcess.kill();
    }
  }

  async run(eventCount = 100) {
    try {
      await this.startServer();
      await this.initialize();
      await this.generateAllEvents(eventCount);
      await this.saveEvents();
      console.log('🎊 Life simulation event generation completed successfully!');
    } catch (error) {
      console.error('❌ Event generation failed:', error);
      process.exit(1);
    } finally {
      await this.cleanup();
    }
  }
}

// Parse command line arguments
const eventCount = process.argv[2] ? parseInt(process.argv[2]) : 100;
const language = process.argv[3] || 'english';

console.log(`🌍 Language: ${language}`);
console.log(`📊 Event count: ${eventCount}`);

// Run the generator
const generator = new RelationshipEventGenerator(language);
generator.run(eventCount);