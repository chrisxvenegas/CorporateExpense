import { useState } from 'react';

interface SplashScreenProps {
  dayNumber: number;
  onContinue: () => void;
}

export function SplashScreen({ dayNumber, onContinue }: SplashScreenProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleContinue = () => {
    setIsAnimating(true);
    setTimeout(() => {
      onContinue();
    }, 600); // Match animation duration
  };

  return (
    <div className="h-full flex flex-col bg-[#e2dcca] items-center justify-between">
      {/* Header - appears during animation */}
      <div
        className={`bg-[#1d293d] w-full flex items-center justify-center pb-6 pt-16 px-6 shrink-0 transition-all duration-500 ${
          isAnimating ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="font-['Press_Start_2P',sans-serif] text-[12px] leading-[16px] text-white text-center uppercase">
          HOME
        </p>
      </div>

      {/* Day Number - shrinks and moves up */}
      <div
        className={`transition-all duration-500 ${
          isAnimating
            ? 'transform -translate-y-[300px] scale-50'
            : 'transform translate-y-0 scale-100'
        }`}
      >
        <p className="font-['Silkscreen',sans-serif] font-bold text-[44px] leading-[19.5px] text-[#1d293d] text-center whitespace-nowrap">
          day {dayNumber}
        </p>
      </div>

      {/* Continue Button - fades out */}
      <div
        className={`w-full pb-16 px-6 shrink-0 transition-opacity duration-300 ${
          isAnimating ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <button
          onClick={handleContinue}
          disabled={isAnimating}
          className="relative w-full hover:bg-[#314158] transition-colors group"
        >
          <div aria-hidden="true" className="absolute border-4 border-[#314158] inset-0 pointer-events-none" />
          <div className="px-[130px] py-5">
            <p className="font-['Press_Start_2P',sans-serif] text-[12px] leading-[16px] text-[#314158] text-center whitespace-nowrap group-hover:text-white transition-colors">
              CONTINUE
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}