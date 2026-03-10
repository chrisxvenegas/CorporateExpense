import { Receipt } from '../../types/game';

interface ReceiptViewProps {
  receipt: Receipt;
  onApprove: () => void;
  onReject: () => void;
  highlightAmount?: boolean;
}

export function ReceiptView({ receipt, onApprove, onReject, highlightAmount = false }: ReceiptViewProps) {
  const shouldHighlight = highlightAmount && receipt.amount > 25;

  return (
    <div className="h-full flex flex-col bg-[#e2dcca] items-center justify-between">
      {/* Header */}
      <div className="bg-[#1d293d] w-full flex items-center justify-center pb-6 pt-16 px-6 shrink-0">
        <p className="font-['Press_Start_2P',sans-serif] text-[12px] leading-[16px] text-white text-center uppercase">
          DAY 1
        </p>
      </div>

      {/* Receipt Container */}
      <div className="w-full px-6 flex-1 flex items-center justify-center">
        <div className="bg-white w-full relative max-h-[500px] overflow-y-auto">
          <div aria-hidden="true" className="absolute border-b-[3px] border-r-[3px] border-[#cacaca] inset-0 pointer-events-none" />
          <div className="p-4">
            {/* Store Name */}
            <p className="font-['Silkscreen',sans-serif] text-[14px] leading-[19.5px] text-[#1d293d] text-center w-full">
              {receipt.itemName}
            </p>

            <p className="font-['Silkscreen',sans-serif] text-[12px] leading-[19.5px] text-[rgba(55,81,162,0.5)] w-full">
              -----------------------------------------
            </p>

            {/* Payment Info */}
            <div className="font-['Silkscreen',sans-serif] text-[14px] leading-[19.5px] text-[#1d293d] pb-[15px]">
              <div className="flex gap-2.5">
                <p>Employee:</p>
                <p>{receipt.employeeName}</p>
              </div>
              <div className="flex gap-2.5">
                <p>Rank:</p>
                <p>{receipt.rank}</p>
              </div>
              <div className="flex gap-2.5">
                <p>Category:</p>
                <p>{receipt.category}</p>
              </div>
            </div>

            {/* Sale Header */}
            <p className="font-['Silkscreen',sans-serif] font-bold text-[24px] leading-[19.5px] text-[#1d293d] text-center w-full mb-4">
              Sale
            </p>

            {/* Amount Info */}
            <div className="font-['Silkscreen',sans-serif] text-[14px] leading-[19.5px] text-[#1d293d] py-[15px]">
              <div className="flex justify-between">
                <p>Item</p>
                <p>{receipt.itemName}</p>
              </div>
            </div>

            <p className="font-['Silkscreen',sans-serif] text-[12px] leading-[19.5px] text-[rgba(55,81,162,0.5)] w-full">
              ----------------------------------------
            </p>

            {/* Total */}
            <div className="font-['Silkscreen',sans-serif] text-[14px] leading-[19.5px] text-[#1d293d] pb-[15px] pl-[120px]">
              <div className="flex justify-between">
                <p>Subtotal</p>
                <p className={shouldHighlight ? 'font-bold text-red-600' : ''}>
                  {receipt.amount.toFixed(2)}$
                </p>
              </div>
              <div className="flex justify-between">
                <p>total</p>
                <p className={shouldHighlight ? 'font-bold text-red-600' : ''}>
                  {receipt.amount.toFixed(2)}$
                </p>
              </div>
            </div>

            <p className="font-['Silkscreen',sans-serif] text-[12px] leading-[19.5px] text-[rgba(55,81,162,0.5)] w-full">
              ----------------------------------------
            </p>

            <p className="font-['Silkscreen',sans-serif] text-[12px] leading-[19.5px] text-[#1d293d] text-center w-full mt-2">
              Thank you for your purchase
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full pb-16 px-6 shrink-0 flex flex-col gap-2.5">
        <button
          onClick={onApprove}
          className="bg-[#3a7447] relative w-full hover:bg-[#2d5a37] transition-colors"
        >
          <div aria-hidden="true" className="absolute border-4 border-[#164b22] inset-0 pointer-events-none" />
          <div className="px-[130px] py-5">
            <p className="font-['Press_Start_2P',sans-serif] text-[12px] leading-[16px] text-white text-center whitespace-nowrap">
              APPROVE
            </p>
          </div>
        </button>

        <button
          onClick={onReject}
          className="bg-[#aa4931] relative w-full hover:bg-[#8a3a26] transition-colors"
        >
          <div aria-hidden="true" className="absolute border-4 border-[#652021] inset-0 pointer-events-none" />
          <div className="px-[130px] py-5">
            <p className="font-['Press_Start_2P',sans-serif] text-[12px] leading-[16px] text-white text-center whitespace-nowrap">
              REJECT
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
