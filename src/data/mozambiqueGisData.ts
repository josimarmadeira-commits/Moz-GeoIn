import {
  MineralOpportunity,
  RailwayFeature,
  EdmSubstationFeature,
  TransmissionLineFeature,
  RoadFeature,
  PortFeature,
  ProtectedAreaFeature,
  GasBlockFeature,
  ScoreWeights,
  ScoreBreakdown,
} from '../types';

export const DEFAULT_WEIGHTS: ScoreWeights = {
  geology: 30,
  railway: 20,
  energy: 20,
  road: 10,
  area: 10,
  cadastre: 10,
};

export const PROVINCES_MOZ = [
  'Manica',
  'Tete',
  'Cabo Delgado',
  'Nampula',
  'Niassa',
  'Zambézia',
  'Sofala',
  'Inhambane',
  'Gaza',
  'Maputo',
];

export const MINERALS_LIST = [
  'Ouro',
  'Grafite',
  'Carvão',
  'Areias pesadas',
  'Ferro',
  'Cobre',
  'Níquel',
  'Lítio',
  'Terras raras',
  'Gás natural',
] as const;

export const CADASTRAL_STATUS_LIST = [
  'Livre',
  'Parcialmente ocupada',
  'Expirada',
  'Pedido em análise',
  'Concessão activa',
  'Reserva do Estado',
  'Área ambientalmente restrita',
  'Sobreposição de direitos',
] as const;

