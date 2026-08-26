import React from 'react';
import { FilterState } from '../types';
import {
  MINERALS_LIST,
  CADASTRAL_STATUS_LIST,
  PROVINCES_MOZ,
} from '../data/mozambiqueGisData';
import {
  Filter,
  RotateCcw,
  Layers,
  Train,
  Zap,
  Navigation,
  Anchor,
  Sparkles,
  MapPin,
} from 'lucide-react';

interface FiltersPanelProps {
  filters: FilterState;
  onChangeFilters: (filters: FilterState) => void;
  onResetFilters: () => void;
  filteredCount: number;
  totalCount: number;
}

export const FiltersPanel: React.FC<FiltersPanelProps> = ({
  filters,
  onChangeFilters,
  onResetFilters,
  filteredCount,
  totalCount,
}) => {
  const update = (partial: Partial<FilterState>) => {
    onChangeFilters({ ...filters, ...partial });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl text-slate-100 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1 bg-amber-500/10 rounded border border-amber-500/30 text-amber-400">
            <Filter size={15} />
          </div>
          <div>
            <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
              FILTROS ESPACIAIS & CADASTRAIS
            </h3>
            <span className="text-[11px] text-slate-400">
              Exibindo <strong className="text-amber-400">{filteredCount}</strong> de {totalCount} blocos
            </span>
          </div>
        </div>

        <button
          onClick={onResetFilters}
          className="text-xs text-slate-400 hover:text-white transition flex items-center gap-1 bg-slate-800/80 hover:bg-slate-800 px-2 py-1 rounded border border-slate-700/60"
          title="Limpar todos os filtros"
        >
          <RotateCcw size={12} />
          <span>Restaurar</span>
        </button>
      </div>

      {/* Primary Selectors: Mineral & Cadastre */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Mineral Target */}
        <div>
          <label className="text-[11px] font-semibold text-slate-300 block mb-1">
            Mineral Alvo
          </label>
          <select
            value={filters.mineral}
            onChange={(e) => update({ mineral: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-400 transition"
          >
            <option value="Todos">Todos os Minerais ({totalCount})</option>
            {MINERALS_LIST.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* Cadastral Status */}
        <div>
          <label className="text-[11px] font-semibold text-slate-300 block mb-1">
            Situação Cadastral
          </label>
          <select
            value={filters.cadastralStatus}
            onChange={(e) => update({ cadastralStatus: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-400 transition"
          >
            <option value="Todos">Todas as Situações</option>
            {CADASTRAL_STATUS_LIST.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Geography: Province & District Search */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-[11px] font-semibold text-slate-300 block mb-1 flex items-center gap-1">
            <MapPin size={12} className="text-amber-400" />
            Província
          </label>
          <select
            value={filters.province}
            onChange={(e) => update({ province: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-400 transition"
          >
            <option value="Todas">Todas as Províncias (Nacional)</option>
            {PROVINCES_MOZ.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[11px] font-semibold text-slate-300 block mb-1">
            Pesquisar Nome / Distrito
          </label>
          <input
            type="text"
            placeholder="Ex: Manica, Moatize, Balama..."
            value={filters.searchQuery}
            onChange={(e) => update({ searchQuery: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-400 transition"
          />
        </div>
      </div>

      {/* Sliders Section */}
      <div className="space-y-3 pt-2 border-t border-slate-800">
        {/* Railway Distance Slider */}
        <div>
          <div className="flex justify-between items-center text-[11px] mb-1">
            <span className="text-slate-300 flex items-center gap-1">
              <Train size={12} className="text-orange-400" />
              Proximidade Ferroviária
            </span>
            <span className="font-mono text-orange-400 font-bold">
              {filters.maxDistanceRailwayKm >= 200 ? 'Sem limite' : `≤ ${filters.maxDistanceRailwayKm} km`}
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="200"
            step="10"
            value={filters.maxDistanceRailwayKm}
            onChange={(e) => update({ maxDistanceRailwayKm: parseInt(e.target.value, 10) })}
            className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
        </div>

        {/* EDM Substation Slider */}
        <div>
          <div className="flex justify-between items-center text-[11px] mb-1">
            <span className="text-slate-300 flex items-center gap-1">
              <Zap size={12} className="text-cyan-400" />
              Proximidade Subestação EDM
            </span>
            <span className="font-mono text-cyan-400 font-bold">
              {filters.maxDistanceEdmKm >= 200 ? 'Sem limite' : `≤ ${filters.maxDistanceEdmKm} km`}
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="200"
            step="10"
            value={filters.maxDistanceEdmKm}
            onChange={(e) => update({ maxDistanceEdmKm: parseInt(e.target.value, 10) })}
            className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-500"
          />
        </div>

        {/* Road Slider */}
        <div>
          <div className="flex justify-between items-center text-[11px] mb-1">
            <span className="text-slate-300 flex items-center gap-1">
              <Navigation size={12} className="text-blue-400" />
              Proximidade Estrada Principal (EN)
            </span>
            <span className="font-mono text-blue-400 font-bold">
              {filters.maxDistanceRoadKm >= 100 ? 'Sem limite' : `≤ ${filters.maxDistanceRoadKm} km`}
            </span>
          </div>
          <input
            type="range"
            min="5"
            max="100"
            step="5"
            value={filters.maxDistanceRoadKm}
            onChange={(e) => update({ maxDistanceRoadKm: parseInt(e.target.value, 10) })}
            className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>

        {/* Seaport Slider */}
        <div>
          <div className="flex justify-between items-center text-[11px] mb-1">
            <span className="text-slate-300 flex items-center gap-1">
              <Anchor size={12} className="text-sky-400" />
              Proximidade Porto Marítimo
            </span>
            <span className="font-mono text-sky-400 font-bold">
              {filters.maxDistancePortKm >= 500 ? 'Sem limite' : `≤ ${filters.maxDistancePortKm} km`}
            </span>
          </div>
          <input
            type="range"
            min="50"
            max="500"
            step="25"
            value={filters.maxDistancePortKm}
            onChange={(e) => update({ maxDistancePortKm: parseInt(e.target.value, 10) })}
            className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
        </div>

        {/* Minimum Score Slider */}
        <div>
          <div className="flex justify-between items-center text-[11px] mb-1">
            <span className="text-slate-300 flex items-center gap-1">
              <Sparkles size={12} className="text-amber-400" />
              Score Mínimo de Oportunidade
            </span>
            <span className="font-mono text-amber-400 font-bold">
              {filters.minScore > 0 ? `≥ ${filters.minScore}/100` : 'Todos os scores'}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="90"
            step="5"
            value={filters.minScore}
            onChange={(e) => update({ minScore: parseInt(e.target.value, 10) })}
            className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
        </div>
      </div>

      {/* Quick Toggle: Only Free / Expired */}
      <div className="pt-2 border-t border-slate-800">
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.onlyFreeAreas}
            onChange={(e) => update({ onlyFreeAreas: e.target.checked })}
            className="rounded bg-slate-950 border-slate-700 text-amber-500 focus:ring-0 focus:ring-offset-0"
          />
          <span className="font-semibold text-emerald-400">
            Apenas Áreas Disponíveis (Livres ou Expiradas)
          </span>
        </label>
        <p className="text-[10px] text-slate-500 mt-0.5 ml-5">
          Oculta concessões ativas, reservas de Estado e restrições ambientais.
        </p>
      </div>
    </div>
  );
};
