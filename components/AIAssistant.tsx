import React, { useState } from 'react';
import { Bot, Sparkles, Loader2, PlusCircle } from 'lucide-react';
import { generateSpeakerNotes, expandContent } from '../services/geminiService';
import { Slide } from '../types';

interface AIAssistantProps {
  currentSlide: Slide;
  onNotesUpdate: (notes: string) => void;
  onContentUpdate: (newContent: string[]) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ currentSlide, onNotesUpdate, onContentUpdate }) => {
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerateNotes = async () => {
    setLoading(true);
    const notes = await generateSpeakerNotes(currentSlide.title, currentSlide.content);
    onNotesUpdate(notes);
    setLoading(false);
  };

  const handleExpandContent = async () => {
    setLoading(true);
    const newPoints = await expandContent(currentSlide.title, currentSlide.content);
    if (newPoints.length > 0 && newPoints[0] !== "Error generating content.") {
       onContentUpdate([...currentSlide.content, ...newPoints]);
    }
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="bg-slate-800 border border-amber-500/30 p-4 rounded-lg shadow-2xl w-64 mb-2 animate-in slide-in-from-bottom-5 fade-in duration-200">
          <h4 className="text-amber-400 font-serif text-sm mb-3 flex items-center gap-2">
            <Sparkles size={14} /> AI Copilot
          </h4>
          <div className="space-y-2">
            <button
              onClick={handleGenerateNotes}
              disabled={loading}
              className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-slate-700 rounded transition-colors flex items-center gap-2"
            >
              {loading ? <Loader2 size={12} className="animate-spin" /> : <Bot size={12} />}
              Generate Speaker Notes
            </button>
            <button
              onClick={handleExpandContent}
              disabled={loading}
              className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-slate-700 rounded transition-colors flex items-center gap-2"
            >
              {loading ? <Loader2 size={12} className="animate-spin" /> : <PlusCircle size={12} />}
              Add More Detail (Examples)
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-amber-500 hover:bg-amber-600 text-slate-900 p-3 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
        title="AI Assistant"
      >
        {loading ? <Loader2 className="animate-spin" /> : <Bot />}
      </button>
    </div>
  );
};

export default AIAssistant;
