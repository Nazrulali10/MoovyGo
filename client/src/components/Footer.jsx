const Footer = () => {
  return (
    <div className="md:h-60 h-auto bg-black w-full  flex flex-col px-5 md:px-20 py-10 gap-5 justify-between">
      <div className=" w-20 md:w-40 flex">
        <h1 className="text-white font-medium text-2xl md:text-3xl">
          Moovy<span className="text-red-500">Go</span>
        </h1>
      </div>
      <div className="flex px-0 md:px-20">
        <p className="text-gray-500 md:text-sm text-xs">
          All ticket sales are final. No refunds, cancellations.Latecomers may
          not be admitted until a suitable break.Outside food and beverages are
          not allowed.Weapons, sharp objects, or any dangerous materials are
          strictly prohibited.Do not attend if you are feeling unwell or showing
          symptoms.The management is not responsible for any lost, stolen, or
          damaged tickets.
        </p>
      </div>
      <div className="flex items-center justify-center w-full">
        <p className="text-gray-400 text-xs">
          Copyright 2025 © MoovyGo All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
