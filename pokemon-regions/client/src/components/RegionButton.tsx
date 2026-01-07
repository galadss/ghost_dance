import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface RegionButtonProps {
  name: string;
  color: string;
  isOpen: boolean;
  onClick: () => void;
  isCompact?: boolean;
}

export function RegionButton({ name, color, isOpen, onClick, isCompact = false }: RegionButtonProps) {
  if (isCompact) {
    // Mobile/Compact version
    return (
      <motion.button
        onClick={onClick}
        className={cn(
          "w-full relative overflow-hidden group",
          "h-24 md:h-32 border-2",
          "flex items-center justify-between px-8",
          "transition-all duration-300 ease-out",
          "bg-black/40 backdrop-blur-sm",
          isOpen ? "border-opacity-100 shadow-[0_0_30px_rgba(var(--glow-color),0.3)]" : "border-opacity-40 hover:border-opacity-80"
        )}
        style={{
          borderColor: color,
          "--glow-color": color
        } as React.CSSProperties}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Background Grid Effect */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
            backgroundSize: '20px 20px'
          }}
        />
        
        {/* Scanline */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-[200%] w-full animate-scanline pointer-events-none" />

        <span 
          className="font-orbitron text-3xl md:text-5xl font-bold uppercase tracking-widest z-10"
          style={{ color: color, textShadow: `0 0 10px ${color}` }}
        >
          {name}
        </span>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="z-10"
        >
          <ChevronDown className="w-8 h-8 md:w-10 md:h-10" style={{ color: color }} />
        </motion.div>
      </motion.button>
    );
  }

  // Desktop horizontal version
  return (
    <motion.button
      onClick={onClick}
      className={cn(
        "relative overflow-hidden group",
        "h-20 border-2 px-6",
        "flex items-center justify-center",
        "transition-all duration-300 ease-out",
        "bg-black/40 backdrop-blur-sm flex-1",
        isOpen 
          ? "border-opacity-100 shadow-[0_0_30px_rgba(var(--glow-color),0.3)] scale-105" 
          : "border-opacity-40 hover:border-opacity-80 hover:scale-102"
      )}
      style={{
        borderColor: color,
        "--glow-color": color
      } as React.CSSProperties}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Background Grid Effect */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}
      />
      
      {/* Scanline */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-[200%] w-full animate-scanline pointer-events-none" />

      <span 
        className="font-orbitron text-2xl font-bold uppercase tracking-widest z-10"
        style={{ color: color, textShadow: `0 0 10px ${color}` }}
      >
        {name}
      </span>
    </motion.button>
  );
}
