/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import {
  DEFAULT_WEIGHTS,
  getCalculatedOpportunities,
  RAILWAY_NETWORKS,
  EDM_SUBSTATIONS,
  TRANSMISSION_LINES,
  MAJOR_ROADS,
  SEAPORTS,
  PROTECTED_AREAS,
  GAS_BLOCKS,
} from './data/mozambiqueGisData';
import {
  MineralOpportunity,
  ScoreWeights,
  FilterState,
} from './types';
import { HeaderNavbar } from './components/HeaderNavbar';
import { GisMap } from './components/GisMap';
import { FiltersPanel } from './components/FiltersPanel';
import { PostgisQueryConsole } from './components/PostgisQueryConsole';
import { NationalRankingTable } from './components/NationalRankingTable';
import { OpportunityScoreCard } from './components/OpportunityScoreCard';
import { OpportunityDossierModal } from './components/OpportunityDossierModal';
import { AiSpatialCopilot } from './components/AiSpatialCopilot';
import { ArchitectureModal } from './components/ArchitectureModal';
import { CadastreGuideModal } from './components/CadastreGuideModal';
import {
  TrendingUp,
  Award,
  CheckCircle2,
  MapPin,
  Train,
  Zap,
  Flame,
  Layers,
  Sparkles,
} from 'lucide-react';

