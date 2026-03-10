function Header() {
  return (
    <div className="bg-[#1d293d] content-stretch flex items-center justify-center pb-[24px] pt-[64px] px-[24px] relative shrink-0 w-[390px]" data-name="Header">
      <p className="font-['Press_Start_2P:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">HOME</p>
    </div>
  );
}

function Button() {
  return (
    <div className="relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-4 border-[#314158] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[130px] py-[20px] relative w-full">
          <p className="font-['Press_Start_2P:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#314158] text-[12px] text-center whitespace-nowrap">CONTINUE</p>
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
      <p className="font-['Silkscreen:Bold',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#1d293d] text-[44px] text-center whitespace-nowrap">day 1</p>
      <Footer />
    </div>
  );
}