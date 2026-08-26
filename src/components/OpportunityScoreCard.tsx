import React, { useState } from 'react';
import { MineralOpportunity, ScoreWeights } from '../types';
import { Settings2, RotateCcw, Info, TrendingUp } from 'lucide-react';
import { DEFAULT_WEIGHTS } from '../data/mozambiqueGisData';

interface OpportunityScoreCardProps {
  opportunity: MineralOpportunity;
  weights: ScoreWeights;
  onUpdateWeights: (newWeights: ScoreWeights) => void;
}

export const OpportunityScoreCard: React.FC<OpportunityScoreCardProps> = ({
  opportunity,
  weights,
  onUpdateWeights,
}) => {
  const [showWeightConfig, setShowWeightConfig] = useState(false);

  const breakdown = opportunity.scoreBreakdown;

  const scoreItems = [
    { label: 'GEOLOGIA', key: 'geology' as keyof ScoreWeights, val: breakdown.geology, weight: weights.geology, color: 'from-amber-500 to-yellow-400', desc: 'Potencial geológico, formação orogénica e histórico' },
    { label: 'FERROVIA', key: 'railway' as keyof ScoreWeights, val: breakdown.railway, weight: weights.railway, color: 'from-orange-500 to-amber-500', desc: `Proximidade ao corredor (${opportunity.distanceRailwayKm} km)` },
    { label: 'ENERGIA', key: 'energy' as keyof ScoreWeights, val: breakdown.energy, weight: weights.energy, color: 'from-cyan-500 to-blue-500', desc: `Proximidade subestação EDM (${opportunity.distanceEdmKm} km - ${opportunity.substationVoltageKv}kV)` },
    { label: 'ESTRADA', key: 'road' as keyof ScoreWeights, val: breakdown.road, weight: weights.road, color: 'from-blue-500 to-indigo-500', desc: `Proximidade rodoviária EN (${opportunity.distanceRoadKm} km)` },
    { label: 'ÁREA', key: 'area' as keyof ScoreWeights, val: breakdown.area, weight: weights.area, color: 'from-emerald-500 to-teal-500', desc: `Dimensão da área (${opportunity.areaKm2} km²)` },
    { label: 'CADASTRO', key: 'cadastre' as keyof ScoreWeights, val: breakdown.cadastre, weight: weights.cadastre, color: 'from-purple-500 to-pink-500', desc: `Disponibilidade legal (${opportunity.cadastralStatus})` },
  ];

  const handleWeightChange = (key: keyof ScoreWeights, value: number) => {
    onUpdateWeights({
      ...weights,
      [key]: value,
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl text-slate-100 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
          <h3 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">
            INVESTMENT OPPORTUNITY SCORE
          </h3>
        </div>
        <button
          onClick={() => setShowWeightConfig(!showWeightConfig)}
          className="text-xs text-slate-400 hover:text-amber-400 transition flex items-center gap-1 bg-slate-800/70 hover:bg-slate-800 px-2 py-1 rounded border border-slate-700/60"
          title="Personalizar Pesos da Fórmula"
        >
          <Settings2 size={13} />
          <span>{showWeightConfig ? 'Ver Score' : 'Ajustar Pesos'}</span>
        </button>
      </div>

      {!showWeightConfig ? (
        <>
          {/* Main Big Score */}
          <div className="flex flex-col items-center justify-center my-2 p-3 bg-gradient-to-b from-slate-800/80 to-slate-950/80 rounded-xl border border-slate-800/80 relative overflow-hidden">
            <div className="absolute top-1 right-2 text-[10px] font-mono text-slate-500">
              {opportunity.id}
            </div>

            <div className="flex items-baseline gap-1">
              <span
                className={`text-4xl font-extrabold tracking-tight font-mono ${
                  opportunity.score >= 80
                    ? 'text-emerald-400'
                    : opportunity.score >= 60
                    ? 'text-amber-400'
                    : 'text-rose-400'
                }`}
              >
                {opportunity.score}
              </span>
              <span className="text-sm font-semibold text-slate-500 font-mono">/100</span>
            </div>

            <div className="text-[11px] font-medium text-slate-300 mt-0.5 flex items-center gap-1">
              <TrendingUp size={12} className="text-amber-400" />
              {opportunity.score >= 85
                ? 'Grau AAA • Prioridade Estratégica'
                : opportunity.score >= 70
                ? 'Grau AA • Alta Viabilidade'
                : opportunity.score >= 50
                ? 'Grau B • Viabilidade Moderada'
                : 'Grau C • Restrições Identificadas'}
            </div>
          </div>

          {/* ASCII / Bar Progress Breakdown */}
          <div className="space-y-2 text-xs font-mono">
            {scoreItems.map((item) => {
              const blocksCount = Math.round((item.val / 100) * 10);
              const filledBlocks = '█'.repeat(blocksCount);
              const emptyBlocks = '░'.repeat(10 - blocksCount);

              return (
                <div key={item.key} className="group relative">
                  <div className="flex items-center justify-between text-[11px] mb-0.5">
                    <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                      <span className="w-16 inline-block">{item.label}</span>
                      <span className="text-[10px] text-slate-500">({item.weight}%)</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-amber-400/90 font-mono tracking-tighter text-[10px] hidden sm:inline">
                        {filledBlocks}
                        <span className="text-slate-700">{emptyBlocks}</span>
                      </span>
                      <span className="font-bold text-slate-100 w-6 text-right">{item.val}</span>
                    </div>
                  </div>

                  {/* Tailwind modern visual bar */}
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full bg-gradient-to-r ${item.color} transition-all duration-500 rounded-full`}
                      style={{ width: `${item.val}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
            <span>Fórmula Ponderada DNGM / MIREME</span>
            <span className="text-amber-400 font-medium">{opportunity.mineral} • {opportunity.province}</span>
          </div>
        </>
      ) : (
        /* Weights Config Panel */
        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
            <span>Ponderação dos 6 Critérios (%)</span>
            <button
              onClick={() => onUpdateWeights(DEFAULT_WEIGHTS)}
              className="text-[10px] text-amber-400 hover:underline flex items-center gap-1"
            >
              <RotateCcw size={10} /> Restaurar Padrão
            </button>
          </div>

          {scoreItems.map((item) => (
            <div key={item.key} className="bg-slate-950 p-2 rounded-lg border border-slate-800">
              <div className="flex justify-between items-center text-[11px] mb-1">
                <span className="font-semibold text-slate-200">{item.label}</span>
                <span className="font-mono font-bold text-amber-400">{item.weight}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                step="5"
                value={item.weight}
                onChange={(e) => handleWeightChange(item.key, parseInt(e.target.value, 10))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <p className="text-[9px] text-slate-500 mt-0.5">{item.desc}</p>
            </div>
          ))}

          <button
            onClick={() => setShowWeightConfig(false)}
            className="w-full py-1.5 mt-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded transition"
          >
            Concluir Ajuste
          </button>
        </div>
      )}
    </div>
  );
};
