import React from 'react';
import { useNavigation } from './Navigation';
import { pitchData, Language } from '../data/pitchData';
import { Globe, ChevronLeft, ChevronRight, LayoutGrid, Download, ExternalLink } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const LanguageSwitcher = () => {
  const { currentLanguage, setLanguage } = useNavigation();
  const languages: Language[] = ['en', 'ru', 'uz'];

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center gap-2 glass-card p-2 rounded-full shadow-lg border border-white/20">
      <Globe size={18} className="text-primary ml-2" />
      {languages.map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={cn(
            "px-3 py-1 rounded-full text-xs font-bold transition-all uppercase",
            currentLanguage === lang 
              ? "bg-primary text-white shadow-sm scale-110" 
              : "hover:bg-primary/10 text-muted-foreground"
          )}
        >
          {lang}
        </button>
      ))}
    </div>
  );
};

export const ProgressIndicator = () => {
  const { currentSectionIndex, totalSections } = useNavigation();
  const progress = ((currentSectionIndex + 1) / totalSections) * 100;

  return (
    <div className="fixed top-0 left-0 right-0 h-1.5 z-[60] bg-primary/10">
      <div 
        className="h-full bg-primary transition-all duration-500 ease-out shadow-[0_0_10px_rgba(13,148,136,0.5)]" 
        style={{ width: `${progress}%` }} 
      />
    </div>
  );
};

export const SectionNavigation = () => {
  const { nextSection, prevSection, currentSectionIndex, totalSections, currentLanguage } = useNavigation();
  const ui = pitchData[currentLanguage].ui;

  return (
    <div className="fixed bottom-8 left-0 right-0 z-50 px-8 flex justify-between pointer-events-none">
      <button
        onClick={prevSection}
        disabled={currentSectionIndex === 0}
        className="slide-nav-button pointer-events-auto flex items-center gap-2 px-6"
      >
        <ChevronLeft size={24} />
        <span className="hidden md:block font-bold uppercase tracking-widest text-xs">{ui.prev}</span>
      </button>
      <div className="glass-card px-6 py-2 flex items-center gap-4 text-xs font-bold text-muted-foreground pointer-events-auto">
        <LayoutGrid size={16} />
        {String(currentSectionIndex + 1).padStart(2, '0')} / {String(totalSections).padStart(2, '0')}
      </div>
      <button
        onClick={nextSection}
        disabled={currentSectionIndex === totalSections - 1}
        className="slide-nav-button pointer-events-auto flex items-center gap-2 px-6"
      >
        <span className="hidden md:block font-bold uppercase tracking-widest text-xs">{ui.next}</span>
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export const ActionButtons: React.FC<{ type: string }> = ({ type }) => {
  const { currentLanguage } = useNavigation();
  const ui = pitchData[currentLanguage].ui;

  if (type === 'hero') {
    return (
      <div className="flex flex-wrap gap-4 mt-8">
        <button className="px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
          <ExternalLink size={20} />
          {ui.requestDemo}
        </button>
        <button className="px-8 py-3 glass-card font-bold rounded-xl flex items-center gap-2 hover:bg-secondary active:scale-95 transition-all">
          <Download size={20} />
          {ui.downloadPdf}
        </button>
      </div>
    );
  }

  if (type === 'contact') {
    return (
      <div className="mt-8">
         <button 
           onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
           className="px-8 py-3 bg-primary text-white font-bold rounded-xl flex items-center gap-2"
          >
          {ui.backToTop}
        </button>
      </div>
    );
  }

  return null;
};
