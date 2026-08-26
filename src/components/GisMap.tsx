import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import {
  MineralOpportunity,
  RailwayFeature,
  EdmSubstationFeature,
  TransmissionLineFeature,
  RoadFeature,
  PortFeature,
  ProtectedAreaFeature,
  GasBlockFeature,
} from '../types';
import {
  CADASTRAL_STATUS_COLORS,
  MINERAL_ICONS_CONFIG,
} from '../data/mozambiqueGisData';

interface GisMapProps {
  opportunities: MineralOpportunity[];
  selectedOpportunity: MineralOpportunity | null;
  onSelectOpportunity: (opportunity: MineralOpportunity) => void;
  railways: RailwayFeature[];
  substations: EdmSubstationFeature[];
  transmissionLines: TransmissionLineFeature[];
  roads: RoadFeature[];
  ports: PortFeature[];
  protectedAreas: ProtectedAreaFeature[];
  gasBlocks: GasBlockFeature[];
  activeLayers: {
    opportunities: boolean;
    cadastrePolygons: boolean;
    railways: boolean;
    substations: boolean;
    transmissionLines: boolean;
    roads: boolean;
    ports: boolean;
    gasBlocks: boolean;
    protectedAreas: boolean;
    railwayBuffers: boolean;
    edmBuffers: boolean;
  };
  bufferSettings: {
    railwayKm: number;
    edmKm: number;
  };
  baseMapType: 'satellite' | 'dark' | 'topo' | 'osm';
}

