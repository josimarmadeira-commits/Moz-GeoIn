import React from 'react';
import { X, Database, Server, Globe, Cpu, Layers, ShieldCheck, ArrowDown, ArrowRight } from 'lucide-react';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100 my-auto">
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-500/10 rounded-xl border border-amber-500/30 text-amber-400">
              <Layers size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Arquitetura de Dados & Motor Espacial PostGIS</h2>
              <p className="text-xs text-slate-400">Integração multi-fonte de cadastro mineiro e infraestrutura nacional</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded-lg transition"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-300">
          {/* Visual Architecture Diagram */}
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              1. Fontes de Dados Primárias
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-center">
                <div className="font-bold text-slate-100 mb-1">FlexiCadastre / DNGM</div>
                <p className="text-[11px] text-slate-400">Cadastro de Licenças, Concessões Mineiras e Pedidos LPP</p>
              </div>
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-center">
                <div className="font-bold text-slate-100 mb-1">MIREME / Geologia</div>
                <p className="text-[11px] text-slate-400">Mapas Geológicos 1:250k, Ocorrências Minerais, Geofísica</p>
              </div>
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-center">
                <div className="font-bold text-slate-100 mb-1">INP / EDM / CFM</div>
                <p className="text-[11px] text-slate-400">Blocos de Gás, Linhas de Transmissão &amp; Subestações, Ferrovias</p>
              </div>
            </div>

            <div className="flex justify-center text-amber-400">
              <ArrowDown size={20} />
            </div>

            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              2. ETL Engine &amp; Validação Espacial
            </h4>
            <div className="p-3 bg-slate-900 rounded-lg border border-amber-500/30 flex items-center justify-between">
              <div>
                <div className="font-bold text-amber-300">Python / FastAPI ETL &amp; Geocodificador</div>
                <p className="text-[11px] text-slate-400">Normalização topológica, detecção de sobreposições e buffers geodésicos WGS84 (SRID 4326 / EPSG 32736)</p>
              </div>
              <Cpu size={22} className="text-amber-400 shrink-0 ml-3" />
            </div>

            <div className="flex justify-center text-amber-400">
              <ArrowDown size={20} />
            </div>

            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              3. Armazenamento Espacial &amp; Motor PostGIS
            </h4>
            <div className="p-3 bg-slate-900 rounded-lg border border-emerald-500/30 flex items-center justify-between">
              <div>
                <div className="font-bold text-emerald-300">PostgreSQL + PostGIS com Spatial KNN (<code className="text-amber-300">&lt;-&gt;</code>)</div>
                <p className="text-[11px] text-slate-400">Tabelas espaciais: <code className="text-slate-300">licenses, gold_occurrences, railways, edm_substations, gas_blocks</code></p>
              </div>
              <Database size={22} className="text-emerald-400 shrink-0 ml-3" />
            </div>

            <div className="flex justify-center text-amber-400">
              <ArrowDown size={20} />
            </div>

            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              4. Interfaces de Decisão
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-center">
                <Globe size={18} className="mx-auto mb-1 text-cyan-400" />
                <div className="font-bold text-slate-100">Web GIS Map Interativo</div>
                <p className="text-[11px] text-slate-400">Visualização de camadas, buffers e polígonos com Leaflet</p>
              </div>
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-center">
                <ShieldCheck size={18} className="mx-auto mb-1 text-emerald-400" />
                <div className="font-bold text-slate-100">Dashboard &amp; Opportunity Score</div>
                <p className="text-[11px] text-slate-400">Ranking nacional ponderado e dossiês de investimento executivo</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Vantagens do Spatial Indexing PostGIS em Moçambique:
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-[11px] text-slate-300">
              <li><strong>Desempenho Geodésico:</strong> O operador <code className="text-amber-400">&lt;-&gt;</code> permite encontrar a ferrovia e subestação mais próximas em menos de 2 milissegundos utilizando índices R-Tree (GIST).</li>
              <li><strong>Rigor Cadastral:</strong> Distinção automática entre áreas com licenças válidas, expiradas e sobreposições litigiosas para eliminar o risco de investimento em blocos juridicamente inviáveis.</li>
              <li><strong>Escalabilidade Nacional:</strong> Suporte a dezenas de milhares de concessões e ocorrências minerais em todas as 10 províncias de Moçambique.</li>
            </ul>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950/70 flex justify-end">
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
