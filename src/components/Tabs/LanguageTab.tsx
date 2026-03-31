// pages/index.js
import { Language } from '@/types/interfaces/language/language';
import { useState } from 'react';
interface LanguageTabProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
    activeLanguageList:Language[];
}
const LanguageTab = ({activeTab,setActiveTab,activeLanguageList}:LanguageTabProps) => {

  const handleTabClick = (tab:any) => {
    setActiveTab(tab);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="border-b border-slate-300">
        <ul className="flex flex-wrap -mb-px">
            {activeLanguageList.map((language,index) => (
                <li key={index} className="mr-2">
                    <button
                        className={`inline-block p-4 rounded-t-lg border-b-2 ${
                        activeTab === language.code ? 'text-blue-600 border-blue-600' : 'border-transparent'
                        }`}
                        onClick={() => handleTabClick(language.code)}
                    >
                        {language.name}
                    </button>
                </li>
            ))}
         
        </ul>
      </div>
      
    </div>
  );
};

export default LanguageTab;
