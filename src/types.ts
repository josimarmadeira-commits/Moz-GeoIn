export type MineralType =
  | 'Ouro'
  | 'Grafite'
  | 'Carvão'
  | 'Areias pesadas'
  | 'Ferro'
  | 'Cobre'
  | 'Níquel'
  | 'Lítio'
  | 'Terras raras'
  | 'Gás natural';

export type CadastralStatus =
  | 'Livre'
  | 'Parcialmente ocupada'
  | 'Expirada'
  | 'Pedido em análise'
  | 'Concessão activa'
  | 'Reserva do Estado'
  | 'Área ambientalmente restrita'
  | 'Sobreposição de direitos';

export type GeologicalPotential =
  | 'Alta prospectividade'
  | 'Média prospectividade'
  | 'Ocorrência Confirmada'
  | 'Depósito Histórico';

export interface ScoreWeights {
  geology: number; // default 30%
  railway: number; // default 20%
  energy: number;  // default 20%
  road: number;    // default 10%
  area: number;    // default 10%
  cadastre: number;// default 10%
}

export interface ScoreBreakdown {
  geology: number;
  railway: number;
  energy: number;
  road: number;
  area: number;
  cadastre: number;
}

export interface MineralOpportunity {
  id: string; // e.g. "MOZ-001"
  name: string;
  mineral: MineralType;
  secondaryMinerals?: string[];
  province: string;
  district: string;
  lat: number;
  lng: number;
  areaKm2: number;
  cadastralStatus: CadastralStatus;
  licenseCode?: string;
  licenseHolder?: string;
  licenseExpiry?: string;
  licenseDate?: string;
  geologicalPotential: GeologicalPotential;
  geologyUnit: string;
  geologyFormation: string;
  
  // Distances in KM (precomputed / calculated by PostGIS engine)
  distanceRailwayKm: number;
  nearestRailwayName: string;
  
  distanceEdmKm: number;
  nearestEdmSubstation: string;
  substationVoltageKv: number;
  
  distanceRoadKm: number;
  nearestRoadName: string;
  
  distancePortKm: number;
  nearestPortName: string;
  
  // Custom geometry points for polygon visualization on map
  boundaryCoordinates?: [number, number][];
  
  // PostGIS & Scoring
  score: number;
  scoreBreakdown: ScoreBreakdown;
  
  notes: string;
  dossierSummary?: string;
}

export interface RailwayFeature {
  id: string;
  name: string;
  corridor: string;
  gaugeMm: number;
  status: 'Operacional' | 'Em Reabilitação' | 'Projectada';
  coordinates: [number, number][];
  lengthKm: number;
  description: string;
}

export interface EdmSubstationFeature {
  id: string;
  name: string;
  province: string;
  voltageKv: number;
  lat: number;
  lng: number;
  capacityMva: number;
  gridZone: 'Norte' | 'Centro' | 'Sul' | 'Exportação';
}

export interface TransmissionLineFeature {
  id: string;
  name: string;
  voltageKv: number;
  coordinates: [number, number][];
}

export interface RoadFeature {
  id: string;
  code: string;
  name: string;
  pavement: 'Asfalto' | 'Terra Batida' | 'Misto';
  coordinates: [number, number][];
}

export interface PortFeature {
  id: string;
  name: string;
  province: string;
  lat: number;
  lng: number;
  type: 'Porto de Águas Profundas' | 'Terminal Graneleiro' | 'Porto Regional';
  bulkCapacityTons: string;
}

export interface ProtectedAreaFeature {
  id: string;
  name: string;
  type: 'Parque Nacional' | 'Reserva Especial' | 'Coutada Oficial' | 'Área de Protecção Ambiental';
  province: string;
  coordinates: [number, number][];
  areaKm2: number;
}

export interface GasBlockFeature {
  id: string;
  name: string;
  basin: 'Bacia do Rovuma' | 'Bacia de Moçambique' | 'Bacia do Zambeze';
  operator: string;
  status: 'Produção' | 'Desenvolvimento' | 'Exploração' | 'Área Livre INP';
  lat: number;
  lng: number;
  coordinates: [number, number][];
  areaKm2: number;
}

export interface FilterState {
  mineral: string; // 'Todos' or specific
  cadastralStatus: string; // 'Todos' or specific
  province: string; // 'Todas' or specific
  district: string;
  maxDistanceRailwayKm: number; // slider max e.g. 150km
  maxDistanceEdmKm: number; // slider max e.g. 200km
  maxDistanceRoadKm: number; // slider max e.g. 100km
  maxDistancePortKm: number; // slider max e.g. 500km
  minAreaKm2: number;
  minScore: number;
  minVoltageKv: number;
  searchQuery: string;
  onlyFreeAreas: boolean;
}

export interface PostgisQueryConfig {
  mineral: string;
  maxDistRailway: number;
  maxDistEdm: number;
  maxDistPort: number;
  excludeActiveLicenses: boolean;
  minArea: number;
  province: string;
  minVoltage: number;
}
