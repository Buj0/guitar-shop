import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const handleLanguageChange = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="absolute top-4 right-4 flex gap-2 z-50">
      <button
        onClick={() => handleLanguageChange("en")}
        className="px-2 py-1 bg-gray-10 border rounded"
      >
        EN
      </button>
      <button
        onClick={() => handleLanguageChange("sq")}
        className="px-2 py-1 bg-gray-10 border rounded"
      >
        SQ
      </button>
    </div>
  );
};

export default LanguageSwitcher;
