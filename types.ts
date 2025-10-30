export interface BrandingSettings {
  companyName: string;
  logoUrl: string;
  primaryColor: string;
  contactPhone: string;
  contactEmail: string;
  calendarLink: string;
  customQuoteText: string;
  privacyPolicyUrl: string;
  termsOfUseUrl: string;
}

export interface ClimateZone {
  name: string;
  temperature: number; // Inlet water temperature in Fahrenheit
}

export interface CalculatorFormState {
  people: number;
  simultaneousShowers: number;
  dishwasher: boolean;
  washingMachine: boolean;
  soakingTub: boolean;
  multiHeadShower: boolean;
  bodySprayers: boolean;
  fuelType: 'gas' | 'electric';
  usagePattern: 'typical' | 'peak' | 'high';
  climateZone: ClimateZone;
}

export interface RecommendationData {
  peakHourDemand: number;
  recommendedFHR: number;
  recommendedTankSize: number;
  explanation: string;
  factors: {
    householdSize: 'Low' | 'Medium' | 'High' | 'Very High';
    waterUsage: 'Low' | 'Medium' | 'High' | 'Very High';
    climateImpact: string;
  };
}