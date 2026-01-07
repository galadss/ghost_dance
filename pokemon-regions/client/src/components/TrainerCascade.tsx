import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import { Search } from "lucide-react";

interface TrainerCascadeProps {
  trainerName: string;
  color: string;
  itemCount: number;
  items?: string[];
  isOpen: boolean;
  isDesktop?: boolean;
}

export interface TrainerCascadeRef {
  focusSearch: () => void;
}

export const TrainerCascade = forwardRef<TrainerCascadeRef, TrainerCascadeProps>(
  function TrainerCascade({ trainerName, color, itemCount, items, isOpen, isDesktop = false }, ref) {
    const [searchQuery, setSearchQuery] = useState("");
    const searchInputRef = useRef<HTMLInputElement>(null);
    
    // Expor método para focar na barra de pesquisa
    useImperativeHandle(ref, () => ({
      focusSearch: () => {
        if (searchInputRef.current) {
          searchInputRef.current.focus();
          searchInputRef.current.select();
        }
      }
    }));
    
    // Usar items específicos se fornecidos, caso contrário gerar genéricos
    const TRAINER_ITEMS = items && items.length > 0 ? items : Array.from({ length: itemCount }, (_, i) => `Item ${String(i + 1).padStart(2, '0')}`);

    // Filtrar items baseado na busca
    const filteredItems = TRAINER_ITEMS.filter(item =>
      item.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Limpar busca quando trainer muda
    useEffect(() => {
      setSearchQuery("");
    }, [trainerName]);

    // Auto-focus na barra de pesquisa quando abre ou trainer muda
    useEffect(() => {
      if (isOpen) {
        // Usar setTimeout com delay maior para garantir que o DOM foi atualizado
        const timer = setTimeout(() => {
          if (searchInputRef.current) {
            searchInputRef.current.focus();
            searchInputRef.current.select();
          }
        }, 150);
        return () => clearTimeout(timer);
      }
    }, [isOpen, trainerName]);



    return (
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            key={`${trainerName}-cascade`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "circOut" }}
            className="overflow-hidden"
          >
            {isDesktop ? (
              // Desktop Layout - Horizontal
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <h4 
                    className="font-orbitron text-sm font-bold uppercase tracking-wider" 
                    style={{ color: color, textShadow: `0 0 8px ${color}` }}
                  >
                    {trainerName} - Details ({filteredItems.length}/{itemCount})
                  </h4>

                  {/* Search Bar */}
                  <div className="relative flex-1 max-w-xs">
                    <div className="relative">
                      <Search 
                        size={16} 
                        className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        style={{ color: color }}
                      />
                      <input
                        ref={searchInputRef}
                        type="text"
                        placeholder="Search Pokémon..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={cn(
                          "w-full pl-9 pr-4 py-2 rounded-lg",
                          "bg-white/5 backdrop-blur-sm border-2",
                          "text-white/90 placeholder-white/40",
                          "focus:outline-none focus:ring-0 transition-all",
                          "font-rajdhani text-sm"
                        )}
                        style={{
                          borderColor: color,
                          boxShadow: searchQuery ? `0 0 10px ${color}33` : "none"
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-6 gap-3">
                  {filteredItems.map((item, index) => (
                    <motion.button
                      key={`${trainerName}-${item}`}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: index * 0.01, duration: 0.08 }}
                      className={cn(
                        "relative overflow-hidden",
                        "border-2 p-4 rounded-lg",
                        "flex items-center justify-center text-center",
                        "transition-all duration-300 ease-out",
                        "bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm",
                        "hover:from-white/20 hover:to-white/10",
                        "cursor-pointer group"
                      )}
                      style={{
                        borderColor: color,
                        boxShadow: `0 0 10px ${color}33`
                      }}
                    >
                      {/* Background Grid Effect */}
                      <div 
                        className="absolute inset-0 opacity-5 pointer-events-none"
                        style={{
                          backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
                          backgroundSize: '15px 15px'
                        }}
                      />

                      {/* Content */}
                      <div className="relative z-10">
                        <div 
                          className="font-orbitron font-bold text-sm uppercase tracking-wider"
                          style={{ color: color, textShadow: `0 0 6px ${color}` }}
                        >
                          {item}
                        </div>
                      </div>

                      {/* Hover Glow */}
                      <div 
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle at center, ${color}22, transparent 70%)`
                        }}
                      />
                    </motion.button>
                  ))}
                </div>

                {filteredItems.length === 0 && (
                  <div className="text-center py-8">
                    <p 
                      className="font-rajdhani text-sm"
                      style={{ color: color, opacity: 0.6 }}
                    >
                      Nenhum Pokémon encontrado
                    </p>
                  </div>
                )}
              </div>
            ) : (
              // Mobile Layout - Vertical
              <div className="pt-4 space-y-2 border-l-2" style={{ borderColor: color }}>
                <div className="pl-6 space-y-3">
                  <h4 
                    className="font-orbitron text-sm font-bold uppercase tracking-wider" 
                    style={{ color: color, textShadow: `0 0 8px ${color}` }}
                  >
                    {trainerName} - Details ({filteredItems.length}/{itemCount})
                  </h4>

                  {/* Search Bar Mobile */}
                  <div className="relative">
                    <Search 
                      size={14} 
                      className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: color }}
                    />
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Search Pokémon..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={cn(
                        "w-full pl-9 pr-3 py-2 rounded-lg",
                        "bg-white/5 backdrop-blur-sm border-2",
                        "text-white/90 placeholder-white/40",
                        "focus:outline-none focus:ring-0 transition-all",
                        "font-rajdhani text-sm"
                      )}
                      style={{
                        borderColor: color,
                        boxShadow: searchQuery ? `0 0 10px ${color}33` : "none"
                      }}
                    />
                  </div>
                </div>

                {filteredItems.map((item, index) => (
                  <motion.button
                    key={`${trainerName}-${item}`}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.01, duration: 0.08 }}
                    className={cn(
                      "w-full text-left p-3 border border-white/10 bg-white/5 pl-6",
                      "hover:bg-white/10 hover:border-white/30 transition-all",
                      "flex items-center justify-between group"
                    )}
                    whileHover={{ x: 5 }}
                  >
                    <span className="font-rajdhani text-sm font-semibold text-white/90 group-hover:text-white">
                      {item}
                    </span>
                    <div className="h-[1px] flex-1 mx-3 bg-gradient-to-r from-white/20 to-transparent" />
                    <span className="font-mono text-xs text-white/50 uppercase tracking-wider">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </motion.button>
                ))}

                {filteredItems.length === 0 && (
                  <div className="text-center py-6 pl-6">
                    <p 
                      className="font-rajdhani text-sm"
                      style={{ color: color, opacity: 0.6 }}
                    >
                      Nenhum Pokémon encontrado
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
);
