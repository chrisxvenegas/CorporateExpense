function Header() {
  return (
    <div className="bg-[#1d293d] content-stretch flex items-center justify-center pb-[24px] pt-[64px] px-[24px] relative shrink-0 w-[390px]" data-name="Header">
      <p className="font-['Press_Start_2P:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">YOUR DESK</p>
    </div>
  );
}

function ReceiptTextContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px not-italic relative text-[#1d293d]" data-name="Receipt Text Container">
      <div className="font-['Silkscreen:Bold',sans-serif] leading-[24px] relative shrink-0 text-[24px] text-center w-full">
        <p className="mb-0">Company</p>
        <p>Policy</p>
      </div>
      <ul className="block font-['Silkscreen:Regular',sans-serif] leading-[0] relative shrink-0 text-[14px] w-full">
        <li className="list-disc ms-[21px] whitespace-pre-wrap">
          <span className="leading-[19.5px]">approve transactions up to 25$</span>
        </li>
      </ul>
    </div>
  );
}

function ReceiptContent() {
  return (
    <div className="content-stretch flex gap-[20px] items-center justify-center relative shrink-0 w-full" data-name="Receipt Content">
      <div className="h-[363px] relative shrink-0 w-0" data-name="Folder dotted line">
        <div className="absolute inset-[0_-2px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 363">
            <path d="M2 0V363" id="Folder dotted line" stroke="var(--stroke-0, #1D293D)" strokeDasharray="4 17" strokeOpacity="0.25" strokeWidth="4" />
          </svg>
        </div>
      </div>
      <ReceiptTextContainer />
    </div>
  );
}

function Receipt() {
  return (
    <div className="bg-white flex-[1_0_0] h-[410px] min-h-px min-w-px relative" data-name="Receipt">
      <div aria-hidden="true" className="absolute border-[#cacaca] border-b-3 border-r-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pl-[16px] pr-[32px] py-[20px] relative size-full">
          <ReceiptContent />
        </div>
      </div>
    </div>
  );
}

function ReceiptContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Receipt Container">
      <div aria-hidden="true" className="absolute border-24 border-[#65432e] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[24px] pt-[8px] px-[20px] relative w-full">
          <Receipt />
        </div>
      </div>
    </div>
  );
}

function MainUiContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Main UI Container">
      <div className="content-stretch flex flex-col items-start px-[24px] relative w-full">
        <ReceiptContainer />
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#314158] relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-4 border-[#0f172b] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[130px] py-[20px] relative w-full">
          <p className="font-['Press_Start_2P:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">START DAY</p>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Footer">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col items-center justify-end pb-[64px] px-[24px] relative w-full">
          <Button />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="bg-[#e2dcca] content-stretch flex flex-col items-center justify-between relative size-full" data-name="App">
      <Header />
      <p className="font-['Silkscreen:Bold',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#1d293d] text-[24px] text-center whitespace-nowrap">day 1</p>
      <MainUiContainer />
      <Footer />
    </div>
  );
}