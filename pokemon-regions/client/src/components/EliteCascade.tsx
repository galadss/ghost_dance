import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { TrainerCascade, type TrainerCascadeRef } from "./TrainerCascade";
import { useState, useRef } from "react";
import * as React from "react";
import type { TrainerData } from "@/data/trainers";

interface SubItem {
  name: string;
  role?: string;
}

interface EliteCascadeProps {
  regionName: string;
  color: string;
  subItems: SubItem[];
  trainersData?: TrainerData[];
  isDesktop?: boolean;
  expandedTrainer?: string | null;
  onTrainerToggle?: (trainer: string | null) => void;
}

export function EliteCascade({ regionName, color, subItems, trainersData = [], isDesktop = false, expandedTrainer: externalExpandedTrainer, onTrainerToggle }: EliteCascadeProps) {
  const [internalExpandedTrainer, setInternalExpandedTrainer] = useState<string | null>(null);
  const expandedTrainer = externalExpandedTrainer !== undefined ? externalExpandedTrainer : internalExpandedTrainer;
  const setExpandedTrainer = onTrainerToggle || setInternalExpandedTrainer;
  const trainerCascadeRef = useRef<TrainerCascadeRef>(null);

  const toggleTrainer = (trainerName: string) => {
    setExpandedTrainer(expandedTrainer === trainerName ? null : trainerName);
    // Focar na barra de pesquisa ao abrir (apenas desktop)
    if (isDesktop && expandedTrainer !== trainerName) {
      setTimeout(() => {
        trainerCascadeRef.current?.focusSearch();
      }, 100);
    }
  };


  // Resetar trainer expandido quando a região mudar
  React.useEffect(() => {
    setExpandedTrainer(null);
  }, [regionName]);

  // Função para obter dados do treinador (itemCount e items)
  const getTrainerData = (trainerName: string): TrainerData | undefined => {
    return trainersData.find(t => t.name === trainerName);
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={regionName}
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.2, ease: "circOut" }}
        className="overflow-hidden"
      >
        {isDesktop ? (
          // Desktop Layout - Horizontal
          <div className="space-y-6">
            <div>
              <h3 
                className="font-orbitron text-xl font-bold uppercase tracking-wider mb-6" 
                style={{ color: color, textShadow: `0 0 10px ${color}` }}
              >
                {regionName} Elite 4
              </h3>
            </div>
            
            <div className="grid grid-cols-5 gap-4">
              {subItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.04, duration: 0.15 }}
                  className="group"
                >
                  <button
                    onClick={() => toggleTrainer(item.name)}
                    className={cn(
                      "relative overflow-hidden h-full w-full",
                      "border-2 p-6 rounded-lg",
                      "flex flex-col items-center justify-center text-center",
                      "transition-all duration-300 ease-out",
                      "bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm",
                      "hover:from-white/20 hover:to-white/10",
                      "cursor-pointer group",
                      expandedTrainer === item.name ? "ring-2 ring-offset-2" : ""
                    )}
                    style={{
                      borderColor: color,
                      boxShadow: `0 0 15px ${color}33, inset 0 0 15px ${color}22`,
                      ...(expandedTrainer === item.name && {
                        ringColor: color,
                        ringOffsetColor: 'rgba(0, 0, 0, 0.5)'
                      })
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

                    {/* Scanline */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-[200%] w-full animate-scanline pointer-events-none" />

                    {/* Content */}
                    <div className="relative z-10 space-y-3">
                      <div 
                        className="text-2xl font-orbitron font-bold uppercase tracking-wider"
                        style={{ color: color, textShadow: `0 0 8px ${color}` }}
                      >
                        {item.name}
                      </div>
                      <div className="h-[1px] w-12 mx-auto bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                      <div className="text-xs font-mono text-white/40 uppercase tracking-widest">
                        Elite {String(index + 1).padStart(2, '0')}
                      </div>
                    </div>

                    {/* Hover Glow */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, ${color}22, transparent 70%)`
                      }}
                    />
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Shared Trainer Cascade Area - Desktop */}
            {expandedTrainer && (
              <div className="w-full border-2 border-white/10 bg-black/40 backdrop-blur-sm p-6 rounded-lg">
                <TrainerCascade
                  ref={trainerCascadeRef}
                  trainerName={expandedTrainer}
                  color={color}
                  itemCount={getTrainerData(expandedTrainer)?.itemCount || 0}
                  items={getTrainerData(expandedTrainer)?.items}
                  isOpen={true}
                  isDesktop={true}
                />
              </div>
            )}

          </div>
        ) : (
          // Mobile Layout - Vertical
          <div className="space-y-6">
            <div>
              <h3 
                className="font-orbitron text-lg font-bold uppercase tracking-wider mb-6" 
                style={{ color: color, textShadow: `0 0 10px ${color}` }}
              >
                {regionName} Elite 4
              </h3>
            </div>
            
            <div className="space-y-3">
              {subItems.map((item, index) => (
                <div key={item.name}>
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.02, duration: 0.15 }}
                    className="group"
                  >
                    <button
                      onClick={() => toggleTrainer(item.name)}
                      className={cn(
                        "relative overflow-hidden w-full",
                        "border-2 p-4 rounded-lg",
                        "flex items-center justify-between",
                        "transition-all duration-300 ease-out",
                        "bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm",
                        "hover:from-white/20 hover:to-white/10",
                        "active:scale-95",
                        expandedTrainer === item.name ? "ring-2 ring-offset-2" : ""
                      )}
                      style={{
                        borderColor: color,
                        boxShadow: `0 0 10px ${color}33`,
                        ...(expandedTrainer === item.name && {
                          ringColor: color,
                          ringOffsetColor: 'rgba(0, 0, 0, 0.5)'
                        })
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

                      {/* Scanline */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-[200%] w-full animate-scanline pointer-events-none" />

                      {/* Content */}
                      <div className="relative z-10 flex-1">
                        <div 
                          className="font-orbitron font-bold uppercase tracking-wider text-base"
                          style={{ color: color, textShadow: `0 0 8px ${color}` }}
                        >
                          {item.name}
                        </div>
                      </div>

                      <div className="h-[1px] flex-1 mx-3 bg-gradient-to-r from-white/20 to-transparent" />

                      <div className="text-xs font-mono text-white/40 uppercase tracking-widest whitespace-nowrap">
                        Elite {String(index + 1).padStart(2, '0')}
                      </div>
                    </button>
                  </motion.div>

                  {/* Trainer Cascade - Mobile */}
                  {expandedTrainer === item.name && (
                    <div className="mt-3">
                      <TrainerCascade
                        trainerName={item.name}
                        color={color}
                        itemCount={getTrainerData(item.name)?.itemCount || 0}
                        items={getTrainerData(item.name)?.items}
                        isOpen={true}
                        isDesktop={false}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
