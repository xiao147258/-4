import React, { useState } from 'react';
import Background from './components/Background';
import LanguageSwitch from './components/LanguageSwitch';
import MaintenanceCard from './components/MaintenanceCard';
import { Language } from './types';

const App: React.FC = () => {
  // Initialize state, defaulting to Chinese as requested by user context
  const [language, setLanguage] = useState<Language>(Language.ZH);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-slate-900 text-slate-200 font-sans selection:bg-blue-500/30">
      
      {/* Background Layer */}
      <Background />

      {/* Language Toggle (Sticky/Fixed Top Right) */}
      <LanguageSwitch 
        currentLang={language} 
        onToggle={setLanguage} 
      />

      {/* Main Content Area */}
      <main className="relative z-10 flex flex-col items-center justify-center w-full p-4">
        <MaintenanceCard lang={language} />
      </main>

    </div>
  );
};

export default App;