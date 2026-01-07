import { useState } from "react";
import { RegionButton } from "@/components/RegionButton";
import { EliteCascade } from "@/components/EliteCascade";
import { KANTO_TRAINERS, JOHTO_TRAINERS, HOENN_TRAINERS, SINNOH_TRAINERS, UNOVA_TRAINERS } from "@/data/trainers";

const REGIONS = [
  {
    id: "kanto",
    name: "Kanto",
    color: "#E63946", // Red
    elite4: [
      { name: "Lorelei" },
      { name: "Bruno" },
      { name: "Agatha" },
      { name: "Lance" },
      { name: "Green" } // Champion
    ]
  },
  {
    id: "johto",
    name: "Johto",
    color: "#FFB703", // Gold
    elite4: [
      { name: "Will" },
      { name: "Koga" },
      { name: "Bruno" },
      { name: "Karen" },
      { name: "Lance" } // Champion
    ]
  },
  {
    id: "hoenn",
    name: "Hoenn",
    color: "#06A77D", // Emerald
    elite4: [
      { name: "Sidney" },
      { name: "Phoebe" },
      { name: "Glacia" },
      { name: "Drake" },
      { name: "Wallace" } // Champion
    ]
  },
  {
    id: "sinnoh",
    name: "Sinnoh",
    color: "#B9F3FC", // Diamond
    elite4: [
      { name: "Aaron" },
      { name: "Bertha" },
      { name: "Flint" },
      { name: "Lucian" },
      { name: "Cynthia" } // Champion
    ]
  },
  {
    id: "unova",
    name: "Unova",
    color: "#FFFFFF", // White
    elite4: [
      { name: "Shauntal" },
      { name: "Grimsley" },
      { name: "Caitlin" },
      { name: "Marshal" },
      { name: "Alder" } // Champion
    ]
  }
];

export default function Home() {
  const [expandedRegion, setExpandedRegion] = useState<string | null>("kanto");
  const [expandedTrainer, setExpandedTrainer] = useState<string | null>(null);

  const toggleRegion = (id: string) => {
    setExpandedRegion(expandedRegion === id ? null : id);
    setExpandedTrainer(null); // Retrai cascata de trainer ao trocar de região
  };

  const selectedRegion = REGIONS.find(r => r.id === expandedRegion);

  return (
    <div className="min-h-screen w-full bg-black text-white overflow-x-hidden selection:bg-primary selection:text-black">
      {/* Background Ambient Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(20,20,30,0.5),rgba(0,0,0,1))]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
      </div>

      <main className="relative z-10 container py-12 md:py-20 flex flex-col items-center">
        <header className="mb-16 text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-orbitron font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            GHOST DANCE - E4 FARM GUIDE
          </h1>
          <p className="text-white/50 font-rajdhani tracking-[0.2em] uppercase text-sm md:text-base">
            Select a Region to Access Elite Data
          </p>
          <div className="h-[1px] w-24 mx-auto bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </header>

        {/* Mobile Layout - Vertical Stack */}
        <div className="w-full md:hidden max-w-2xl space-y-2">
          {REGIONS.map((region) => (
            <div key={region.id}>
              <RegionButton
                name={region.name}
                color={region.color}
                isOpen={expandedRegion === region.id}
                onClick={() => toggleRegion(region.id)}
                isCompact={true}
              />
              {expandedRegion === region.id && (
                <EliteCascade
                  regionName={region.name}
                  color={region.color}
                  subItems={region.elite4}
                  trainersData={region.id === 'kanto' ? KANTO_TRAINERS : region.id === 'johto' ? JOHTO_TRAINERS : region.id === 'hoenn' ? HOENN_TRAINERS : region.id === 'sinnoh' ? SINNOH_TRAINERS : UNOVA_TRAINERS}
                  isDesktop={false}
                />
              )}
            </div>
          ))}
        </div>

        {/* Desktop Layout - Horizontal Buttons with Shared Cascade */}
        <div className="hidden md:flex w-full flex-col gap-8">
          {/* Region Buttons - Horizontal */}
          <div className="flex gap-2 w-full">
            {REGIONS.map((region) => (
              <RegionButton
                key={region.id}
                name={region.name}
                color={region.color}
                isOpen={expandedRegion === region.id}
                onClick={() => toggleRegion(region.id)}
                isCompact={false}
              />
            ))}
          </div>

          {/* Shared Cascade Area */}
          <div className="w-full min-h-[400px] border-2 border-white/10 bg-black/40 backdrop-blur-sm p-8 rounded-lg">
            {selectedRegion ? (
              <EliteCascade
                regionName={selectedRegion.name}
                color={selectedRegion.color}
                subItems={selectedRegion.elite4}
                trainersData={selectedRegion.id === 'kanto' ? KANTO_TRAINERS : selectedRegion.id === 'johto' ? JOHTO_TRAINERS : selectedRegion.id === 'hoenn' ? HOENN_TRAINERS : selectedRegion.id === 'sinnoh' ? SINNOH_TRAINERS : UNOVA_TRAINERS}
                isDesktop={true}
                expandedTrainer={expandedTrainer}
                onTrainerToggle={setExpandedTrainer}
              />
            ) : (
              <div className="flex items-center justify-center h-full text-white/30 font-rajdhani">
                Select a region to view Elite 4 members
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
