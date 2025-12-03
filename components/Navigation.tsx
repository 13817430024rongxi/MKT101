import React from 'react';
import { Slide } from '../types';
import { Layout, LayoutList, ListEnd, AlignStartVertical, GitMerge, FileText, BookOpen } from 'lucide-react';

interface NavigationProps {
  slides: Slide[];
  currentSlideIndex: number;
  onSlideSelect: (index: number) => void;
}

const getIconForType = (type: string) => {
  switch (type) {
    case 'TITLE': return <AlignStartVertical size={14} />;
    case 'SPLIT': return <Layout size={14} />;
    case 'DIAGRAM': return <GitMerge size={14} />;
    case 'CONCLUSION': return <ListEnd size={14} />;
    case 'REFERENCES': return <BookOpen size={14} />;
    default: return <LayoutList size={14} />;
  }
};

const Navigation: React.FC<NavigationProps> = ({ slides, currentSlideIndex, onSlideSelect }) => {
  return (
    <div className="h-full bg-slate-950 border-r border-slate-800 flex flex-col w-64 shrink-0">
      <div className="p-4 border-b border-slate-800 bg-slate-950">
        <h3 className="font-serif text-amber-500 text-sm tracking-wider font-bold">SLIDE DECK</h3>
        <p className="text-xs text-slate-500 mt-1">Pudong Shangri-La</p>
      </div>
      <div className="flex-1 overflow-y-auto py-2 custom-scrollbar">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => onSlideSelect(index)}
            className={`w-full px-4 py-3 text-left flex items-start gap-3 transition-all border-l-2
              ${index === currentSlideIndex 
                ? 'bg-slate-800 border-amber-500 text-white shadow-inner' 
                : 'border-transparent text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
          >
            <div className={`mt-1 ${index === currentSlideIndex ? 'text-amber-500' : 'text-slate-600'}`}>
              {getIconForType(slide.type)}
            </div>
            <div className="min-w-0">
              <p className={`text-xs font-bold truncate ${index === currentSlideIndex ? 'text-amber-100' : ''}`}>
                {index + 1}. {slide.title}
              </p>
              <p className="text-[10px] truncate opacity-60 mt-0.5">
                {slide.subtitle || slide.type}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Navigation;
