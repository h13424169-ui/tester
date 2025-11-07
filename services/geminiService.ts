import { GoogleGenAI, Type } from "@google/genai";
import type { GenomicData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY 환경 변수가 설정되지 않았습니다.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    variantFrequency: {
      type: Type.ARRAY,
      description: "한국인 집단에서 나타나는 신진대사와 관련된 4가지 흔한 유전 변이의 빈도.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "유전자 변이 이름 (예: ALDH2, MTHFR)" },
          frequency: { type: Type.NUMBER, description: "유병률 백분율 (예: 28.5)" },
        },
        required: ["name", "frequency"],
      },
    },
    ageMarkers: {
      type: Type.ARRAY,
      description: "5개의 다른 연령 그룹에 걸쳐 특정 연령 관련 후성유전학적 마커의 유병률.",
      items: {
        type: Type.OBJECT,
        properties: {
          ageGroup: { type: Type.STRING, description: "연령대 (예: 20-29세)" },
          markerPrevalence: { type: Type.NUMBER, description: "해당 그룹의 유병률 백분율 (예: 15.2)" },
        },
        required: ["ageGroup", "markerPrevalence"],
      },
    },
    diseaseRisk: {
      type: Type.ARRAY,
      description: "한국인에게 흔한 5가지 복합 질환에 대한 상대적 유전적 위험 인자.",
      items: {
        type: Type.OBJECT,
        properties: {
          disease: { type: Type.STRING, description: "질병 이름 (예: 당뇨병, 고혈압)" },
          riskFactor: { type: Type.NUMBER, description: "상대적 위험을 나타내는 점수, 일반적으로 0.5에서 2.0 사이" },
        },
        required: ["disease", "riskFactor"],
      },
    },
    haplogroupDistribution: {
        type: Type.ARRAY,
        description: "대한민국의 5대 미토콘드리아 DNA 하플로그룹 분포.",
        items: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING, description: "하플로그룹 이름 (예: D4, G2)"},
                value: { type: Type.NUMBER, description: "이 하플로그룹을 가진 인구의 백분율."}
            },
            required: ["name", "value"],
        }
    }
  },
  required: ["variantFrequency", "ageMarkers", "diseaseRisk", "haplogroupDistribution"],
};


export const fetchGenomicData = async (): Promise<GenomicData> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "제공된 JSON 스키마에 따라 대한민국 인구에 대한 현실적이면서도 가상인 유전체 및 헬스케어 데이터를 생성해주세요. 차트에 사용할 의미 있고 시각적으로 흥미로운 데이터 포인트를 만들어주세요.",
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);
    
    // Basic validation
    if (!parsedData.variantFrequency || !parsedData.ageMarkers || !parsedData.diseaseRisk || !parsedData.haplogroupDistribution) {
        throw new Error("API로부터 잘못된 데이터 구조를 받았습니다.");
    }
    
    return parsedData as GenomicData;

  } catch (error) {
    console.error("Error fetching data from Gemini API:", error);
    if (error instanceof Error && error.message.includes('API key not valid')) {
       throw new Error("Gemini API 키가 유효하지 않거나 없습니다. 구성을 확인해주세요.");
    }
    throw new Error("AI 서비스에서 유전체 데이터를 가져오는데 실패했습니다.");
  }
};