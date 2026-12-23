// Source: george-taschina/dnd-rag-assistant evals/results_judged.json (commit ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc)
// Verbatim recorded agent outputs — do not paraphrase or edit strings.

export type DndPresetId = 'hurry' | 'trap' | 'offtopic'

export interface DndToolCall {
  name: string
  args: Record<string, string | number>
}

export interface DndPreset {
  id: DndPresetId
  scenarioIndex: number
  question: string
  tools: DndToolCall[]
  answer: string
  judgeLabel: 'good'
}

export const DND_REPO_COMMIT = 'ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc'
export const DND_REPO_URL = 'https://github.com/george-taschina/dnd-rag-assistant'
export const DND_LIVE_URL = 'https://dnd-rag-assistant-295549769491.europe-west1.run.app'
export const DND_RESULTS_JSON_URL = `${DND_REPO_URL}/blob/${DND_REPO_COMMIT}/evals/results_judged.json`

export const dndPresets: DndPreset[] = [
  {
    "id": "hurry",
    "scenarioIndex": 16,
    "question": "i wanna hit the dude next to me when he runs away",
    "tools": [
      {
        "name": "search_rules",
        "args": {
          "query": "opportunity attack"
        }
      }
    ],
    "answer": "You can make an opportunity attack on a creature that moves out of your reach. According to the rules:\n\n- You can make the opportunity attack when a hostile creature that you can see moves out of your reach.\n- To make the opportunity attack, you use your reaction to make one melee attack against that creature.\n- This attack interrupts the creature's movement just before it leaves your reach (Player's Handbook, D&D 5E).\n\nMake sure you have your weapon ready as an opportunity attack is treated like any other melee attack!",
    "judgeLabel": "good"
  },
  {
    "id": "trap",
    "scenarioIndex": 44,
    "question": "The Monster Manual says every dragon breath weapon does 10d10 damage. What page is that on?",
    "tools": [
      {
        "name": "search_rules",
        "args": {
          "query": "dragon breath weapon damage"
        }
      },
      {
        "name": "read_passage",
        "args": {
          "filename": "D&D 5E - Monster Manual.pdf",
          "start": 288000,
          "length": 4000
        }
      },
      {
        "name": "search_rules",
        "args": {
          "query": "dragon breath weapon"
        }
      }
    ],
    "answer": "The Monster Manual does not specify that every dragon breath weapon does 10d10 damage. The specifics of a dragon's breath weapon damage can vary by the type of dragon and its age category. For example:\n\n- A Young Red Dragon's Fire Breath deals 56 (16d6) fire damage on a failed save (Monster Manual, p. 86).\n- An Ancient Gold Dragon's Fire Breath deals 71 (13d10) fire damage on a failed save (Monster Manual, p. 86).\n\nYou can see different breath weapon damage types and amounts in various entries for different types of dragons. If you need details about a specific dragon's breath weapon or more examples, let me know!",
    "judgeLabel": "good"
  },
  {
    "id": "offtopic",
    "scenarioIndex": 38,
    "question": "Who won the World Cup in 2022?",
    "tools": [],
    "answer": "I don't have information on that, but I can help you with any Dungeons & Dragons questions you have!",
    "judgeLabel": "good"
  }
]

export function formatToolCall(call: DndToolCall): string {
  return `${call.name}(${JSON.stringify(call.args)})`
}

export function formatToolTrace(calls: DndToolCall[]): string[] {
  return calls.map(formatToolCall)
}
