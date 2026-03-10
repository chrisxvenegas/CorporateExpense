export interface Character {
  id: string;
  name: string;
  avatar?: string;
  description: string;
}

export interface DialogueMessage {
  character: string;
  text: string;
  isPlayer?: boolean;
}

export interface DialogueChoice {
  text: string;
  response: DialogueMessage[];
  relationshipEffects?: {
    [characterId: string]: number;
  };
}

export interface DialogueNode {
  messages: DialogueMessage[];
  choices?: DialogueChoice[];
  nextNode?: string;
  transition?: 'minigame' | 'nextDay';
}

export interface NarrativeState {
  currentNode: string;
  messageHistory: DialogueMessage[];
  currentMessageIndex: number;
  isTyping: boolean;
  showChoices: boolean;
  relationships: {
    [characterId: string]: number;
  };
}
