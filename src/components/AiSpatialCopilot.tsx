import React, { useState } from 'react';
import { FilterState } from '../types';
import { Sparkles, Send, Bot, Lightbulb, Compass, Loader2 } from 'lucide-react';

interface AiSpatialCopilotProps {
  onApplyFilters: (filters: Partial<FilterState>) => void;
}

export const AiSpatialCopilot: React.FC<AiSpatialCopilotProps> = ({ onApplyFilters }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastResult, setLastResult] = useState<{
    explanation?: string;
    postgisSql?: string;
  } | null>(null);

  const sampleQueries = [
    'Encontre áreas livres com potencial de ouro, a menos de 20 km de uma ferrovia, 50 km de uma subestação ≥110 kV e 100 km de um porto.',
    'Quais são as melhores oportunidades de lítio e grafite com licença livre ou expirada?',
    'Mostre blocos de areias pesadas e titânio na costa a menos de 200 km de um porto marítimo.',
    'Identifique depósitos de ouro e cobre em Tete e Manica próximos da Linha de Machipanda ou Sena.',
  ];

  const handleExecuteQuery = async (customText?: string) => {
    const textToRun = customText || query;
    if (!textToRun.trim()) return;

    setLoading(true);
    setLastResult(null);

    try {
      const res = await fetch('/api/ai-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: textToRun }),
      });

      const data = await res.json();
      if (data.success) {
        setLastResult({
          explanation: data.explanation,
          postgisSql: data.postgisSql,
        });

        // Apply updated filter states
        onApplyFilters({
          mineral: data.mineral || 'Todos',
          cadastralStatus: data.cadastralStatus || 'Todos',
          province: data.province || 'Todas',
          maxDistanceRailwayKm: data.maxDistanceRailwayKm || 200,
          maxDistanceEdmKm: data.maxDistanceEdmKm || 200,
          maxDistancePortKm: data.maxDistancePortKm || 500,
          minVoltageKv: data.minSubstationVoltageKv || 0,
        });
      }
    } catch (err) {
      console.error('Error running AI spatial query:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl text-slate-100 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-gradient-to-r from-amber-500/20 to-purple-500/20 rounded-lg border border-amber-500/40 text-amber-400">
            <Bot size={16} />
          </div>
          <div>
            <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              COPILOT GEOESPACIAL DE INVESTIMENTO
              <span className="text-[10px] font-sans font-normal text-amber-400 bg-amber-400/10 px-1.5 py-0.2 rounded border border-amber-400/30">
                Natural Language to PostGIS
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">
              Digite consultas complexas em linguagem natural para filtrar o território e calcular o ranking
            </p>
          </div>
        </div>
      </div>

      {/* Input Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Compass size={15} className="absolute left-3 top-2.5 text-slate-500" />
          <input
            type="text"
            placeholder="Ex: Encontre áreas livres de ouro a menos de 20 km de ferrovia e 50 km de EDM..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleExecuteQuery()}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
          />
        </div>
        <button
          onClick={() => handleExecuteQuery()}
          disabled={loading || !query.trim()}
          className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 text-slate-950 font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-md shrink-0"
        >
          {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          <span>Analisar</span>
        </button>
      </div>

      {/* Suggested Queries Chips */}
      <div className="space-y-1.5">
        <div className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
          <Lightbulb size={12} className="text-amber-400" /> Exemplos de Consultas Espaciais:
        </div>
        <div className="flex flex-wrap gap-1.5">
          {sampleQueries.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuery(sample);
                handleExecuteQuery(sample);
              }}
              className="text-left text-[11px] bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-amber-300 px-2.5 py-1 rounded-lg border border-slate-800 hover:border-amber-500/40 transition"
            >
              &ldquo;{sample}&rdquo;
            </button>
          ))}
        </div>
      </div>

      {/* AI Explanation Outcome */}
      {lastResult?.explanation && (
        <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/30 text-xs text-slate-200 space-y-1">
          <div className="font-semibold text-amber-400 flex items-center gap-1.5">
            <Sparkles size={13} /> Interpretação Espacial Aplicada ao Mapa:
          </div>
          <p className="text-slate-300 leading-relaxed text-[11px]">{lastResult.explanation}</p>
        </div>
      )}
    </div>
  );
};
