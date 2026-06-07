import { BookOpen, Award, Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';
import Logo from './Logo';

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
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

interface HeaderProps {
  activeTab: 'home' | 'debate' | 'lab';
  setActiveTab: (tab: 'home' | 'debate' | 'lab') => void;
  onOpenAssistant: () => void;
}

export default function Header({ activeTab, setActiveTab, onOpenAssistant }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Inicio', icon: BookOpen },
    { id: 'debate', label: 'Consola de Debate', icon: Award },
    { id: 'lab', label: 'Gabinete Paleográfico', icon: Sparkles },
  ] as const;

  const scrollToAnchor = (id: string) => {
    setActiveTab('home');
    setMobileMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <header className="w-full sticky top-0 bg-[#FFF8F7] border-b border-[#867273]/30 z-50 shadow-sm transition-all duration-300">
      <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center h-20 gap-8">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          className="cursor-pointer group flex flex-col justify-center select-none"
        >
          <Logo size="md" />
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 px-4 py-2 font-sans text-sm font-semibold tracking-wide uppercase transition-all rounded-md border-b-2 ${
                  isSelected 
                    ? 'text-[#561922] border-[#561922] bg-[#f9eaea]' 
                    : 'text-[#534343] border-transparent hover:text-[#561922] hover:bg-[#fff0f0]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}

          <div className="h-6 w-[1px] bg-[#867273]/30 mx-4" />

          {/* Scrolling anchor pointers */}
          {activeTab === 'home' && (
            <div className="hidden xl:flex items-center space-x-4 text-xs font-semibold uppercase tracking-wider text-[#534343]">
              <button onClick={() => scrollToAnchor('nosotros')} className="hover:text-[#561922] transition-colors">Nosotros</button>
              <button onClick={() => scrollToAnchor('servicios')} className="hover:text-[#561922] transition-colors font-medium">Servicios</button>
              <button onClick={() => scrollToAnchor('tesoros')} className="hover:text-[#561922] transition-colors">Colecciones</button>
              <button onClick={() => scrollToAnchor('cronica')} className="hover:text-[#561922] transition-colors">Historia</button>
            </div>
          )}
        </div>

        {/* Call to action */}
        <div className="hidden md:flex items-center gap-6">
          <button 
            onClick={onOpenAssistant}
            className="flex items-center gap-2 bg-[#FFF8F7] text-[#25D366] border border-[#25D366]/50 hover:bg-[#25D366] hover:text-white px-5 py-2 rounded-sm font-sans text-xs uppercase tracking-widest font-semibold duration-300 transition-all shadow-sm cursor-pointer"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            WhatsApp
          </button>
          
          <button 
            onClick={() => {
              if (activeTab === 'debate') {
                scrollToAnchor('debate-arena');
              } else {
                setActiveTab('debate');
              }
            }}
            className="bg-[#561922] text-white px-5 py-2 rounded-sm font-sans text-xs uppercase tracking-widest font-semibold hover:bg-[#722f37] hover:shadow duration-300 transition-all cursor-pointer"
          >
            Mesa de Debate
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={onOpenAssistant}
            className="p-2 text-[#25D366] hover:bg-[#f9eaea] rounded-full transition-colors"
            title="Preguntar por WhatsApp"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#534343] hover:text-[#561922] rounded-md hover:bg-[#f4e5e5] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFF8F7] border-t border-[#867273]/30 px-6 py-6 space-y-4 shadow-inner animate-fade-in">
          <div className="space-y-2">
            <p className="text-[10px] font-sans font-bold text-[#7C5730] uppercase tracking-wider">Secciones de la Plataforma</p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-semibold tracking-wide uppercase transition-all ${
                    isSelected 
                      ? 'text-[#561922] bg-[#f9eaea] border-l-4 border-[#561922]' 
                      : 'text-[#534343] bg-transparent hover:bg-[#fff0f0]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#867273]/20 space-y-3">
            <p className="text-[10px] font-sans font-bold text-[#7C5730] uppercase tracking-wider">Enlaces Rápidos</p>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold uppercase tracking-wider text-[#534343]">
              <button onClick={() => scrollToAnchor('nosotros')} className="text-left py-2 hover:text-[#561922]">¿Quiénes Somos?</button>
              <button onClick={() => scrollToAnchor('servicios')} className="text-left py-2 hover:text-[#561922]">Servicios</button>
              <button onClick={() => scrollToAnchor('tesoros')} className="text-left py-2 hover:text-[#561922]">Tesoros</button>
              <button onClick={() => scrollToAnchor('cronica')} className="text-left py-2 hover:text-[#561922]">Crónica</button>
            </div>
          </div>

          <div className="pt-4 border-t border-[#867273]/20 flex flex-col gap-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAssistant();
              }}
              className="w-full flex justify-center items-center gap-2 border border-[#25D366]/50 text-[#25D366] font-semibold tracking-wider font-sans uppercase text-xs py-3 rounded-sm duration-300 hover:bg-[#25D366] hover:text-white"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp Museo
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setActiveTab('debate');
              }}
              className="w-full text-center bg-[#561922] text-white font-semibold tracking-wider font-sans uppercase text-xs py-3 rounded-sm duration-300 hover:bg-[#722f37]"
            >
              Mesa de Debate Crítico
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
