import React from 'react';
import {
  Layers,
  Map as MapIcon,
  Compass,
  FileCode,
  ShieldCheck,
  TrendingUp,
  Flame,
  Globe,
} from 'lucide-react';

interface HeaderNavbarProps {
  onOpenArchitecture: () => void;
  onOpenCadastreGuide: () => void;
  baseMapType: 'satellite' | 'dark' | 'topo' | 'osm';
  onChangeBaseMap: (type: 'satellite' | 'dark' | 'topo' | 'osm') => void;
  activeLayers: {
    opportunities: boolean;
    cadastrePolygons: boolean;
    railways: boolean;
    substations: boolean;
    transmissionLines: boolean;
    roads: boolean;
    ports: boolean;
    gasBlocks: boolean;
    protectedAreas: boolean;
    railwayBuffers: boolean;
    edmBuffers: boolean;
  };
  onToggleLayer: (layerKey: string) => void;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  onOpenArchitecture,
  onOpenCadastreGuide,
  baseMapType,
  onChangeBaseMap,
  activeLayers,
  onToggleLayer,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 p-0.5 shadow-lg shadow-amber-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Compass className="text-amber-400" size={22} />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-extrabold tracking-tight text-white flex items-center gap-1.5">
                MOÇAMBIQUE <span className="text-amber-400">GEOMINING &amp; INFRA GIS</span>
              </h1>
              <span className="hidden md:inline-flex text-[10px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full">
                PostGIS Spatial Engine
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Inteligência de Investimento, Cadastro Mineiro &amp; Infraestrutura Nacional (MIREME / EDM / INP)
            </p>
          </div>
        </div>

        {/* Action Controls & Layer Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Base Map Selector */}
          <div className="flex items-center bg-slate-950 rounded-lg p-0.5 border border-slate-800 text-xs">
            <button
              onClick={() => onChangeBaseMap('dark')}
              className={`px-2.5 py-1 rounded-md transition font-medium text-[11px] ${
                baseMapType === 'dark' ? 'bg-slate-800 text-amber-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Dark GIS
            </button>
            <button
              onClick={() => onChangeBaseMap('satellite')}
              className={`px-2.5 py-1 rounded-md transition font-medium text-[11px] ${
                baseMapType === 'satellite' ? 'bg-slate-800 text-amber-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Satélite
            </button>
            <button
              onClick={() => onChangeBaseMap('osm')}
              className={`px-2.5 py-1 rounded-md transition font-medium text-[11px] ${
                baseMapType === 'osm' ? 'bg-slate-800 text-amber-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Carto
            </button>
          </div>

          {/* Quick Info Modals */}
          <button
            onClick={onOpenCadastreGuide}
            className="px-3 py-1.5 bg-slate-800/90 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold rounded-lg border border-slate-700/80 transition flex items-center gap-1.5 shadow-sm"
            title="Guia dos 8 Estados Cadastrais"
          >
            <ShieldCheck size={14} className="text-emerald-400" />
            <span className="hidden sm:inline">Cadastro Mineiro (8 Status)</span>
          </button>

          <button
            onClick={onOpenArchitecture}
            className="px-3 py-1.5 bg-slate-800/90 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold rounded-lg border border-slate-700/80 transition flex items-center gap-1.5 shadow-sm"
            title="Arquitetura de Dados PostGIS"
          >
            <FileCode size={14} className="text-amber-400" />
            <span className="hidden sm:inline">Arquitetura PostGIS</span>
          </button>
        </div>
      </div>

      {/* Layer Visibility Bar */}
      <div className="bg-slate-950/90 border-t border-slate-800/80 px-4 sm:px-6 py-2 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs whitespace-nowrap">
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1 mr-1">
            <Layers size={13} className="text-amber-400" /> Camadas Ativas:
          </span>

          <label className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer text-[11px] hover:border-amber-500/30 transition">
            <input
              type="checkbox"
              checked={activeLayers.opportunities}
              onChange={() => onToggleLayer('opportunities')}
              className="rounded bg-slate-950 border-slate-700 text-amber-500"
            />
            <span className="text-amber-400 font-medium">Ocorrências Minerais</span>
          </label>

          <label className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer text-[11px] hover:border-emerald-500/30 transition">
            <input
              type="checkbox"
              checked={activeLayers.cadastrePolygons}
              onChange={() => onToggleLayer('cadastrePolygons')}
              className="rounded bg-slate-950 border-slate-700 text-emerald-500"
            />
            <span className="text-emerald-400 font-medium">Polígonos Cadastrais</span>
          </label>

          <label className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer text-[11px] hover:border-orange-500/30 transition">
            <input
              type="checkbox"
              checked={activeLayers.railways}
              onChange={() => onToggleLayer('railways')}
              className="rounded bg-slate-950 border-slate-700 text-orange-500"
            />
            <span className="text-orange-400 font-medium">🚂 Ferrovias CFM</span>
          </label>

          <label className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer text-[11px] hover:border-cyan-500/30 transition">
            <input
              type="checkbox"
              checked={activeLayers.substations}
              onChange={() => onToggleLayer('substations')}
              className="rounded bg-slate-950 border-slate-700 text-cyan-500"
            />
            <span className="text-cyan-400 font-medium">⚡ Subestações EDM</span>
          </label>

          <label className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer text-[11px] hover:border-purple-500/30 transition">
            <input
              type="checkbox"
              checked={activeLayers.transmissionLines}
              onChange={() => onToggleLayer('transmissionLines')}
              className="rounded bg-slate-950 border-slate-700 text-purple-500"
            />
            <span className="text-purple-400 font-medium">Linhas de Transmissão (110-400kV)</span>
          </label>

          <label className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer text-[11px] hover:border-blue-500/30 transition">
            <input
              type="checkbox"
              checked={activeLayers.roads}
              onChange={() => onToggleLayer('roads')}
              className="rounded bg-slate-950 border-slate-700 text-blue-500"
            />
            <span className="text-blue-400 font-medium">🛣️ Estradas Nacionais (EN)</span>
          </label>

          <label className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer text-[11px] hover:border-sky-500/30 transition">
            <input
              type="checkbox"
              checked={activeLayers.ports}
              onChange={() => onToggleLayer('ports')}
              className="rounded bg-slate-950 border-slate-700 text-sky-500"
            />
            <span className="text-sky-400 font-medium">⚓ Portos Marítimos</span>
          </label>

          <label className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer text-[11px] hover:border-red-500/30 transition">
            <input
              type="checkbox"
              checked={activeLayers.protectedAreas}
              onChange={() => onToggleLayer('protectedAreas')}
              className="rounded bg-slate-950 border-slate-700 text-red-500"
            />
            <span className="text-red-400 font-medium">⛔ Parques &amp; Restrições</span>
          </label>

          <label className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer text-[11px] hover:border-blue-400/30 transition">
            <input
              type="checkbox"
              checked={activeLayers.gasBlocks}
              onChange={() => onToggleLayer('gasBlocks')}
              className="rounded bg-slate-950 border-slate-700 text-blue-400"
            />
            <span className="text-blue-300 font-medium">🔥 Blocos de Gás INP</span>
          </label>
        </div>
      </div>
    </header>
  );
};
