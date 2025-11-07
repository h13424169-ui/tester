
export interface VariantFrequencyData {
  name: string;
  frequency: number;
}

export interface AgeMarkerData {
  ageGroup: string;
  markerPrevalence: number;
}

export interface DiseaseRiskData {
  disease: string;
  riskFactor: number;
}

export interface HaplogroupData {
  name: string;
  value: number;
}

export interface GenomicData {
  variantFrequency: VariantFrequencyData[];
  ageMarkers: AgeMarkerData[];
  diseaseRisk: DiseaseRiskData[];
  haplogroupDistribution: HaplogroupData[];
}
   