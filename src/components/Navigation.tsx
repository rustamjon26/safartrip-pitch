import React, { createContext, useContext, useState, useEffect } from 'react';
import { pitchData, Language } from '../data/pitchData';

interface NavigationContextType {
  currentSectionIndex: number;
  currentLanguage: Language;
  setSection: (index: number) => void;
  nextSection: () => void;
  prevSection: () => void;
  setLanguage: (lang: Language) => void;
  totalSections: number;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const totalSections = pitchData.en.sections.length;

  const setSection = (index: number) => {
    if (index >= 0 && index < totalSections) {
      setCurrentSectionIndex(index);
      const sectionId = pitchData.en.sections[index].id;
      window.history.pushState(null, '', `#${sectionId}`);
    }
  };

  const nextSection = () => setSection(currentSectionIndex + 1);
  const prevSection = () => setSection(currentSectionIndex - 1);

  const setLanguage = (lang: Language) => setCurrentLanguage(lang);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const index = pitchData.en.sections.findIndex(s => s.id === hash);
      if (index !== -1) setCurrentSectionIndex(index);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextSection();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevSection();
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown);
    
    // Initial hash check
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSectionIndex]);

  return (
    <NavigationContext.Provider value={{
      currentSectionIndex,
      currentLanguage,
      setSection,
      nextSection,
      prevSection,
      setLanguage,
      totalSections
    }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('useNavigation must be used within NavigationProvider');
  return context;
};
