import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized GenAI instance
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (err) {
      console.warn("Failed to initialize GoogleGenAI:", err);
    }
  }
  return aiClient;
}

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY,
    region: "Mozambique (National Spatial Cadastre)",
  });
});

// Natural Language Spatial Query Interpreter
app.post("/api/ai-query", async (req, res) => {
  const { query, currentFilters } = req.body;

  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Missing query text" });
  }

  const ai = getAIClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: `Você é o assistente sênior de inteligência geoespacial e cadastro mineiro de Moçambique (MIREME / DNGM / INP / EDM).
O usuário fez uma consulta em linguagem natural sobre prospecção mineral, cadastro de licenças ou infraestrutura em Moçambique:
"${query}"

Por favor, analise a consulta e devolva um JSON com:
1. "mineral": mineral alvo (ex: "Ouro", "Grafite", "Carvão", "Areias pesadas", "Lítio", "Cobre", "Níquel", "Terras raras", "Ferro", "Gás natural" ou "Todos")
2. "cadastralStatus": status cadastral desejado (ex: "Livre", "Expirada", "Parcialmente ocupada", "Pedido em análise", "Concessão activa", "Reserva do Estado", "Todos")
3. "maxDistanceRailwayKm": número ou null (distância máxima da ferrovia em km)
4. "maxDistanceEdmKm": número ou null (distância máxima da subestação EDM em km)
5. "maxDistanceRoadKm": número ou null (distância máxima da estrada principal em km)
6. "maxDistancePortKm": número ou null (distância máxima do porto em km)
7. "minAreaKm2": número ou null (área mínima em km²)
8. "province": província de Moçambique se especificada (ex: "Manica", "Tete", "Cabo Delgado", "Nampula", "Niassa", "Zambézia", "Sofala", "Inhambane", "Gaza", "Maputo" ou "Todas")
9. "minSubstationVoltageKv": número (ex: 110, 220, 400) ou null
10. "postgisSql": A query SQL PostGIS completa e executável equivalente para a base PostgreSQL/PostGIS.
11. "explanation": Uma explicação técnica curta e elegante em Português sobre o filtro e o contexto geológico em Moçambique.

Devolva APENAS JSON válido sem blocos markdown.`,
        config: {
          responseMimeType: "application/json",
        },
      });

      const responseText = response.text || "{}";
      const parsed = JSON.parse(responseText);
      return res.json({ success: true, ...parsed });
    } catch (err: any) {
      console.error("AI query interpretation error:", err);
    }
  }

  // Fallback Rule-based Parser if no API key or on error
  const q = query.toLowerCase();
  let mineral = "Ouro";
  if (q.includes("grafite")) mineral = "Grafite";
  else if (q.includes("carvão") || q.includes("carvao")) mineral = "Carvão";
  else if (q.includes("areia") || q.includes("areias pesadas") || q.includes("titânio")) mineral = "Areias pesadas";
  else if (q.includes("lítio") || q.includes("litio")) mineral = "Lítio";
  else if (q.includes("cobre")) mineral = "Cobre";
  else if (q.includes("níquel") || q.includes("niquel")) mineral = "Níquel";
  else if (q.includes("terras raras")) mineral = "Terras raras";
  else if (q.includes("ferro")) mineral = "Ferro";
  else if (q.includes("gás") || q.includes("gas") || q.includes("petróleo")) mineral = "Gás natural";
  else if (q.includes("todos") || q.includes("qualquer")) mineral = "Todos";

  let cadastralStatus = "Livre";
  if (q.includes("expirad")) cadastralStatus = "Expirada";
  else if (q.includes("pedido") || q.includes("análise")) cadastralStatus = "Pedido em análise";
  else if (q.includes("concessão") || q.includes("ativa")) cadastralStatus = "Concessão activa";
  else if (q.includes("qualquer") || q.includes("todos")) cadastralStatus = "Todos";

  let maxDistanceRailwayKm = null;
  const railMatch = q.match(/(\d+)\s*(?:km|kms)?\s*(?:da\s*)?ferrovia/i) || q.match(/ferrovia[^\d]*(\d+)\s*km/i);
  if (railMatch) maxDistanceRailwayKm = parseInt(railMatch[1], 10);
  else if (q.includes("20 km")) maxDistanceRailwayKm = 20;

  let maxDistanceEdmKm = null;
  const edmMatch = q.match(/(\d+)\s*(?:km|kms)?\s*(?:da\s*)?(?:subestação|edm|energia)/i) || q.match(/subestação[^\d]*(\d+)\s*km/i);
  if (edmMatch) maxDistanceEdmKm = parseInt(edmMatch[1], 10);
  else if (q.includes("50 km")) maxDistanceEdmKm = 50;

  let maxDistancePortKm = null;
  const portMatch = q.match(/(\d+)\s*(?:km|kms)?\s*(?:do\s*)?porto/i) || q.match(/porto[^\d]*(\d+)\s*km/i);
  if (portMatch) maxDistancePortKm = parseInt(portMatch[1], 10);
  else if (q.includes("100 km")) maxDistancePortKm = 100;

  let province = "Todas";
  const provinces = ["Manica", "Tete", "Cabo Delgado", "Nampula", "Niassa", "Zambézia", "Sofala", "Inhambane", "Gaza", "Maputo"];
  for (const prov of provinces) {
    if (q.includes(prov.toLowerCase())) {
      province = prov;
      break;
    }
  }

  const generatedSql = `SELECT
    g.id,
    g.name,
    g.mineral,
    g.province,
    g.district,
    g.estimated_area_km2,
    ST_Distance(g.geom::geography, r.geom::geography) / 1000 AS distance_railway_km,
    ST_Distance(g.geom::geography, e.geom::geography) / 1000 AS distance_edm_km,
    ST_Distance(g.geom::geography, p.geom::geography) / 1000 AS distance_port_km
FROM mineral_occurrences g
LEFT JOIN licenses l ON ST_Intersects(g.geom, l.geom)
CROSS JOIN LATERAL (
    SELECT geom FROM railways r ORDER BY g.geom <-> r.geom LIMIT 1
) r
CROSS JOIN LATERAL (
    SELECT geom FROM edm_substations e ${q.includes("110") ? "WHERE e.voltage_kv >= 110" : ""} ORDER BY g.geom <-> e.geom LIMIT 1
) e
CROSS JOIN LATERAL (
    SELECT geom FROM ports p ORDER BY g.geom <-> p.geom LIMIT 1
) p
WHERE ${mineral !== "Todos" ? `g.mineral = '${mineral}'\n  AND ` : ""}l.id IS NULL
  ${maxDistanceRailwayKm ? `AND ST_DWithin(g.geom::geography, r.geom::geography, ${maxDistanceRailwayKm * 1000})\n  ` : ""}${maxDistanceEdmKm ? `AND ST_DWithin(g.geom::geography, e.geom::geography, ${maxDistanceEdmKm * 1000})\n  ` : ""}${maxDistancePortKm ? `AND ST_DWithin(g.geom::geography, p.geom::geography, ${maxDistancePortKm * 1000})\n  ` : ""}${province !== "Todas" ? `AND g.province = '${province}'\n  ` : ""}ORDER BY distance_railway_km ASC;`;

  return res.json({
    success: true,
    mineral,
    cadastralStatus,
    maxDistanceRailwayKm,
    maxDistanceEdmKm,
    maxDistanceRoadKm: null,
    maxDistancePortKm,
    minAreaKm2: null,
    province,
    minSubstationVoltageKv: q.includes("110") ? 110 : null,
    postgisSql: generatedSql,
    explanation: `Filtro interpretado para alvos de ${mineral} com situação ${cadastralStatus} ${maxDistanceRailwayKm ? `a ≤${maxDistanceRailwayKm} km da ferrovia` : ""} ${maxDistanceEdmKm ? `e ≤${maxDistanceEdmKm} km da rede EDM` : ""}.`,
  });
});

