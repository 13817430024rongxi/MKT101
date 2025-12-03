import React from 'react';
import { Slide, SlideType } from '../types';
import { Quote, CheckCircle2, ArrowRight, ImageIcon } from 'lucide-react';

interface SlideViewerProps {
  slide: Slide;
  isEditing?: boolean;
  onUpdate?: (updatedSlide: Slide) => void;
}

const SlideViewer: React.FC<SlideViewerProps> = ({ slide, isEditing = false, onUpdate }) => {
  
  // Helper to handle text updates
  const handleTextChange = (field: keyof Slide, value: string) => {
    if (onUpdate) {
      onUpdate({ ...slide, [field]: value });
    }
  };

  // Helper to handle content array updates (converts multiline string back to array)
  const handleContentChange = (value: string) => {
    if (onUpdate) {
      // Split by newline, filter empty lines if needed, though preserving empty lines allows spacing
      const newContent = value.split('\n');
      onUpdate({ ...slide, content: newContent });
    }
  };

  // Helper renderer for editable text
  const renderText = (
    text: string, 
    field: keyof Slide, 
    className: string, 
    element: 'h1' | 'h2' | 'h3' | 'p' | 'div' = 'div',
    placeholder: string = "Enter text..."
  ) => {
    if (isEditing) {
      return (
        <textarea
          value={text}
          onChange={(e) => handleTextChange(field, e.target.value)}
          className={`w-full bg-slate-800/50 border border-amber-500/50 rounded p-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none ${className}`}
          placeholder={placeholder}
          rows={element === 'h1' ? 2 : 1}
        />
      );
    }
    
    // Normal render
    const content = text;
    if (element === 'h1') return <h1 className={className}>{content}</h1>;
    if (element === 'h2') return <h2 className={className}>{content}</h2>;
    if (element === 'h3') return <h3 className={className}>{content}</h3>;
    if (element === 'p') return <p className={className}>{content}</p>;
    return <div className={className}>{content}</div>;
  };

  const renderContentArray = (className: string) => {
    if (isEditing) {
      return (
        <textarea
          value={slide.content.join('\n')}
          onChange={(e) => handleContentChange(e.target.value)}
          className={`w-full h-64 bg-slate-800/50 border border-amber-500/50 rounded p-2 text-slate-100 font-sans text-lg leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500 ${className}`}
          placeholder="Enter bullet points (one per line)..."
        />
      );
    }

    return (
      <div className={className}>
         {slide.content.map((point, idx) => (
          <div key={idx} className="flex gap-4 mb-4">
            <div className="mt-1 min-w-[20px] text-amber-600">
               {slide.type === SlideType.REFERENCES ? null : <ArrowRight size={18} />}
            </div>
            <div className="text-slate-200 text-lg leading-relaxed">
               {/* Basic Markdown-like parsing for bold text */}
               {point.split('**').map((part, i) => 
                 i % 2 === 1 ? <span key={i} className="font-bold text-amber-200">{part}</span> : part
               )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderImageInput = () => {
    if (!isEditing || !slide.image) return null;
    return (
      <div className="absolute top-4 right-4 z-50 bg-slate-900/90 p-2 rounded border border-amber-500/30 flex items-center gap-2 w-64">
        <ImageIcon size={14} className="text-amber-500" />
        <input 
          type="text" 
          value={slide.image}
          onChange={(e) => handleTextChange('image', e.target.value)}
          className="bg-transparent text-xs text-slate-300 w-full focus:outline-none"
          placeholder="Image URL..."
        />
      </div>
    );
  };

  const renderContent = () => {
    switch (slide.type) {
      case SlideType.TITLE:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center relative z-10 p-12">
            {renderImageInput()}
            <div className="mb-6 w-24 h-1 bg-amber-500"></div>
            {renderText(slide.title, 'title', "text-6xl font-serif text-white mb-4 drop-shadow-lg leading-tight tracking-wide bg-transparent text-center", 'h1')}
            {renderText(slide.subtitle || '', 'subtitle', "text-2xl text-amber-100/90 font-light mb-12 drop-shadow-md bg-transparent text-center", 'h2', 'Subtitle')}
            
            <div className="mt-8 text-sm text-slate-300 space-y-2 uppercase tracking-widest max-w-2xl">
              {renderContentArray("text-center")}
            </div>
          </div>
        );

      case SlideType.SPLIT:
        return (
          <div className="flex h-full w-full">
            <div className="w-1/2 p-12 flex flex-col justify-center bg-slate-900/95">
              {renderText(slide.title, 'title', "text-4xl font-serif text-amber-500 mb-2 bg-transparent", 'h2')}
              <div className="mb-8 border-b border-slate-700 pb-4">
                {renderText(slide.subtitle || '', 'subtitle', "text-xl text-slate-400 bg-transparent", 'h3', 'Subtitle')}
              </div>
              {renderContentArray("space-y-6")}
            </div>
            <div className="w-1/2 relative h-full bg-slate-800 group">
              {renderImageInput()}
              {slide.image && (
                <img 
                  src={slide.image} 
                  alt={slide.title} 
                  className="w-full h-full object-cover opacity-80" 
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-transparent"></div>
            </div>
          </div>
        );

      case SlideType.DIAGRAM:
        return (
          <div className="p-12 h-full flex flex-col justify-center relative z-10">
            <div className="text-center mb-10">
              {renderText(slide.title, 'title', "text-4xl font-serif text-amber-500 bg-transparent text-center", 'h2')}
              {renderText(slide.subtitle || '', 'subtitle', "text-slate-400 mt-2 bg-transparent text-center", 'p', 'Subtitle')}
            </div>
            
            <div className="flex justify-center items-center gap-8 mb-12 scale-90 md:scale-100">
               {/* Diagram Visual Representation (Static structure for now) */}
               <div className="flex flex-col md:flex-row gap-6 items-center w-full max-w-5xl justify-center">
                  <div className="w-64 h-64 rounded-full border-4 border-slate-600 bg-slate-800 flex items-center justify-center p-6 text-center shadow-xl z-10 relative">
                     <div className="absolute -top-4 bg-slate-900 text-amber-500 px-3 py-1 text-xs uppercase tracking-widest border border-amber-500/30">The Tool</div>
                     <div>
                       <h4 className="text-xl font-bold text-white mb-2">Marketing Mix</h4>
                       <p className="text-xs text-slate-400">7 Ps: Product, Price, Place, Promotion, People, Process, Physical Evidence</p>
                     </div>
                  </div>
                  
                  <div className="hidden md:block h-1 w-24 bg-amber-600/50"></div>
                  
                  <div className="w-64 h-64 rounded-full border-4 border-amber-500 bg-slate-800/80 flex items-center justify-center p-6 text-center shadow-xl scale-110 z-20 relative">
                     <div className="absolute -top-4 bg-slate-900 text-amber-500 px-3 py-1 text-xs uppercase tracking-widest border border-amber-500/30">The Core</div>
                     <div>
                       <h4 className="text-xl font-bold text-amber-400 mb-2">Brand Essence</h4>
                       <p className="text-xs text-slate-300 italic">"Hospitality from the Heart"</p>
                       <Quote size={16} className="mx-auto mt-2 text-amber-700" />
                     </div>
                  </div>

                  <div className="hidden md:block h-1 w-24 bg-amber-600/50"></div>

                  <div className="w-64 h-64 rounded-full border-4 border-slate-600 bg-slate-800 flex items-center justify-center p-6 text-center shadow-xl z-10 relative">
                     <div className="absolute -top-4 bg-slate-900 text-amber-500 px-3 py-1 text-xs uppercase tracking-widest border border-amber-500/30">The Goal</div>
                     <div>
                       <h4 className="text-xl font-bold text-white mb-2">Customer Value</h4>
                       <p className="text-xs text-slate-400">Value FOR Customers <br/>vs<br/> Value FROM Customers</p>
                     </div>
                  </div>
               </div>
            </div>

             <div className="bg-slate-800/50 p-6 rounded-lg border-l-4 border-amber-500 max-w-4xl mx-auto backdrop-blur-sm">
                {isEditing ? (
                  <textarea
                    value={slide.content[slide.content.length - 1]}
                    onChange={(e) => {
                       const newContent = [...slide.content];
                       newContent[newContent.length - 1] = e.target.value;
                       if(onUpdate) onUpdate({...slide, content: newContent});
                    }}
                    className="w-full bg-transparent text-slate-200 italic text-center focus:outline-none"
                    rows={3}
                  />
                ) : (
                  <p className="text-slate-200 italic text-center">
                     "{slide.content[slide.content.length - 1].replace('**Synthesis:** ', '')}"
                  </p>
                )}
             </div>
          </div>
        );

      case SlideType.CONCLUSION:
        return (
          <div className="h-full flex flex-col items-center justify-center relative z-10 p-16 text-center">
             {renderImageInput()}
            {renderText(slide.title, 'title', "text-5xl font-serif text-amber-500 mb-12 bg-transparent text-center", 'h2')}
            
            {isEditing ? (
              renderContentArray("w-full max-w-4xl mx-auto text-left")
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl">
                {slide.content.map((point, idx) => (
                  <div key={idx} className="bg-slate-800/80 p-8 rounded-lg border border-slate-700 hover:border-amber-500/50 transition-all group">
                    <div className="mb-4 text-amber-500 group-hover:scale-110 transition-transform">
                      <CheckCircle2 size={32} className="mx-auto"/>
                    </div>
                    <p className="text-slate-200 text-lg leading-relaxed">
                      {point.split('**').map((part, i) => 
                          i % 2 === 1 ? <span key={i} className="block text-xl font-bold text-white mb-2 uppercase tracking-wide">{part}</span> : part
                      )}
                    </p>
                  </div>
                ))}
              </div>
            )}
            
            <div className="mt-16 text-slate-500 text-sm">
              © Swiss Hotel Management School - Caux 2025
            </div>
          </div>
        );

      case SlideType.REFERENCES:
        return (
          <div className="h-full flex flex-col p-20 relative z-10 bg-slate-900">
             {renderText(slide.title, 'title', "text-4xl font-serif text-amber-500 mb-12 border-b border-slate-800 pb-6 bg-transparent", 'h2')}
             {isEditing ? (
                renderContentArray("flex-1")
             ) : (
                <ul className="space-y-6">
                  {slide.content.map((ref, idx) => (
                    <li key={idx} className="text-slate-300 text-lg pl-8 -indent-8 font-light">
                      {ref.split('*').map((part, i) => 
                        i % 2 === 1 ? <span key={i} className="italic text-slate-100">{part}</span> : part
                      )}
                    </li>
                  ))}
                </ul>
             )}
          </div>
        )

      default: // Standard Content Slide
        return (
          <div className="p-16 h-full flex flex-col justify-center relative z-10 max-w-6xl mx-auto">
             {renderText(slide.title, 'title', "text-5xl font-serif text-amber-500 mb-4 bg-transparent", 'h2')}
             {slide.subtitle && renderText(slide.subtitle, 'subtitle', "text-2xl text-slate-400 mb-10 font-light bg-transparent", 'h3', 'Subtitle')}
            
            <div className={`space-y-6 pl-4 border-l-2 border-slate-700 ${isEditing ? 'w-full' : ''}`}>
               {renderContentArray("")}
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`w-full h-full relative overflow-hidden bg-slate-900 ${isEditing ? 'border-4 border-amber-500/30' : ''}`}>
       {/* Global Background Elements */}
       {slide.type === SlideType.TITLE || slide.type === SlideType.CONCLUSION ? (
          <div className="absolute inset-0 z-0">
             {slide.image && <img src={slide.image} alt="bg" className="w-full h-full object-cover opacity-40 blur-[2px] transform scale-105" />}
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-900/60"></div>
          </div>
       ) : (
         <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500 rounded-full mix-blend-overlay filter blur-[120px] translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-900 rounded-full mix-blend-overlay filter blur-[120px] -translate-x-1/2 translate-y-1/2"></div>
         </div>
       )}

       {renderContent()}
    </div>
  );
};

export default SlideViewer;