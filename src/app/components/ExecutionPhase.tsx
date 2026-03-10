import { Receipt, DailyRule } from '../types/game';

interface ExecutionPhaseProps {
  currentReceipt: Receipt | null;
  receiptsProcessed: number;
  totalReceipts: number;
  onApprove: () => void;
  onReject: () => void;
  showRankBadge: boolean;
  highlightAmount: boolean;
  showRules: boolean;
  rules: DailyRule[];
}

export function ExecutionPhase({
  currentReceipt,
  receiptsProcessed,
  totalReceipts,
  onApprove,
  onReject,
  showRankBadge,
  highlightAmount,
  showRules,
  rules,
}: ExecutionPhaseProps) {
  if (!currentReceipt) {
    return null;
  }

  const getRankIcon = (rank: string) => {
    switch (rank) {
      case 'Junior':
        return '⭐';
      case 'Senior':
        return '⭐⭐';
      case 'Executive':
        return '⭐⭐⭐';
      default:
        return '';
    }
  };

  const shouldHighlightAmount = highlightAmount && currentReceipt.amount > 50;

  return (
    <div className="h-full flex flex-col bg-slate-300">
      {/* Header */}
      <div className="bg-slate-800 border-b-4 border-slate-900 p-4">
        <div className="pixel-text text-white text-xs text-center">
          RECEIPTS REMAINING: {totalReceipts - receiptsProcessed}/{totalReceipts}
        </div>
      </div>

      {/* Rules Cheat Sheet */}
      {showRules && (
        <div className="bg-slate-700 border-b-2 border-slate-900 p-3">
          <div className="pixel-text text-white text-[10px] mb-2">ACTIVE RULES:</div>
          <div className="space-y-1">
            {rules.map((rule, index) => (
              <div key={index} className="pixel-text text-slate-300 text-[9px] leading-relaxed">
                {index + 1}. {rule.description}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Receipt Card */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="bg-white border-4 border-slate-900 w-full max-w-sm p-6 pixel-corners shadow-lg">
          <div className="border-b-2 border-slate-300 pb-3 mb-3">
            <div className="pixel-text text-slate-500 text-[10px] mb-1">
              EMPLOYEE
            </div>
            <div className="flex items-center justify-between">
              <div className="pixel-text text-slate-900 text-xs">
                {currentReceipt.employeeName}
              </div>
              {showRankBadge && (
                <div className="pixel-text text-slate-700 text-xs">
                  {getRankIcon(currentReceipt.rank)}
                </div>
              )}
            </div>
          </div>

          <div className="border-b-2 border-slate-300 pb-3 mb-3">
            <div className="pixel-text text-slate-500 text-[10px] mb-1">
              RANK
            </div>
            <div className="pixel-text text-slate-900 text-xs">
              {currentReceipt.rank}
            </div>
          </div>

          <div className="border-b-2 border-slate-300 pb-3 mb-3">
            <div className="pixel-text text-slate-500 text-[10px] mb-1">
              ITEM
            </div>
            <div className="pixel-text text-slate-900 text-xs">
              {currentReceipt.itemName}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <div className="pixel-text text-slate-500 text-[10px] mb-1">
                CATEGORY
              </div>
              <div className="pixel-text text-slate-900 text-xs">
                {currentReceipt.category}
              </div>
            </div>
            <div>
              <div className="pixel-text text-slate-500 text-[10px] mb-1">
                AMOUNT
              </div>
              <div 
                className={`pixel-text text-xs ${
                  shouldHighlightAmount 
                    ? 'text-slate-900 font-bold' 
                    : 'text-slate-900'
                }`}
              >
                ${currentReceipt.amount.toFixed(2)}
              </div>
            </div>
          </div>

          {currentReceipt.requiresClient && (
            <div className="bg-slate-100 border-2 border-slate-300 p-2 mt-3">
              <div className="pixel-text text-slate-700 text-[10px]">
                ⚠ CLIENT RELATED
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-0 border-t-4 border-slate-900">
        <button
          onClick={onReject}
          className="bg-red-600 hover:bg-red-700 text-white border-r-2 border-slate-900 py-8 pixel-text text-sm transition-colors active:bg-red-800"
        >
          REJECT
        </button>
        <button
          onClick={onApprove}
          className="bg-green-600 hover:bg-green-700 text-white py-8 pixel-text text-sm transition-colors active:bg-green-800"
        >
          APPROVE
        </button>
      </div>
    </div>
  );
}