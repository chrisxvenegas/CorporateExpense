import { useState, useEffect } from 'react';
import { characters } from '../../data/characters';
import imgVictoria from 'figma:asset/87e366ee45167861e9bab9e69c0d7533bf48cc17.png';

interface ChatBubbleProps {
  characterId: string;
  text: string;
  isPlayer?: boolean;
  isFirstInSequence?: boolean;
  onComplete?: () => void;
  skipAnimation?: boolean;
}

export function ChatBubble({ characterId, text, isPlayer = false, isFirstInSequence = true, onComplete, skipAnimation = false }: ChatBubbleProps) {
  const [displayedText, setDisplayedText] = useState(skipAnimation ? text : '');
  const [isComplete, setIsComplete] = useState(skipAnimation);

  useEffect(() => {
    // Reset state when text changes
    setDisplayedText(skipAnimation ? text : '');
    setIsComplete(skipAnimation);

    if (skipAnimation) {
      if (onComplete) {
        setTimeout(onComplete, 500);
      }
      return;
    }

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
        if (onComplete) {
          setTimeout(onComplete, 500);
        }
      }
    }, 30); // 0.03s per character

    return () => clearInterval(interval);
  }, [text, skipAnimation]);

  const character = characters[characterId];

  if (isPlayer) {
    return (
      <div className="w-full flex justify-end px-6 mb-2.5">
        <div className="bg-[#d4c9b3] max-w-[85%] relative">
          <div aria-hidden="true" className="absolute border-4 border-[#1d293d] inset-0 pointer-events-none" />
          <div className="p-4">
            <p className="font-['Silkscreen',sans-serif] text-[14px] leading-[19.5px] text-[#1d293d]">
              {displayedText}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full mb-2.5 px-[20px] py-[0px]">
      <div className="bg-white relative">
        <div className="p-4 flex flex-col gap-1">
          {/* Character Header - only show if first in sequence */}
          {isFirstInSequence && (
            <>
              <div className="flex gap-2.5 items-center mb-1">
                {characterId === 'victoria' && (
                  <div className="w-8 h-8 relative shrink-0">
                    <div className="absolute inset-0 bg-[#d3d3d3]" />
                    <div className="absolute inset-0 overflow-hidden">
                      <img
                        src={imgVictoria}
                        alt=""
                        className="absolute max-w-none"
                        style={{
                          width: '879.12%',
                          height: '367.03%',
                          left: '-540.66%',
                          top: '-15.38%',
                        }}
                      />
                    </div>
                  </div>
                )}
                <p className="font-['Silkscreen',sans-serif] font-bold text-[14px] leading-[19.5px] text-[#1d293d]">
                  {character?.name || characterId}
                </p>
              </div>

              {/* Divider */}
              <p className="font-['Silkscreen',sans-serif] text-[12px] leading-[19.5px] text-[rgba(55,81,162,0.5)]">
                ----------------------------------------
              </p>
            </>
          )}

          {/* Message Text */}
          <p className="font-['Silkscreen',sans-serif] text-[14px] leading-[19.5px] text-[#1d293d]">
            {displayedText}
          </p>
        </div>
      </div>
    </div>
  );
}