export const CADASTRAL_STATUS_COLORS: Record<string, { bg: string; text: string; border: string; badge: string }> = {
  'Livre': { bg: 'bg-emerald-500/10', text: 'text-emerald-700 dark:text-emerald-400', border: 'border-emerald-500/30', badge: 'bg-emerald-600 text-white' },
  'Parcialmente ocupada': { bg: 'bg-amber-500/10', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-500/30', badge: 'bg-amber-500 text-white' },
  'Expirada': { bg: 'bg-blue-500/10', text: 'text-blue-700 dark:text-blue-400', border: 'border-blue-500/30', badge: 'bg-blue-600 text-white' },
  'Pedido em análise': { bg: 'bg-indigo-500/10', text: 'text-indigo-700 dark:text-indigo-400', border: 'border-indigo-500/30', badge: 'bg-indigo-600 text-white' },
  'Concessão activa': { bg: 'bg-rose-500/10', text: 'text-rose-700 dark:text-rose-400', border: 'border-rose-500/30', badge: 'bg-rose-600 text-white' },
  'Reserva do Estado': { bg: 'bg-purple-500/10', text: 'text-purple-700 dark:text-purple-400', border: 'border-purple-500/30', badge: 'bg-purple-600 text-white' },
  'Área ambientalmente restrita': { bg: 'bg-red-500/10', text: 'text-red-700 dark:text-red-400', border: 'border-red-500/30', badge: 'bg-red-700 text-white' },
  'Sobreposição de direitos': { bg: 'bg-orange-500/10', text: 'text-orange-700 dark:text-orange-400', border: 'border-orange-500/30', badge: 'bg-orange-600 text-white' },
};

export const MINERAL_ICONS_CONFIG: Record<string, { color: string; hex: string }> = {
  'Ouro': { color: 'text-amber-500', hex: '#f59e0b' },
  'Grafite': { color: 'text-zinc-600 dark:text-zinc-300', hex: '#4b5563' },
  'Carvão': { color: 'text-neutral-800 dark:text-neutral-200', hex: '#1f2937' },
  'Areias pesadas': { color: 'text-yellow-600', hex: '#ca8a04' },
  'Ferro': { color: 'text-red-600', hex: '#dc2626' },
  'Cobre': { color: 'text-orange-600', hex: '#ea580c' },
  'Níquel': { color: 'text-emerald-600', hex: '#059669' },
  'Lítio': { color: 'text-cyan-600', hex: '#0891b2' },
  'Terras raras': { color: 'text-purple-600', hex: '#9333ea' },
  'Gás natural': { color: 'text-blue-500', hex: '#3b82f6' },
};

// Raw initial database of opportunities
export const RAW_OPPORTUNITIES: Omit<MineralOpportunity, 'score' | 'scoreBreakdown'>[] = [
  {
    id: 'MOZ-001',
    name: 'Munhena Este - Cinturão de Manica',
    mineral: 'Ouro',
    secondaryMinerals: ['Prata', 'Cobre'],
    province: 'Manica',
    district: 'Manica',
    lat: -18.932,
    lng: 32.865,
    areaKm2: 18.6,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Cinturão Orogénico de Manica (Arqueano)',
    geologyFormation: 'Formação Macequece - Sequência de Greenstone e veios de quartzo aurífero',
    distanceRailwayKm: 14.2,
    nearestRailwayName: 'Linha de Machipanda (Beira - Machipanda)',
    distanceEdmKm: 37.8,
    nearestEdmSubstation: 'Subestação Manica 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 6.4,
    nearestRoadName: 'Estrada Nacional EN6',
    distancePortKm: 284,
    nearestPortName: 'Porto da Beira',
    boundaryCoordinates: [
      [-18.91, 32.84],
      [-18.91, 32.89],
      [-18.95, 32.89],
      [-18.95, 32.84],
    ],
    notes: 'Zona com mineralização lode-gold em veios de quartzo cisalhados, histórico de aluviões fluviais no Rio Revue. Área sem licença concorrente em vigor.',
    dossierSummary: 'Excelente oportunidade de ouro filoniano e aluvionar com acesso logístico imediato pela EN6 e Linha de Machipanda.',
  },
  {
    id: 'MOZ-002',
    name: 'Chua Aluviões Norte',
    mineral: 'Ouro',
    secondaryMinerals: ['Prata'],
    province: 'Manica',
    district: 'Manica',
    lat: -18.985,
    lng: 32.812,
    areaKm2: 24.2,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Ocorrência Confirmada',
    geologyUnit: 'Grupo de Manica',
    geologyFormation: 'Metassedimentos e metabasitos cisalhados com aluviões quaternárias espessas',
    distanceRailwayKm: 9.8,
    nearestRailwayName: 'Linha de Machipanda (Beira - Machipanda)',
    distanceEdmKm: 22.4,
    nearestEdmSubstation: 'Subestação Manica 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 4.1,
    nearestRoadName: 'Estrada Regional R440 / EN6',
    distancePortKm: 292,
    nearestPortName: 'Porto da Beira',
    boundaryCoordinates: [
      [-18.96, 32.79],
      [-18.96, 32.83],
      [-19.01, 32.83],
      [-19.01, 32.79],
    ],
    notes: 'Terraço aluvionar de alta densidade de ouro com teores históricos de 0.8 a 2.4 g/m³. Área totalmente livre no cadastro DNGM.',
    dossierSummary: 'Depósito aluvionar e eluvionar raso, ideal para operação de início rápido.',
  },
  {
    id: 'MOZ-003',
    name: 'Chifumbaze Ouro & Cobre',
    mineral: 'Ouro',
    secondaryMinerals: ['Cobre', 'Bismuto'],
    province: 'Tete',
    district: 'Chiuta',
    lat: -15.083,
    lng: 32.912,
    areaKm2: 42.0,
    cadastralStatus: 'Expirada',
    licenseCode: 'LPP-8492-EXP',
    licenseHolder: 'Ex-Sociedade Aurífera Chiuta (Caducada 2024)',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Terreno de Chifumbaze (Proterozóico)',
    geologyFormation: 'Gnaisses graníticos com intrusões quartzo-turmalina e sulfuretos auríferos',
    distanceRailwayKm: 18.5,
    nearestRailwayName: 'Corredor de Nacala (Moatize - Nampula)',
    distanceEdmKm: 46.2,
    nearestEdmSubstation: 'Subestação Matambo / Moatize 220kV',
    substationVoltageKv: 220,
    distanceRoadKm: 11.2,
    nearestRoadName: 'Estrada Nacional EN7',
    distancePortKm: 580,
    nearestPortName: 'Porto de Nacala',
    boundaryCoordinates: [
      [-15.05, 32.88],
      [-15.05, 32.94],
      [-15.12, 32.94],
      [-15.12, 32.88],
    ],
    notes: 'Antiga concessão histórica expirada e revertida para o Estado. Amostragens de superfície indicam 3.5 g/t Au e 1.2% Cu.',
    dossierSummary: 'Grande bloco de alta prioridade em Tete com licença caducada apta para novo pedido LPP imediato.',
  },
  {
    id: 'MOZ-004',
    name: 'Bandire Sul - Revue Orogénico',
    mineral: 'Ouro',
    province: 'Manica',
    district: 'Sussundenga',
    lat: -19.412,
    lng: 33.195,
    areaKm2: 31.5,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Cinturão de Moçambique / Contacto Gondwana',
    geologyFormation: 'Xistos micáceos, xistos grafitosos e lentes de quartzo fumado',
    distanceRailwayKm: 38.0,
    nearestRailwayName: 'Linha de Machipanda',
    distanceEdmKm: 44.0,
    nearestEdmSubstation: 'Subestação Chimoio 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 8.5,
    nearestRoadName: 'Estrada R214 / EN260',
    distancePortKm: 250,
    nearestPortName: 'Porto da Beira',
    boundaryCoordinates: [
      [-19.38, 33.16],
      [-19.38, 33.23],
      [-19.45, 33.23],
      [-19.45, 33.16],
    ],
    notes: 'Zona tectonicamente estruturada no vale do Rio Búzi/Bandire, rica em ocorrências primárias de ouro orogénico.',
    dossierSummary: 'Bloco virgem com forte anomalia aerogeofísica magnética e radiométrica.',
  },
  {
    id: 'MOZ-005',
    name: 'Zumbo Alto Zambeze Ouro',
    mineral: 'Ouro',
    secondaryMinerals: ['Platina', 'Ferro'],
    province: 'Tete',
    district: 'Zumbo',
    lat: -15.589,
    lng: 30.521,
    areaKm2: 58.0,
    cadastralStatus: 'Parcialmente ocupada',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Complexo de Messalo / Zambeze',
    geologyFormation: 'Formações de ferro bandado (BIF) e rochas metavulcânicas auríferas',
    distanceRailwayKm: 145.0,
    nearestRailwayName: 'Linha de Sena',
    distanceEdmKm: 88.0,
    nearestEdmSubstation: 'Subestação Songo / Cahora Bassa 400kV',
    substationVoltageKv: 400,
    distanceRoadKm: 19.5,
    nearestRoadName: 'Estrada Regional R231',
    distancePortKm: 780,
    nearestPortName: 'Porto da Beira',
    boundaryCoordinates: [
      [-15.54, 30.48],
      [-15.54, 30.56],
      [-15.63, 30.56],
      [-15.63, 30.48],
    ],
    notes: 'Parte leste possui licença artesanal em vigor; área oeste de 35 km² encontra-se disponível.',
    dossierSummary: 'Vasto potencial geológico em cinturão de ferro bandado e ouro estilo orogénico.',
  },
  {
    id: 'MOZ-006',
    name: 'Mavago Norte - Ouro & Lítio',
    mineral: 'Ouro',
    secondaryMinerals: ['Lítio', 'Tântalo'],
    province: 'Niassa',
    district: 'Mavago',
    lat: -12.451,
    lng: 36.321,
    areaKm2: 65.4,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Média prospectividade',
    geologyUnit: 'Complexo de Marrupa (Proterozóico)',
    geologyFormation: 'Pegmatitos e veios de quartzo hidrotermal em gnaisses anfibolíticos',
    distanceRailwayKm: 98.0,
    nearestRailwayName: 'Linha Cuamba - Lichinga (Ramal de Nacala)',
    distanceEdmKm: 62.0,
    nearestEdmSubstation: 'Subestação Lichinga 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 24.0,
    nearestRoadName: 'Estrada R1204',
    distancePortKm: 620,
    nearestPortName: 'Porto de Pemba',
    boundaryCoordinates: [
      [-12.41, 36.28],
      [-12.41, 36.36],
      [-12.49, 36.36],
      [-12.49, 36.28],
    ],
    notes: 'Região fronteiriça com alta dotação mineral em pegmatitos raros e aluviões auríferas do Rio Lugenda.',
    dossierSummary: 'Área com grande potencial para consórcio de ouro e minerais críticos para transição energética.',
  },
  {
    id: 'MOZ-007',
    name: 'Balama Este Grafite & Vanádio',
    mineral: 'Grafite',
    secondaryMinerals: ['Vanádio'],
    province: 'Cabo Delgado',
    district: 'Balama',
    lat: -13.342,
    lng: 38.614,
    areaKm2: 34.0,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Cinturão de Moçambique / Grupo de Lurio',
    geologyFormation: 'Xistos grafitosos de alto teor de carbono grafitizado (TGC 12-18%)',
    distanceRailwayKm: 115.0,
    nearestRailwayName: 'Corredor de Nacala (Estação Ribáuè/Nampula)',
    distanceEdmKm: 48.0,
    nearestEdmSubstation: 'Subestação Montepuez 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 5.2,
    nearestRoadName: 'Estrada Nacional EN242 / EN14',
    distancePortKm: 240,
    nearestPortName: 'Porto de Pemba',
    boundaryCoordinates: [
      [-13.31, 38.58],
      [-13.31, 38.65],
      [-13.37, 38.65],
      [-13.37, 38.58],
    ],
    notes: 'Mesmo horizonte estratigráfico do depósito de classe mundial de Balama (Syrah). Área totalmente livre no cadastro.',
    dossierSummary: 'Grafite de alta pureza e flocos graúdos (Jumbo flake) para ânodos de baterias elétricas.',
  },
  {
    id: 'MOZ-008',
    name: 'Ancuabe Sul Flake Graphite',
    mineral: 'Grafite',
    province: 'Cabo Delgado',
    district: 'Ancuabe',
    lat: -12.981,
    lng: 39.865,
    areaKm2: 22.8,
    cadastralStatus: 'Expirada',
    licenseCode: 'EXP-ANC-441',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Complexo de Xixano',
    geologyFormation: 'Gnaisses grafitosos de alta cristalização',
    distanceRailwayKm: 140.0,
    nearestRailwayName: 'Corredor de Nacala',
    distanceEdmKm: 18.0,
    nearestEdmSubstation: 'Subestação Pemba / Ancuabe 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 3.5,
    nearestRoadName: 'Estrada Nacional EN1',
    distancePortKm: 65,
    nearestPortName: 'Porto de Pemba',
    boundaryCoordinates: [
      [-12.95, 39.83],
      [-12.95, 39.90],
      [-13.01, 39.90],
      [-13.01, 39.83],
    ],
    notes: 'Apenas a 65 km do Porto de Pemba e a 18 km da subestação EDM. Licença antiga caducada em 2025.',
    dossierSummary: 'Excepcional proximidade portuária e energética para projeto de grafite de rápida entrada em produção.',
  },
  {
    id: 'MOZ-009',
    name: 'Moatize Norte Carvão Metalúrgico',
    mineral: 'Carvão',
    secondaryMinerals: ['Metano em Camadas de Carvão'],
    province: 'Tete',
    district: 'Moatize',
    lat: -16.082,
    lng: 33.745,
    areaKm2: 52.0,
    cadastralStatus: 'Pedido em análise',
    licenseCode: 'REQ-DNGM-9921',
    licenseHolder: 'Consórcio Mineral de Benga (Pendente)',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Bacia Sedimentar do Karoo (Permiano)',
    geologyFormation: 'Formação Moatize - Camadas Chipanga e Bananeiras',
    distanceRailwayKm: 6.2,
    nearestRailwayName: 'Linha de Sena (Moatize - Porto da Beira)',
    distanceEdmKm: 12.5,
    nearestEdmSubstation: 'Subestação Matambo / Moatize 220kV',
    substationVoltageKv: 220,
    distanceRoadKm: 2.8,
    nearestRoadName: 'Estrada Nacional EN7',
    distancePortKm: 560,
    nearestPortName: 'Porto da Beira',
    boundaryCoordinates: [
      [-16.04, 33.71],
      [-16.04, 33.78],
      [-16.12, 33.78],
      [-16.12, 33.71],
    ],
    notes: 'Bloco contíguo às minas de Benga e Moatize com carvão coqueificável (coking coal) de alto poder calorífico.',
    dossierSummary: 'Área com pedido sob análise técnica no MIREME; infraestrutura pesada plenamente consolidada.',
  },
  {
    id: 'MOZ-010',
    name: 'Moma Sul Areias Pesadas & Titânio',
    mineral: 'Areias pesadas',
    secondaryMinerals: ['Ilmenite', 'Zircão', 'Rútilo'],
    province: 'Nampula',
    district: 'Moma',
    lat: -16.712,
    lng: 39.215,
    areaKm2: 85.0,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Cordão Litoral Quaternário de Moçambique',
    geologyFormation: 'Depósitos de dunas costeiras ricas em minerais pesados (THM 4.5 - 7.8%)',
    distanceRailwayKm: 130.0,
    nearestRailwayName: 'Corredor de Nacala',
    distanceEdmKm: 32.0,
    nearestEdmSubstation: 'Subestação Moma / Larde 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 9.0,
    nearestRoadName: 'Estrada R1102 / Litoral',
    distancePortKm: 160,
    nearestPortName: 'Porto de Angoche / Nacala',
    boundaryCoordinates: [
      [-16.66, 39.16],
      [-16.66, 39.27],
      [-16.76, 39.27],
      [-16.76, 39.16],
    ],
    notes: 'Extensão sul do cinturão de areias pesadas de Moma (Kenmare). Área livre de concessões ativas.',
    dossierSummary: 'Gigantesca jazida de ilmenite e zircão com acesso à costa para terminal marítimo direto.',
  },
  {
    id: 'MOZ-011',
    name: 'Chibuto Este Areias de Titânio',
    mineral: 'Areias pesadas',
    secondaryMinerals: ['Zircão', 'Ilmenite'],
    province: 'Gaza',
    district: 'Chibuto',
    lat: -24.712,
    lng: 33.562,
    areaKm2: 44.0,
    cadastralStatus: 'Concessão activa',
    licenseCode: 'CM-614-ACT',
    licenseHolder: 'Dingsheng Minerals S.A.',
    licenseExpiry: '2042-11-15',
    geologicalPotential: 'Ocorrência Confirmada',
    geologyUnit: 'Formação de Chibuto (Plistocénico)',
    geologyFormation: 'Areias vermelhas dunares com altos teores de dióxido de titânio (TiO2)',
    distanceRailwayKm: 42.0,
    nearestRailwayName: 'Linha do Limpopo (Chokwe - Maputo)',
    distanceEdmKm: 14.0,
    nearestEdmSubstation: 'Subestação Chibuto 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 4.0,
    nearestRoadName: 'Estrada R245 / EN1',
    distancePortKm: 210,
    nearestPortName: 'Porto de Maputo / Chongoene',
    boundaryCoordinates: [
      [-24.67, 33.52],
      [-24.67, 33.60],
      [-24.75, 33.60],
      [-24.75, 33.52],
    ],
    notes: 'Concessão minerária em produção ativa com porto dedicado em Chongoene.',
    dossierSummary: 'Área com direitos minerários consolidados e operação de fundição e concentração em marcha.',
  },
  {
    id: 'MOZ-012',
    name: 'Alto Molócuè - Muiane Lítio & Tântalo',
    mineral: 'Lítio',
    secondaryMinerals: ['Tântalo', 'Berilo', 'Césio'],
    province: 'Zambézia',
    district: 'Alto Molócuè',
    lat: -15.742,
    lng: 37.685,
    areaKm2: 29.5,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Província Pegmatítica de Alto Ligonha (Pan-Africano)',
    geologyFormation: 'Pegmatitos zonados do tipo LCT (Lítio-Césio-Tântalo) com espodumena e lepidolite',
    distanceRailwayKm: 82.0,
    nearestRailwayName: 'Corredor de Nacala (Estação Cuamba/Nampula)',
    distanceEdmKm: 21.0,
    nearestEdmSubstation: 'Subestação Alto Molócuè 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 6.8,
    nearestRoadName: 'Estrada Nacional EN1',
    distancePortKm: 340,
    nearestPortName: 'Porto de Nacala / Quelimane',
    boundaryCoordinates: [
      [-15.71, 37.65],
      [-15.71, 37.72],
      [-15.77, 37.72],
      [-15.77, 37.65],
    ],
    notes: 'Coração da famosa província de pegmatitos de Moçambique, com histórico de exploração de tântalo e novos indícios de espodumena.',
    dossierSummary: 'Prioridade máxima para cadeia de valor de baterias de lítio com subestação EDM muito próxima.',
  },
  {
    id: 'MOZ-013',
    name: 'Monte Muambe Terras Raras & Nióbio',
    mineral: 'Terras raras',
    secondaryMinerals: ['Nióbio', 'Fosfatos', 'Fluorite'],
    province: 'Tete',
    district: 'Moatize',
    lat: -16.321,
    lng: 33.912,
    areaKm2: 36.0,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Complexo Alcalino-Carbonatítico de Monte Muambe (Cretáceo)',
    geologyFormation: 'Carbonatito vulcânico circular enriquecido em Neodímio (Nd), Praseodímio (Pr) e Nióbio',
    distanceRailwayKm: 19.5,
    nearestRailwayName: 'Linha de Sena (Moatize - Beira)',
    distanceEdmKm: 28.0,
    nearestEdmSubstation: 'Subestação Matambo 220kV',
    substationVoltageKv: 220,
    distanceRoadKm: 8.0,
    nearestRoadName: 'Estrada EN7',
    distancePortKm: 540,
    nearestPortName: 'Porto da Beira',
    boundaryCoordinates: [
      [-16.29, 33.88],
      [-16.29, 33.95],
      [-16.35, 33.95],
      [-16.35, 33.88],
    ],
    notes: 'Estrutura de carbonatito com diâmetro de 6 km. Análises de laboratório mostram altas concentrações de óxidos de terras raras magnéticas (TREO > 2.5%).',
    dossierSummary: 'Depósito estratégico de terras raras pesadas e leves para ímãs permanentes e turbinas eólicas.',
  },
  {
    id: 'MOZ-014',
    name: 'Gorongosa Borda Oeste - Reserva do Estado',
    mineral: 'Ouro',
    province: 'Sofala',
    district: 'Gorongosa',
    lat: -18.721,
    lng: 34.312,
    areaKm2: 48.0,
    cadastralStatus: 'Reserva do Estado',
    geologicalPotential: 'Média prospectividade',
    geologyUnit: 'Rift Este Africano / Bacia do Urema',
    geologyFormation: 'Sedimentos aluvionares e rochas cristalinas',
    distanceRailwayKm: 55.0,
    nearestRailwayName: 'Linha de Sena',
    distanceEdmKm: 38.0,
    nearestEdmSubstation: 'Subestação Dondo / Chimoio 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 12.0,
    nearestRoadName: 'Estrada Nacional EN1',
    distancePortKm: 160,
    nearestPortName: 'Porto da Beira',
    boundaryCoordinates: [
      [-18.68, 34.28],
      [-18.68, 34.35],
      [-18.76, 34.35],
      [-18.76, 34.28],
    ],
    notes: 'Área reservada pelo Conselho de Ministros para estudos estratégicos e zona tampão ecológica.',
    dossierSummary: 'Não disponível para emissão imediata de títulos mineiros privados.',
  },
  {
    id: 'MOZ-015',
    name: 'Niassa Parque Sul - Restrição Ambiental',
    mineral: 'Ouro',
    secondaryMinerals: ['Rubis', 'Turmalinas'],
    province: 'Niassa',
    district: 'Mecanhelas / Marrupa',
    lat: -12.121,
    lng: 37.451,
    areaKm2: 92.0,
    cadastralStatus: 'Área ambientalmente restrita',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Complexo de Marrupa',
    geologyFormation: 'Pegmatitos e veios de quartzo aurífero em zona de floresta miombo',
    distanceRailwayKm: 180.0,
    nearestRailwayName: 'Corredor de Nacala',
    distanceEdmKm: 110.0,
    nearestEdmSubstation: 'Subestação Cuamba 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 45.0,
    nearestRoadName: 'Estrada R1201',
    distancePortKm: 510,
    nearestPortName: 'Porto de Pemba',
    boundaryCoordinates: [
      [-12.07, 37.40],
      [-12.07, 37.50],
      [-12.17, 37.50],
      [-12.17, 37.40],
    ],
    notes: 'Sobreposição total com a Reserva Especial do Niassa. Atividade mineira estritamente proibida por lei ambiental.',
    dossierSummary: 'Bloqueio legal intransponível para mineração convencional.',
  },
  {
    id: 'MOZ-016',
    name: 'Ribáuè Lítio & Feldspatos',
    mineral: 'Lítio',
    secondaryMinerals: ['Nióbio', 'Tântalo'],
    province: 'Nampula',
    district: 'Ribáuè',
    lat: -14.952,
    lng: 38.312,
    areaKm2: 26.5,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Cinturão de Nampula (Mesoproterozóico)',
    geologyFormation: 'Campos de pegmatitos graníticos LCT com espodumena e lepidolite',
    distanceRailwayKm: 11.0,
    nearestRailwayName: 'Corredor de Nacala (Estação Ribáuè)',
    distanceEdmKm: 16.5,
    nearestEdmSubstation: 'Subestação Ribáuè / Nampula 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 4.2,
    nearestRoadName: 'Estrada Nacional EN13',
    distancePortKm: 220,
    nearestPortName: 'Porto de Nacala',
    boundaryCoordinates: [
      [-14.92, 38.28],
      [-14.92, 38.34],
      [-14.98, 38.34],
      [-14.98, 38.28],
    ],
    notes: 'Excepcional alinhamento com a ferrovia de Nacala (11 km) e EN13. Bloco totalmente livre para requisição LPP.',
    dossierSummary: 'Score logístico de topo com ferrovia pesada de Nacala conectada diretamente ao porto de águas profundas.',
  },
  {
    id: 'MOZ-017',
    name: 'Buzi Onshore Bloco de Gás Natural',
    mineral: 'Gás natural',
    secondaryMinerals: ['Condensados'],
    province: 'Sofala',
    district: 'Búzi',
    lat: -20.012,
    lng: 34.612,
    areaKm2: 120.0,
    cadastralStatus: 'Concessão activa',
    licenseCode: 'EPCC-BUZI-01',
    licenseHolder: 'Buzi Hydrocarbons Pte Ltd / ENH',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Bacia Sedimentar de Moçambique (Onshore)',
    geologyFormation: 'Formação Grudja Superior e Inferior - Arenitos de reservatório gasífero',
    distanceRailwayKm: 28.0,
    nearestRailwayName: 'Linha de Machipanda',
    distanceEdmKm: 31.0,
    nearestEdmSubstation: 'Subestação Dondo 220kV',
    substationVoltageKv: 220,
    distanceRoadKm: 12.0,
    nearestRoadName: 'Estrada Nacional EN6 / R251',
    distancePortKm: 45,
    nearestPortName: 'Porto da Beira',
    boundaryCoordinates: [
      [-19.95, 34.55],
      [-19.95, 34.68],
      [-20.08, 34.68],
      [-20.08, 34.55],
    ],
    notes: 'Poços exploratórios Búzi-1 e BD-2 confirmaram fluxo de gás natural de alta qualidade comercial.',
    dossierSummary: 'Concessão de hidrocarbonetos onshore em fase de desenvolvimento para geração termoelétrica.',
  },
  {
    id: 'MOZ-018',
    name: 'Pande & Temane Gás & Condensados',
    mineral: 'Gás natural',
    province: 'Inhambane',
    district: 'Govuro / Inhassoro',
    lat: -21.612,
    lng: 35.125,
    areaKm2: 240.0,
    cadastralStatus: 'Concessão activa',
    licenseCode: 'PPA-TEMANE-SASOL',
    licenseHolder: 'Sasol Petroleum Temane / ENH',
    geologicalPotential: 'Ocorrência Confirmada',
    geologyUnit: 'Bacia de Moçambique Central',
    geologyFormation: 'Arenitos de Grudja com gás doce (Methane 96%)',
    distanceRailwayKm: 190.0,
    nearestRailwayName: 'Linha do Limpopo',
    distanceEdmKm: 8.0,
    nearestEdmSubstation: 'Central Térmica e Subestação de Temane 400kV',
    substationVoltageKv: 400,
    distanceRoadKm: 5.0,
    nearestRoadName: 'Estrada Nacional EN1',
    distancePortKm: 420,
    nearestPortName: 'Porto de Maputo',
    notes: 'Polo energético central de Moçambique com gasoduto ROMPCO para Maputo e África do Sul, e linha CTT 400kV para Maputo.',
    dossierSummary: 'Maior polo de produção de gás onshore em Moçambique com infraestrutura energética integrada.',
  },
  {
    id: 'MOZ-019',
    name: 'Changara Ferro & Cobre',
    mineral: 'Ferro',
    secondaryMinerals: ['Cobre', 'Ouro'],
    province: 'Tete',
    district: 'Changara',
    lat: -16.482,
    lng: 33.152,
    areaKm2: 38.4,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Complexo de Tete (Suíte Gabro-Anortosítica)',
    geologyFormation: 'Titano-magnetite maciça e estratiforme com teores de Fe de 50-62%',
    distanceRailwayKm: 26.0,
    nearestRailwayName: 'Linha de Sena (Ramal Moatize)',
    distanceEdmKm: 24.0,
    nearestEdmSubstation: 'Subestação Matambo 220kV',
    substationVoltageKv: 220,
    distanceRoadKm: 3.2,
    nearestRoadName: 'Estrada Nacional EN7',
    distancePortKm: 510,
    nearestPortName: 'Porto da Beira',
    boundaryCoordinates: [
      [-16.45, 33.12],
      [-16.45, 33.19],
      [-16.52, 33.19],
      [-16.52, 33.12],
    ],
    notes: 'Jazida magnetítica de alto teor com titânio e vanádio associados. Acesso direto via EN7.',
    dossierSummary: 'Excelente alvo de minério de ferro para siderurgia regional ou exportação via Linha de Sena.',
  },
  {
    id: 'MOZ-020',
    name: 'Penhalonga Ouro & Prata Histórico',
    mineral: 'Ouro',
    secondaryMinerals: ['Prata', 'Chumbo', 'Zinco'],
    province: 'Manica',
    district: 'Manica',
    lat: -18.892,
    lng: 32.712,
    areaKm2: 15.2,
    cadastralStatus: 'Sobreposição de direitos',
    licenseCode: 'CONFL-MAN-09',
    geologicalPotential: 'Depósito Histórico',
    geologyUnit: 'Cinturão de Manica / Penhalonga Valley',
    geologyFormation: 'Veios de quartzo polimetálicos cisalhados de alto teor (Au > 8 g/t)',
    distanceRailwayKm: 7.5,
    nearestRailwayName: 'Linha de Machipanda',
    distanceEdmKm: 14.0,
    nearestEdmSubstation: 'Subestação Manica 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 1.8,
    nearestRoadName: 'Estrada EN6 / Estrada Fronteira',
    distancePortKm: 295,
    nearestPortName: 'Porto da Beira',
    notes: 'Área com disputa de delimitação de coordenadas entre duas cooperativas minerárias e uma empresa júnior.',
    dossierSummary: 'Necessária mediação cadastral prévia junto à Inspecção-Geral do MIREME antes de qualquer transação.',
  },
  {
    id: 'MOZ-021',
    name: 'Pebane Areias de Ilmenite Norte',
    mineral: 'Areias pesadas',
    secondaryMinerals: ['Zircão', 'Monazite'],
    province: 'Zambézia',
    district: 'Pebane',
    lat: -17.251,
    lng: 38.125,
    areaKm2: 62.0,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Cordão Litoral Quaternário de Pebane',
    geologyFormation: 'Areias costeiras ricas em ilmenite e rútilo com baixo teor de impurezas',
    distanceRailwayKm: 170.0,
    nearestRailwayName: 'Linha de Sena / Moatize-Macuse (Projetada)',
    distanceEdmKm: 27.0,
    nearestEdmSubstation: 'Subestação Pebane 110kV',
    substationVoltageKv: 110,
    distanceRoadKm: 7.2,
    nearestRoadName: 'Estrada R1104',
    distancePortKm: 190,
    nearestPortName: 'Porto de Quelimane',
    boundaryCoordinates: [
      [-17.21, 38.08],
      [-17.21, 38.17],
      [-17.29, 38.17],
      [-17.29, 38.08],
    ],
    notes: 'Costa central da Zambézia com recursos estimados em mais de 150 milhões de toneladas de minerais pesados.',
    dossierSummary: 'Oportunidade costeira livre com fácil transporte marítimo via barcaças.',
  },
  {
    id: 'MOZ-022',
    name: 'Chifunde Níquel & Cobre Sulfuretos',
    mineral: 'Níquel',
    secondaryMinerals: ['Cobre', 'Cobalto', 'Platinóides'],
    province: 'Tete',
    district: 'Chifunde',
    lat: -14.812,
    lng: 32.125,
    areaKm2: 47.0,
    cadastralStatus: 'Livre',
    geologicalPotential: 'Alta prospectividade',
    geologyUnit: 'Faixa Móvel do Zambeze',
    geologyFormation: 'Corpos ultramáficos serpentinizados com sulfuretos disseminados de Ni-Cu',
    distanceRailwayKm: 65.0,
    nearestRailwayName: 'Corredor de Nacala (Extensão Tete)',
    distanceEdmKm: 52.0,
    nearestEdmSubstation: 'Subestação Matambo 220kV',
    substationVoltageKv: 220,
    distanceRoadKm: 14.0,
    nearestRoadName: 'Estrada R220',
    distancePortKm: 640,
    nearestPortName: 'Porto de Nacala',
    boundaryCoordinates: [
      [-14.77, 32.08],
      [-14.77, 32.17],
      [-14.86, 32.17],
      [-14.86, 32.08],
    ],
    notes: 'Anomalias de níquel em solo de até 0.65% Ni e 0.4% Cu. Bloco contíguo à fronteira com Zâmbia.',
    dossierSummary: 'Projeto de níquel de alta pureza para cátodos de baterias de veículos elétricos.',
  },
];

// Calculate score for a single opportunity based on current weights
export function calculateOpportunityScore(
  item: Omit<MineralOpportunity, 'score' | 'scoreBreakdown'>,
  weights: ScoreWeights = DEFAULT_WEIGHTS
): { score: number; scoreBreakdown: ScoreBreakdown } {
  // 1. Geology Score (0-100)
  let geologyScore = 60;
  if (item.geologicalPotential === 'Alta prospectividade') geologyScore = 92;
  else if (item.geologicalPotential === 'Ocorrência Confirmada') geologyScore = 98;
  else if (item.geologicalPotential === 'Depósito Histórico') geologyScore = 85;
  else if (item.geologicalPotential === 'Média prospectividade') geologyScore = 68;

  // 2. Railway Score (0-100) -> closer is better
  let railwayScore = 10;
  if (item.distanceRailwayKm <= 10) railwayScore = 100;
  else if (item.distanceRailwayKm <= 20) railwayScore = 88;
  else if (item.distanceRailwayKm <= 40) railwayScore = 72;
  else if (item.distanceRailwayKm <= 75) railwayScore = 55;
  else if (item.distanceRailwayKm <= 120) railwayScore = 35;
  else railwayScore = Math.max(5, Math.round(100 - (item.distanceRailwayKm / 2)));

  // 3. Energy Score (0-100) -> distance + voltage bonus
  let energyScore = 10;
  if (item.distanceEdmKm <= 15) energyScore = 95;
  else if (item.distanceEdmKm <= 30) energyScore = 85;
  else if (item.distanceEdmKm <= 50) energyScore = 72;
  else if (item.distanceEdmKm <= 80) energyScore = 50;
  else energyScore = Math.max(5, Math.round(100 - item.distanceEdmKm));
  if (item.substationVoltageKv >= 220) energyScore = Math.min(100, energyScore + 8);

  // 4. Road Score (0-100)
  let roadScore = 20;
  if (item.distanceRoadKm <= 5) roadScore = 95;
  else if (item.distanceRoadKm <= 10) roadScore = 85;
  else if (item.distanceRoadKm <= 20) roadScore = 70;
  else roadScore = Math.max(10, Math.round(100 - (item.distanceRoadKm * 3)));

  // 5. Area Score (0-100) -> 10 to 60 km2 is sweet spot
  let areaScore = 50;
  if (item.areaKm2 >= 15 && item.areaKm2 <= 70) areaScore = 90;
  else if (item.areaKm2 > 70) areaScore = 95;
  else if (item.areaKm2 >= 5) areaScore = 70;
  else areaScore = 45;

  // 6. Cadastre Score (0-100)
  let cadastreScore = 20;
  if (item.cadastralStatus === 'Livre') cadastreScore = 100;
  else if (item.cadastralStatus === 'Expirada') cadastreScore = 92;
  else if (item.cadastralStatus === 'Parcialmente ocupada') cadastreScore = 60;
  else if (item.cadastralStatus === 'Pedido em análise') cadastreScore = 45;
  else if (item.cadastralStatus === 'Concessão activa') cadastreScore = 25;
  else if (item.cadastralStatus === 'Sobreposição de direitos') cadastreScore = 15;
  else if (item.cadastralStatus === 'Reserva do Estado') cadastreScore = 10;
  else if (item.cadastralStatus === 'Área ambientalmente restrita') cadastreScore = 0;

  const totalWeight = weights.geology + weights.railway + weights.energy + weights.road + weights.area + weights.cadastre;
  const weightedSum =
    (geologyScore * weights.geology) +
    (railwayScore * weights.railway) +
    (energyScore * weights.energy) +
    (roadScore * weights.road) +
    (areaScore * weights.area) +
    (cadastreScore * weights.cadastre);

  const finalScore = Math.round(weightedSum / (totalWeight || 100));

  return {
    score: Math.min(100, Math.max(0, finalScore)),
    scoreBreakdown: {
      geology: geologyScore,
      railway: railwayScore,
      energy: energyScore,
      road: roadScore,
      area: areaScore,
      cadastre: cadastreScore,
    },
  };
}

// Generate the fully populated opportunities array
export function getCalculatedOpportunities(weights: ScoreWeights = DEFAULT_WEIGHTS): MineralOpportunity[] {
  return RAW_OPPORTUNITIES.map((raw) => {
    const { score, scoreBreakdown } = calculateOpportunityScore(raw, weights);
    return {
      ...raw,
      score,
      scoreBreakdown,
    };
  }).sort((a, b) => b.score - a.score);
}

// Railway Geometries in Mozambique
export const RAILWAY_NETWORKS: RailwayFeature[] = [
  {
    id: 'RL-MACHIPANDA',
    name: 'Linha de Machipanda',
    corridor: 'Corredor da Beira',
    gaugeMm: 1067,
    status: 'Operacional',
    lengthKm: 317,
    description: 'Liga o Porto da Beira a Chimoio, Manica e fronteira com Zimbabwe.',
    coordinates: [
      [-19.832, 34.838], // Beira Porto
      [-19.612, 34.612], // Dondo
      [-19.342, 33.912], // Gondola
      [-19.112, 33.452], // Chimoio
      [-18.932, 32.865], // Manica
      [-18.912, 32.685], // Machipanda
    ],
  },
  {
    id: 'RL-SENA',
    name: 'Linha de Sena',
    corridor: 'Corredor de Sena / Vale do Zambeze',
    gaugeMm: 1067,
    status: 'Operacional',
    lengthKm: 575,
    description: 'Principal ferrovia para transporte de carvão das minas de Moatize até ao Porto da Beira.',
    coordinates: [
      [-16.112, 33.725], // Moatize
      [-16.182, 33.612], // Tete
      [-16.892, 34.712], // Mutarara / Ponte Dona Ana
      [-17.782, 35.252], // Caia
      [-18.412, 35.012], // Inhamitanga
      [-19.612, 34.612], // Dondo
      [-19.832, 34.838], // Beira Porto
    ],
  },
  {
    id: 'RL-NACALA',
    name: 'Corredor de Nacala',
    corridor: 'Corredor Integrado de Nacala (CDN / CDN Vale)',
    gaugeMm: 1067,
    status: 'Operacional',
    lengthKm: 912,
    description: 'Ferrovia de padrão pesado para carvão e carga geral conectando Moatize através do Malawi até Nampula e Porto de Nacala.',
    coordinates: [
      [-16.112, 33.725], // Moatize
      [-15.012, 34.412], // Fronteira Malawi
      [-14.812, 35.852], // Cuamba
      [-14.892, 38.312], // Ribáuè
      [-15.112, 39.262], // Nampula
      [-14.812, 39.912], // Monapo
      [-14.542, 40.672], // Porto de Nacala (Águas Profundas)
    ],
  },
  {
    id: 'RL-LICHINGA',
    name: 'Ramal Cuamba - Lichinga',
    corridor: 'Corredor do Norte',
    gaugeMm: 1067,
    status: 'Operacional',
    lengthKm: 262,
    description: 'Ramal de ligação do planalto de Lichinga à rede principal de Nacala em Cuamba.',
    coordinates: [
      [-14.812, 35.852], // Cuamba
      [-14.012, 35.612], // Mandimba
      [-13.312, 35.242], // Lichinga
    ],
  },
  {
    id: 'RL-LIMPOPO',
    name: 'Linha do Limpopo',
    corridor: 'Corredor do Limpopo',
    gaugeMm: 1067,
    status: 'Operacional',
    lengthKm: 522,
    description: 'Liga o Porto de Maputo ao Zimbabwe via Chokwe, Guijá e Chicualacuala.',
    coordinates: [
      [-25.962, 32.572], // Porto de Maputo
      [-25.312, 32.782], // Magude
      [-24.512, 33.012], // Chokwe / Lionde
      [-23.812, 32.412], // Combomune
      [-22.312, 31.852], // Chicualacuala (Fronteira)
    ],
  },
  {
    id: 'RL-RESSANO-GARCIA',
    name: 'Linha de Ressano Garcia',
    corridor: 'Corredor de Maputo',
    gaugeMm: 1067,
    status: 'Operacional',
    lengthKm: 88,
    description: 'Ferrovia de alto volume ligando a África do Sul (Komatipoort) a Matola e Porto de Maputo.',
    coordinates: [
      [-25.442, 31.982], // Ressano Garcia
      [-25.612, 32.252], // Moamba
      [-25.912, 32.482], // Matola Gare
      [-25.962, 32.572], // Porto de Maputo
    ],
  },
  {
    id: 'RL-GOBA',
    name: 'Linha de Goba',
    corridor: 'Corredor de Eswatini',
    gaugeMm: 1067,
    status: 'Operacional',
    lengthKm: 64,
    description: 'Conecta o Porto de Maputo a Eswatini (Goba).',
    coordinates: [
      [-26.012, 32.182], // Goba Fronteira
      [-25.962, 32.412], // Boane
      [-25.962, 32.572], // Porto de Maputo
    ],
  },
];

// EDM Substations in Mozambique
export const EDM_SUBSTATIONS: EdmSubstationFeature[] = [
  { id: 'EDM-01', name: 'Subestação Songo (HCB)', province: 'Tete', voltageKv: 400, lat: -15.612, lng: 32.765, capacityMva: 2075, gridZone: 'Centro' },
  { id: 'EDM-02', name: 'Subestação Matambo', province: 'Tete', voltageKv: 400, lat: -16.142, lng: 33.582, capacityMva: 800, gridZone: 'Centro' },
  { id: 'EDM-03', name: 'Subestação Chimuara', province: 'Zambézia', voltageKv: 220, lat: -17.682, lng: 35.612, capacityMva: 350, gridZone: 'Centro' },
  { id: 'EDM-04', name: 'Subestação Nampula', province: 'Nampula', voltageKv: 220, lat: -15.122, lng: 39.272, capacityMva: 250, gridZone: 'Norte' },
  { id: 'EDM-05', name: 'Subestação Nacala', province: 'Nampula', voltageKv: 110, lat: -14.562, lng: 40.662, capacityMva: 160, gridZone: 'Norte' },
  { id: 'EDM-06', name: 'Subestação Pemba', province: 'Cabo Delgado', voltageKv: 110, lat: -12.982, lng: 40.522, capacityMva: 120, gridZone: 'Norte' },
  { id: 'EDM-07', name: 'Subestação Montepuez', province: 'Cabo Delgado', voltageKv: 110, lat: -13.122, lng: 38.992, capacityMva: 80, gridZone: 'Norte' },
  { id: 'EDM-08', name: 'Subestação Mocuba', province: 'Zambézia', voltageKv: 110, lat: -16.842, lng: 36.982, capacityMva: 90, gridZone: 'Centro' },
  { id: 'EDM-09', name: 'Subestação Alto Molócuè', province: 'Zambézia', voltageKv: 110, lat: -15.752, lng: 37.692, capacityMva: 60, gridZone: 'Centro' },
  { id: 'EDM-10', name: 'Subestação Dondo', province: 'Sofala', voltageKv: 220, lat: -19.612, lng: 34.622, capacityMva: 300, gridZone: 'Centro' },
  { id: 'EDM-11', name: 'Subestação Chimoio', province: 'Manica', voltageKv: 110, lat: -19.122, lng: 33.462, capacityMva: 140, gridZone: 'Centro' },
  { id: 'EDM-12', name: 'Subestação Manica', province: 'Manica', voltageKv: 110, lat: -18.942, lng: 32.872, capacityMva: 70, gridZone: 'Centro' },
  { id: 'EDM-13', name: 'Subestação Temane (CTT)', province: 'Inhambane', voltageKv: 400, lat: -21.622, lng: 35.132, capacityMva: 450, gridZone: 'Sul' },
  { id: 'EDM-14', name: 'Subestação Lionde (Chokwe)', province: 'Gaza', voltageKv: 110, lat: -24.522, lng: 33.022, capacityMva: 80, gridZone: 'Sul' },
  { id: 'EDM-15', name: 'Subestação Beluluane (MOTRACO)', province: 'Maputo', voltageKv: 400, lat: -25.912, lng: 32.422, capacityMva: 1200, gridZone: 'Sul' },
  { id: 'EDM-16', name: 'Subestação Cuamba', province: 'Niassa', voltageKv: 110, lat: -14.822, lng: 35.862, capacityMva: 60, gridZone: 'Norte' },
  { id: 'EDM-17', name: 'Subestação Lichinga', province: 'Niassa', voltageKv: 110, lat: -13.322, lng: 35.252, capacityMva: 50, gridZone: 'Norte' },
  { id: 'EDM-18', name: 'Subestação Moma / Larde', province: 'Nampula', voltageKv: 110, lat: -16.722, lng: 39.222, capacityMva: 60, gridZone: 'Norte' },
  { id: 'EDM-19', name: 'Subestação Chibuto', province: 'Gaza', voltageKv: 110, lat: -24.722, lng: 33.572, capacityMva: 90, gridZone: 'Sul' },
  { id: 'EDM-20', name: 'Subestação Quelimane', province: 'Zambézia', voltageKv: 110, lat: -17.882, lng: 36.892, capacityMva: 100, gridZone: 'Centro' },
];

// High Voltage Transmission Lines
export const TRANSMISSION_LINES: TransmissionLineFeature[] = [
  {
    id: 'TL-HCB-MATAMBO',
    name: 'Linha Songo - Matambo 400kV',
    voltageKv: 400,
    coordinates: [
      [-15.612, 32.765],
      [-16.142, 33.582],
    ],
  },
  {
    id: 'TL-MATAMBO-CHIMUARA',
    name: 'Espinha Dorsal Matambo - Chimuara 220kV',
    voltageKv: 220,
    coordinates: [
      [-16.142, 33.582],
      [-17.682, 35.612],
    ],
  },
  {
    id: 'TL-CHIMUARA-DONDO',
    name: 'Linha Chimuara - Dondo 220kV',
    voltageKv: 220,
    coordinates: [
      [-17.682, 35.612],
      [-19.612, 34.622],
    ],
  },
  {
    id: 'TL-DONDO-CHIMOIO-MANICA',
    name: 'Linha Dondo - Chimoio - Manica 110kV',
    voltageKv: 110,
    coordinates: [
      [-19.612, 34.622],
      [-19.122, 33.462],
      [-18.942, 32.872],
    ],
  },
  {
    id: 'TL-CHIMUARA-NAMPULA',
    name: 'Linha Norte Chimuara - Mocuba - Alto Molócuè - Nampula 220kV',
    voltageKv: 220,
    coordinates: [
      [-17.682, 35.612],
      [-16.842, 36.982],
      [-15.752, 37.692],
      [-15.122, 39.272],
    ],
  },
  {
    id: 'TL-NAMPULA-NACALA',
    name: 'Linha Nampula - Nacala 110kV',
    voltageKv: 110,
    coordinates: [
      [-15.122, 39.272],
      [-14.562, 40.662],
    ],
  },
  {
    id: 'TL-NAMPULA-PEMBA',
    name: 'Linha Nampula - Pemba 110kV',
    voltageKv: 110,
    coordinates: [
      [-15.122, 39.272],
      [-13.952, 39.752],
      [-12.982, 40.522],
    ],
  },
  {
    id: 'TL-TEMANE-MAPUTO',
    name: 'Linha CTT Temane - Vilankulo - Chibuto - Beluluane/Maputo 400kV',
    voltageKv: 400,
    coordinates: [
      [-21.622, 35.132],
      [-24.722, 33.572],
      [-25.912, 32.422],
    ],
  },
];

// Major National Road Network
export const MAJOR_ROADS: RoadFeature[] = [
  {
    id: 'RD-EN1',
    code: 'EN1',
    name: 'Estrada Nacional EN1 (Espinha Dorsal Norte-Sul)',
    pavement: 'Asfalto',
    coordinates: [
      [-25.962, 32.582], // Maputo
      [-25.042, 33.642], // Xai-Xai
      [-23.862, 35.342], // Maxixe
      [-21.982, 35.182], // Vilankulo
      [-19.782, 34.022], // Inchope Cruzamento
      [-17.782, 35.252], // Caia / Ponte Armando Guebuza
      [-17.612, 36.882], // Nicoadala
      [-15.752, 37.692], // Alto Molócuè
      [-15.122, 39.272], // Nampula
      [-12.982, 40.522], // Pemba
    ],
  },
  {
    id: 'RD-EN6',
    code: 'EN6',
    name: 'Estrada Nacional EN6 (Corredor da Beira)',
    pavement: 'Asfalto',
    coordinates: [
      [-19.832, 34.842], // Beira
      [-19.612, 34.622], // Dondo
      [-19.782, 34.022], // Inchope
      [-19.122, 33.462], // Chimoio
      [-18.942, 32.872], // Manica
      [-18.912, 32.682], // Machipanda (Fronteira Zimbabwe)
    ],
  },
  {
    id: 'RD-EN7',
    code: 'EN7',
    name: 'Estrada Nacional EN7 (Vanduzi - Tete - Zóbuè)',
    pavement: 'Asfalto',
    coordinates: [
      [-18.952, 33.422], // Vanduzi
      [-17.712, 33.442], // Catandica
      [-16.482, 33.152], // Changara
      [-16.142, 33.582], // Cidade de Tete
      [-15.612, 34.382], // Zóbuè (Fronteira Malawi)
    ],
  },
  {
    id: 'RD-EN102',
    code: 'EN102',
    name: 'Estrada Nacional EN102 (Changara - Chimoio)',
    pavement: 'Asfalto',
    coordinates: [
      [-16.482, 33.152],
      [-17.812, 33.312],
      [-18.952, 33.422],
    ],
  },
  {
    id: 'RD-EN13',
    code: 'EN13',
    name: 'Estrada Nacional EN13 (Nampula - Cuamba - Lichinga)',
    pavement: 'Asfalto',
    coordinates: [
      [-15.122, 39.272],
      [-14.952, 38.312],
      [-14.822, 35.862],
      [-13.322, 35.252],
    ],
  },
];

// Major Seaports
export const SEAPORTS: PortFeature[] = [
  { id: 'PORT-01', name: 'Porto de Maputo & Matola', province: 'Maputo', lat: -25.968, lng: 32.568, type: 'Porto de Águas Profundas', bulkCapacityTons: '> 30M Toneladas/ano (Minério, Carvão, Granéis)' },
  { id: 'PORT-02', name: 'Porto da Beira', province: 'Sofala', lat: -19.835, lng: 34.838, type: 'Terminal Graneleiro', bulkCapacityTons: '10M Toneladas/ano (Carvão, Carga Geral)' },
  { id: 'PORT-03', name: 'Porto de Nacala', province: 'Nampula', lat: -14.542, lng: 40.672, type: 'Porto de Águas Profundas', bulkCapacityTons: '25M Toneladas/ano (Maior Porto Natural da África Oriental)' },
  { id: 'PORT-04', name: 'Porto de Pemba', province: 'Cabo Delgado', lat: -12.972, lng: 40.518, type: 'Porto Regional', bulkCapacityTons: '3M Toneladas/ano (Grafite, Logística de Gás)' },
  { id: 'PORT-05', name: 'Porto de Quelimane', province: 'Zambézia', lat: -17.882, lng: 36.882, type: 'Porto Regional', bulkCapacityTons: '1.5M Toneladas/ano' },
  { id: 'PORT-06', name: 'Terminal de Angoche', province: 'Nampula', lat: -16.232, lng: 39.912, type: 'Terminal Graneleiro', bulkCapacityTons: 'Areias Pesadas e Barcos Costeiros' },
];

// Protected Conservation Areas
export const PROTECTED_AREAS: ProtectedAreaFeature[] = [
  {
    id: 'PA-GORONGOSA',
    name: 'Parque Nacional da Gorongosa',
    type: 'Parque Nacional',
    province: 'Sofala',
    areaKm2: 4067,
    coordinates: [
      [-18.45, 34.20],
      [-18.45, 34.65],
      [-19.10, 34.65],
      [-19.10, 34.20],
    ],
  },
  {
    id: 'PA-NIASSA',
    name: 'Reserva Especial do Niassa',
    type: 'Reserva Especial',
    province: 'Niassa / Cabo Delgado',
    areaKm2: 42000,
    coordinates: [
      [-11.45, 36.80],
      [-11.45, 38.50],
      [-12.75, 38.50],
      [-12.75, 36.80],
    ],
  },
  {
    id: 'PA-QUIRIMBAS',
    name: 'Parque Nacional das Quirimbas',
    type: 'Parque Nacional',
    province: 'Cabo Delgado',
    areaKm2: 7506,
    coordinates: [
      [-12.10, 40.10],
      [-12.10, 40.60],
      [-12.95, 40.60],
      [-12.95, 40.10],
    ],
  },
  {
    id: 'PA-LIMPOPO',
    name: 'Parque Nacional do Limpopo',
    type: 'Parque Nacional',
    province: 'Gaza',
    areaKm2: 10000,
    coordinates: [
      [-22.40, 31.30],
      [-22.40, 32.30],
      [-24.10, 32.30],
      [-24.10, 31.30],
    ],
  },
  {
    id: 'PA-ZINAVE',
    name: 'Parque Nacional de Zinave',
    type: 'Parque Nacional',
    province: 'Inhambane',
    areaKm2: 4000,
    coordinates: [
      [-21.30, 33.60],
      [-21.30, 34.20],
      [-21.90, 34.20],
      [-21.90, 33.60],
    ],
  },
  {
    id: 'PA-CHIMANIMANI',
    name: 'Parque Nacional de Chimanimani',
    type: 'Parque Nacional',
    province: 'Manica',
    areaKm2: 656,
    coordinates: [
      [-19.65, 33.00],
      [-19.65, 33.30],
      [-20.05, 33.30],
      [-20.05, 33.00],
    ],
  },
];

// Gas and Petroleum Blocks
export const GAS_BLOCKS: GasBlockFeature[] = [
  {
    id: 'GB-ROVUMA-A1',
    name: 'Área 1 Rovuma Offshore (Golfinho/Atum)',
    basin: 'Bacia do Rovuma',
    operator: 'TotalEnergies / Mitsui / ENH',
    status: 'Desenvolvimento',
    lat: -11.25,
    lng: 40.85,
    areaKm2: 2600,
    coordinates: [
      [-10.8, 40.5],
      [-10.8, 41.2],
      [-11.7, 41.2],
      [-11.7, 40.5],
    ],
  },
  {
    id: 'GB-ROVUMA-A4',
    name: 'Área 4 Rovuma (Coral Sul FLNG & Mamba)',
    basin: 'Bacia do Rovuma',
    operator: 'Eni / ExxonMobil / CNPC / ENH',
    status: 'Produção',
    lat: -11.55,
    lng: 41.05,
    areaKm2: 3000,
    coordinates: [
      [-11.1, 40.7],
      [-11.1, 41.4],
      [-12.0, 41.4],
      [-12.0, 40.7],
    ],
  },
  {
    id: 'GB-TEMANE-PANDE',
    name: 'Bloco de Produção Pande-Temane',
    basin: 'Bacia de Moçambique',
    operator: 'Sasol Petroleum Mozambique',
    status: 'Produção',
    lat: -21.61,
    lng: 35.12,
    areaKm2: 1800,
    coordinates: [
      [-21.3, 34.8],
      [-21.3, 35.4],
      [-22.0, 35.4],
      [-22.0, 34.8],
    ],
  },
  {
    id: 'GB-INP-FREE-A5A',
    name: 'Bloco Livre INP - Bacia de Angoche A5-A',
    basin: 'Bacia de Moçambique',
    operator: 'Área Disponível (INP Licitação)',
    status: 'Área Livre INP',
    lat: -16.45,
    lng: 40.35,
    areaKm2: 4500,
    coordinates: [
      [-15.9, 40.0],
      [-15.9, 40.8],
      [-17.0, 40.8],
      [-17.0, 40.0],
    ],
  },
];
