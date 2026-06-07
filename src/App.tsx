import { useState } from 'react';
import Header from './components/Header';
import HomeView from './components/HomeView';
import DebateView from './components/DebateView';
import LabView from './components/LabView';

export function WhatsAppIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="currentColor"
    >
      <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.982L2 22l5.233-1.372a9.92 9.92 0 0 0 4.776 1.221h.005c5.505 0 9.989-4.478 9.99-9.984 0-2.668-1.037-5.176-2.922-7.062A9.924 9.924 0 0 0 12.012 2zm5.835 14.195c-.32.9-1.845 1.748-2.54 1.811-.63.058-1.282.316-4.068-.834-3.56-1.468-5.834-5.09-6.012-5.326-.177-.237-1.474-1.962-1.474-3.743 0-1.78.927-2.657 1.258-3.01.272-.29.728-.435 1.157-.435.138 0 .265.007.373.012.316.015.525.036.753.486.29.574.99 2.418 1.077 2.597.088.18.147.388.029.623-.118.237-.177.38-.354.587-.177.206-.37.427-.53.573-.177.16-.36.336-.156.685.205.35.912 1.503 1.956 2.43 1.347 1.198 2.484 1.57 2.83 1.717.348.148.547.123.75-.11.204-.234.87-1.014 1.102-1.36.233-.348.465-.29.782-.174.32.115 2.02.952 2.368 1.127.347.174.58.26.666.41.087.148.087.863-.233 1.764z"/>
    </svg>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'debate' | 'lab'>('home');

  const handleOpenWhatsApp = () => {
    window.open("https://wa.me/573144719090", "_blank", "noopener,noreferrer");
  };

  const handleOpenWhatsAppWithPrompt = (prompt: string) => {
    const url = `https://wa.me/573144719090?text=${encodeURIComponent(prompt)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="museo-app-root" className="min-h-screen bg-[#FFF8F7] flex flex-col font-sans selection:bg-[#7c5730]/20 selection:text-[#561922]">
      
      {/* Upper Navigation bar */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenAssistant={handleOpenWhatsApp} 
      />

      {/* Main content display area */}
      <main className="flex-1 w-full">
        {activeTab === 'home' && (
          <HomeView 
            setActiveTab={setActiveTab} 
            onOpenAssistantWithPrompt={handleOpenWhatsAppWithPrompt} 
          />
        )}

        {activeTab === 'debate' && (
          <DebateView />
        )}

        {activeTab === 'lab' && (
          <LabView />
        )}
      </main>

      {/* Floating Chat Button (WhatsApp) */}
      <a
        href="https://wa.me/573144719090"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white hover:bg-[#20ba5a] p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center border border-white/20 cursor-pointer group hover:shadow-[0_0_20px_rgba(37,211,102,0.6)]"
        title="Preguntar por WhatsApp"
      >
        <WhatsAppIcon className="w-6 h-6 shrink-0" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-sans text-xs uppercase tracking-widest font-bold text-white whitespace-nowrap group-hover:ml-3">
          WhatsApp Museo
        </span>
      </a>

    </div>
  );
}
