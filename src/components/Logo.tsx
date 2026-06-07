import { Sparkles } from 'lucide-react';
import logoImg from '../assets/images/museo_logo_1780680231482.png';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export default function Logo({ className = '', size = 'md', showSubtitle = true }: LogoProps) {
  // Dimensions based on size parameter
  const logoDimensions = {
    sm: { height: 'h-10 sm:h-12', labelSize: 'text-[9px]' },
    md: { height: 'h-12 sm:h-16', labelSize: 'text-[10px]' },
    lg: { height: 'h-24 sm:h-32', labelSize: 'text-xs' }
  };

  const selectedSize = logoDimensions[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Container for the logo image with hover effects */}
      <div className="relative group/logo">
        <img
          src={logoImg}
          alt="Museo Libre Pensamiento"
          referrerPolicy="no-referrer"
          className={`${selectedSize.height} w-auto object-contain transition-transform duration-300 group-hover/logo:scale-105 filter drop-shadow-sm`}
        />
        {/* Golden ambient aura on hover */}
        <div className="absolute inset-0 bg-[#fdcb9b]/10 rounded-full blur-md opacity-0 group-hover/logo:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {showSubtitle && size !== 'sm' && (
        <div className="flex flex-col justify-center leading-none border-l border-[#867273]/30 pl-3">
          <span className="font-serif text-sm font-semibold text-[#561922] uppercase tracking-wider">
            Museo Libre Pensamiento
          </span>
          <span className={`${selectedSize.labelSize} font-sans text-[#7C5730] uppercase tracking-[0.22em] mt-1 font-bold`}>
            Villa del Rosario • Colombia
          </span>
        </div>
      )}
    </div>
  );
}
