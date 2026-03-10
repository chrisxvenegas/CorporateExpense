import { Skill } from '../types/game';

interface SkillTreeProps {
  skills: Skill[];
  skillPoints: number;
  currentLevel: number;
  onPurchase: (skillId: string) => void;
  onProceed: () => void;
}

export function SkillTree({
  skills,
  skillPoints,
  currentLevel,
  onPurchase,
  onProceed,
}: SkillTreeProps) {
  return (
    <div className="h-full flex flex-col bg-[#e2dcca]">
      {/* Header */}
      <div className="bg-[#1d293d] flex items-center justify-between pb-6 pt-16 px-6 shrink-0">
        <div className="font-['Press_Start_2P',sans-serif] text-white text-xs">
          SKILL TREE
        </div>
        <div className="font-['Press_Start_2P',sans-serif] text-white text-xs">
          LVL {currentLevel} • SP: {skillPoints}
        </div>
      </div>

      {/* Skills List */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {skills.map((skill) => {
          const canAfford = skillPoints >= skill.cost;
          const isPurchased = skill.purchased;

          return (
            <div
              key={skill.id}
              className="bg-white relative"
            >
              <div aria-hidden="true" className="absolute border-4 border-[#1d293d] inset-0 pointer-events-none" />
              <div className="p-4">
                {/* Skill Icon */}
                <div className={`border-2 border-[#1d293d] h-16 mb-3 flex items-center justify-center ${
                  isPurchased ? 'bg-[#c8e6c9]' : 'bg-[#d4c9b3]'
                }`}>
                  <div className="font-['Silkscreen',sans-serif] text-[#1d293d] text-xl">
                    {skill.id === 'data-highlighter' ? '📊' : 
                     skill.id === 'rank-badge' ? '⭐' : 
                     skill.id === 'cheat-sheet' ? '📋' : '🔧'}
                  </div>
                </div>

                {/* Skill Name */}
                <div className="font-['Silkscreen',sans-serif] font-bold text-[#1d293d] text-[14px] mb-2">
                  {skill.name}
                </div>

                {/* Skill Description */}
                <div className="font-['Silkscreen',sans-serif] text-[#1d293d] text-[12px] mb-3 leading-relaxed opacity-80">
                  {skill.description}
                </div>

                {/* Cost and Purchase Button */}
                <div className="flex items-center justify-between">
                  <div className="font-['Silkscreen',sans-serif] text-[#1d293d] text-xs">
                    COST: {skill.cost} SP
                  </div>
                  <button
                    onClick={() => onPurchase(skill.id)}
                    disabled={!canAfford || isPurchased}
                    className={`px-4 py-2 font-['Silkscreen',sans-serif] text-[10px] relative transition-colors ${
                      isPurchased
                        ? 'bg-[#3a7447] text-white cursor-not-allowed'
                        : canAfford
                        ? 'bg-[#314158] text-white hover:bg-[#3d5068]'
                        : 'bg-[#d4c9b3] text-[#1d293d] opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div aria-hidden="true" className={`absolute border-2 inset-0 pointer-events-none ${
                      isPurchased ? 'border-[#164b22]' : 'border-[#1d293d]'
                    }`} />
                    <span className="relative">{isPurchased ? 'OWNED' : 'PURCHASE'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Proceed Button */}
      <div className="p-6 pt-0 shrink-0">
        <button
          onClick={onProceed}
          className="bg-[#314158] relative w-full hover:bg-[#3d5068] transition-colors"
        >
          <div aria-hidden="true" className="absolute border-4 border-[#0f172b] inset-0 pointer-events-none" />
          <div className="py-4">
            <p className="font-['Press_Start_2P',sans-serif] text-[12px] leading-[16px] text-white text-center">
              CONTINUE
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}