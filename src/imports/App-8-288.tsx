import imgImage4 from "figma:asset/87e366ee45167861e9bab9e69c0d7533bf48cc17.png";

function Header() {
  return (
    <div className="bg-[#1d293d] content-stretch flex items-center justify-center pb-[24px] pt-[64px] px-[24px] relative shrink-0 w-[390px]" data-name="Header">
      <p className="font-['Press_Start_2P:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">BOSS OFFICE</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full">
      <div className="relative shrink-0 size-[32px]" data-name="image 4">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#d3d3d3] inset-0" />
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[367.03%] left-[-540.66%] max-w-none top-[-15.38%] w-[879.12%]" src={imgImage4} />
          </div>
        </div>
      </div>
      <p className="font-['Silkscreen:Bold',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#1d293d] text-[14px] whitespace-nowrap">Victoria H.</p>
    </div>
  );
}

function MainUiContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Main UI Container">
      <div className="content-stretch flex flex-col gap-[10px] items-start px-[24px] relative w-full">
        <div className="bg-white relative shrink-0 w-full" data-name="Text Bubble">
          <div className="content-stretch flex flex-col gap-[4px] items-start p-[16px] relative w-full">
            <Frame />
            <p className="font-['Silkscreen:Regular',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[12px] text-[rgba(55,81,162,0.5)] w-full">----------------------------------------</p>
            <p className="font-['Silkscreen:Regular',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#1d293d] text-[14px] w-full">{`08:58! You’re early. Most of your predecessors thought '9:00 AM' meant 'Start the coffee.' They didn't last a week.`}</p>
          </div>
        </div>
        <div className="bg-white relative shrink-0 w-full" data-name="Text Bubble">
          <div className="content-stretch flex flex-col gap-[4px] items-start p-[16px] relative w-full">
            <p className="font-['Silkscreen:Regular',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#1d293d] text-[14px] w-full">{`"I’m Victoria H. I run Operations at <company name>. This isn't a playground, and I don't have time to hold your hand while you find the bathroom.`}</p>
          </div>
        </div>
        <div className="bg-white relative shrink-0 w-full" data-name="Text Bubble">
          <div className="content-stretch flex flex-col gap-[4px] items-start p-[16px] relative w-full">
            <p className="font-['Silkscreen:Regular',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#1d293d] text-[14px] w-full">This company is under a microscope. Every cent we spend is a liability. If a receipt misses a single decimal point or breaks a rule, you kill it. Am I clear?</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-4 border-[#314158] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[20px] relative w-full">
          <p className="flex-[1_0_0] font-['Silkscreen:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#314158] text-[14px] text-center">{`Crystal clear, Director. I'm ready`}</p>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-4 border-[#314158] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[20px] relative w-full">
          <p className="flex-[1_0_0] font-['Silkscreen:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#314158] text-[14px] text-center">I can handle the pressure.</p>
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-4 border-[#314158] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[20px] relative w-full">
          <p className="flex-[1_0_0] font-['Silkscreen:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#314158] text-[14px] text-center">Are you always this warm in the morning?</p>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Footer">
      <div className="flex flex-col items-center justify-end size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-end pb-[64px] px-[24px] relative w-full">
          <Button />
          <Button1 />
          <Button2 />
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