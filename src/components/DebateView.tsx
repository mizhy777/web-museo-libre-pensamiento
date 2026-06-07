import { useState, useRef, useEffect } from 'react';
import { 
  Award, HelpCircle, AlertCircle, RefreshCw, 
  Send, Sparkles, BookOpen, Quote, CheckCircle2 
} from 'lucide-react';
import { DEBATE_TOPICS } from '../data';
import { DebateSession, Message } from '../types';

export default function DebateView() {
  const [selectedTopic, setSelectedTopic] = useState(DEBATE_TOPICS[0]);
  const [thesisText, setThesisText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [session, setSession] = useState<DebateSession | null>(null);

  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [session?.messages, isGenerating]);

  const handleStartDebate = () => {
    if (!thesisText.trim()) return;

    const initialUserMsg: Message = {
      id: 'usr-' + Date.now(),
      role: 'user',
      content: thesisText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newSession: DebateSession = {
      topicId: selectedTopic.id,
      topicTitle: selectedTopic.title,
      messages: [initialUserMsg],
      argumentsCount: 1,
      isGenerating: true,
      isActive: true
    };

    setSession(newSession);
    setThesisText('');
    triggerDebateReplica([initialUserMsg]);
  };

  const handleSendReply = (replyContent: string) => {
    if (!replyContent.trim() || !session || isGenerating) return;

    const userMsg: Message = {
      id: 'usr-' + Date.now(),
      role: 'user',
      content: replyContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...session.messages, userMsg];
    
    setSession(prev => {
      if (!prev) return null;
      return {
        ...prev,
        messages: updatedMessages,
        argumentsCount: prev.argumentsCount + 1,
        isGenerating: true
      };
    });

    triggerDebateReplica(updatedMessages);
  };

  const triggerDebateReplica = async (messagesForAI: Message[]) => {
    setIsGenerating(true);
    try {
      const userLatest = messagesForAI[messagesForAI.length - 1].content;
      // Get standard chat conversation context to help the AI model continue the thread smoothly
      const historyContext = messagesForAI.slice(0, messagesForAI.length - 1);

      const response = await fetch('/api/debate/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicId: selectedTopic.id,
          topicTitle: selectedTopic.title,
          userArgument: userLatest,
          chatHistory: historyContext
        })
      });

      const data = await response.json();

      const aiMsg: Message = {
        id: 'ai-' + Date.now(),
        role: 'assistant',
        content: data.counterArgument,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setSession(prev => {
        if (!prev) return null;
        return {
          ...prev,
          messages: [...prev.messages, aiMsg],
          isGenerating: false,
          score: {
            logic: data.logicScore || 70,
            historical: data.historicalScore || 70,
            rhetoric: data.rhetoricScore || 70,
            feedback: data.feedback || "Consolida tus premisas y cita pensadores de época.",
            fallacies: data.fallacies || []
          }
        };
      });

    } catch (err) {
      console.error(err);
      const errMsg: Message = {
        id: 'ai-err-' + Date.now(),
        role: 'assistant',
        content: "Estimado orador, una interrupción en el telégrafo de San José de Cúcuta impidió transcribir la réplica de nuestro consejero político. Por favor, intente de nuevo sumando vigor a sus palabras.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setSession(prev => {
        if (!prev) return null;
        return {
          ...prev,
          messages: [...prev.messages, errMsg],
          isGenerating: false
        };
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleResetDebate = () => {
    setSession(null);
    setThesisText('');
  };

  return (
    <section id="debate-arena" className="py-12 bg-[#FFF8F7] min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header section of Debate Console */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex gap-2 items-center bg-[#561922] text-[#fff0f0] px-4 py-1.5 rounded-sm text-xs font-bold font-sans uppercase tracking-widest shadow-sm">
            <Award className="w-4 h-4 text-[#fdcb9b]" />
            Mesa de Debate Crítico
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#561922] font-semibold leading-tight">
            Foro de Libre Pensamiento Racional
          </h2>
          <div className="w-16 h-0.5 bg-[#7C5730] mx-auto" />
          <p className="font-sans text-xs text-[#534343] leading-relaxed max-w-2xl mx-auto">
            Mídase intelectualmente contra los más célebres pensadores, diputados y clérigos emancipados de la Gran Colombia de 1821. El Coordinador de Debate AI evaluará sus falacias lógicas, el rigor erudito y su retórica.
          </p>
        </div>

        {!session ? (
          /* STEP 1: CONFIGURE DEBATE TOPIC & INITIAL STATE */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
            
            {/* LHS: Topic selection rail */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xs uppercase font-bold text-[#7C5730] tracking-wider mb-2">1. Seleccione un Cuestionamiento Histórico</h3>
              <div className="space-y-3">
                {DEBATE_TOPICS.map((topic) => {
                  const isSelected = selectedTopic.id === topic.id;
                  return (
                    <div
                      key={topic.id}
                      onClick={() => {
                        setSelectedTopic(topic);
                        setThesisText('');
                      }}
                      className={`p-5 rounded-sm border cursor-pointer transition-all duration-300 ${
                        isSelected 
                          ? 'bg-[#561922] text-white border-[#561922] shadow-md scale-[1.01]' 
                          : 'bg-white border-[#867273]/25 hover:border-[#561922]/40 text-[#211a1a] shadow-sm'
                      }`}
                    >
                      <h4 className="font-serif text-base font-bold mb-2">{topic.title}</h4>
                      <p className={`font-sans text-xs leading-relaxed line-clamp-3 ${isSelected ? 'text-[#eedfdf]' : 'text-zinc-500'}`}>
                        {topic.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Decorative note block */}
              <div className="bg-[#f9eaea] border-l-4 border-[#7C5730] p-4 text-xs font-sans text-zinc-700 leading-relaxed rounded-r-sm">
                <span className="font-serif italic text-sm text-[#561922] font-semibold block mb-1">Criterio Fundamental</span>
                "Atrévete a discernir por ti mismo. La Constitución de Villa del Rosario consagra que el pensamiento jamás prospera refugiándose tras dogmas, sino puliéndose en el crisol de la refutación pública."
              </div>
            </div>

            {/* RHS: Core starter input */}
            <div className="lg:col-span-7 bg-white border border-[#867273]/35 rounded-sm p-6 sm:p-8 shadow-sm">
              <h3 className="text-xs uppercase font-bold text-[#561922] tracking-wider mb-3">2. Inicie su Tesis Racional</h3>
              
              <div className="bg-[#FFF8F7] border border-[#7C5730]/15 p-5 rounded-sm mb-6 relative">
                <Quote className="absolute top-2 right-2 w-8 h-8 text-[#561922]/10 rotate-180" />
                <span className="text-[10px] uppercase font-sans font-bold text-[#7C5730] block mb-2">Tema en Debate</span>
                <h4 className="font-serif text-lg font-bold text-[#561922] tracking-tight mb-2">
                  {selectedTopic.title}
                </h4>
                <p className="font-sans text-xs text-zinc-600 italic leading-relaxed">
                  {selectedTopic.quote}
                </p>
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-sans font-bold text-zinc-700 uppercase tracking-wider">
                  Sugerencia de Entrada para comenzar:
                </label>
                <div 
                  onClick={() => setThesisText(selectedTopic.starterPrompt)}
                  className="bg-zinc-50 border border-zinc-200 hover:border-[#7C5730]/40 p-3 rounded-sm text-xs italic font-sans text-[#7C5730] cursor-pointer transition-colors"
                >
                  {selectedTopic.starterPrompt}
                </div>

                <div className="space-y-2 pt-2">
                  <label htmlFor="thesis" className="block text-xs font-sans font-extrabold text-zinc-800 uppercase tracking-widest">
                    VUESTRA TESIS INICIAL (ESP):
                  </label>
                  <textarea 
                    id="thesis"
                    rows={6}
                    value={thesisText}
                    onChange={(e) => setThesisText(e.target.value)}
                    placeholder="Escriba un argumento riguroso, declarando si está a favor o en contra de la proposición ilustrada, fundamentando con lógica sus premisas..."
                    className="w-full bg-[#FFF8F7] border border-[#867273]/40 focus:border-[#561922] focus:ring-1 focus:ring-[#561922] p-4 rounded-sm text-sm font-sans text-zinc-800 leading-relaxed resize-none outline-none"
                  />
                  <p className="text-[10px] font-sans text-zinc-400 text-right">
                    {thesisText.length} caracteres redactados.
                  </p>
                </div>

                <button
                  onClick={handleStartDebate}
                  disabled={!thesisText.trim() || isGenerating}
                  className="w-full bg-[#561922] hover:bg-[#722f37] disabled:bg-zinc-300 text-white font-sans text-xs uppercase tracking-widest font-extrabold py-4 rounded-sm transition-all duration-300 flex justify-center items-center gap-2 cursor-pointer shadow"
                >
                  <Sparkles className="w-4 h-4 text-[#fdcb9b]" /> Entrar a la Tribuna del Debate
                </button>
              </div>
            </div>

          </div>
        ) : (
          /* STEP 2: ACTIVE DEBATE CHAT & DASHBOARD EVALUATIONS */
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LHS: Chat History & Input Terminal (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="bg-white border border-[#867273]/30 rounded-sm shadow-md flex flex-col h-[600px]">
                
                {/* Console header bar */}
                <div className="border-b border-[#867273]/20 bg-[#f9eaea] px-6 py-4 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                    <div>
                      <h4 className="font-serif text-sm font-bold text-[#561922]">{session.topicTitle}</h4>
                      <p className="text-[9px] uppercase tracking-wider font-sans font-bold text-[#7C5730]">Mesa del Rosario • Turnos jugados: {session.argumentsCount}</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={handleResetDebate}
                    className="flex items-center gap-1.5 border border-[#561922]/20 text-[#561922] hover:bg-[#561922] hover:text-white px-3 py-1.5 text-[10px] font-sans font-bold uppercase tracking-wider transition-colors rounded-sm"
                  >
                    <RefreshCw className="w-3 h-3" /> Reiniciar Debate
                  </button>
                </div>

                {/* Messages feed */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#FFF8F7] custom-scrollbar">
                  
                  {session.messages.map((msg) => {
                    const isUser = msg.role === 'user';
                    return (
                      <div 
                        key={msg.id}
                        className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-full`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-zinc-500">
                            {isUser ? 'Vos (Orador ilustrado)' : 'Réplica de Época'}
                          </span>
                          <span className="text-[9px] text-zinc-400 font-mono">{msg.timestamp}</span>
                        </div>

                        <div className={`p-4 sm:p-5 rounded-sm select-text text-sm leading-relaxed max-w-[85%] border shadow-sm ${
                          isUser 
                            ? 'bg-[#561922] text-white border-[#561922]/30 font-sans' 
                            : 'bg-white text-zinc-800 border-[#7C5730]/20 font-serif font-medium italic'
                        }`}>
                          {msg.content}
                        </div>
                      </div>
                    );
                  })}

                  {isGenerating && (
                    <div className="flex items-center gap-3 bg-[#f9eaea] border border-[#561922]/10 px-4 py-3 rounded-sm max-w-md animate-pulse">
                      <div className="w-4 h-4 border-2 border-[#561922] border-t-transparent rounded-full animate-spin" />
                      <span className="text-xs font-sans font-bold italic text-[#561922]">
                        El asambleísta opositor redactando réplica...
                      </span>
                    </div>
                  )}

                  <div ref={consoleEndRef} />
                </div>

                {/* Chat writing console */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    const text = fd.get('reply') as string;
                    if (text && text.trim()) {
                      handleSendReply(text);
                      e.currentTarget.reset();
                    }
                  }}
                  className="border-t border-[#867273]/20 p-4 bg-zinc-50 flex gap-3"
                >
                  <input 
                    name="reply"
                    type="text"
                    required
                    autoComplete="off"
                    disabled={isGenerating}
                    placeholder="Sostenga su tesis ilustrada o responda a la réplica aquí con argumentos racionales..."
                    className="flex-1 bg-[#FFF8F7] border border-[#867273]/40 rounded-sm px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#561922]"
                  />
                  <button 
                    type="submit"
                    disabled={isGenerating}
                    className="bg-[#561922] hover:bg-[#722f37] text-white disabled:bg-zinc-300 font-sans uppercase font-bold text-xs tracking-widest px-6 py-3 rounded-sm transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    Réplica <Send className="w-3.5 h-3.5" />
                  </button>
                </form>

              </div>
            </div>

            {/* RHS: Live grading & analysis (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Grading Box */}
              <div className="bg-white border border-[#867273]/30 rounded-sm p-6 shadow-md text-[#211a1a]">
                <h4 className="font-serif text-lg font-bold text-[#561922] mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#7C5730]" /> Veredicto Crítico AI
                </h4>

                {session.score ? (
                  <div className="space-y-6">
                    {/* Score sliders/gauges */}
                    <div className="space-y-4">
                      
                      {/* Gauge 1: Cohesión Lógica */}
                      <div>
                        <div className="flex justify-between text-xs font-bold font-sans uppercase text-zinc-700 mb-1">
                          <span>Cohesión Lógica</span>
                          <span className="text-[#561922]">{session.score.logic}%</span>
                        </div>
                        <div className="w-full h-2 bg-[#f4e5e5] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[#561922] transition-all duration-1000" 
                            style={{ width: `${session.score.logic}%` }}
                          />
                        </div>
                      </div>

                      {/* Gauge 2: Rigor Histórico */}
                      <div>
                        <div className="flex justify-between text-xs font-bold font-sans uppercase text-zinc-700 mb-1">
                          <span>Rigor Histórico</span>
                          <span className="text-[#561922]">{session.score.historical}%</span>
                        </div>
                        <div className="w-full h-2 bg-[#f4e5e5] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-amber-700 transition-all duration-1000" 
                            style={{ width: `${session.score.historical}%` }}
                          />
                        </div>
                      </div>

                      {/* Gauge 3: Elocuencia Retórica */}
                      <div>
                        <div className="flex justify-between text-xs font-bold font-sans uppercase text-zinc-700 mb-1">
                          <span>Elocuencia Retórica</span>
                          <span className="text-[#561922]">{session.score.rhetoric}%</span>
                        </div>
                        <div className="w-full h-2 bg-[#f4e5e5] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-700 transition-all duration-1000" 
                            style={{ width: `${session.score.rhetoric}%` }}
                          />
                        </div>
                      </div>

                    </div>

                    {/* Logic Evaluation Paragraph */}
                    <div className="pt-4 border-t border-zinc-100 italic font-sans text-xs text-zinc-700 leading-relaxed select-text bg-[#FFF8F7] p-3 border border-zinc-200">
                      <strong>Dictamen Oral:</strong> "{session.score.feedback}"
                    </div>

                    {/* Identified Falacies */}
                    <div className="pt-4 border-t border-zinc-100">
                      <span className="text-[10px] font-sans font-bold text-[#7C5730] uppercase tracking-wider block mb-2">Sesgos / Falacias Detectadas</span>
                      {session.score.fallacies.length > 0 ? (
                        <div className="space-y-1.5">
                          {session.score.fallacies.map((fal, fi) => (
                            <div key={fi} className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 text-[11px] px-2.5 py-1.5 rounded-sm">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                              <span className="font-semibold">{fal}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-emerald-800 text-[11px] p-2.5 rounded-sm">
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                          <span>¡Magnífico! No se han detectado falacias lógicas evidentes.</span>
                        </div>
                      )}
                    </div>

                  </div>
                ) : (
                  <div className="text-center py-12 text-zinc-400 italic text-xs font-sans">
                    Envíe su tesis para obtener el dictamen de argumentación de la Junta Cívica.
                  </div>
                )}
              </div>

              {/* Debate Rules panel */}
              <div className="bg-[#FFF8F7] border border-[#7C5730]/15 rounded-sm p-5 space-y-3">
                <h5 className="font-serif text-sm font-semibold text-[#561922]">Cámara del Orador Racional</h5>
                <ul className="text-[11px] font-sans text-zinc-600 space-y-2 leading-relaxed">
                  <li>• Procure usar premisas claras (Si A, entonces B; se da A; por ende B).</li>
                  <li>• Evite los ataques o alusiones directas al carácter opuesto (Ad hominem).</li>
                  <li>• Incorpore citas y realidades contextuales de la asamblea constituyente de Villa del Rosario de 1821 para elevar el puntaje de rigor.</li>
                </ul>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
