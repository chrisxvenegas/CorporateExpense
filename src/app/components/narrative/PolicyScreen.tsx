interface PolicyScreenProps {
  onStartDay: () => void;
}

export function PolicyScreen({ onStartDay }: PolicyScreenProps) {
  return (
    <div className="h-full flex flex-col bg-[#e2dcca] items-center justify-between">
      {/* Header */}
      <div className="bg-[#1d293d] w-full flex items-center justify-center pb-6 pt-16 px-6 shrink-0">
        <p className="font-['Press_Start_2P',sans-serif] text-[12px] leading-[16px] text-white text-center uppercase">
          YOUR DESK
        </p>
      </div>

      {/* Day Label */}
      <p className="font-['Silkscreen',sans-serif] font-bold text-[24px] leading-[19.5px] text-[#1d293d] text-center whitespace-nowrap">
        day 1
      </p>

      {/* Receipt Container */}
      <div className="w-full px-6 shrink-0">
        <div className="relative w-full">
          <div aria-hidden="true" className="absolute border-[24px] border-[#65432e] inset-0 pointer-events-none" />
          <div className="flex items-center pb-6 pt-2 px-5">
            {/* Receipt */}
            <div className="bg-white flex-1 relative" style={{ height: '410px' }}>
              <div aria-hidden="true" className="absolute border-b-[3px] border-r-[3px] border-[#cacaca] inset-0 pointer-events-none" />
              <div className="flex flex-col items-center justify-center size-full px-4 py-5">
                {/* Receipt Content */}
                <div className="flex gap-5 items-center justify-center w-full">
                  {/* Dotted Line */}
                  <div className="h-[363px] w-0 relative shrink-0">
                    <svg className="absolute inset-0" width="4" height="363" fill="none" preserveAspectRatio="none">
                      <path
                        d="M2 0V363"
                        stroke="#1D293D"
                        strokeWidth="4"
                        strokeDasharray="4 17"
                        strokeOpacity="0.25"
                      />
                    </svg>
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 flex flex-col gap-5 text-[#1d293d]">
                    <div className="font-['Silkscreen',sans-serif] font-bold text-[24px] leading-[24px] text-center w-full">
                      <p className="mb-0">Company</p>
                      <p>Policy</p>
                    </div>
                    <ul className="font-['Silkscreen',sans-serif] text-[14px] leading-[19.5px] w-full">
                      <li className="list-disc ml-[21px]">
                        <span>approve transactions up to 25$</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Button */}
      <div className="w-full pb-16 px-6 shrink-0">
        <button
          onClick={onStartDay}
          className="bg-[#314158] relative w-full hover:bg-[#3d5068] transition-colors"
        >
          <div aria-hidden="true" className="absolute border-4 border-[#0f172b] inset-0 pointer-events-none" />
          <div className="px-[130px] py-5">
            <p className="font-['Press_Start_2P',sans-serif] text-[12px] leading-[16px] text-white text-center whitespace-nowrap">
              START DAY
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
