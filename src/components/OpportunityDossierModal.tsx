import React, { useState, useEffect } from 'react';
import { MineralOpportunity, ScoreWeights } from '../types';
import {
  X,
  MapPin,
  Train,
  Zap,
  Navigation,
  Anchor,
  Layers,
  Sparkles,
  Download,
  Copy,
  Check,
  Building2,
  FileCheck2,
  ShieldCheck,
  AlertTriangle,
  Flame,
} from 'lucide-react';
import { OpportunityScoreCard } from './OpportunityScoreCard';
import { CADASTRAL_STATUS_COLORS, MINERAL_ICONS_CONFIG } from '../data/mozambiqueGisData';

interface OpportunityDossierModalProps {
  opportunity: MineralOpportunity | null;
  onClose: () => void;
  weights: ScoreWeights;
  onUpdateWeights: (newWeights: ScoreWeights) => void;
}

export const OpportunityDossierModal: React.FC<OpportunityDossierModalProps> = ({
  opportunity,
  onClose,
  weights,
  onUpdateWeights,
}) => {
  const [copiedSql, setCopiedSql] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiReport, setAiReport] = useState<{
    geologicalContext?: string;
    infrastructureLogistics?: string;
    cadastralRegulatoryPath?: string;
    environmentalSocialAspects?: string;
    investmentRecommendation?: string;
  } | null>(null);

  useEffect(() => {
    if (!opportunity) {
      setAiReport(null);
      return;
    }

    // Fetch or generate AI technical dossier
    let isCancelled = false;
    async function fetchAiDossier() {
      setLoadingAi(true);
      try {
        const res = await fetch('/api/generate-dossier', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ opportunity }),
        });
        const data = await res.json();
        if (!isCancelled && data.success && data.dossier) {
          setAiReport(data.dossier);
        }
      } catch (err) {
        console.error('Error fetching dossier:', err);
      } finally {
        if (!isCancelled) setLoadingAi(false);
      }
    }

    fetchAiDossier();

    return () => {
      isCancelled = true;
    };
  }, [opportunity?.id]);

  if (!opportunity) return null;

  const statusStyle = CADASTRAL_STATUS_COLORS[opportunity.cadastralStatus] || {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    border: 'border-emerald-500/30',
    badge: 'bg-emerald-600 text-white',
  };

  const mineralCfg = MINERAL_ICONS_CONFIG[opportunity.mineral] || { color: 'text-amber-400', hex: '#f59e0b' };

  const postgisQuery = `-- PostGIS Spatial Isolation for ${opportunity.id}
SELECT
    g.id,
    g.name,
    g.mineral,
    g.province,
    g.district,
    g.estimated_area_km2,
    ST_Distance(g.geom::geography, r.geom::geography) / 1000 AS distance_railway_km,
    ST_Distance(g.geom::geography, e.geom::geography) / 1000 AS distance_edm_km,
    ST_Distance(g.geom::geography, rd.geom::geography) / 1000 AS distance_road_km
FROM mineral_occurrences g
LEFT JOIN licenses l
    ON ST_Intersects(g.geom, l.geom)
CROSS JOIN LATERAL (
    SELECT geom FROM railways r ORDER BY g.geom <-> r.geom LIMIT 1
) r
CROSS JOIN LATERAL (
    SELECT geom FROM edm_substations e ORDER BY g.geom <-> e.geom LIMIT 1
) e
CROSS JOIN LATERAL (
    SELECT geom FROM major_roads rd ORDER BY g.geom <-> rd.geom LIMIT 1
) rd
WHERE g.id = '${opportunity.id}';`;

  const copySqlToClipboard = () => {
    navigator.clipboard.writeText(postgisQuery);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  const exportDossierJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(opportunity, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `Dossier_${opportunity.id}_${opportunity.mineral}_Mozambique.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100 my-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div
              style={{ backgroundColor: mineralCfg.hex }}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-950 font-black text-sm shadow-md"
            >
              {opportunity.mineral.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                  {opportunity.id}
                </span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${statusStyle.badge}`}>
                  {opportunity.cadastralStatus}
                </span>
              </div>
              <h2 className="text-lg font-bold text-white mt-0.5">{opportunity.name}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportDossierJson}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition flex items-center gap-1.5"
              title="Exportar Dossier Técnico"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Exportar JSON</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded-lg transition"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Top Grid: Location + Infrastructure + Opportunity Score Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Col: Core Spatial & Infrastructure Matrix */}
            <div className="lg:col-span-7 space-y-4">
              {/* Locality & Geologic Card */}
              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin size={13} className="text-amber-400" />
                  Localização & Enquadramento Geológico
                </h4>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[11px]">Província / Distrito</span>
                    <span className="font-semibold text-slate-200">{opportunity.province} • {opportunity.district}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Área Estimada do Bloco</span>
                    <span className="font-semibold text-amber-400">{opportunity.areaKm2} km²</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Mineral Principal</span>
                    <span className="font-bold text-white">{opportunity.mineral}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Minerais Secundários</span>
                    <span className="text-slate-300">{opportunity.secondaryMinerals?.join(', ') || 'Nenhum reportado'}</span>
                  </div>
                  <div className="col-span-2 pt-1 border-t border-slate-800/60">
                    <span className="text-slate-500 block text-[11px]">Domínio Estratigráfico / Geologia</span>
                    <span className="text-slate-300 font-medium">{opportunity.geologyUnit} — {opportunity.geologyFormation}</span>
                  </div>
                </div>
              </div>

              {/* Proximity Matrix Card */}
              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers size={13} className="text-cyan-400" />
                  Matriz de Infraestrutura & Distâncias PostGIS
                </h4>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  {/* Railway */}
                  <div className="p-2.5 bg-slate-900/90 rounded-lg border border-orange-500/20 flex items-start gap-2.5">
                    <Train size={18} className="text-orange-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] text-slate-400">Ferrovia mais próxima</div>
                      <div className="font-mono font-bold text-sm text-orange-300">{opportunity.distanceRailwayKm} km</div>
                      <div className="text-[10px] text-slate-400 line-clamp-1">{opportunity.nearestRailwayName}</div>
                    </div>
                  </div>

                  {/* EDM Substation */}
                  <div className="p-2.5 bg-slate-900/90 rounded-lg border border-cyan-500/20 flex items-start gap-2.5">
                    <Zap size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] text-slate-400">Subestação EDM</div>
                      <div className="font-mono font-bold text-sm text-cyan-300">{opportunity.distanceEdmKm} km</div>
                      <div className="text-[10px] text-slate-400 line-clamp-1">{opportunity.nearestEdmSubstation} ({opportunity.substationVoltageKv}kV)</div>
                    </div>
                  </div>

                  {/* Road */}
                  <div className="p-2.5 bg-slate-900/90 rounded-lg border border-blue-500/20 flex items-start gap-2.5">
                    <Navigation size={18} className="text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] text-slate-400">Estrada Principal</div>
                      <div className="font-mono font-bold text-sm text-blue-300">{opportunity.distanceRoadKm} km</div>
                      <div className="text-[10px] text-slate-400 line-clamp-1">{opportunity.nearestRoadName}</div>
                    </div>
                  </div>

                  {/* Port */}
                  <div className="p-2.5 bg-slate-900/90 rounded-lg border border-sky-500/20 flex items-start gap-2.5">
                    <Anchor size={18} className="text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] text-slate-400">Porto Marítimo</div>
                      <div className="font-mono font-bold text-sm text-sky-300">{opportunity.distancePortKm} km</div>
                      <div className="text-[10px] text-slate-400 line-clamp-1">{opportunity.nearestPortName}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cadastre Situation Detail */}
              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Building2 size={13} className="text-purple-400" />
                    Situação Cadastral & Direitos Minerários
                  </h4>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded ${statusStyle.bg} ${statusStyle.text} border ${statusStyle.border}`}>
                    {opportunity.cadastralStatus}
                  </span>
                </div>

                <p className="text-xs text-slate-300">{opportunity.notes}</p>
                {opportunity.licenseCode && (
                  <div className="text-[11px] bg-slate-900 p-2 rounded border border-slate-800 text-slate-400 flex flex-wrap gap-x-4">
                    <span><strong className="text-slate-300">Código Cadastral:</strong> {opportunity.licenseCode}</span>
                    {opportunity.licenseHolder && <span><strong className="text-slate-300">Titular/Requerente:</strong> {opportunity.licenseHolder}</span>}
                    {opportunity.licenseExpiry && <span><strong className="text-slate-300">Validade:</strong> {opportunity.licenseExpiry}</span>}
                  </div>
                )}
              </div>
            </div>

            {/* Right Col: Opportunity Score Card */}
            <div className="lg:col-span-5 flex flex-col">
              <OpportunityScoreCard
                opportunity={opportunity}
                weights={weights}
                onUpdateWeights={onUpdateWeights}
              />
            </div>
          </div>

          {/* AI Geological & Regulatory Intelligence Dossier */}
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-5 rounded-2xl border border-amber-500/20 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-amber-500/10 rounded-lg border border-amber-500/30 text-amber-400">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    Parecer Técnico & Regulatório de Investimento
                    <span className="text-[10px] font-mono text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                      MIREME / DNGM / EDM
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">Análise automatizada de viabilidade espacial e legal para Moçambique</p>
                </div>
              </div>

              {loadingAi && (
                <div className="flex items-center gap-2 text-xs text-amber-400 animate-pulse font-mono">
                  <div className="w-3 h-3 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
                  Sintetizando Dados...
                </div>
              )}
            </div>

            {aiReport ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5">
                  <div className="font-semibold text-amber-300 flex items-center gap-1.5">
                    <FileCheck2 size={14} /> Enquadramento Geológico Regional
                  </div>
                  <p className="text-slate-300 leading-relaxed">{aiReport.geologicalContext}</p>
                </div>

                <div className="p-3.5 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5">
                  <div className="font-semibold text-cyan-300 flex items-center gap-1.5">
                    <Zap size={14} /> Logística & Energia Firme EDM
                  </div>
                  <p className="text-slate-300 leading-relaxed">{aiReport.infrastructureLogistics}</p>
                </div>

                <div className="p-3.5 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5">
                  <div className="font-semibold text-emerald-300 flex items-center gap-1.5">
                    <ShieldCheck size={14} /> Rota Regulatória no FlexiCadastre
                  </div>
                  <p className="text-slate-300 leading-relaxed">{aiReport.cadastralRegulatoryPath}</p>
                </div>

                <div className="p-3.5 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5">
                  <div className="font-semibold text-purple-300 flex items-center gap-1.5">
                    <AlertTriangle size={14} /> Zonas Ambientais & Comunidades
                  </div>
                  <p className="text-slate-300 leading-relaxed">{aiReport.environmentalSocialAspects}</p>
                </div>

                {aiReport.investmentRecommendation && (
                  <div className="col-span-1 md:col-span-2 p-3 bg-amber-500/10 rounded-xl border border-amber-500/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Flame className="text-amber-400" size={16} />
                      <span className="font-bold text-amber-300">Recomendação Estratégica:</span>
                      <span className="text-slate-200 font-semibold">{aiReport.investmentRecommendation}</span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4 bg-slate-900/60 rounded-xl text-xs text-slate-400 italic">
                {opportunity.dossierSummary}
              </div>
            )}
          </div>

          {/* PostGIS Query Box */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <span className="text-emerald-400 font-mono">&gt;_</span>
                Consulta PostGIS Espacial Executada
              </h4>
              <button
                onClick={copySqlToClipboard}
                className="text-xs text-slate-400 hover:text-white transition flex items-center gap-1 bg-slate-800 px-2 py-1 rounded border border-slate-700"
              >
                {copiedSql ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                <span>{copiedSql ? 'Copiado!' : 'Copiar SQL'}</span>
              </button>
            </div>
            <pre className="p-3 bg-slate-900 rounded-lg text-[11px] font-mono text-emerald-400/90 overflow-x-auto border border-slate-800">
              {postgisQuery}
            </pre>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between text-xs text-slate-400">
          <span>Coordenadas Centróide: [{opportunity.lat.toFixed(4)}, {opportunity.lng.toFixed(4)}] • Datum WGS84</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
