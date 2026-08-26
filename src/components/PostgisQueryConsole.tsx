import React, { useState } from 'react';
import { FilterState } from '../types';
import { Terminal, Copy, Check, Play, Sparkles, BookOpen, Layers } from 'lucide-react';

interface PostgisQueryConsoleProps {
  filters: FilterState;
  onApplyPreset: (preset: Partial<FilterState>) => void;
  filteredCount: number;
}

export const PostgisQueryConsole: React.FC<PostgisQueryConsoleProps> = ({
  filters,
  onApplyPreset,
  filteredCount,
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'sql' | 'architecture' | 'cadastre_rules'>('sql');

  // Generate dynamic PostGIS query based on current filters
  const generatePostgisSql = () => {
    const mineralFilter = filters.mineral !== 'Todos' ? `AND g.mineral = '${filters.mineral}'` : '';
    const provinceFilter = filters.province !== 'Todas' ? `AND g.province = '${filters.province}'` : '';
    
    let cadastreFilter = '';
    if (filters.cadastralStatus === 'Livre') {
      cadastreFilter = `AND l.id IS NULL\n  AND NOT ST_Intersects(g.geom, protected_areas.geom)\n  AND NOT ST_Intersects(g.geom, state_reserves.geom)`;
    } else if (filters.cadastralStatus === 'Expirada') {
      cadastreFilter = `AND l.status = 'EXPIRADA' AND l.expiry_date < CURRENT_DATE`;
    } else if (filters.cadastralStatus === 'Pedido em análise') {
      cadastreFilter = `AND l.status = 'PEDIDO_EM_ANALISE'`;
    } else if (filters.cadastralStatus === 'Concessão activa') {
      cadastreFilter = `AND l.status = 'CONCESSAO_ACTIVA' AND l.expiry_date >= CURRENT_DATE`;
    } else if (filters.cadastralStatus !== 'Todos') {
      cadastreFilter = `AND l.status = '${filters.cadastralStatus.toUpperCase().replace(/\s+/g, '_')}'`;
    }

    const railwayFilter = filters.maxDistanceRailwayKm < 200
      ? `AND ST_DWithin(g.geom::geography, r.geom::geography, ${filters.maxDistanceRailwayKm * 1000})`
      : '';

    const edmFilter = filters.maxDistanceEdmKm < 200
      ? `AND ST_DWithin(g.geom::geography, e.geom::geography, ${filters.maxDistanceEdmKm * 1000})`
      : '';

    const portFilter = filters.maxDistancePortKm < 500
      ? `AND ST_DWithin(g.geom::geography, p.geom::geography, ${filters.maxDistancePortKm * 1000})`
      : '';

    return `-- ==========================================================
-- CONSULTA POSTGIS: MOTOR DE ANÁLISE ESPACIAL MOÇAMBIQUE
-- Integração: FlexiCadastre + Geologia + EDM + CFM + INP
-- ==========================================================
SELECT
    g.id AS opportunity_code,
    g.name AS occurrence_name,
    g.mineral,
    g.province,
    g.district,
    g.estimated_area_km2,
    -- Distâncias geodésicas exatas (em km)
    ROUND((ST_Distance(g.geom::geography, r.geom::geography) / 1000)::numeric, 1) AS dist_railway_km,
    ROUND((ST_Distance(g.geom::geography, e.geom::geography) / 1000)::numeric, 1) AS dist_edm_km,
    ROUND((ST_Distance(g.geom::geography, p.geom::geography) / 1000)::numeric, 1) AS dist_port_km,
    r.name AS nearest_railway,
    e.name AS nearest_substation,
    e.voltage_kv,
    p.name AS nearest_seaport
FROM mineral_occurrences g

-- Join Cadastral (Detecção de sobreposições com títulos minerários)
LEFT JOIN cadastre_licenses l
    ON ST_Intersects(g.geom, l.geom)

-- K-Nearest Neighbor (KNN Indexing <->) para ferrovia mais próxima
CROSS JOIN LATERAL (
    SELECT name, geom
    FROM railways r
    ORDER BY g.geom <-> r.geom
    LIMIT 1
) r

-- KNN Indexing para subestação EDM mais próxima
CROSS JOIN LATERAL (
    SELECT name, voltage_kv, geom
    FROM edm_substations e
    ${filters.minVoltageKv > 0 ? `WHERE e.voltage_kv >= ${filters.minVoltageKv}` : ''}
    ORDER BY g.geom <-> e.geom
    LIMIT 1
) e

-- KNN Indexing para porto marítimo
CROSS JOIN LATERAL (
    SELECT name, geom
    FROM seaports p
    ORDER BY g.geom <-> p.geom
    LIMIT 1
) p

WHERE 1=1
  ${mineralFilter}
  ${provinceFilter}
  ${cadastreFilter}
  ${railwayFilter}
  ${edmFilter}
  ${portFilter}

ORDER BY dist_railway_km ASC, dist_edm_km ASC;`;
  };

  const sqlCode = generatePostgisSql();

  const copySql = () => {
    navigator.clipboard.writeText(sqlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl text-slate-100 space-y-3">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-emerald-500/10 rounded-lg border border-emerald-500/30 text-emerald-400">
            <Terminal size={15} />
          </div>
          <div>
            <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
              MOTOR POSTGIS / SQL SPATIAL QUERY ENGINE
            </h3>
            <p className="text-[11px] text-slate-400">
              Geração em tempo real da sintaxe PostgreSQL + PostGIS com indexação espacial KNN
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
            {filteredCount} registros retornados
          </span>
          <button
            onClick={copySql}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs rounded border border-slate-700 transition flex items-center gap-1"
          >
            {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
            <span>{copied ? 'Copiado' : 'Copiar SQL'}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 text-xs">
        <button
          onClick={() => setActiveTab('sql')}
          className={`pb-2 px-2 font-medium transition border-b-2 flex items-center gap-1.5 ${
            activeTab === 'sql'
              ? 'border-amber-400 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Terminal size={13} />
          <span>Consulta SQL Dinâmica</span>
        </button>
        <button
          onClick={() => setActiveTab('cadastre_rules')}
          className={`pb-2 px-2 font-medium transition border-b-2 flex items-center gap-1.5 ${
            activeTab === 'cadastre_rules'
              ? 'border-amber-400 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen size={13} />
          <span>8 Categorias Cadastrais</span>
        </button>
        <button
          onClick={() => setActiveTab('architecture')}
          className={`pb-2 px-2 font-medium transition border-b-2 flex items-center gap-1.5 ${
            activeTab === 'architecture'
              ? 'border-amber-400 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers size={13} />
          <span>Arquitetura de Dados</span>
        </button>
      </div>

      {activeTab === 'sql' && (
        <div className="space-y-3">
          {/* Quick Preset Queries */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="text-slate-400 flex items-center gap-1 mr-1">
              <Sparkles size={11} className="text-amber-400" /> Consultas Rápidas:
            </span>
            <button
              onClick={() => onApplyPreset({ mineral: 'Ouro', cadastralStatus: 'Livre', maxDistanceRailwayKm: 20, maxDistanceEdmKm: 50 })}
              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded border border-amber-400/30 transition"
            >
              Ouro Livre (≤20km Trem + ≤50km EDM)
            </button>
            <button
              onClick={() => onApplyPreset({ mineral: 'Lítio', cadastralStatus: 'Livre', minVoltageKv: 110 })}
              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded border border-cyan-400/30 transition"
            >
              Lítio & Baterias (EDM ≥110kV)
            </button>
            <button
              onClick={() => onApplyPreset({ mineral: 'Grafite', cadastralStatus: 'Todos', maxDistancePortKm: 250 })}
              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-purple-300 rounded border border-purple-400/30 transition"
            >
              Grafite Balama/Ancuabe (≤250km Porto)
            </button>
            <button
              onClick={() => onApplyPreset({ mineral: 'Areias pesadas', cadastralStatus: 'Livre', maxDistancePortKm: 200 })}
              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-yellow-300 rounded border border-yellow-400/30 transition"
            >
              Areias Pesadas Costeiras
            </button>
            <button
              onClick={() => onApplyPreset({ cadastralStatus: 'Expirada' })}
              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-blue-300 rounded border border-blue-400/30 transition"
            >
              Licenças Expiradas Reversíveis
            </button>
          </div>

          {/* SQL Code Editor / Output */}
          <div className="relative">
            <pre className="p-3.5 bg-slate-950 rounded-lg text-xs font-mono text-emerald-400 overflow-x-auto border border-slate-800 leading-relaxed max-h-56">
              {sqlCode}
            </pre>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
            <span>Operadores espaciais: <code className="text-amber-400 font-mono">ST_Distance</code>, <code className="text-amber-400 font-mono">ST_DWithin</code>, <code className="text-amber-400 font-mono">ST_Intersects</code>, <code className="text-amber-400 font-mono">&lt;-&gt; (KNN)</code></span>
            <span>Compatível com PostGIS 3.x / PostgreSQL 16</span>
          </div>
        </div>
      )}

      {activeTab === 'cadastre_rules' && (
        <div className="space-y-2 text-xs">
          <p className="text-slate-300 text-[11px]">
            Para evitar falsos &quot;blocos disponíveis&quot;, o motor de inteligência classifica o território em 8 níveis de viabilidade cadastral:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
            <div className="p-2 bg-slate-950 rounded border border-emerald-500/30">
              <span className="font-bold text-emerald-400 block">1. Área Totalmente Livre</span>
              Sem títulos, sem sobreposições e fora de áreas protegidas. Disponível para novo pedido LPP.
            </div>
            <div className="p-2 bg-slate-950 rounded border border-amber-500/30">
              <span className="font-bold text-amber-400 block">2. Área Parcialmente Ocupada</span>
              Parte do perímetro intersecta direitos de terceiros ou títulos artesanais.
            </div>
            <div className="p-2 bg-slate-950 rounded border border-blue-500/30">
              <span className="font-bold text-blue-400 block">3. Licença Expirada</span>
              Título caducado por prazo ou não cumprimento de obrigações, revertido ao Estado.
            </div>
            <div className="p-2 bg-slate-950 rounded border border-indigo-500/30">
              <span className="font-bold text-indigo-400 block">4. Pedido em Análise</span>
              Requerimento prévio protocolado no FlexiCadastre/DNGM aguardando despacho.
            </div>
            <div className="p-2 bg-slate-950 rounded border border-rose-500/30">
              <span className="font-bold text-rose-400 block">5. Concessão Activa</span>
              Título minerário formal em vigor e com direitos exclusivos outorgados.
            </div>
            <div className="p-2 bg-slate-950 rounded border border-purple-500/30">
              <span className="font-bold text-purple-400 block">6. Reserva do Estado</span>
              Área congelada pelo Conselho de Ministros para fins estratégicos nacionais.
            </div>
            <div className="p-2 bg-slate-950 rounded border border-red-500/30">
              <span className="font-bold text-red-400 block">7. Área Ambientalmente Restrita</span>
              Parques Nacionais, Coutadas e Reservas Integrais com proibição de lavra.
            </div>
            <div className="p-2 bg-slate-950 rounded border border-orange-500/30">
              <span className="font-bold text-orange-400 block">8. Sobreposição de Direitos</span>
              Conflito litigioso de coordenadas entre requerentes no cadastro.
            </div>
          </div>
        </div>
      )}

      {activeTab === 'architecture' && (
        <div className="p-3 bg-slate-950 rounded-lg text-[11px] space-y-2 font-mono text-slate-300 border border-slate-800">
          <div className="text-amber-400 font-bold">PIPELINE DE INTEGRAÇÃO NACIONAL (ETL & SPATIAL ENGINE):</div>
          <pre className="text-[10px] text-slate-400 overflow-x-auto leading-relaxed">
{`FONTES:        FlexiCadastre (DNGM)  |  MIREME / Geologia  |  INP / EDM / CFM
                    │                        │                    │
ETL ENGINE:         └────────────────────────┼────────────────────┘
                                             ▼
                                  Python / FastAPI ETL
                                             │
DATABASE:                                    ▼
                                  PostgreSQL + PostGIS
                                ┌────────────┼────────────┐
                                ▼            ▼            ▼
                             GIS DATA    HISTÓRICO    ANALYTICS
                                │            │            │
API LAYER:                      └────────────┼────────────┘
                                             ▼
                                     FastAPI / REST API
                                             │
UI INTERFACE:                   ┌────────────┴────────────┐
                                ▼                         ▼
                           WEB GIS MAP                DASHBOARD
                        (Leaflet / PostGIS)       (Opportunity Score / Ranking)`}
          </pre>
        </div>
      )}
    </div>
  );
};
