import { useState } from "react";
import { languages } from "../languagesData";

export default function TranslatorPage() {
  const maxLength = 200;
  const [mainLan, setMainLan] = useState("English");
  const [transtoLan, setTranstoLan] = useState("English");
  const [currentLanguageSelection, setCurrentLanguageSelection] = useState();
  const [showLanguages, setShowLanguages] = useState(false);
  const [textCount, setTextCount] = useState("");
  const [translated, setTranslated] = useState("");

  function handleShowLanguage(type) {
    setShowLanguages(true);
    setCurrentLanguageSelection(type);
  }

  function handleGetLanguage(language) {
    currentLanguageSelection === "from"
      ? setMainLan(languages[language])
      : setTranstoLan(languages[language]);
    setShowLanguages(false);
  }

  function handleCharacterCount(characterCount) {
    if (characterCount.length <= maxLength) {
      setTextCount(characterCount);
    }
  }

  async function handleTranslate() {
    if (!mainLan.trim()) {
      setTranslated("");
      return;
    }
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        textCount,
      )}&langpair=${mainLan}|${transtoLan}`,
    )
    const data = await response.json();
   // console.log(data.responseData.translatedText);
    if(data){
      setTranslated(data.responseData.translatedText);
    }
  }

  return (
    <div className="w-full flex flex-col gap-y-4 justify-center items-center px-6 sm:px-8 pt-12 pb-6 relative">
      <button className="absolute top-4 right-4">
        <i className="fa-solid fa-xmark text-xl text-gray-300"></i>
      </button>
      <div className="w-full min-h-20 flex justify-center items-center px-4 bg-gradient-to-r from-[#b6f492] to-[#338b93] text-gray-700 rounded-lg">
        <div className="language" onClick={() => handleShowLanguage("from")}>
          {mainLan}
        </div>
        <i className="fa-solid fa-arrows-rotate text-2xl mx-8 cursor-pointer"></i>
        <div className="language" onClick={() => handleShowLanguage("to")}>
          {transtoLan}
        </div>
      </div>

      {showLanguages && (
        <div className="w-[calc(100%-4rem)] h-[calc(100%-9rem)] bg-gradient-to-r from-[#b6f492] to-[#338b93] absolute top-32 left-8 z-10 rounded shadow-lg p-4 overflow-y-scroll scrollbar-hide">
          <ul>
            {Object.entries(languages).map(([key, value]) => (
              <li
                className="cursor-pointer hover:bg-[#10646b] transition duration-200 p-2 rounded"
                key={key}
                onClick={() => handleGetLanguage(key)}
              >
                {value}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="w-full relative">
        <textarea
          className="textarea text-gray-200"
          maxLength={maxLength}
          value={textCount}
          onChange={(e) => handleCharacterCount(e.target.value)}
        ></textarea>
        <div className="absolute bottom-2 right-4 text-gray-400">
          {textCount !== "" ? textCount.length : 0}/{maxLength}
        </div>
      </div>
      <button className="w-12 h-12 bg-gradient-to-r from-[#b6f492] to-[#338b93] rounded-full text-2xl text-gray-600 flex justify-center items-center active:translate-y-[1px]">
        <i className="fa-solid fa-chevron-down" onClick={handleTranslate}></i>
      </button>
      <div className="w-full">
        <textarea className="textarea text-[#b6f492]" value={translated}></textarea>
      </div>
    </div>
  );
}
