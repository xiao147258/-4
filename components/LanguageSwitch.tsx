import React from 'react';
import { Language } from '../types';
import { Languages } from 'lucide-react';

interface LanguageSwitchProps {
  currentLang: Language;
  onToggle: (lang: Language) => void;
}

const LanguageSwitch: React.FC<LanguageSwitchProps> = ({ currentLang, onToggle }) => {
  return (
    <div className="absolute top-6 right-6 z-20">
      <div className="flex items-center bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/10 shadow-lg">
        <button
          onClick={() => onToggle(Language.ZH)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
            currentLang === Language.ZH
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          中文
        </button>
        <button
          onClick={() => onToggle(Language.EN)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
            currentLang === Language.EN
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          EN
        </button>
      </div>
    </div>
  );
};

export default LanguageSwitch;