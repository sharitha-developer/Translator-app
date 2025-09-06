export default function TranslatorPage() {
  return (
    <div className="w-full flex flex-col gap-y-4 justify-center items-center px-6 sm:px-8 pt-12 pb-6 relative">
      <button className="absolute top-4 right-4">
        <i className="fa-solid fa-xmark text-xl text-gray-300"></i>
      </button>
      <div className="w-full min-h-20 flex justify-center items-center px-4 bg-gradient-to-r from-[#b6f492] to-[#338b93] text-gray-700 rounded-lg">
        <div className="language"></div>
        <i className="fa-solid fa-arrows-rotate text-2xl mx-8 cursor-pointer"></i>
        <div className="language"></div>
      </div>

      <div className="w-[calc(100%-4rem)] h-[calc(100%-9rem)] bg-gradient-to-r from-[#b6f492] to-[#338b93] absolute top-32 left-8 z-10 rounded shadow-lg p-4 overflow-y-scroll scrollbar-hide">
        <ul>
          <li className="cursor-pointer hover:bg-[#10646b] transition duration-200 p-2 rounded"></li>
        </ul>
      </div>

      <div className="w-full relative">
        <textarea className="textarea text-gray-200" value=""></textarea>
        <div className="absolute bottom-2 right-4 text-gray-400"></div>
      </div>
      <button className="w-12 h-12 bg-gradient-to-r from-[#b6f492] to-[#338b93] rounded-full text-2xl text-gray-600 flex justify-center items-center active:translate-y-[1px]">
        <i className="fa-solid fa-chevron-down"></i>
      </button>
      <div className="w-full">
        <textarea className="textarea text-[#b6f492]"></textarea>
      </div>
    </div>
  );
}
