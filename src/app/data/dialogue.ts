import { DialogueNode } from '../types/narrative';

export const dialogueTree: { [key: string]: DialogueNode } = {
  day1_intro: {
    messages: [
      {
        character: 'victoria',
        text: "08:58! You're early. Most of your predecessors thought '9:00 AM' meant 'Start the coffee.' They didn't last a week.",
      },
      {
        character: 'victoria',
        text: "I'm Victoria H. I run Operations at Auditex Corp. This isn't a playground, and I don't have time to hold your hand while you find the bathroom.",
      },
      {
        character: 'victoria',
        text: 'This company is under a microscope. Every cent we spend is a liability. If a receipt misses a single decimal point or breaks a rule, you kill it. Am I clear?',
      },
    ],
    choices: [
      {
        text: "Crystal clear, Director. I'm ready",
        response: [
          {
            character: 'victoria',
            text: "Good. Don't make me regret this.",
          },
        ],
        relationshipEffects: {
          victoria: 1,
        },
      },
      {
        text: 'I can handle the pressure.',
        response: [
          {
            character: 'victoria',
            text: "We'll see.",
          },
        ],
        relationshipEffects: {
          victoria: 0,
        },
      },
      {
        text: 'Are you always this warm in the morning?',
        response: [
          {
            character: 'victoria',
            text: "I don't pay you for 'charm', Intern.",
          },
        ],
        relationshipEffects: {
          victoria: -1,
        },
      },
    ],
    nextNode: 'day1_chloe',
  },
  day1_chloe: {
    messages: [
      {
        character: 'chloe',
        text: "Yikes. 'The Ice Queen' is in a mood today. I'm Chloe. Welcome to the team!",
      },
      {
        character: 'chloe',
        text: "I left a lunch receipt in your pile... it's a bit over the $25 limit. Be a pal and slide it through?",
      },
    ],
    nextNode: 'day1_julian',
  },
  day1_julian: {
    messages: [
      {
        character: 'julian',
        text: "Don't listen to her. I'm Julian. I'll be auditing your accuracy.",
      },
      {
        character: 'julian',
        text: 'One mistake and Victoria gets the report.',
      },
    ],
    nextNode: 'day1_policy',
  },
  day1_policy: {
    messages: [
      {
        character: 'victoria',
        text: "Here's today's policy. Study it. You have 30 seconds.",
      },
    ],
    transition: 'minigame',
  },
};
