import React, { useState } from 'react';
import { MineralOpportunity } from '../types';
import {
  Trophy,
  ArrowUpDown,
  Download,
  ExternalLink,
  Search,
  Train,
  Zap,
  MapPin,
  Flame,
} from 'lucide-react';
import { CADASTRAL_STATUS_COLORS, MINERAL_ICONS_CONFIG } from '../data/mozambiqueGisData';

interface NationalRankingTableProps {
  opportunities: MineralOpportunity[];
  selectedOpportunity: MineralOpportunity | null;
  onSelectOpportunity: (opportunity: MineralOpportunity) => void;
}

type SortField = 'score' | 'areaKm2' | 'distanceRailwayKm' | 'distanceEdmKm' | 'distancePortKm';

export const NationalRankingTable: React.FC<NationalRankingTableProps> = ({
  opportunities,
  selectedOpportunity,
  onSelectOpportunity,
}) => {
  const [sortField, setSortField] = useState<SortField>('score');
  const [sortAsc, setSortAsc] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(field === 'distanceRailwayKm' || field === 'distanceEdmKm' || field === 'distancePortKm');
    }
  };

  const filtered = opportunities
    .filter((opp) => {
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        opp.name.toLowerCase().includes(term) ||
        opp.mineral.toLowerCase().includes(term) ||
        opp.province.toLowerCase().includes(term) ||
        opp.district.toLowerCase().includes(term) ||
        opp.id.toLowerCase().includes(term)
      );
    })
    .sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      return sortAsc ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
    });

  const exportCsv = () => {
    const headers = [
      'ID',
      'Nome',
      'Mineral',
      'Província',
      'Distrito',
      'Área (km2)',
      'Situação Cadastral',
      'Distância Ferrovia (km)',
      'Ferrovia Mais Próxima',
      'Distância EDM (km)',
      'Subestação EDM',
      'Tensão (kV)',
      'Distância Estrada (km)',
      'Distância Porto (km)',
      'Score Oportunidade',
    ];

    const rows = filtered.map((opp) => [
      opp.id,
      `"${opp.name}"`,
      opp.mineral,
      opp.province,
      opp.district,
      opp.areaKm2,
      `"${opp.cadastralStatus}"`,
      opp.distanceRailwayKm,
      `"${opp.nearestRailwayName}"`,
      opp.distanceEdmKm,
      `"${opp.nearestEdmSubstation}"`,
      opp.substationVoltageKv,
      opp.distanceRoadKm,
      opp.distancePortKm,
      opp.score,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Ranking_Nacional_Minerios_Mocambique_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl text-slate-100 space-y-3">
      {/* Table Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-amber-500/10 rounded-lg border border-amber-500/30 text-amber-400">
            <Trophy size={16} />
          </div>
          <div>
            <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
              RANKING NACIONAL DE OPORTUNIDADES DE INVESTIMENTO
            </h3>
            <p className="text-[11px] text-slate-400">
              Classificação por Investment Opportunity Score ponderado com dados integrados
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-2.5 text-slate-500" />
            <input
              type="text"
              placeholder="Filtrar tabela..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg pl-7 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-400 w-44"
            />
          </div>

          <button
            onClick={exportCsv}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold rounded-lg border border-slate-700 transition flex items-center gap-1.5"
            title="Exportar dados para CSV"
          >
            <Download size={13} />
            <span className="hidden sm:inline">Exportar CSV</span>
          </button>
        </div>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950/60 max-h-[380px]">
        <table className="w-full text-left text-xs text-slate-300 font-sans">
          <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] uppercase tracking-wider sticky top-0 border-b border-slate-800 z-10">
            <tr>
              <th className="py-2.5 px-3">#</th>
              <th className="py-2.5 px-3">Código / Nome</th>
              <th className="py-2.5 px-3">Mineral</th>
              <th className="py-2.5 px-3">Província / Distrito</th>
              <th className="py-2.5 px-3 cursor-pointer hover:text-amber-400" onClick={() => handleSort('areaKm2')}>
                <div className="flex items-center gap-1">
                  Área (km²)
                  <ArrowUpDown size={11} />
                </div>
              </th>
              <th className="py-2.5 px-3">Situação Cadastral</th>
              <th className="py-2.5 px-3 cursor-pointer hover:text-orange-400" onClick={() => handleSort('distanceRailwayKm')}>
                <div className="flex items-center gap-1">
                  <Train size={12} className="text-orange-400" />
                  Ferrovia
                  <ArrowUpDown size={11} />
                </div>
              </th>
              <th className="py-2.5 px-3 cursor-pointer hover:text-cyan-400" onClick={() => handleSort('distanceEdmKm')}>
                <div className="flex items-center gap-1">
                  <Zap size={12} className="text-cyan-400" />
                  EDM (kV)
                  <ArrowUpDown size={11} />
                </div>
              </th>
              <th className="py-2.5 px-3 cursor-pointer hover:text-amber-400" onClick={() => handleSort('score')}>
                <div className="flex items-center gap-1 font-bold text-amber-400">
                  <Flame size={12} />
                  Score
                  <ArrowUpDown size={11} />
                </div>
              </th>
              <th className="py-2.5 px-3 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-8 text-center text-slate-500">
                  Nenhuma oportunidade encontrada com os critérios selecionados.
                </td>
              </tr>
            ) : (
              filtered.map((opp, idx) => {
                const isSelected = selectedOpportunity?.id === opp.id;
                const statusCfg = CADASTRAL_STATUS_COLORS[opp.cadastralStatus] || {
                  badge: 'bg-slate-700 text-slate-200',
                };
                const mineralCfg = MINERAL_ICONS_CONFIG[opp.mineral] || { color: 'text-amber-400', hex: '#f59e0b' };

                return (
                  <tr
                    key={opp.id}
                    onClick={() => onSelectOpportunity(opp)}
                    className={`transition cursor-pointer hover:bg-slate-800/60 ${
                      isSelected ? 'bg-amber-500/10 border-l-4 border-l-amber-500' : ''
                    }`}
                  >
                    {/* Rank */}
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-500">
                      {idx === 0 ? (
                        <span className="text-amber-400 font-extrabold flex items-center gap-1">🥇 1</span>
                      ) : idx === 1 ? (
                        <span className="text-slate-300 font-extrabold flex items-center gap-1">🥈 2</span>
                      ) : idx === 2 ? (
                        <span className="text-amber-600 font-extrabold flex items-center gap-1">🥉 3</span>
                      ) : (
                        `#${idx + 1}`
                      )}
                    </td>

                    {/* Code & Name */}
                    <td className="py-2.5 px-3">
                      <div className="font-mono text-[11px] font-bold text-amber-400">{opp.id}</div>
                      <div className="font-semibold text-slate-100 max-w-[180px] truncate">{opp.name}</div>
                    </td>

                    {/* Mineral */}
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: mineralCfg.hex }}
                        />
                        {opp.mineral}
                      </span>
                    </td>

                    {/* Location */}
                    <td className="py-2.5 px-3">
                      <div className="text-slate-200">{opp.province}</div>
                      <div className="text-[11px] text-slate-400">{opp.district}</div>
                    </td>

                    {/* Area */}
                    <td className="py-2.5 px-3 font-mono font-medium text-slate-200">
                      {opp.areaKm2} km²
                    </td>

                    {/* Status */}
                    <td className="py-2.5 px-3">
                      <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusCfg.badge}`}>
                        {opp.cadastralStatus}
                      </span>
                    </td>

                    {/* Railway */}
                    <td className="py-2.5 px-3 font-mono">
                      <span className={opp.distanceRailwayKm <= 20 ? 'text-emerald-400 font-bold' : 'text-slate-300'}>
                        {opp.distanceRailwayKm} km
                      </span>
                    </td>

                    {/* EDM */}
                    <td className="py-2.5 px-3 font-mono">
                      <span className={opp.distanceEdmKm <= 50 ? 'text-cyan-400 font-bold' : 'text-slate-300'}>
                        {opp.distanceEdmKm} km
                      </span>
                      <span className="text-[10px] text-slate-500 ml-1">({opp.substationVoltageKv}kV)</span>
                    </td>

                    {/* Opportunity Score */}
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono font-extrabold text-sm ${
                            opp.score >= 80
                              ? 'text-emerald-400'
                              : opp.score >= 60
                              ? 'text-amber-400'
                              : 'text-rose-400'
                          }`}
                        >
                          {opp.score}
                        </span>
                        <div className="w-12 bg-slate-800 h-1.5 rounded-full overflow-hidden hidden sm:block">
                          <div
                            className={`h-full ${
                              opp.score >= 80
                                ? 'bg-emerald-400'
                                : opp.score >= 60
                                ? 'bg-amber-400'
                                : 'bg-rose-400'
                            }`}
                            style={{ width: `${opp.score}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-2.5 px-3 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectOpportunity(opp);
                        }}
                        className="p-1 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded transition"
                        title="Ver Detalhes"
                      >
                        <ExternalLink size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