export default function App() {
  const [weights, setWeights] = useState<ScoreWeights>(DEFAULT_WEIGHTS);

  const initialFilters: FilterState = {
    mineral: 'Todos',
    cadastralStatus: 'Todos',
    province: 'Todas',
    district: '',
    maxDistanceRailwayKm: 200,
    maxDistanceEdmKm: 200,
    maxDistanceRoadKm: 100,
    maxDistancePortKm: 500,
    minAreaKm2: 0,
    minScore: 0,
    minVoltageKv: 0,
    searchQuery: '',
    onlyFreeAreas: false,
  };

  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [selectedOpportunity, setSelectedOpportunity] = useState<MineralOpportunity | null>(null);

  // Modals
  const [isArchitectureOpen, setIsArchitectureOpen] = useState(false);
  const [isCadastreGuideOpen, setIsCadastreGuideOpen] = useState(false);

  // Map configuration
  const [baseMapType, setBaseMapType] = useState<'satellite' | 'dark' | 'topo' | 'osm'>('dark');
  const [activeLayers, setActiveLayers] = useState({
    opportunities: true,
    cadastrePolygons: true,
    railways: true,
    substations: true,
    transmissionLines: true,
    roads: true,
    ports: true,
    gasBlocks: true,
    protectedAreas: true,
    railwayBuffers: false,
    edmBuffers: false,
  });

  // Calculate scores dynamically with weights
  const allOpportunities = useMemo(() => {
    return getCalculatedOpportunities(weights);
  }, [weights]);

  // Filter opportunities
  const filteredOpportunities = useMemo(() => {
    return allOpportunities.filter((opp) => {
      // Mineral filter
      if (filters.mineral !== 'Todos' && opp.mineral !== filters.mineral) {
        return false;
      }

      // Cadastral status filter
      if (filters.cadastralStatus !== 'Todos' && opp.cadastralStatus !== filters.cadastralStatus) {
        return false;
      }

      // Only free or expired filter
      if (filters.onlyFreeAreas && opp.cadastralStatus !== 'Livre' && opp.cadastralStatus !== 'Expirada') {
        return false;
      }

      // Province filter
      if (filters.province !== 'Todas' && opp.province !== filters.province) {
        return false;
      }

      // Distance filters
      if (opp.distanceRailwayKm > filters.maxDistanceRailwayKm) {
        return false;
      }
      if (opp.distanceEdmKm > filters.maxDistanceEdmKm) {
        return false;
      }
      if (opp.distanceRoadKm > filters.maxDistanceRoadKm) {
        return false;
      }
      if (opp.distancePortKm > filters.maxDistancePortKm) {
        return false;
      }

      // Substation voltage filter
      if (filters.minVoltageKv > 0 && opp.substationVoltageKv < filters.minVoltageKv) {
        return false;
      }

      // Min score
      if (opp.score < filters.minScore) {
        return false;
      }

      // Search query
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matches =
          opp.name.toLowerCase().includes(query) ||
          opp.district.toLowerCase().includes(query) ||
          opp.province.toLowerCase().includes(query) ||
          opp.mineral.toLowerCase().includes(query) ||
          opp.id.toLowerCase().includes(query);
        if (!matches) return false;
      }

      return true;
    });
  }, [allOpportunities, filters]);

  const topOpportunity = filteredOpportunities[0] || allOpportunities[0];

  const handleToggleLayer = (layerKey: string) => {
    setActiveLayers((prev) => ({
      ...prev,
      [layerKey]: !prev[layerKey as keyof typeof prev],
    }));
  };

  const handleApplyFilters = (partial: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  // KPIs
  const freeCount = allOpportunities.filter((o) => o.cadastralStatus === 'Livre').length;
  const expiredCount = allOpportunities.filter((o) => o.cadastralStatus === 'Expirada').length;
  const averageScore = Math.round(
    filteredOpportunities.reduce((acc, curr) => acc + curr.score, 0) / (filteredOpportunities.length || 1)
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Navigation Header */}
      <HeaderNavbar
        onOpenArchitecture={() => setIsArchitectureOpen(true)}
        onOpenCadastreGuide={() => setIsCadastreGuideOpen(true)}
        baseMapType={baseMapType}
        onChangeBaseMap={setBaseMapType}
        activeLayers={activeLayers}
        onToggleLayer={handleToggleLayer}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-5">
        {/* KPI & Summary Stat Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl flex items-center gap-3 shadow-lg">
            <div className="p-2.5 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/30">
              <Award size={20} />
            </div>
            <div>
              <div className="text-[11px] text-slate-400 font-mono">OPORTUNIDADES FILTRADAS</div>
              <div className="text-xl font-extrabold font-mono text-white">
                {filteredOpportunities.length} <span className="text-xs text-slate-500 font-normal">/ {allOpportunities.length}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl flex items-center gap-3 shadow-lg">
            <div className="p-2.5 bg-emerald-500/10 rounded-lg text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <div className="text-[11px] text-slate-400 font-mono">ÁREAS 100% LIVRES</div>
              <div className="text-xl font-extrabold font-mono text-emerald-400">
                {freeCount} <span className="text-xs text-blue-400 font-medium">({expiredCount} expiradas)</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl flex items-center gap-3 shadow-lg">
            <div className="p-2.5 bg-cyan-500/10 rounded-lg text-cyan-400 border border-cyan-500/30">
              <TrendingUp size={20} />
            </div>
            <div>
              <div className="text-[11px] text-slate-400 font-mono">SCORE MÉDIO DE ATRACTIVIDADE</div>
              <div className="text-xl font-extrabold font-mono text-cyan-400">
                {averageScore} <span className="text-xs text-slate-500">/ 100</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl flex items-center gap-3 shadow-lg">
            <div className="p-2.5 bg-purple-500/10 rounded-lg text-purple-400 border border-purple-500/30">
              <MapPin size={20} />
            </div>
            <div>
              <div className="text-[11px] text-slate-400 font-mono">COBERTURA NACIONAL</div>
              <div className="text-xl font-extrabold font-mono text-purple-300">
                10 <span className="text-xs text-slate-400 font-normal">Províncias de Moçambique</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Spatial Copilot Query Bar */}
        <AiSpatialCopilot onApplyFilters={handleApplyFilters} />

        {/* Core Layout: Filters + Map & Visualizations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column: Filters & Active Opportunity Score (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <FiltersPanel
              filters={filters}
              onChangeFilters={setFilters}
              onResetFilters={handleResetFilters}
              filteredCount={filteredOpportunities.length}
              totalCount={allOpportunities.length}
            />

            {topOpportunity && (
              <OpportunityScoreCard
                opportunity={selectedOpportunity || topOpportunity}
                weights={weights}
                onUpdateWeights={setWeights}
              />
            )}
          </div>

          {/* Right Column: Web GIS Map + PostGIS SQL Engine + Ranking Table (8 cols) */}
          <div className="lg:col-span-8 space-y-5">
            {/* GIS Map Container */}
            <div className="h-[460px] w-full">
              <GisMap
                opportunities={filteredOpportunities}
                selectedOpportunity={selectedOpportunity}
                onSelectOpportunity={setSelectedOpportunity}
                railways={RAILWAY_NETWORKS}
                substations={EDM_SUBSTATIONS}
                transmissionLines={TRANSMISSION_LINES}
                roads={MAJOR_ROADS}
                ports={SEAPORTS}
                protectedAreas={PROTECTED_AREAS}
                gasBlocks={GAS_BLOCKS}
                activeLayers={activeLayers}
                bufferSettings={{
                  railwayKm: filters.maxDistanceRailwayKm < 200 ? filters.maxDistanceRailwayKm : 0,
                  edmKm: filters.maxDistanceEdmKm < 200 ? filters.maxDistanceEdmKm : 0,
                }}
                baseMapType={baseMapType}
              />
            </div>

            {/* PostGIS Query Console */}
            <PostgisQueryConsole
              filters={filters}
              onApplyPreset={handleApplyFilters}
              filteredCount={filteredOpportunities.length}
            />

            {/* National Ranking Table */}
            <NationalRankingTable
              opportunities={filteredOpportunities}
              selectedOpportunity={selectedOpportunity}
              onSelectOpportunity={setSelectedOpportunity}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-4 px-6 text-center text-xs text-slate-400 mt-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <span>
            República de Moçambique • Ministério dos Recursos Minerais e Energia (MIREME) • Direcção Nacional de Geologia e Minas (DNGM)
          </span>
          <span className="font-mono text-slate-400 text-[11px]">
            Spatial Engine v2.4 (PostgreSQL / PostGIS 3.4 &amp; Leaflet GIS)
          </span>
        </div>
      </footer>

      {/* Opportunity Technical Dossier Modal */}
      {selectedOpportunity && (
        <OpportunityDossierModal
          opportunity={selectedOpportunity}
          onClose={() => setSelectedOpportunity(null)}
          weights={weights}
          onUpdateWeights={setWeights}
        />
      )}

      {/* Architecture & Pipeline Modal */}
      <ArchitectureModal
        isOpen={isArchitectureOpen}
        onClose={() => setIsArchitectureOpen(false)}
      />

      {/* 8 Cadastral Conditions Guide Modal */}
      <CadastreGuideModal
        isOpen={isCadastreGuideOpen}
        onClose={() => setIsCadastreGuideOpen(false)}
      />
    </div>
  );
}
