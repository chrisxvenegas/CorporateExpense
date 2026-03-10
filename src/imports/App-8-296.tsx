function Header() {
  return (
    <div className="bg-[#1d293d] content-stretch flex items-center justify-center pb-[24px] pt-[64px] px-[24px] relative shrink-0 w-[390px]" data-name="Header">
      <p className="font-['Press_Start_2P:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">DAY 1</p>
    </div>
  );
}

function DateInfo() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Date Info">
      <p className="relative shrink-0">Date:</p>
      <p className="relative shrink-0">11/10/2023</p>
    </div>
  );
}

function PaymentTypeInfo() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Payment Type Info">
      <p className="relative shrink-0">Payment type</p>
      <p className="relative shrink-0">Cash</p>
    </div>
  );
}

function CardInfo() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Card Info">
      <p className="relative shrink-0">Card number ending in</p>
      <p className="relative shrink-0">4321</p>
    </div>
  );
}

function PaymentInfo() {
  return (
    <div className="content-stretch flex flex-col font-['Silkscreen:Regular',sans-serif] items-start leading-[19.5px] not-italic pb-[15px] relative shrink-0 text-[#1d293d] text-[14px] w-full whitespace-nowrap" data-name="Payment Info">
      <DateInfo />
      <PaymentTypeInfo />
      <CardInfo />
    </div>
  );
}

function SubtotalInfo() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Subtotal Info">
      <p className="relative shrink-0">Item name #1</p>
      <p className="relative shrink-0">25.00$</p>
    </div>
  );
}

function TotalInfo() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Total Info">
      <p className="relative shrink-0">Item name #2</p>
      <p className="relative shrink-0">25.00$</p>
    </div>
  );
}

function TotalInfo1() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Total Info">
      <p className="relative shrink-0">Item name #2</p>
      <p className="relative shrink-0">25.00$</p>
    </div>
  );
}

function AmountInfo() {
  return (
    <div className="content-stretch flex flex-col font-['Silkscreen:Regular',sans-serif] items-start leading-[19.5px] not-italic py-[15px] relative shrink-0 text-[#1d293d] text-[14px] w-full whitespace-nowrap" data-name="Amount Info">
      <SubtotalInfo />
      <TotalInfo />
      <TotalInfo1 />
    </div>
  );
}

function FinalSubtotalInfo() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Final Subtotal Info">
      <p className="relative shrink-0">Subtotal</p>
      <p className="relative shrink-0">25.00$</p>
    </div>
  );
}

function FinalTotalInfo() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Final Total Info">
      <p className="relative shrink-0">total</p>
      <p className="relative shrink-0">25.00$</p>
    </div>
  );
}

function FinalAmountInfo() {
  return (
    <div className="relative shrink-0 w-full" data-name="Final Amount Info">
      <div className="content-stretch flex flex-col font-['Silkscreen:Regular',sans-serif] items-start leading-[19.5px] not-italic pb-[15px] pl-[120px] relative text-[#1d293d] text-[14px] w-full whitespace-nowrap">
        <FinalSubtotalInfo />
        <FinalTotalInfo />
      </div>
    </div>
  );
}

function Receipt() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Receipt">
      <div aria-hidden="true" className="absolute border-[#cacaca] border-b-3 border-r-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[16px] py-[20px] relative w-full">
          <p className="font-['Silkscreen:Regular',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#1d293d] text-[14px] text-center w-full">Store name</p>
          <p className="font-['Silkscreen:Regular',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[12px] text-[rgba(55,81,162,0.5)] w-full">-----------------------------------------</p>
          <PaymentInfo />
          <p className="font-['Silkscreen:Bold',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#1d293d] text-[24px] text-center w-full">Sale</p>
          <AmountInfo />
          <p className="font-['Silkscreen:Regular',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[12px] text-[rgba(55,81,162,0.5)] w-full">----------------------------------------</p>
          <FinalAmountInfo />
          <p className="font-['Silkscreen:Regular',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[12px] text-[rgba(55,81,162,0.5)] w-full">----------------------------------------</p>
          <p className="font-['Silkscreen:Regular',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#1d293d] text-[12px] text-center w-full">Thank you for your purchase</p>
        </div>
      </div>
    </div>
  );
}

function MainUiContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Main UI Container">
      <div className="content-stretch flex flex-col items-start px-[24px] relative w-full">
        <Receipt />
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#3a7447] relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-4 border-[#164b22] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[130px] py-[20px] relative w-full">
          <p className="font-['Press_Start_2P:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">APPROVE</p>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#aa4931] relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-4 border-[#652021] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[130px] py-[20px] relative w-full">
          <p className="font-['Press_Start_2P:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">REJECT</p>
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
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="bg-[#e2dcca] content-stretch flex flex-col items-center justify-between relative size-full" data-name="App">
      <Header />
      <MainUiContainer />
      <Footer />
    </div>
  );
}