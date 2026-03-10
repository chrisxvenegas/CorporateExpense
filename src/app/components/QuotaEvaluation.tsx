interface QuotaEvaluationProps {
  correctDecisions: number;
  totalProcessed: number;
  xpEarned: number;
  currentXP: number;
  currentLevel: number;
  nextLevelXP: number;
  leveledUp: boolean;
  skillPointsEarned: number;
  onAccessSkills: () => void;
}

export function QuotaEvaluation({
  correctDecisions,
  totalProcessed,
  xpEarned,
  currentXP,
  currentLevel,
  nextLevelXP,
  leveledUp,
  skillPointsEarned,
  onAccessSkills,
}: QuotaEvaluationProps) {
  const accuracyRate = totalProcessed > 0 
    ? Math.round((correctDecisions / totalProcessed) * 100) 
    : 0;

  const getPerformanceLabel = () => {
    if (accuracyRate === 100) return 'EXCEEDS EXPECTATIONS';
    if (accuracyRate >= 80) return 'MEETS EXPECTATIONS';
    return 'NEEDS IMPROVEMENT';
  };

  return (
    <div className="h-full flex flex-col items-center justify-between bg-[#e2dcca] p-6">
      {/* Header */}
      <div className="bg-[#1d293d] w-full flex items-center justify-center pb-6 pt-16 px-6 -mx-6 -mt-6 shrink-0 mb-6">
        <p className="font-['Press_Start_2P',sans-serif] text-[12px] leading-[16px] text-white text-center uppercase">
          PERFORMANCE REVIEW
        </p>
      </div>

      <div className="flex-1 flex flex-col justify-center w-full max-w-md space-y-4">
        {/* Accuracy Rate */}
        <div className="bg-white relative">
          <div aria-hidden="true" className="absolute border-2 border-[#1d293d] inset-0 pointer-events-none" />
          <div className="p-4">
            <div className="font-['Silkscreen',sans-serif] text-[10px] leading-[19.5px] text-[#1d293d] mb-2">
              ACCURACY RATE
            </div>
            <div className={`font-['Silkscreen',sans-serif] font-bold text-2xl ${
              accuracyRate === 100 ? 'text-[#3a7447]' : 
              accuracyRate >= 80 ? 'text-[#f9b17a]' : 
              'text-[#aa4931]'
            }`}>
              {accuracyRate}%
            </div>
            <div className="font-['Silkscreen',sans-serif] text-[10px] leading-[19.5px] text-[#1d293d] mt-2 opacity-60">
              {getPerformanceLabel()}
            </div>
          </div>
        </div>

        {/* XP Earned */}
        <div className="bg-white relative">
          <div aria-hidden="true" className="absolute border-2 border-[#1d293d] inset-0 pointer-events-none" />
          <div className="p-4">
            <div className="font-['Silkscreen',sans-serif] text-[10px] leading-[19.5px] text-[#1d293d] mb-2">
              XP EARNED
            </div>
            <div className="font-['Silkscreen',sans-serif] font-bold text-[#3a7447] text-xl">
              +{xpEarned} XP
            </div>
          </div>
        </div>

        {/* Level Progress */}
        <div className="bg-white relative">
          <div aria-hidden="true" className="absolute border-2 border-[#1d293d] inset-0 pointer-events-none" />
          <div className="p-4">
            <div className="flex justify-between mb-2">
              <div className="font-['Silkscreen',sans-serif] text-[10px] leading-[19.5px] text-[#1d293d]">
                LEVEL {currentLevel}
              </div>
              <div className="font-['Silkscreen',sans-serif] text-[10px] leading-[19.5px] text-[#1d293d]">
                {currentXP}/{nextLevelXP}
              </div>
            </div>
            <div className="bg-[#d4c9b3] border-2 border-[#1d293d] h-4">
              <div 
                className="bg-[#1d293d] h-full transition-all"
                style={{ width: `${Math.min((currentXP / nextLevelXP) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Level Up Message */}
        {leveledUp && (
          <div className="bg-[#3a7447] relative">
            <div aria-hidden="true" className="absolute border-2 border-[#164b22] inset-0 pointer-events-none" />
            <div className="p-4">
              <div className="font-['Silkscreen',sans-serif] text-white text-xs text-center">
                LEVEL UP! +{skillPointsEarned} SKILL POINT{skillPointsEarned > 1 ? 'S' : ''}
              </div>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={onAccessSkills}
        className="bg-[#314158] relative w-full mt-6 hover:bg-[#3d5068] transition-colors"
      >
        <div aria-hidden="true" className="absolute border-4 border-[#0f172b] inset-0 pointer-events-none" />
        <div className="py-4">
          <p className="font-['Press_Start_2P',sans-serif] text-[12px] leading-[16px] text-white text-center">
            {leveledUp ? 'ACCESS SKILL TREE' : 'CONTINUE'}
          </p>
        </div>
      </button>
    </div>
  );
}