export const GisMap: React.FC<GisMapProps> = ({
  opportunities,
  selectedOpportunity,
  onSelectOpportunity,
  railways,
  substations,
  transmissionLines,
  roads,
  ports,
  protectedAreas,
  gasBlocks,
  activeLayers,
  bufferSettings,
  baseMapType,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupsRef = useRef<{
    tileLayer?: L.TileLayer;
    opportunitiesLayer: L.LayerGroup;
    cadastrePolygonsLayer: L.LayerGroup;
    railwaysLayer: L.LayerGroup;
    substationsLayer: L.LayerGroup;
    transmissionLinesLayer: L.LayerGroup;
    roadsLayer: L.LayerGroup;
    portsLayer: L.LayerGroup;
    gasBlocksLayer: L.LayerGroup;
    protectedAreasLayer: L.LayerGroup;
    buffersLayer: L.LayerGroup;
    highlightLayer: L.LayerGroup;
  }>({
    opportunitiesLayer: L.layerGroup(),
    cadastrePolygonsLayer: L.layerGroup(),
    railwaysLayer: L.layerGroup(),
    substationsLayer: L.layerGroup(),
    transmissionLinesLayer: L.layerGroup(),
    roadsLayer: L.layerGroup(),
    portsLayer: L.layerGroup(),
    gasBlocksLayer: L.layerGroup(),
    protectedAreasLayer: L.layerGroup(),
    buffersLayer: L.layerGroup(),
    highlightLayer: L.layerGroup(),
  });

  // Initialize Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Center of Mozambique
    const map = L.map(mapContainerRef.current, {
      center: [-18.66, 35.52],
      zoom: 6,
      minZoom: 5,
      maxZoom: 16,
      zoomControl: true,
    });

    mapInstanceRef.current = map;

    // Attach layer groups
    const lg = layerGroupsRef.current;
    lg.buffersLayer.addTo(map);
    lg.protectedAreasLayer.addTo(map);
    lg.gasBlocksLayer.addTo(map);
    lg.cadastrePolygonsLayer.addTo(map);
    lg.roadsLayer.addTo(map);
    lg.railwaysLayer.addTo(map);
    lg.transmissionLinesLayer.addTo(map);
    lg.substationsLayer.addTo(map);
    lg.portsLayer.addTo(map);
    lg.opportunitiesLayer.addTo(map);
    lg.highlightLayer.addTo(map);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Base Tile Layer
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (layerGroupsRef.current.tileLayer) {
      map.removeLayer(layerGroupsRef.current.tileLayer);
    }

    let url = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
    let attribution = '&copy; CartoDB &copy; OpenStreetMap contributors';

    if (baseMapType === 'satellite') {
      url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      attribution = 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community';
    } else if (baseMapType === 'dark') {
      url = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
      attribution = '&copy; CartoDB &copy; OpenStreetMap contributors';
    } else if (baseMapType === 'osm') {
      url = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      attribution = '&copy; OpenStreetMap contributors';
    }

    const tile = L.tileLayer(url, {
      attribution,
      maxZoom: 19,
    });
    tile.addTo(map);
    layerGroupsRef.current.tileLayer = tile;
  }, [baseMapType]);

  // Render Infrastructure: Railways & Buffers
  useEffect(() => {
    const lg = layerGroupsRef.current;
    lg.railwaysLayer.clearLayers();
    lg.buffersLayer.clearLayers();

    if (activeLayers.railways) {
      railways.forEach((rail) => {
        const polyline = L.polyline(rail.coordinates, {
          color: '#f97316',
          weight: 4,
          opacity: 0.9,
          dashArray: '8, 6',
        });

        polyline.bindTooltip(
          `<div class="text-xs font-semibold px-2 py-1 bg-slate-900 text-orange-400 rounded border border-orange-500/40">
            🚂 ${rail.name} (${rail.corridor})
            <div class="text-[10px] text-slate-300">${rail.lengthKm} km • Bitola ${rail.gaugeMm}mm</div>
          </div>`,
          { sticky: true }
        );

        polyline.addTo(lg.railwaysLayer);

        // Railway buffer visualization if enabled
        if (activeLayers.railwayBuffers && bufferSettings.railwayKm > 0) {
          rail.coordinates.forEach((coord) => {
            const circle = L.circle(coord, {
              radius: bufferSettings.railwayKm * 1000,
              color: '#f97316',
              fillColor: '#f97316',
              fillOpacity: 0.04,
              weight: 1,
              dashArray: '3, 6',
            });
            circle.addTo(lg.buffersLayer);
          });
        }
      });
    }
  }, [railways, activeLayers.railways, activeLayers.railwayBuffers, bufferSettings.railwayKm]);

  // Render Infrastructure: Roads
  useEffect(() => {
    const lg = layerGroupsRef.current;
    lg.roadsLayer.clearLayers();

    if (activeLayers.roads) {
      roads.forEach((road) => {
        const polyline = L.polyline(road.coordinates, {
          color: '#3b82f6',
          weight: 3,
          opacity: 0.8,
        });

        polyline.bindTooltip(
          `<div class="text-xs font-semibold px-2 py-1 bg-slate-900 text-blue-400 rounded border border-blue-500/40">
            🛣️ ${road.name}
            <div class="text-[10px] text-slate-300">Pavimentação: ${road.pavement}</div>
          </div>`,
          { sticky: true }
        );

        polyline.addTo(lg.roadsLayer);
      });
    }
  }, [roads, activeLayers.roads]);

  // Render Infrastructure: Transmission Lines
  useEffect(() => {
    const lg = layerGroupsRef.current;
    lg.transmissionLinesLayer.clearLayers();

    if (activeLayers.transmissionLines) {
      transmissionLines.forEach((tl) => {
        const is400 = tl.voltageKv >= 400;
        const polyline = L.polyline(tl.coordinates, {
          color: is400 ? '#ec4899' : '#a855f7',
          weight: is400 ? 3.5 : 2.5,
          opacity: 0.85,
        });

        polyline.bindTooltip(
          `<div class="text-xs font-semibold px-2 py-1 bg-slate-900 text-purple-300 rounded border border-purple-500/40">
            ⚡ ${tl.name} (${tl.voltageKv} kV)
          </div>`,
          { sticky: true }
        );

        polyline.addTo(lg.transmissionLinesLayer);
      });
    }
  }, [transmissionLines, activeLayers.transmissionLines]);

  // Render Infrastructure: EDM Substations
  useEffect(() => {
    const lg = layerGroupsRef.current;
    lg.substationsLayer.clearLayers();

    if (activeLayers.substations) {
      substations.forEach((sub) => {
        const is400 = sub.voltageKv >= 400;
        const is220 = sub.voltageKv >= 220 && sub.voltageKv < 400;
        const color = is400 ? '#ec4899' : is220 ? '#8b5cf6' : '#06b6d4';

        const customIcon = L.divIcon({
          className: 'custom-substation-marker',
          html: `<div style="background-color: ${color}; width: 22px; height: 22px; border-radius: 4px; border: 2px solid white; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.4); cursor: pointer;" title="${sub.name}">
            <span style="font-size: 11px; font-weight: bold; color: white;">⚡</span>
          </div>`,
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        });

        const marker = L.marker([sub.lat, sub.lng], { icon: customIcon });

        marker.bindPopup(`
          <div class="p-3 max-w-xs font-sans text-slate-100">
            <div class="flex items-center gap-2 mb-1.5">
              <span class="text-base font-bold text-cyan-400">⚡ ${sub.name}</span>
            </div>
            <div class="text-xs space-y-1 text-slate-300 border-t border-slate-700/60 pt-2">
              <div><span class="text-slate-400">Tensão Operacional:</span> <span class="font-semibold text-white">${sub.voltageKv} kV</span></div>
              <div><span class="text-slate-400">Capacidade:</span> ${sub.capacityMva} MVA</div>
              <div><span class="text-slate-400">Província:</span> ${sub.province} (${sub.gridZone})</div>
            </div>
          </div>
        `);

        marker.addTo(lg.substationsLayer);

        // EDM Buffer Circle if enabled
        if (activeLayers.edmBuffers && bufferSettings.edmKm > 0) {
          const circle = L.circle([sub.lat, sub.lng], {
            radius: bufferSettings.edmKm * 1000,
            color: color,
            fillColor: color,
            fillOpacity: 0.05,
            weight: 1,
            dashArray: '4, 4',
          });
          circle.addTo(lg.buffersLayer);
        }
      });
    }
  }, [substations, activeLayers.substations, activeLayers.edmBuffers, bufferSettings.edmKm]);

  // Render Infrastructure: Seaports
  useEffect(() => {
    const lg = layerGroupsRef.current;
    lg.portsLayer.clearLayers();

    if (activeLayers.ports) {
      ports.forEach((port) => {
        const customIcon = L.divIcon({
          className: 'custom-port-marker',
          html: `<div style="background-color: #0284c7; width: 28px; height: 28px; border-radius: 50%; border: 2.5px solid white; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5); cursor: pointer;">
            <span style="font-size: 14px;">⚓</span>
          </div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });

        const marker = L.marker([port.lat, port.lng], { icon: customIcon });

        marker.bindPopup(`
          <div class="p-3 max-w-xs font-sans text-slate-100">
            <div class="text-base font-bold text-sky-400 mb-1">⚓ ${port.name}</div>
            <div class="text-xs space-y-1 text-slate-300 border-t border-slate-700/60 pt-2">
              <div><span class="text-slate-400">Tipo:</span> <span class="text-white">${port.type}</span></div>
              <div><span class="text-slate-400">Capacidade:</span> ${port.bulkCapacityTons}</div>
              <div><span class="text-slate-400">Província:</span> ${port.province}</div>
            </div>
          </div>
        `);

        marker.addTo(lg.portsLayer);
      });
    }
  }, [ports, activeLayers.ports]);

  // Render Protected Areas
  useEffect(() => {
    const lg = layerGroupsRef.current;
    lg.protectedAreasLayer.clearLayers();

    if (activeLayers.protectedAreas) {
      protectedAreas.forEach((pa) => {
        const polygon = L.polygon(pa.coordinates, {
          color: '#dc2626',
          fillColor: '#ef4444',
          fillOpacity: 0.15,
          weight: 2,
          dashArray: '5, 5',
        });

        polygon.bindTooltip(
          `<div class="text-xs font-semibold px-2 py-1 bg-slate-900 text-red-400 rounded border border-red-500/40">
            ⛔ ${pa.name} (${pa.type})
            <div class="text-[10px] text-slate-300">Restrição ambiental total • ${pa.areaKm2.toLocaleString()} km²</div>
          </div>`,
          { sticky: true }
        );

        polygon.addTo(lg.protectedAreasLayer);
      });
    }
  }, [protectedAreas, activeLayers.protectedAreas]);

  // Render Gas Blocks
  useEffect(() => {
    const lg = layerGroupsRef.current;
    lg.gasBlocksLayer.clearLayers();

    if (activeLayers.gasBlocks) {
      gasBlocks.forEach((gb) => {
        const polygon = L.polygon(gb.coordinates, {
          color: '#2563eb',
          fillColor: '#3b82f6',
          fillOpacity: 0.15,
          weight: 2,
        });

        polygon.bindTooltip(
          `<div class="text-xs font-semibold px-2 py-1 bg-slate-900 text-blue-400 rounded border border-blue-500/40">
            🔥 ${gb.name}
            <div class="text-[10px] text-slate-300">Operador: ${gb.operator} • ${gb.status}</div>
          </div>`,
          { sticky: true }
        );

        polygon.addTo(lg.gasBlocksLayer);
      });
    }
  }, [gasBlocks, activeLayers.gasBlocks]);

  // Render Cadastre Polygons & Opportunities
  useEffect(() => {
    const lg = layerGroupsRef.current;
    lg.opportunitiesLayer.clearLayers();
    lg.cadastrePolygonsLayer.clearLayers();

    opportunities.forEach((opp) => {
      const mineralCfg = MINERAL_ICONS_CONFIG[opp.mineral] || { color: 'text-amber-500', hex: '#f59e0b' };
      const statusColor = CADASTRAL_STATUS_COLORS[opp.cadastralStatus]?.border ? opp.cadastralStatus : 'Livre';

      // 1. Cadastre Polygons
      if (activeLayers.cadastrePolygons && opp.boundaryCoordinates) {
        let polygonColor = '#10b981'; // green for livre
        if (opp.cadastralStatus === 'Expirada') polygonColor = '#3b82f6';
        else if (opp.cadastralStatus === 'Parcialmente ocupada') polygonColor = '#f59e0b';
        else if (opp.cadastralStatus === 'Pedido em análise') polygonColor = '#6366f1';
        else if (opp.cadastralStatus === 'Concessão activa') polygonColor = '#f43f5e';
        else if (opp.cadastralStatus === 'Reserva do Estado') polygonColor = '#a855f7';
        else if (opp.cadastralStatus === 'Área ambientalmente restrita') polygonColor = '#ef4444';
        else if (opp.cadastralStatus === 'Sobreposição de direitos') polygonColor = '#ea580c';

        const polygon = L.polygon(opp.boundaryCoordinates, {
          color: polygonColor,
          fillColor: polygonColor,
          fillOpacity: 0.22,
          weight: 2,
        });

        polygon.on('click', () => {
          onSelectOpportunity(opp);
        });

        polygon.bindTooltip(
          `<div class="text-xs font-semibold px-2 py-1 bg-slate-900 text-slate-100 rounded border border-slate-700">
            ${opp.id} • ${opp.name}
            <div class="text-[10px] text-slate-300">${opp.mineral} | ${opp.cadastralStatus} | ${opp.areaKm2} km²</div>
          </div>`,
          { sticky: true }
        );

        polygon.addTo(lg.cadastrePolygonsLayer);
      }

      // 2. Point Markers with Score Badge
      if (activeLayers.opportunities) {
        const isSelected = selectedOpportunity?.id === opp.id;
        const scoreColor = opp.score >= 80 ? '#10b981' : opp.score >= 60 ? '#f59e0b' : '#ef4444';

        const customIcon = L.divIcon({
          className: 'custom-opportunity-marker',
          html: `
            <div style="position: relative; width: 34px; height: 34px; cursor: pointer; transition: transform 0.2s;" class="${isSelected ? 'scale-125 z-50' : ''}">
              <div style="
                background-color: ${mineralCfg.hex};
                width: 32px;
                height: 32px;
                border-radius: 50%;
                border: 3px solid ${isSelected ? '#ffffff' : 'rgba(255,255,255,0.9)'};
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.6);
                display: flex;
                align-items: center;
                justify-content: center;
              ">
                <span style="font-size: 11px; font-weight: 800; color: #1e293b;">
                  ${opp.mineral.substring(0, 2).toUpperCase()}
                </span>
              </div>
              <div style="
                position: absolute;
                top: -6px;
                right: -6px;
                background-color: ${scoreColor};
                color: white;
                font-size: 9px;
                font-weight: 800;
                padding: 1px 4px;
                border-radius: 8px;
                border: 1.5px solid white;
                box-shadow: 0 2px 4px rgba(0,0,0,0.4);
              ">
                ${opp.score}
              </div>
            </div>
          `,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        });

        const marker = L.marker([opp.lat, opp.lng], { icon: customIcon });

        marker.on('click', () => {
          onSelectOpportunity(opp);
        });

        marker.bindPopup(`
          <div class="p-3.5 max-w-sm font-sans text-slate-100">
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-xs font-mono font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">${opp.id}</span>
              <span class="text-xs font-bold px-2 py-0.5 rounded ${opp.score >= 80 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'}">
                Score: ${opp.score}/100
              </span>
            </div>
            <div class="text-sm font-bold text-white mb-1">${opp.name}</div>
            <div class="text-xs text-slate-400 mb-2.5">${opp.district}, ${opp.province}</div>

            <div class="grid grid-cols-2 gap-2 text-[11px] bg-slate-800/80 p-2 rounded-lg border border-slate-700/60 mb-2.5">
              <div>
                <span class="text-slate-400 block">Mineral:</span>
                <span class="font-bold text-amber-400">${opp.mineral}</span>
              </div>
              <div>
                <span class="text-slate-400 block">Área Estimada:</span>
                <span class="font-semibold text-white">${opp.areaKm2} km²</span>
              </div>
              <div>
                <span class="text-slate-400 block">Situação Cadastral:</span>
                <span class="font-semibold text-emerald-400">${opp.cadastralStatus}</span>
              </div>
              <div>
                <span class="text-slate-400 block">Ferrovia mais próxima:</span>
                <span class="font-semibold text-white">${opp.distanceRailwayKm} km</span>
              </div>
              <div>
                <span class="text-slate-400 block">Subestação EDM:</span>
                <span class="font-semibold text-cyan-400">${opp.distanceEdmKm} km (${opp.substationVoltageKv}kV)</span>
              </div>
              <div>
                <span class="text-slate-400 block">Estrada Principal:</span>
                <span class="font-semibold text-white">${opp.distanceRoadKm} km</span>
              </div>
            </div>

            <button id="btn-open-dossier-${opp.id}" class="w-full py-1.5 px-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded transition flex items-center justify-center gap-1.5 shadow-md">
              Ver Dossier Completo & Análise PostGIS →
            </button>
          </div>
        `);

        marker.on('popupopen', () => {
          const btn = document.getElementById(`btn-open-dossier-${opp.id}`);
          if (btn) {
            btn.onclick = () => onSelectOpportunity(opp);
          }
        });

        marker.addTo(lg.opportunitiesLayer);
      }
    });
  }, [opportunities, activeLayers.opportunities, activeLayers.cadastrePolygons, selectedOpportunity, onSelectOpportunity]);

  // Fly to selected opportunity on select
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedOpportunity) return;

    map.flyTo([selectedOpportunity.lat, selectedOpportunity.lng], 10, {
      duration: 1.2,
    });

    // Add pulsing halo around selected target
    const lg = layerGroupsRef.current;
    lg.highlightLayer.clearLayers();

    const halo = L.circle([selectedOpportunity.lat, selectedOpportunity.lng], {
      radius: 12000,
      color: '#f59e0b',
      fillColor: '#f59e0b',
      fillOpacity: 0.12,
      weight: 2,
    });
    halo.addTo(lg.highlightLayer);
  }, [selectedOpportunity]);

  return (
    <div className="relative w-full h-full min-h-[420px] bg-slate-950 overflow-hidden rounded-xl border border-slate-800 shadow-xl">
      <div ref={mapContainerRef} className="w-full h-full min-h-[420px]" />
    </div>
  );
};
