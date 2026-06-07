import { useState } from 'react';
import { 
  ArrowRight, Compass, Calendar, ArrowUpRight, 
  Search, ShieldAlert, Sparkles, X, Eye, 
  HelpCircle, Landmark, Award
} from 'lucide-react';
import { TREASURES, CULTURAL_SERVICES, HISTORICAL_DOCUMENTS } from '../data';
import { TreasureItem, CulturalEvent } from '../types';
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

// Import event images
import expHermandad from '../assets/images/experiencia_hermandad_1780680469416.png';
import expDanzas from '../assets/images/experiencia_danzas_1780680484344.png';
import expTaller from '../assets/images/experiencia_taller_1780680494698.png';
import expPresentacion from '../assets/images/experiencia_presentacion_infantil_1780680506658.png';

export interface ExperienceItem {
  id: string;
  title: string;
  category: string;
  date: string;
  location: string;
  description: string;
  image: string;
  prompt: string;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    title: 'Abrazo Binacional de Bienvenida',
    category: 'Integración Comunitaria',
    date: 'Mayo 2026',
    location: 'Frontera de Villa del Rosario',
    description: 'Encuentro cultural y cívico de hermandad en nuestra frontera colombo-venezolana, simbolizado bajo la consagración del lema "Colombia y Venezuela: Una sola familia". Promovemos el amparo, el mutuo socorro y los lazos indisolubles que nos definieron antes y después de 1821.',
    image: expHermandad,
    prompt: 'Buenos días, ¿podría contarme detalles sobre la hermosa iniciativa del Abrazo Binacional de Bienvenida que realizan en Villa del Rosario y cómo promueven la integración comunitaria?'
  },
  {
    id: 'exp-2',
    title: 'Danzas Folclóricas y Orgullo de la Pollera',
    category: 'Patrimonio Viviente',
    date: 'Abril 2026',
    location: 'Murales Históricos de la Villa',
    description: 'Nuestra corporación artística local danzando con polleras tradicionales frente al sublime mural urbano de "La Capital de la República de Colombia 1821". Una viva representación que revive el vigor y la rítmica de los fundadores.',
    image: expDanzas,
    prompt: 'Saber más sobre las danzas folclóricas de Villa del Rosario y cómo estas corporaciones artísticas, con sus polleras bordadas, preservan el orgullo histórico regional.'
  },
  {
    id: 'exp-3',
    title: 'Taller de Costura y Tejido de la Memoria',
    category: 'Oficios y Saberes',
    date: 'Marzo 2026',
    location: 'Gabinete Comunitario del Museo',
    description: 'Espacio experimental de co-creación y tejido social donde mujeres de frontera se congregan a remendar memorias ancestrales y elaborar tapices que relatan crónicas de paz y reconciliación.',
    image: expTaller,
    prompt: 'Estimado equipo del Museo, hábleme de los talleres de costura que se hacen en el Museo. ¿De qué manera la aguja y el hilo tejen historias de resiliencia en la frontera?'
  },
  {
    id: 'exp-4',
    title: 'Semillero Infantil "Polleras del Viento"',
    category: 'Danza de Relevo',
    date: 'Febrero 2026',
    location: 'Plazoleta del Museo Libre Pensamiento',
    description: 'Coreografía protagonizada por niñas y niños de Villa del Rosario que visten las tradicionales polleras en tonos naranja y verde. Un grandioso evento en el que vecinos y visitantes estrecharon vínculos culturales.',
    image: expPresentacion,
    prompt: 'Hola, me encantaría conocer los semilleros folclóricos infantiles del Museo. ¿Cómo participan los niños en la preservación del baile representativo?'
  }
];

interface HomeViewProps {
  setActiveTab: (tab: 'home' | 'debate' | 'lab') => void;
  onOpenAssistantWithPrompt: (prompt: string) => void;
}

