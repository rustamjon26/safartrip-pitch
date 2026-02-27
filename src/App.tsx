import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigation } from './components/Navigation';
import { pitchData, SectionContent } from './data/pitchData';
import { VisualModule } from './components/VisualModules';
import { ActionButtons, LanguageSwitcher, ProgressIndicator, SectionNavigation } from './components/Shell';
import { LayoutGrid, Target, BarChart3, PieChart as PieIcon, Layers, CheckCircle2 } from 'lucide-react';

const sectionVariants = {
  initial: { opacity: 0, y: 50, scale: 0.95 },
  animate: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.1
    }
  },
  exit: { 
    opacity: 0, 
    y: -50, 
    scale: 1.05,
    transition: { duration: 0.5, ease: "easeInOut" }
  }
};

const itemVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 }
};

const SectionShell: React.FC<{ section: SectionContent }> = ({ section }) => {
  return (
    <motion.div
      key={section.id}
      variants={sectionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="deck-section grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 w-full max-w-7xl mx-auto"
    >
      <div className="flex flex-col justify-center gap-8 order-2 lg:order-1">
        <motion.div variants={itemVariants} className="flex items-center gap-3">
          <div className="w-10 h-1 rounded-full bg-primary" />
          <span className="text-sm font-bold tracking-widest uppercase text-muted-foreground">{section.title}</span>
        </motion.div>
        
        <motion.h1 
          variants={itemVariants} 
          className="text-4xl md:text-5xl lg:text-7xl font-serif leading-tight font-black tracking-tighter"
        >
          {section.headline}
        </motion.h1>

        <motion.p 
          variants={itemVariants} 
          className="text-lg md:text-xl text-muted-foreground max-w-xl font-medium leading-relaxed"
        >
          {section.paragraph}
        </motion.p>

        <motion.div variants={itemVariants} className="space-y-4">
          {section.bullets.map((bullet, i) => (
            <div key={i} className="flex items-center gap-4 group">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-sm">
                <CheckCircle2 size={16} strokeWidth={3} />
              </div>
              <span className="font-bold text-base md:text-lg">{bullet}</span>
            </div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants}>
          <ActionButtons type={section.visual.type} />
        </motion.div>
      </div>

      <div className="flex items-center justify-center order-1 lg:order-2 w-full max-w-2xl mx-auto">
        <VisualModule config={section.visual} />
      </div>
    </motion.div>
  );
};

export default function App() {
  const { currentSectionIndex, currentLanguage } = useNavigation();
  const currentSection = pitchData[currentLanguage].sections[currentSectionIndex];

  return (
    <div className="deck-container">
      <ProgressIndicator />
      <LanguageSwitcher />
      
      <main className="h-full w-full relative">
        <AnimatePresence mode="wait">
          <SectionShell key={currentSection.id} section={currentSection} />
        </AnimatePresence>
      </main>

      <SectionNavigation />
      
      {/* Background Decorative elements */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] aspect-square bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] aspect-square bg-accent/5 rounded-full blur-3xl animate-pulse" />
      </div>
    </div>
  );
}
