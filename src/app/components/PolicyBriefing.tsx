import { DailyRule } from '../types/game';

interface PolicyBriefingProps {
  dayNumber: number;
  rules: DailyRule[];
  onBeginShift: () => void;
  onViewDossier: () => void;
}

export function PolicyBriefing({ dayNumber, rules, onBeginShift, onViewDossier }: PolicyBriefingProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/80 z-50 p-4">
      <div className="bg-slate-200 border-4 border-slate-800 p-6 max-w-md w-full pixel-corners">
        <h1 className="text-slate-900 mb-6 text-center pixel-text text-sm">
          DAY {dayNumber} MANDATE
        </h1>
        
        <div className="bg-white border-2 border-slate-700 p-4 mb-6 space-y-3">
          {rules.map((rule, index) => (
            <p key={index} className="text-slate-800 pixel-text text-xs leading-relaxed">
              {index + 1}. {rule.description}
            </p>
          ))}
        </div>

        <button
          onClick={onViewDossier}
          className="w-full bg-slate-600 hover:bg-slate-500 text-white border-4 border-slate-900 py-3 pixel-text text-xs transition-colors pixel-corners mb-3"
        >
          CHARACTER DOSSIER
        </button>

        <button
          onClick={onBeginShift}
          className="w-full bg-slate-700 hover:bg-slate-600 text-white border-4 border-slate-900 py-4 pixel-text text-xs transition-colors pixel-corners"
        >
          BEGIN SHIFT
        </button>

        <div className="mt-4 text-center text-slate-600 pixel-text text-[10px]">
          COMPLIANCE IS MANDATORY
        </div>
      </div>
    </div>
  );
}