export default function HomeView({ setActiveTab, onOpenAssistantWithPrompt }: HomeViewProps) {
  const [selectedTreasure, setSelectedTreasure] = useState<TreasureItem | null>(null);
  const [analyzingTreasureId, setAnalyzingTreasureId] = useState<string | null>(null);
  const [scholarlyComments, setScholarlyComments] = useState<Record<string, string>>({});
  
  const [selectedService, setSelectedService] = useState<CulturalEvent | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);
  const [activeTimelineStep, setActiveTimelineStep] = useState<number>(1);

  // Calls server backend dynamically to analyze an archaeological piece!
  const handleAnalyzeTreasure = async (treasure: TreasureItem) => {
    if (scholarlyComments[treasure.id]) return; // Already analyzed!

    setAnalyzingTreasureId(treasure.id);
    try {
      const response = await fetch('/api/lab/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentTitle: treasure.title,
          transcriptText: `${treasure.shortDesc} Provenancia: ${treasure.provenance}. ${treasure.description}`,
          focusArea: "Simbolismo de libre pensamiento científico del Siglo de las Luces"
        })
      });

      const data = await response.json();
      if (data.analysisMarkdown) {
        setScholarlyComments(prev => ({
          ...prev,
          [treasure.id]: data.analysisMarkdown
        }));
      } else {
        setScholarlyComments(prev => ({
          ...prev,
          [treasure.id]: "La transcripción académica falló. Se sugiere acercar de nuevo la pieza a la luz del candelabro."
        }));
      }
    } catch (err) {
      console.error(err);
      setScholarlyComments(prev => ({
        ...prev,
        [treasure.id]: "Error paleográfico: El conservador está ausente reparando los manuscritos en Cúcuta."
      }));
    } finally {
      setAnalyzingTreasureId(null);
    }
  };

  const timelineEvents = [
    {
      year: '1750',
      title: 'Fundación e Ilustración Temprana',
      desc: 'Surgimiento de Villa del Rosario como cruce de correos reales y asimilación de gacetas científicas clandestinas por parte de intelectuales criollos de Pamplona.',
      prompt: 'Cuéntame una historia clandestina sobre los manuscritos que se leían refugiadamente en Villa del Rosario hacia el año de 1750.'
    },
    {
      year: '1821',
      title: 'El Congreso Constituyente en el Templo',
      desc: 'Reunión magna de diputados americanos republicanos donde redactores ilustrados promulgaron las leyes fundamentales de la Gran Colombia, la igualdad jurídica y la abolición del monopolio escolástico.',
      prompt: 'Háblame de los discursos más encendidos sobre la libertad de imprenta que se dieron en las asambleas del Templo de Villa del Rosario en 1821.'
    },
    {
      year: 'Presente',
      title: 'Custodia Intelectual Regional',
      desc: 'Consagración de la herencia del pensamiento crítico regional mediante un espacio comprometido con la resistencia argumentada frente a totalitarismos y de hermandad pacífica de pueblos.',
      prompt: '¿Cómo inspira la Constitución de Villa del Rosario el pensamiento crítico ciudadano hoy en día en el siglo XXI?'
    }
  ];

  return (
    <div className="bg-[#FFF8F7] text-[#211a1a]">
      
      {/* SECTION 1: HERO */}
      <section className="relative h-[85vh] flex items-center overflow-hidden border-b border-[#867273]/20">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Interior del Museo" 
            className="w-full h-full object-cover brightness-[0.40] contrast-[1.05]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLM3fCfICf7eaeOoUl75SCGWczBWSn8fGWHAsOQrVqxyC40AUyZaFogLGB7A1qS7pqKgHLkjg7dmY6Ivlc9y5yT6YxfV_KytKZcjciYkcy3tg9XzDGdYFnzVC7ZZ7Bu1JLG8oE66zQn843Tu93EYJ8T-ZN-x8y6mOfrUH02-lev72QrLuGigfT7rvv4CXPAfeHKUJKpyOBfcS3hCdfY8uL3b3lpHsioCG8FbqB9IMir0RSx-g3VsVLCSLA7gTBwz2Jolbi72d7CeI" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#211a1a]/85 via-transparent to-[#211a1a]/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#7C5730]/90 text-[#ffdcbd] px-3.5 py-1.5 rounded-sm text-xs uppercase tracking-widest font-semibold shadow-sm">
              <Landmark className="w-3.5 h-3.5" />
              Villa del Rosario • Norte de Santander
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight drop-shadow-md">
              Rescatando el <br />
              <span className="text-[#fdcb9b] italic font-medium">Pensamiento Crítico</span>
            </h1>
            
            <p className="font-sans text-base sm:text-lg md:text-xl text-[#eedfdf] max-w-xl leading-relaxed">
              Patrimonio Cultural de Villa del Rosario. Un espacio arqueológico y pedagógico consagrado a la preservación de la memoria democrática de América y el fomento del libre debate racional.
            </p>
            
            <div className="pt-4 flex flex-wrap gap-4">
              <button 
                onClick={() => setActiveTab('debate')}
                className="bg-[#561922] text-white px-8 py-4 rounded-sm font-sans text-xs uppercase tracking-widest font-bold hover:bg-[#722f37] transition-all flex items-center gap-2 group cursor-pointer shadow-md"
              >
                Ingresar al Debate <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={() => {
                  const element = document.getElementById('tesoros');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border border-[#fff0f0]/60 text-white bg-white/5 hover:bg-white/10 hover:border-white px-8 py-4 rounded-sm font-sans text-xs uppercase tracking-widest font-bold transition-all cursor-pointer"
              >
                Explorar Colección
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-75">
          <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#eedfdf]">Desplazar hacia abajo</span>
          <div className="w-6 h-10 border-2 border-white/35 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-1.5 bg-[#fdcb9b] rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* SECTION 2: QUIENES SOMOS */}
      <section id="nosotros" className="py-24 relative overflow-hidden bg-gradient-to-br from-[#FFF8F7] to-[#fff0f0]/40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            {/* Visual borders matching classic design */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#7C5730]/30" />
            
            <div className="relative overflow-hidden shadow-2xl bg-white p-3 border border-[#867273]/25">
              <img 
                alt="Documento Histórico" 
                className="w-full h-[320px] sm:h-[420px] object-cover filter sepia-[0.10] hover:scale-[1.02] duration-500 transition-all cursor-crosshair" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-_rwyJ8C8rDGkENb-ydUB6vT4PqPQqxTQ4yf-iic3mM9xigmEq_cTaY1U-7s6jJUe6eDD77r-sR15Mdo5JqdSRzSWGpol0my6UfQkzKf6l_3ck-qVA3O_zHbIgUedFvLPp4W8yLH8tXevAlkHu7-VSxDuRSV8Czj3TvY1XGqFw8qP_PIcqBBFCNQJJxF8VBSo_uwwZydR0M_bu757WKxIZl3tEjl9Bw15PKYJ2n3kZg9Ror4CTEsF83_Yucsb4R08_QCS15-bb-4" 
              />
              <div className="mt-3 text-center text-xs font-serif italic text-[#7C5730]">
                Manuscrito de 1821 preservado en las bóvedas del Gabinete Arqueológico del Rosario.
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#7C5730]/30" />
          </div>

          <div className="space-y-6">
            <p className="text-xs font-sans font-bold text-[#7C5730] uppercase tracking-[0.25em]">Herederos de las Luces</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#561922] font-semibold leading-tight">
              ¿Quiénes Somos?
            </h2>
            <div className="w-16 h-1 bg-[#7C5730]" />
            
            <p className="font-sans text-[#534343] text-base leading-relaxed">
              El <strong>Museo Libre Pensamiento</strong> es una institución de vanguardia intelectual asilada en el corazón histórico de Villa del Rosario. Comprometida férreamente con la salvaguarda de la herencia constitucional y libertadora de nuestra región de frontera colombo-venezolana. 
            </p>
            <p className="font-sans text-[#534343] text-base leading-relaxed">
              Custodiamos manuscritos originales, correspondencias cruzadas, grabados y artefactos científicos y masónicos que relatan la asombrosa metamorfosis del espíritu sudamericano en su tránsito emancipatorio, promoviendo la educación rigurosa de las gacetas libres de censura eclesiástica o castrense.
            </p>
            
            <div className="pt-4">
              <button 
                onClick={() => onOpenAssistantWithPrompt("¿Cuál es la misión principal del Museo Libre Pensamiento y qué secretos de 1821 resguarda?")}
                className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-[#561922] font-extrabold hover:text-[#7C5730] transition-colors group cursor-pointer"
              >
                Conoce la Crónica Histórica Completa 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: SERVICIOS Y EXPERIENCIAS */}
      <section id="servicios" className="py-24 bg-[#f9eaea] border-y border-[#867273]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#561922] font-semibold">
              Servicios y Experiencias
            </h2>
            <div className="w-24 h-0.5 bg-[#7C5730] mx-auto" />
            <p className="font-sans text-sm text-[#534343]">
              Salas curadas y foros intelectuales diseñados para transformar el conocimiento de archivo en una herramienta activa de libre discernimiento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CULTURAL_SERVICES.map((srv) => (
              <div 
                key={srv.id}
                onClick={() => setSelectedService(srv)}
                className="group bg-[#FFF8F7] border border-[#867273]/20 hover:border-[#561922]/50 rounded-sm overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md cursor-pointer transition-all duration-300"
              >
                <div>
                  <div className="h-64 overflow-hidden relative">
                    <img 
                      alt={srv.title} 
                      className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-transform filter brightness-95" 
                      src={srv.image} 
                    />
                    <div className="absolute top-4 left-4 bg-[#561922] text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-sm shadow-sm">
                      {srv.subtitle}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-[#561922] font-semibold mb-3 group-hover:text-[#7C5730] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="font-sans text-xs text-[#534343] leading-relaxed line-clamp-3">
                      {srv.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#7C5730]">
                  <span>Saber más del servicio</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: TESOROS DEL MUSEO (BENTO GRID) */}
      <section id="tesoros" className="py-24 bg-[#f4e5e5]/40 relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div className="space-y-2">
              <p className="text-xs font-sans font-bold text-[#7C5730] uppercase tracking-[0.25em]">Gabinete de Curaduría</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#561922] font-semibold">
                Tesoros del Museo
              </h2>
              <div className="w-16 h-1 bg-[#561922]" />
            </div>
            
            <button 
              onClick={() => setActiveTab('lab')}
              className="border border-[#7C5730]/60 text-[#7C5730] hover:bg-[#7C5730] hover:text-white px-6 py-2.5 rounded-sm font-sans text-xs uppercase tracking-widest font-extrabold transition-all duration-300"
            >
              Ir al Gabinete de Análisis Paleográfico
            </button>
          </div>

          <p className="text-xs font-sans text-[#534343] max-w-3xl mb-8 leading-relaxed">
            Haga clic en cualquiera de los artefactos para desvelar sus dimensiones físicas y solicitar al conservador AI un dictamen científico y paleográfico de sus implicaciones intelectuales.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-none md:grid-rows-2 gap-6 h-auto md:h-[650px]">
            
            {/* Bento Block 1: Large Left */}
            <div 
              onClick={() => setSelectedTreasure(TREASURES[0])}
              className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-sm border border-[#867273]/30 bg-white shadow-sm cursor-pointer"
            >
              <img 
                alt="Instrumento de Precisión" 
                className="w-full h-full min-h-[300px] object-cover group-hover:scale-[1.03] transition-transform duration-700 brightness-95" 
                src={TREASURES[0].image} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211a1a]/95 via-[#211a1a]/35 to-transparent flex flex-col justify-end p-6 text-white" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
                <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#fdcb9b] block mb-1">
                  {TREASURES[0].century} • {TREASURES[0].category}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold group-hover:text-[#fdcb9b] transition-colors">
                  {TREASURES[0].title}
                </h3>
                <p className="font-sans text-xs text-[#eedfdf] mt-2 line-clamp-2 max-w-md">
                  {TREASURES[0].shortDesc}
                </p>
              </div>
            </div>

            {/* Bento Block 2: Middle top */}
            <div 
              onClick={() => setSelectedTreasure(TREASURES[1])}
              className="md:col-span-1 md:row-span-1 group relative overflow-hidden rounded-sm border border-[#867273]/30 bg-white shadow-sm cursor-pointer"
            >
              <img 
                alt="Colección Enciclopedista" 
                className="w-full h-full min-h-[180px] object-cover group-hover:scale-[1.03] transition-transform duration-700 brightness-95" 
                src={TREASURES[1].image} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211a1a]/95 via-[#211a1a]/30 to-transparent flex flex-col justify-end p-4 text-white" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white z-10">
                <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#fdcb9b] block">
                  {TREASURES[1].century}
                </span>
                <h3 className="font-serif text-base font-bold leading-tight group-hover:text-[#fdcb9b] transition-colors mt-0.5">
                  {TREASURES[1].title}
                </h3>
              </div>
            </div>

            {/* Bento Block 3: Middle bottom / Clock */}
            <div 
              onClick={() => setSelectedTreasure(TREASURES[2])}
              className="md:col-span-1 md:row-span-1 group relative overflow-hidden rounded-sm border border-[#867273]/30 bg-white shadow-sm cursor-pointer"
            >
              <img 
                alt="Reloj de Bolsillo" 
                className="w-full h-full min-h-[180px] object-cover group-hover:scale-[1.03] transition-transform duration-700 brightness-95" 
                src={TREASURES[2].image} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211a1a]/95 via-[#211a1a]/30 to-transparent flex flex-col justify-end p-4 text-white" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white z-10">
                <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#fdcb9b] block">
                  {TREASURES[2].century}
                </span>
                <h3 className="font-serif text-base font-bold leading-tight group-hover:text-[#fdcb9b] transition-colors mt-0.5">
                  {TREASURES[2].title}
                </h3>
              </div>
            </div>

            {/* Bento Block 4: Large right/wide */}
            <div 
              onClick={() => setSelectedTreasure(TREASURES[3])}
              className="md:col-span-2 md:row-span-1 group relative overflow-hidden rounded-sm border border-[#867273]/30 bg-white shadow-sm cursor-pointer"
            >
              <img 
                alt="Lámpara de Ocaña" 
                className="w-full h-full min-h-[180px] object-cover group-hover:scale-[1.03] transition-transform duration-700 brightness-95" 
                src={TREASURES[3].image} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211a1a]/95 via-[#211a1a]/25 to-transparent flex flex-col justify-end p-4 text-white" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white z-10">
                <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#fdcb9b] block">
                  {TREASURES[3].century} • Reliquia
                </span>
                <h3 className="font-serif text-lg font-bold group-hover:text-[#fdcb9b] transition-colors mt-0.5">
                  {TREASURES[3].title}
                </h3>
                <p className="font-sans text-xs text-[#eedfdf] mt-1 line-clamp-1 max-w-lg">
                  {TREASURES[3].shortDesc}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: HISTORIA REGIONAL TIMELINE */}
      <section id="cronica" className="py-24 bg-[#231E1E] text-white relative overflow-hidden">
        
        {/* Abstract glowing ambient backgrounds described in system rules */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#fdcb9b] rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#561922] rounded-full blur-[150px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-[#fdcb9b]">Raíces y Estandartes</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Descubre las Raíces del Rosario
            </h2>
            <div className="w-16 h-0.5 bg-[#fdcb9b] mx-auto" />
            <p className="font-sans text-xs text-[#eedfdf]">
              Estudie los momentos que marcaron el surgimiento de las nociones básicas sobre derechos fundamentales y leyes patrias en la frontera.
            </p>
          </div>

          <div className="max-w-4xl mx-auto overflow-hidden rounded-sm border border-[#867273]/30 shadow-2xl mb-12 bg-zinc-900/40 backdrop-blur">
            <img 
              alt="Herramientas históricas de labranza y simientes" 
              className="w-full h-80 object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJc9I9OLHafnRxyE7sPNZXdid64W-N9hri_D0Yg32t6f-8K3ald5p6G9PIHsNVbuXDxEnSxUT4kknXg8xy1gTTvJNduEWlosv7pRngynQa32aHa2FDSwxVJlvzs3_z0OLtIxX6Ncf-oPhySbnoPjf2NeMCwE7pvbvYIO4XCKtwgD-6careHDUmOPoyWUG0W_vc12IoEfPb7fOTc9GbphyC2pquWF-pgzTPtDxCEyFLMnFsO9vXmgOoN-q5gw-cu5zBMfee2VCKSWk" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12 bg-white/5 border border-white/10 p-4 sm:p-8 rounded-sm">
            {timelineEvents.map((evt, idx) => {
              const stepNumber = idx + 1;
              const isSelected = activeTimelineStep === stepNumber;
              return (
                <div 
                  key={evt.year}
                  onClick={() => setActiveTimelineStep(stepNumber)}
                  className={`p-5 rounded-sm border cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                    isSelected 
                      ? 'bg-[#561922] border-[#fdcb9b]/70 shadow-lg text-white scale-[1.02]' 
                      : 'bg-black/20 border-white/10 hover:border-white/30 text-white/80'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className={`font-serif text-3xl font-bold ${isSelected ? 'text-[#fdcb9b]' : 'text-zinc-400'}`}>
                        {evt.year}
                      </span>
                      <span className="text-[10px] font-sans font-extrabold bg-white/10 px-2 py-0.5 rounded uppercase">
                        Hito {stepNumber}
                      </span>
                    </div>
                    <h4 className="font-serif text-sm font-semibold mb-2">{evt.title}</h4>
                    <p className="font-sans text-[11px] leading-relaxed opacity-90 line-clamp-4">
                      {evt.desc}
                    </p>
                  </div>

                  {isSelected && (
                    <div className="pt-6 mt-5 border-t border-white/20">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenAssistantWithPrompt(evt.prompt);
                        }}
                        className="w-full flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white py-2 rounded-sm text-[10px] uppercase tracking-widest font-bold font-sans transition-all"
                      >
                        <WhatsAppIcon className="w-3 h-3 text-white" /> Preguntar por WhatsApp
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 6: NUESTRAS EXPERIENCIAS Y EVENTOS COMUNITARIOS */}
      <section id="experiencias" className="py-24 bg-[#FAF3F0] border-y border-[#867273]/20 relative overflow-hidden">
        {/* Subtle decorative plant or border layout detail */}
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#fdcb9b]/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase font-sans font-bold tracking-[0.25em] text-[#7C5730]">Tejido Social e Integración</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#561922] font-semibold leading-tight">
              Experiencias y Eventos Comunitarios
            </h2>
            <div className="w-24 h-0.5 bg-[#561922] mx-auto" />
            <p className="font-sans text-sm text-[#534343] leading-relaxed">
              El Museo Libre Pensamiento es un centro vivo de encuentro. Compartimos los lazos folclóricos, talleres de saberes y encuentros binacionales que configuran el alma vibrante de Villa del Rosario.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {EXPERIENCES.map((exp) => (
              <div 
                key={exp.id}
                onClick={() => setSelectedExperience(exp)}
                className="group bg-[#FFF8F7] border border-[#867273]/20 hover:border-[#561922]/40 rounded-sm overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md cursor-pointer transition-all duration-300"
              >
                <div>
                  <div className="h-52 overflow-hidden relative bg-zinc-100">
                    <img 
                      alt={exp.title} 
                      className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-transform" 
                      src={exp.image} 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-[#561922] text-white text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-sm shadow-sm">
                      {exp.category}
                    </div>
                  </div>
                  
                  <div className="p-5 space-y-3">
                    <div className="flex justify-between text-[10px] text-[#7C5730] font-sans font-semibold">
                      <span>{exp.date}</span>
                      <span>{exp.location}</span>
                    </div>
                    <h3 className="font-serif text-lg text-[#561922] font-semibold leading-tight group-hover:text-[#7C5730] transition-colors line-clamp-1">
                      {exp.title}
                    </h3>
                    <p className="font-sans text-[11px] text-[#534343] leading-relaxed line-clamp-3">
                      {exp.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-[#867273]/10 text-[10px] font-bold uppercase tracking-wider text-[#7C5730] group-hover:text-[#561922]">
                  <span>Ver experiencia</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-[#f4e5e5] border-t border-[#867273]/30">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12 text-[#211a1a]">
          
          <div className="space-y-6">
            <Logo size="md" />
            
            <p className="font-sans text-xs text-[#534343] leading-relaxed max-w-xs">
              Portal interactivo y centro experimental de discernimiento histórico, cívico e intelectual de la Constitución originaria colombiana de 1821.
            </p>
          </div>

          <div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#561922] mb-6">Secciones</h4>
            <ul className="space-y-3 font-sans text-xs text-[#534343]">
              <li><button onClick={() => { setActiveTab('home'); }} className="hover:text-[#561922] transition-colors">Galerías del Museo</button></li>
              <li><button onClick={() => { setActiveTab('debate'); }} className="hover:text-[#561922] transition-colors">Consola Literaria de Debate</button></li>
              <li><button onClick={() => { setActiveTab('lab'); }} className="hover:text-[#561922] transition-colors">Gabinete Paleográfico</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#561922] mb-6">Participar</h4>
            <ul className="space-y-3 font-sans text-xs text-[#534343]">
              <li><span className="block opacity-75">Programa de Voluntariado Joven</span></li>
              <li><span className="block opacity-75">Donaciones del Gabinete de Leyes</span></li>
              <li><span className="block opacity-75">Investigaciones en Frontera</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#561922] mb-6">Ubicación</h4>
            <p className="font-sans text-xs text-[#534343] leading-relaxed mb-4">
              📍 Calle Histórica 12-34,<br />
              Villa del Rosario, Norte de Santander,<br />
              Colombia.
            </p>
            <p className="font-sans text-[11px] font-semibold text-[#7C5730] uppercase tracking-wider flex items-center gap-1.5">
              ⏱ Martes - Domingo: 09:00 AM - 06:00 PM
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 py-6 border-t border-[#867273]/20 text-center font-sans text-[11px] text-[#534343]">
          &copy; 2026 Museo Libre Pensamiento - Villa del Rosario. Todos los Derechos Reservados.
        </div>
      </footer>

      {/* TREASURE DETAIL DIALOG / BOX */}
      {selectedTreasure && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#FFF8F7] w-full max-w-3xl rounded-sm border border-[#561922]/40 overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[600px] animate-scale-up">
            
            <div className="md:w-1/2 relative bg-zinc-950 flex items-center justify-center">
              <img 
                alt={selectedTreasure.title} 
                className="w-full h-full object-cover max-h-[250px] md:max-h-full" 
                src={selectedTreasure.image} 
              />
              <button 
                onClick={() => setSelectedTreasure(null)}
                className="absolute top-3 left-3 bg-black/50 text-white hover:bg-black p-1.5 rounded-full md:hidden"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between text-[#211a1a]">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-sans font-bold text-[#7C5730] uppercase tracking-widest">
                    {selectedTreasure.category} • {selectedTreasure.century}
                  </span>
                  <button 
                    onClick={() => setSelectedTreasure(null)}
                    className="p-1 text-zinc-400 hover:text-[#561922] transition-colors hidden md:block"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="font-serif text-2xl text-[#561922] font-semibold mb-3">
                  {selectedTreasure.title}
                </h3>
                
                <p className="font-sans text-xs text-[#534343] leading-relaxed mb-4">
                  {selectedTreasure.description}
                </p>

                <div className="bg-[#f9eaea] border border-[#561922]/20 p-3 rounded-sm mb-4">
                  <span className="text-[9px] uppercase font-bold text-[#561922] block mb-1">Procedencia Comprobada</span>
                  <p className="font-serif italic text-xs text-[#534343]">{selectedTreasure.provenance}</p>
                </div>

                {/* AI Paleographer / Scientist Evaluation block */}
                <div className="border-t border-[#867273]/30 pt-4 mt-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-serif font-semibold text-[#561922] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#7C5730]" /> Dictamen Paleográfico AI
                    </span>
                    {!scholarlyComments[selectedTreasure.id] && (
                      <button 
                        onClick={() => handleAnalyzeTreasure(selectedTreasure)}
                        disabled={analyzingTreasureId === selectedTreasure.id}
                        className="bg-[#7C5730] hover:bg-[#561922] disabled:bg-zinc-300 text-white px-3 py-1 text-[10px] uppercase tracking-wider font-sans font-bold rounded-sm transition-colors"
                      >
                        {analyzingTreasureId === selectedTreasure.id ? "Analizando..." : "Solicitar Dictamen AI"}
                      </button>
                    )}
                  </div>

                  {analyzingTreasureId === selectedTreasure.id ? (
                    <div className="flex flex-col gap-2 py-4 items-center justify-center">
                      <div className="w-8 h-8 border-2 border-t-transparent border-[#561922] rounded-full animate-spin" />
                      <span className="text-[10px] font-sans font-semibold text-[#7C5730]">Consiguiendo luces del Templo Histórico...</span>
                    </div>
                  ) : scholarlyComments[selectedTreasure.id] ? (
                    <div className="bg-white border select-text border-[#7C5730]/20 p-3.5 rounded-sm overflow-y-auto max-h-[180px] prose prose-sm text-xs leading-relaxed font-sans text-zinc-700 whitespace-pre-line text-left">
                      {scholarlyComments[selectedTreasure.id]}
                    </div>
                  ) : (
                    <div className="text-[11px] italic font-sans text-zinc-500 text-center py-2">
                      Pulse el botón para encargar una investigación hermenéutica en vivo a través de Gemini AI.
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-[#867273]/20 flex justify-end">
                <button 
                  onClick={() => setSelectedTreasure(null)}
                  className="bg-[#561922] text-white px-5 py-2 font-sans text-xs uppercase tracking-wider font-extrabold rounded-sm hover:bg-[#722f37] transition-colors"
                >
                  Cerrar Cofre
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* SERVICE DETAIL MODAL */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#FFF8F7] w-full max-w-xl rounded-sm border border-[#7C5730]/50 overflow-hidden shadow-2xl flex flex-col p-6 animate-scale-up text-[#211a1a]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] font-sans font-bold text-[#7C5730] uppercase tracking-widest block">
                  Servicio Académico
                </span>
                <h3 className="font-serif text-2xl text-[#561922] font-semibold">
                  {selectedService.title}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedService(null)}
                className="p-1 text-zinc-400 hover:text-[#561922] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="font-sans text-sm text-[#534343] leading-relaxed mb-4">
              {selectedService.description}
            </p>

            <div className="bg-[#fff0f0] border-l-4 border-[#561922] p-4 rounded-sm mt-2 mb-6">
              <h4 className="text-xs font-sans font-extrabold text-[#561922] uppercase tracking-wider mb-1.5">Especificaciones Curadas</h4>
              <p className="font-sans text-xs leading-relaxed text-[#534343]">{selectedService.details}</p>
            </div>

            <div className="flex justify-end gap-3 font-sans text-xs uppercase tracking-wider font-bold">
              <button 
                onClick={() => {
                  setSelectedService(null);
                  onOpenAssistantWithPrompt(`Buenos días, desearía agendar un recorrido/consulta para el servicio de: "${selectedService.title}". ¿Me detalla los horarios, costes y qué me sugieren estudiar de antemano?`);
                }}
                className="bg-[#25D366] text-white px-5 py-3 rounded-sm hover:bg-[#20ba5a] transition-all flex items-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" /> Reservar por WhatsApp
              </button>
              <button 
                onClick={() => setSelectedService(null)}
                className="border border-[#7C5730]/60 text-[#7C5730] px-4 py-3 rounded-sm hover:bg-zinc-100 transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EXPERIENCE DETAIL MODAL */}
      {selectedExperience && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#FFF8F7] w-full max-w-2xl rounded-sm border border-[#561922]/40 overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[520px] animate-scale-up text-[#211a1a]">
            
            <div className="md:w-1/2 relative bg-zinc-950 flex items-center justify-center">
              <img 
                alt={selectedExperience.title} 
                className="w-full h-full object-cover max-h-[200px] md:max-h-full" 
                src={selectedExperience.image} 
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setSelectedExperience(null)}
                className="absolute top-3 left-3 bg-black/50 text-white hover:bg-black p-1.5 rounded-full md:hidden"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-sans font-bold text-[#7C5730] uppercase tracking-widest">
                    {selectedExperience.category} • {selectedExperience.date}
                  </span>
                  <button 
                    onClick={() => setSelectedExperience(null)}
                    className="p-1 text-zinc-400 hover:text-[#561922] transition-colors hidden md:block"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-[#561922] font-semibold mb-3 leading-tight">
                  {selectedExperience.title}
                </h3>
                
                <div className="text-[10px] font-sans font-bold text-[#7C5730] uppercase mb-3 flex items-center gap-1 bg-[#FAF3F0] px-2 py-1 rounded border border-[#867273]/10 w-fit">
                  📍 {selectedExperience.location}
                </div>

                <p className="font-sans text-xs text-[#534343] leading-relaxed mb-6">
                  {selectedExperience.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#867273]/20 flex flex-col gap-2.5">
                <button 
                  onClick={() => {
                    setSelectedExperience(null);
                    onOpenAssistantWithPrompt(selectedExperience.prompt);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white py-3.5 rounded-sm text-xs font-sans font-bold uppercase tracking-widest transition-colors shadow-sm animate-pulse"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" /> Preguntar por WhatsApp
                </button>
                <button 
                  onClick={() => setSelectedExperience(null)}
                  className="w-full border border-[#7C5730]/40 text-[#7C5730] hover:bg-zinc-50 py-2.5 rounded-sm text-xs font-sans font-bold uppercase tracking-wider transition-colors"
                >
                  Cerrar
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
