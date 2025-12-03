import React, { useState, useEffect } from 'react';
import { INITIAL_SLIDES } from './constants';
import { Slide } from './types';
import SlideViewer from './components/SlideViewer';
import Navigation from './components/Navigation';
import AIAssistant from './components/AIAssistant';
import { ChevronRight, ChevronLeft, Mic, Edit, Printer, Check } from 'lucide-react';

const App: React.FC = () => {
  const [slides, setSlides] = useState<Slide[]>(INITIAL_SLIDES);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);

  const currentSlide = slides[currentSlideIndex];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Disable nav if editing to allow typing
      if (isEditing) return;

      if (e.key === 'ArrowRight' || e.key === 'Space') {
        if (currentSlideIndex < slides.length - 1) {
          setCurrentSlideIndex(prev => prev + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentSlideIndex > 0) {
          setCurrentSlideIndex(prev => prev - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, slides.length, isEditing]);

  const updateSlideNotes = (newNotes: string) => {
    const updatedSlides = [...slides];
    updatedSlides[currentSlideIndex] = { ...updatedSlides[currentSlideIndex], notes: newNotes };
    setSlides(updatedSlides);
    setShowNotes(true);
  };

  const updateSlideContent = (newContent: string[]) => {
    const updatedSlides = [...slides];
    updatedSlides[currentSlideIndex] = { ...updatedSlides[currentSlideIndex], content: newContent };
    setSlides(updatedSlides);
  };

  const handleSlideUpdate = (updatedSlide: Slide) => {
    const updatedSlides = [...slides];
    updatedSlides[currentSlideIndex] = updatedSlide;
    setSlides(updatedSlides);
  };

  const handlePrint = () => {
    // 1. Set a nice filename for the PDF
    const prevTitle = document.title;
    document.title = "Pudong_ShangriLa_Presentation_2025";
    
    // 2. Switch to print mode (renders all slides vertically)
    setIsPrinting(true);
    
    // 3. Wait for render, then trigger print dialog
    setTimeout(() => {
      window.print();
      
      // 4. Cleanup after print dialog closes (or immediately if non-blocking)
      document.title = prevTitle;
      setIsPrinting(false);
    }, 800);
  };

  // If printing, render a simplified list of all slides for the browser print engine
  if (isPrinting) {
    return (
      <div className="bg-slate-900 text-slate-100">
        {slides.map((slide, index) => (
          <div key={slide.id} className="print-page-break relative w-screen h-screen overflow-hidden bg-slate-900">
            <SlideViewer slide={slide} />
            <div className="absolute bottom-4 right-4 text-[10px] text-slate-500 z-50 font-mono">
              Pudong Shangri-La Strategy | Slide {index + 1}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Sidebar - Hidden when editing for more space, but kept for nav */}
      <div className="no-print h-full flex flex-col shrink-0">
        <Navigation 
          slides={slides} 
          currentSlideIndex={currentSlideIndex} 
          onSlideSelect={setCurrentSlideIndex} 
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Toolbar */}
        <div className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 no-print">
          <div className="text-sm font-bold text-slate-400">
             {isEditing ? <span className="text-amber-500 animate-pulse">EDITING MODE</span> : "PREVIEW MODE"}
          </div>
          <div className="flex gap-4">
             <button 
                onClick={() => setIsEditing(!isEditing)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm transition-colors ${isEditing ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
             >
                {isEditing ? <Check size={14} /> : <Edit size={14} />}
                {isEditing ? 'Done Editing' : 'Edit Slides'}
             </button>
             <button 
                onClick={handlePrint}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 text-slate-300 hover:bg-slate-700 rounded text-sm transition-colors border border-slate-700 hover:border-amber-500/50"
                title="Save as PDF or Print"
             >
                <Printer size={14} />
                Save as PDF
             </button>
          </div>
        </div>

        {/* Slide Viewport */}
        <div className="flex-1 relative bg-slate-900 shadow-2xl overflow-hidden">
           <SlideViewer 
             slide={currentSlide} 
             isEditing={isEditing}
             onUpdate={handleSlideUpdate}
           />
           
           {/* Floating Navigation Controls */}
           {!isEditing && (
             <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-slate-800/80 backdrop-blur-md px-6 py-2 rounded-full border border-slate-700 shadow-xl z-20 no-print">
                <button 
                  onClick={() => setCurrentSlideIndex(prev => Math.max(0, prev - 1))}
                  disabled={currentSlideIndex === 0}
                  className="p-2 hover:text-amber-500 disabled:opacity-30 transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <span className="text-xs font-mono text-slate-400">
                  {currentSlideIndex + 1} / {slides.length}
                </span>
                <button 
                  onClick={() => setCurrentSlideIndex(prev => Math.min(slides.length - 1, prev + 1))}
                  disabled={currentSlideIndex === slides.length - 1}
                  className="p-2 hover:text-amber-500 disabled:opacity-30 transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
             </div>
           )}
        </div>

        {/* Speaker Notes Drawer */}
        <div 
          className={`bg-slate-950 border-t border-slate-800 transition-all duration-300 ease-in-out flex flex-col no-print
            ${showNotes ? 'h-48' : 'h-10'}
          `}
        >
          <button 
            onClick={() => setShowNotes(!showNotes)}
            className="w-full h-10 flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-slate-500 hover:text-amber-500 hover:bg-slate-900 transition-colors border-b border-slate-900"
          >
            <Mic size={12} />
            Speaker Notes
          </button>
          {showNotes && (
            <div className="p-6 overflow-y-auto flex-1 bg-slate-900/50">
               {isEditing ? (
                 <textarea 
                    value={currentSlide.notes || ''}
                    onChange={(e) => updateSlideNotes(e.target.value)}
                    className="w-full h-full bg-slate-800 border border-slate-700 rounded p-3 text-slate-300 text-sm font-serif leading-relaxed focus:outline-none focus:border-amber-500"
                    placeholder="Enter speaker notes here..."
                 />
               ) : (
                 <p className="text-slate-300 text-sm leading-relaxed max-w-4xl mx-auto font-serif">
                   {currentSlide.notes || "No notes available. Use the AI Assistant to generate a script."}
                 </p>
               )}
            </div>
          )}
        </div>

        {/* AI Assistant FAB */}
        <div className="no-print">
          <AIAssistant 
            currentSlide={currentSlide} 
            onNotesUpdate={updateSlideNotes}
            onContentUpdate={updateSlideContent}
          />
        </div>
      </div>
    </div>
  );
};

export default App;