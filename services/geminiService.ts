
import { GoogleGenAI, Type } from "@google/genai";
import { EnvironmentData, DiseaseAnalysis, AgriNewsArticle, FireRiskData, Language, SustainabilityReport } from "../types.ts";

const getApiKey = () => {
  try {
    return process.env.API_KEY || '';
  } catch (e) {
    return '';
  }
};

const aiClient = () => new GoogleGenAI({ apiKey: getApiKey() });
const SESSION_START_RAW = new Date();
const SESSION_START_STR = SESSION_START_RAW.toLocaleTimeString();

const cleanJson = (text: string | undefined) => {
  if (!text) return "";
  return text.replace(/```json/g, "").replace(/```/g, "").trim();
};

export const getEnvironmentMetrics = async (lat: number, lon: number): Promise<EnvironmentData> => {
  const ai = aiClient();
  const prompt = `Generate realistic agricultural sensor data for Delhi NCR (Lat: ${lat}, Lon: ${lon}) for JANUARY/FEBRUARY. Return strictly JSON.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          soilPH: { type: Type.NUMBER },
          soilMoisture: { type: Type.NUMBER },
          regionalAvgMoisture: { type: Type.NUMBER },
          temperature: { type: Type.NUMBER },
          humidity: { type: Type.NUMBER },
          windSpeed: { type: Type.NUMBER }
        },
        required: ["soilPH", "soilMoisture", "regionalAvgMoisture", "temperature", "humidity", "windSpeed"]
      }
    }
  });

  const cleanedText = cleanJson(response.text);
  const data = JSON.parse(cleanedText || '{}');
  return { ...data, startTime: SESSION_START_STR };
};

export const getSustainabilityReport = async (data: EnvironmentData, lang: Language): Promise<SustainabilityReport> => {
  const ai = aiClient();
  const prompt = `Analyze soil health for: pH ${data.soilPH}, Moisture ${data.soilMoisture}%. Provide healthIndex(0-100), explanation, forecast, savings advice in ${lang}. JSON format.`;
  
  const res = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          healthIndex: { type: Type.NUMBER },
          soilHealthExplanation: { type: Type.STRING },
          forecast: { type: Type.STRING },
          waterSavingsPotential: { type: Type.STRING }
        },
        required: ["healthIndex", "soilHealthExplanation", "forecast", "waterSavingsPotential"]
      }
    }
  });
  const cleanedText = cleanJson(res.text);
  return JSON.parse(cleanedText || '{"forecast": "Stable", "waterSavingsPotential": "Optimal", "healthIndex": 85, "soilHealthExplanation": "Sensor calibration active."}');
};

export const detectDisease = async (base64Image: string, lang: Language): Promise<DiseaseAnalysis> => {
  const ai = aiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: "image/jpeg" } },
        { text: `Identify disease in ${lang}. Return JSON.` }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          detected: { type: Type.BOOLEAN },
          type: { type: Type.STRING, enum: ["pest", "disease", "nutrition"] },
          diseaseName: { type: Type.STRING },
          confidence: { type: Type.NUMBER },
          symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
          treatment: { type: Type.STRING },
          urgency: { type: Type.STRING, enum: ["Low", "Medium", "High"] }
        }
      }
    }
  });
  return JSON.parse(cleanJson(response.text) || '{}');
};

export const getFireRisk = async (temp: number, windSpeed: number): Promise<FireRiskData> => {
  const ai = aiClient();
  const res = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Assess fire risk for ${temp}C and ${windSpeed}km/h wind. JSON format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          currentTemp: { type: Type.NUMBER },
          currentWindSpeed: { type: Type.NUMBER },
          thresholdTemp: { type: Type.NUMBER },
          riskLevel: { type: Type.STRING }
        }
      }
    }
  });
  return JSON.parse(cleanJson(res.text) || '{}');
};

export const getChatResponse = async (msg: string, lang: Language, imageBase64?: string): Promise<string> => {
  const ai = aiClient();
  const contents: any[] = [{ text: msg }];
  if (imageBase64) contents.push({ inlineData: { data: imageBase64, mimeType: "image/jpeg" } });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { parts: contents },
    config: { systemInstruction: `AgriNova Expert. Respond in ${lang}.` }
  });
  return response.text || "";
};

export const getAgriNews = async (lang: Language): Promise<AgriNewsArticle[]> => {
  const ai = aiClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Search latest Indian ag-tech news (2025). Format JSON array with title, summary, sourceUrl, category. Lang: ${lang}.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              sourceUrl: { type: Type.STRING },
              category: { type: Type.STRING }
            },
            required: ["title", "summary", "sourceUrl", "category"]
          }
        }
      }
    });
    const rawNews = JSON.parse(cleanJson(response.text) || '[]');
    return rawNews.map((art: any) => ({
      ...art,
      imageUrl: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&q=80&w=800",
      date: "Recent"
    }));
  } catch (error) {
    return [];
  }
};