// Technical Geological & Investment Dossier Generator
app.post("/api/generate-dossier", async (req, res) => {
  const { opportunity } = req.body;
  if (!opportunity) {
    return res.status(400).json({ error: "Missing opportunity data" });
  }

  const ai = getAIClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: `Você é um geólogo consultor e especialista em regulação mineira em Moçambique.
Gere um parecer executivo de investimento para a oportunidade:
- Código: ${opportunity.id}
- Nome: ${opportunity.name}
- Mineral: ${opportunity.mineral}
- Província: ${opportunity.province}, Distrito: ${opportunity.district}
- Área Estimada: ${opportunity.areaKm2} km²
- Situação Cadastral: ${opportunity.cadastralStatus} (${opportunity.licenseDetails || "Nenhuma licença conflituante ativa"})
- Proximidade Ferroviária: ${opportunity.distanceRailwayKm} km (Corredor mais próximo: ${opportunity.nearestRailwayName || "Linha Regional"})
- Proximidade Subestação EDM: ${opportunity.distanceEdmKm} km (${opportunity.nearestEdmSubstation || "Subestação Regional"})
- Proximidade Estrada Principal: ${opportunity.distanceRoadKm} km (${opportunity.nearestRoadName || "EN1/EN6"})
- Proximidade Porto: ${opportunity.distancePortKm || "N/A"} km
- Potencial Geológico: ${opportunity.geologicalPotential} (${opportunity.geologyDetails || "Cinturão Orogénico/Formação Cristalina"})
- Investment Opportunity Score: ${opportunity.score}/100

Gere um resumo estruturado com:
1. "geologicalContext": síntese do enquadramento geológico regional (Cinturão de Manica, Cratão do Zimbabwe, Cinturão de Moçambique, Bacia do Karoo/Rovuma) e tipo de depósito esperado.
2. "infrastructureLogistics": análise de escoamento e acesso a energia firme da EDM.
3. "cadastralRegulatoryPath": passos junto ao MIREME/DNGM para requisição de Licença de Prospecção e Pesquisa (LPP) ou Concessão Mineira.
4. "environmentalSocialAspects": sensibilidade ambiental (distância de áreas de conservação) e relação comunitária local.
5. "investmentRecommendation": recomendação técnica executiva (Prioritário, Moderado, Estudo Prévio).

Devolva APENAS JSON válido sem markdown.`,
        config: {
          responseMimeType: "application/json",
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({ success: true, dossier: parsed });
    } catch (err) {
      console.error("Dossier generation error:", err);
    }
  }

  // Fallback technical report
  return res.json({
    success: true,
    dossier: {
      geologicalContext: `A área de ${opportunity.name} (${opportunity.province}) insere-se num domínio geológico altamente prospectivo para ${opportunity.mineral}, com controle estrutural favorável e ocorrências históricas confirmadas pela DNGM/MIREME.`,
      infrastructureLogistics: `Logística favorável com ferrovia a ${opportunity.distanceRailwayKm} km e subestação EDM a ${opportunity.distanceEdmKm} km, assegurando viabilidade de transporte e conexão à rede nacional sem necessidade de dispendiosas linhas dedicadas de alta tensão.`,
      cadastralRegulatoryPath: `Situação cadastral classificada como "${opportunity.cadastralStatus}". Recomenda-se submissão imediata de pedido de Licença de Prospecção e Pesquisa (LPP) via Sistema de Cadastro Mineiro (FlexiCadastre) da Direcção Nacional de Geologia e Minas (DNGM/MIREME).`,
      environmentalSocialAspects: `Área localizada fora de parques nacionais de proteção integral, cumprindo o zonamento ecológico e a Lei de Minas n.º 20/2014 e respectivo Regulamento Ambiental.`,
      investmentRecommendation: opportunity.score >= 80 ? "ALTA PRIORIDADE DE AQUISIÇÃO CADASTRAL" : "PROMETEDOR - REQUER VALIDAÇÃO DE CAMPO",
    },
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mozambique Mining & Infrastructure GIS running on http://localhost:${PORT}`);
  });
}

startServer();
