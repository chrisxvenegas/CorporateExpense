interface NarrativeBridgeProps {
  dailyAccuracy: number;
  currentDay: number;
  onNextDay: () => void;
}

export function NarrativeBridge({ dailyAccuracy, currentDay, onNextDay }: NarrativeBridgeProps) {
  const getNarrativeText = () => {
    if (dailyAccuracy === 100) {
      return [
        '"Flawless work today," the Director nods approvingly.',
        '"Corporate noticed your precision. Keep this up."',
      ];
    } else if (dailyAccuracy >= 80) {
      return [
        '"Solid performance," your supervisor says neutrally.',
        '"You\'re meeting the baseline. Don\'t slack off."',
      ];
    } else {
      return [
        'Your coworker smirks at the daily report.',
        '"Another rough day? Maybe auditing isn\'t for everyone."',
      ];
    }
  };

  const narrative = getNarrativeText();

  return (
    <div className="h-full flex items-center justify-center bg-slate-400 p-4">
      <div className="bg-slate-200 border-4 border-slate-900 p-6 max-w-md w-full pixel-corners">
        <h1 className="text-slate-900 mb-6 text-center pixel-text text-sm">
          AFTER-HOURS MIXER
        </h1>

        <div className="bg-white border-2 border-slate-700 p-6 mb-6 space-y-4">
          {narrative.map((line, index) => (
            <p key={index} className="text-slate-800 pixel-text text-xs leading-relaxed">
              {line}
            </p>
          ))}
        </div>

        <div className="bg-slate-700 border-2 border-slate-900 p-4 mb-6">
          <div className="pixel-text text-white text-[10px] text-center">
            DAY {currentDay} COMPLETE
          </div>
        </div>

        <button
          onClick={onNextDay}
          className="w-full bg-slate-700 hover:bg-slate-600 text-white border-4 border-slate-900 py-4 pixel-text text-xs transition-colors pixel-corners"
        >
          PREPARE FOR DAY {currentDay + 1}
        </button>

        <div className="mt-4 text-center text-slate-600 pixel-text text-[10px]">
          THE GRIND CONTINUES
        </div>
      </div>
    </div>
  );
}
