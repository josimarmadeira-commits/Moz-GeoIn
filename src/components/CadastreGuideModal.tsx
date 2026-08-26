import React from 'react';
import { X, ShieldAlert, CheckCircle2, Clock, AlertCircle, Lock, TreePine, AlertTriangle } from 'lucide-react';
import { CADASTRAL_STATUS_LIST } from '../data/mozambiqueGisData';

interface CadastreGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CadastreGuideModal: React.FC<CadastreGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const guideItems = [
    {
      title: 'Área Totalmente Livre',
      status: 'Livre',
      badge: 'bg-emerald-600 text-white',
      desc: 'Área sem nenhum título cadastral ativo ou pendente no FlexiCadastre/DNGM, e sem sobreposição com áreas de proteção integral. Está 100% elegível para submissão imediata de Licença de Prospecção e Pesquisa (LPP).',
      icon: CheckCircle2,
      color: 'text-emerald-400',
    },
    {
      title: 'Licença Expirada (Caducada)',
      status: 'Expirada',
      badge: 'bg-blue-600 text-white',
      desc: 'Área cujo prazo de validade da licença anterior expirou ou foi cancelada pelo MIREME por incumprimento dos planos de trabalho. Reverteu legalmente para o Estado e pode ser requerida por novo proponente.',
      icon: Clock,
      color: 'text-blue-400',
    },
    {
      title: 'Área Parcialmente Ocupada',
      status: 'Parcialmente ocupada',
      badge: 'bg-amber-500 text-white',
      desc: 'O bloco delimitado possui parte de sua superfície intersectando concessões minerárias artesanais ou certificados de reconhecimento. Exige recorte prévio do perímetro livre disponível.',
      icon: AlertCircle,
      color: 'text-amber-400',
    },
    {
      title: 'Pedido em Análise',
      status: 'Pedido em análise',
      badge: 'bg-indigo-600 text-white',
      desc: 'Existe requerimento anterior de terceiro protocolado na DNGM sob avaliação dos serviços geológicos. Pelo princípio da prioridade temporal (first come, first served), novos pedidos ficam na fila de espera.',
      icon: Clock,
      color: 'text-indigo-400',
    },
    {
      title: 'Concessão Activa',
      status: 'Concessão activa',
      badge: 'bg-rose-600 text-white',
      desc: 'Área com título minerário pleno outorgado pelo Governo e com direitos exclusivos de exploração e lavra em vigor. Indisponível para requisição primária.',
      icon: Lock,
      color: 'text-rose-400',
    },
    {
      title: 'Reserva do Estado',
      status: 'Reserva do Estado',
      badge: 'bg-purple-600 text-white',
      desc: 'Área delimitada pelo Conselho de Ministros para investigação geológica estratégica, concurso público internacional ou interesse soberano da República de Moçambique.',
      icon: ShieldAlert,
      color: 'text-purple-400',
    },
    {
      title: 'Área Ambientalmente Restrita',
      status: 'Área ambientalmente restrita',
      badge: 'bg-red-700 text-white',
      desc: 'Parques Nacionais, Reservas Naturais Integrais ou Zonas Costeiras de Proteção Rigorosa (Lei da Conservação 16/2014). Atividade mineira estritamente proibida por lei.',
      icon: TreePine,
      color: 'text-red-400',
    },
    {
      title: 'Sobreposição de Direitos (Conflito)',
      status: 'Sobreposição de direitos',
      badge: 'bg-orange-600 text-white',
      desc: 'Disputa de delimitação de vértices ou duplicidade histórica de registo cadastral entre requerentes. Bloqueada até decisão administrativa final da Inspecção-Geral do MIREME.',
      icon: AlertTriangle,
      color: 'text-orange-400',
    },
  ];

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100 my-auto">
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/60">
          <div>
            <h2 className="text-base font-bold text-white">Classificação Cadastral Rigorosa de Moçambique</h2>
            <p className="text-xs text-slate-400">
              Distinção legal e operacional de status minerário para evitar falsos blocos disponíveis
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded-lg transition"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {guideItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 hover:border-slate-700 transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon size={16} className={item.color} />
                      <h4 className="text-xs font-bold text-slate-200">{item.title}</h4>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badge}`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/30 text-xs text-slate-300">
            <strong className="text-amber-400 block mb-1">Enquadramento Legal (Lei de Minas n.º 20/2014 &amp; Decreto n.º 31/2015):</strong>
            O sistema classifica cada polígono em conformidade com o Regulamento da Lei de Minas de Moçambique, garantindo que investidores e entidades governamentais analisem apenas áreas com segurança jurídica plena para tramitação na Direcção Nacional de Geologia e Minas (DNGM).
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950/70 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
