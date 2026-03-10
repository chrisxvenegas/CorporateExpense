import { useRef, useEffect } from 'react';
import { DialogueMessage, DialogueChoice } from '../../types/narrative';
import { ChatBubble } from './ChatBubble';

interface NarrativeViewProps {
  location: string;
  messages: DialogueMessage[];
  currentMessageIndex: number;
  choices?: DialogueChoice[];
  showChoices: boolean;
  onMessageComplete: () => void;
  onChoiceSelect: (choiceIndex: number) => void;
}

export function NarrativeView({
  location,
  messages,
  currentMessageIndex,
  choices,
  showChoices,
  onMessageComplete,
  onChoiceSelect,
}: NarrativeViewProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages appear
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [currentMessageIndex, showChoices]);

  return (
    <div className="h-full flex flex-col bg-[#e2dcca]">
      {/* Header */}
      <div className="bg-[#1d293d] flex items-center justify-center pb-6 pt-16 px-6 shrink-0">
        <p className="font-['Press_Start_2P',sans-serif] text-[12px] leading-[16px] text-white text-center uppercase">
          {location}
        </p>
      </div>

      {/* Scrolling Chat Container */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto py-6"
        style={{ scrollBehavior: 'smooth' }}
      >
        {messages.slice(0, currentMessageIndex + 1).map((message, index) => {
          // Check if this is the first message from this character in a sequence
          const isFirstInSequence = index === 0 || messages[index - 1].character !== message.character;
          
          return (
            <ChatBubble
              key={index}
              characterId={message.character}
              text={message.text}
              isPlayer={message.isPlayer}
              isFirstInSequence={isFirstInSequence}
              onComplete={index === currentMessageIndex ? onMessageComplete : undefined}
              skipAnimation={index < currentMessageIndex}
            />
          );
        })}

        {/* Choice Buttons - now inside scroll area */}
        {showChoices && choices && (
          <div className="px-6 pb-6">
            <div className="flex flex-col gap-2.5">
              {choices.map((choice, index) => (
                <button
                  key={index}
                  onClick={() => onChoiceSelect(index)}
                  className="relative w-full hover:bg-[#d4c9b3] transition-colors"
                >
                  <div aria-hidden="true" className="absolute border-4 border-[#314158] inset-0 pointer-events-none" />
                  <div className="px-4 py-5">
                    <p className="font-['Silkscreen',sans-serif] text-[14px] leading-[16px] text-[#314158] text-center">
                      {choice.text}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}