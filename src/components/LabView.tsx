import { useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  FileText, Compass, Search, Sparkles, BookOpen, 
  HelpCircle, ChevronRight, Eye, RefreshCw, Feather
} from 'lucide-react';
import { HISTORICAL_DOCUMENTS } from '../data';
import { HistoricalDocument } from '../types';

export default function LabView() {
  const [selectedDoc, setSelectedDoc] = useState<HistoricalDocument>(HISTORICAL_DOCUMENTS[0]);
  const [transcriptDraft, setTranscriptDraft] = useState(HISTORICAL_DOCUMENTS[0].transcriptSpanish);
  const [focusArea, setFocusArea] = useState('Análisis filosófico sobre la Ilustración');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisReport, setAnalysisReport] = useState<string | null>(null);

  // Magnifying glass lens states
  const [showLens, setShowLens] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
  const [bgPos, setBgPos] = useState('0% 0%');
  const imgRef = useRef<HTMLImageElement>(null);

  const FOCUS_OPTIONS = [
    'Análisis filosófico sobre la Ilustración',
    'Análisis de Tensiones Políticas y Fronteras',
    'Estudio Paleográfico y Modismos del Siglo XIX',
    'Ideales de Igualdad Social, Abolición y Género'
  ];

  const handleDocumentChange = (doc: HistoricalDocument) => {
    setSelectedDoc(doc);
    setTranscriptDraft(doc.transcriptSpanish);
    setAnalysisReport(null);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgRef.current) return;
    const { left, top, width, height } = imgRef.current.getBoundingClientRect();
    
    // Calculate coordinates relative to the image
    const x = e.clientX - left;
    const y = e.clientY - top;
    
    // Bounds check
    if (x < 0 || y < 0 || x > width || y > height) {
      setShowLens(false);
      return;
    }

    setLensPos({ x, y });

    // Calculate background zoom position percentages
    const xp = (x / width) * 100;
    const yp = (y / height) * 100;
    setBgPos(`${xp}% ${yp}%`);
  };

  const handleTriggerAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/lab/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentTitle: selectedDoc.title,
          transcriptText: transcriptDraft,
          focusArea: focusArea
        })
      });

      const data = await response.json();
      if (data.analysisMarkdown) {
        setAnalysisReport(data.analysisMarkdown);
      } else {
        setAnalysisReport("No se pudo compilar el dictamen.");
      }
    } catch (err) {
      console.error(err);
      setAnalysisReport("La lupa analítica de Gemini no pudo enfocar las tintas antiguas. Compruebe la conexión del servidor o intente nuevamente.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section className="py-12 bg-[#FFF8F7] min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Module Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex gap-2 items-center bg-[#7C5730] text-[#ffdcbd] px-4 py-1.5 rounded-sm text-xs font-bold font-sans uppercase tracking-widest shadow-sm">
            <Feather className="w-4 h-4 text-[#fdcb9b]" />
            Gabinete de Análisis Paleográfico
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#561922] font-semibold leading-tight">
            Archivo y Transcripción de Manuscritos
          </h2>
          <div className="w-16 h-0.5 bg-[#7C5730] mx-auto" />
          <p className="font-sans text-xs text-[#534343] leading-relaxed max-w-2xl mx-auto">
            Interactúe con documentos coloniales e independentistas reales custodiados en Villa del Rosario. Use la lupa para descifrar las tintas antiguas, modifique las transcripciones a su parecer y solicite el discernimiento crítico de nuestro paleógrafo virtual.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LHS - Document Select Rail (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase font-bold text-[#7C5730] tracking-wider mb-2">1. Seleccione Documento</h3>
            <div className="space-y-2">
              {HISTORICAL_DOCUMENTS.map((doc) => {
                const isSelected = selectedDoc.id === doc.id;
                return (
                  <button
                    key={doc.id}
                    onClick={() => handleDocumentChange(doc)}
                    className={`w-full text-left p-4 rounded-sm border transition-all duration-300 flex flex-col justify-between ${
                      isSelected 
                        ? 'bg-[#561922] text-white border-[#561922] shadow-sm' 
                        : 'bg-white border-[#867273]/25 hover:border-[#561922]/40 text-[#211a1a]'
                    }`}
                  >
                    <span className="font-sans text-[9px] uppercase tracking-wider block opacity-75 mb-1">{doc.date}</span>
                    <h4 className="font-serif text-sm font-bold leading-tight mb-2">{doc.title}</h4>
                    <p className={`font-sans text-[11px] leading-relaxed line-clamp-3 ${isSelected ? 'text-[#eedfdf]' : 'text-zinc-500'}`}>
                      {doc.shortDescription}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-sm">
              <span className="text-[10px] font-sans font-extrabold text-[#7C5730] uppercase block mb-1">Nota Paleográfica</span>
              <p className="font-sans text-[11px] leading-relaxed text-zinc-700">
                El desgaste de las tintas férricas sobre el papel de trapo dificulta la lectura directa de los diputados de 1821. Puede editar el texto a la derecha si considera que una abreviatura ha sido transcrita erróneamente.
              </p>
            </div>
          </div>

          {/* MIDDLE - Document Image Showcase & Transcript (5 cols) */}
          <div className="lg:col-span-5 space-y-6 bg-white border border-[#867273]/30 rounded-sm p-6 shadow-sm">
            
            <div className="flex justify-between items-center pb-3 border-b border-zinc-100">
              <span className="text-xs font-sans font-bold text-[#561922] uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#7C5730]" /> Facsímil Digitalizado
              </span>
              
              <button 
                onClick={() => setShowLens(!showLens)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm border text-[10px] font-sans font-bold uppercase transition-colors ${
                  showLens 
                    ? 'bg-[#7C5730] text-white border-[#7C5730]' 
                    : 'border-zinc-300 text-zinc-600 hover:bg-zinc-100'
                }`}
              >
                <Search className="w-3.5 h-3.5" /> Lupa de Detalle
              </button>
            </div>

            {/* Document Image containing magnifying glass effect */}
            <div 
              className="relative overflow-hidden border border-zinc-200 aspect-[4/3] bg-zinc-950 rounded-sm cursor-crosshair select-none"
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setShowLens(true)}
              onMouseLeave={() => setShowLens(false)}
            >
              <img 
                ref={imgRef}
                alt={selectedDoc.title}
                className="w-full h-full object-cover brightness-[0.85] contrast-105"
                src={selectedDoc.image}
              />
              <div className="absolute inset-0 bg-[#7C5730]/5 pointer-events-none mix-blend-color" />

              {/* Magnifying glass overlay lens lens element */}
              {showLens && (
                <div 
                  className="absolute w-36 h-36 rounded-full border-4 border-[#7C5730] bg-[#FFF8F7] shadow-xl pointer-events-none overflow-hidden"
                  style={{
                    left: `${lensPos.x - 72}px`,
                    top: `${lensPos.y - 72}px`,
                    backgroundImage: `url(${selectedDoc.image})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '300%', // 3x zoom zoom
                    backgroundPosition: bgPos
                  }}
                />
              )}
            </div>

            {/* Transcription text area block */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-sans font-bold text-zinc-800 uppercase tracking-widest">
                  Transcripción Paleográfica del Archivo:
                </label>
                <button 
                  onClick={() => setTranscriptDraft(selectedDoc.transcriptSpanish)}
                  className="text-[10px] font-sans font-bold text-[#561922] hover:underline flex items-center gap-1"
                >
                  <RefreshCw className="w-2.5 h-2.5" /> Restaurar por Defecto
                </button>
              </div>

              <textarea
                rows={6}
                value={transcriptDraft}
                onChange={(e) => setTranscriptDraft(e.target.value)}
                className="w-full bg-[#FFF8F7] border border-[#867273]/30 p-4 rounded-sm text-xs font-sans leading-relaxed text-zinc-800 focus:outline-none focus:border-[#561922] resize-none"
                placeholder="Escriba el fragmento o modifique la lectura para someter al paleógrafo AI..."
              />
            </div>

          </div>

          {/* RHS - Focus Selection & AI Report Panel (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Control Panel card */}
            <div className="bg-white border border-[#867273]/30 rounded-sm p-6 shadow-sm">
              <h3 className="text-xs uppercase font-bold text-[#561922] tracking-wider mb-4">Parámetros del Examen</h3>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-sans font-bold text-zinc-500 uppercase tracking-wider">Criterio de Interrogación:</label>
                  <select 
                    value={focusArea}
                    onChange={(e) => setFocusArea(e.target.value)}
                    className="w-full bg-[#FFF8F7] border border-[#867273]/35 p-3 rounded-sm text-xs font-sans font-semibold text-zinc-800 outline-none focus:border-[#561922]"
                  >
                    {FOCUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleTriggerAnalysis}
                  disabled={isAnalyzing}
                  className="w-full bg-[#561922] hover:bg-[#722f37] disabled:bg-zinc-300 text-white font-sans text-xs uppercase tracking-widest font-extrabold py-3 rounded-sm transition-all flex justify-center items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-[#fdcb9b]" />
                  {isAnalyzing ? "Compilando dictamen paleográfico..." : "Someter a Examen de Lupa AI"}
                </button>
              </div>
            </div>

            {/* Output AI Report Scroll container */}
            <div className="bg-white border border-[#867273]/30 rounded-sm p-6 shadow-md min-h-[295px] flex flex-col justify-between">
              <div>
                <h4 className="font-serif text-sm font-bold text-[#561922] pb-3 border-b border-zinc-100 flex items-center gap-2 mb-4">
                  <Feather className="w-4 h-4 text-[#7C5730]" /> Dictamen Paleográfico Compilado
                </h4>

                {isAnalyzing ? (
                  <div className="flex flex-col gap-2 items-center justify-center py-12">
                    <div className="w-8 h-8 border-2 border-[#561922] border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs font-sans font-semibold text-[#7C5730]">Don Joaquín coteja archivos coloniales de frontera...</span>
                  </div>
                ) : analysisReport ? (
                  <div className="markdown-body select-text prose prose-sm text-xs text-zinc-700 leading-relaxed font-sans overflow-y-auto max-h-[350px] pr-2 text-left bg-[#FFF8F7] border border-[#7C5730]/15 p-4 rounded-sm">
                    {/* Ensure classes don't clash, style lists and elements nicely */}
                    <ReactMarkdown 
                      components={{
                        h1: ({node, ...props}) => <h1 className="font-serif font-black text-sm text-[#50131B] mt-4 mb-2 first:mt-0" {...props} />,
                        h2: ({node, ...props}) => <h2 className="font-serif font-bold text-xs text-[#50131B] mt-4 mb-1.5" {...props} />,
                        h3: ({node, ...props}) => <h3 className="font-serif font-semibold text-[11px] text-[#7C5730] mt-3 mb-1" {...props} />,
                        p: ({node, ...props}) => <p className="font-sans mb-3 text-[11px] leading-relaxed text-zinc-800" {...props} />,
                        ul: ({node, ...props}) => <ul className="list-disc pl-4 space-y-1 mb-3 text-[11px]" {...props} />,
                        li: ({node, ...props}) => <li className="font-sans text-zinc-800" {...props} />,
                        strong: ({node, ...props}) => <strong className="font-semibold text-[#561922]" {...props} />,
                      }}
                    >
                      {analysisReport}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <div className="text-center py-16 text-zinc-400 italic text-xs font-sans">
                    Configure las opciones para que el paleógrafo del Rosario descifre y traduzca las intencionalidades de este manuscrito.
                  </div>
                )}
              </div>

              {analysisReport && (
                <div className="pt-4 border-t border-zinc-100 flex justify-end">
                  <button 
                    onClick={() => setAnalysisReport(null)}
                    className="text-[10px] font-sans font-bold uppercase tracking-wider text-zinc-400 hover:text-[#561922]"
                  >
                    Limpiar Dictamen
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
