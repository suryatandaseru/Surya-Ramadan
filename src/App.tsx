import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SkillsLab } from './components/SkillsLab';
import { WorksGallery } from './components/WorksGallery';
import { WorkModal } from './components/WorkModal';
import { ContactSection } from './components/ContactSection';
import { WorkCategory, WorkItem } from './data/portfolioData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory>('semua');
  const [activeWork, setActiveWork] = useState<WorkItem | null>(null);

  return (
    <div className="min-h-screen bg-[#081529] text-[#F4F6FA]">
      <Navbar />
      <main>
        <Hero onSelectWorkCategory={setSelectedCategory} />
        <About />
        <SkillsLab />
        <WorksGallery
          activeCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onSelectWork={setActiveWork}
        />
      </main>
      <ContactSection />
      <WorkModal work={activeWork} onClose={() => setActiveWork(null)} />
    </div>
  );
}
