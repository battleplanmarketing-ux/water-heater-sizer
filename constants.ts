import { BrandingSettings, ClimateZone } from './types';

export const DEFAULT_BRANDING_SETTINGS: BrandingSettings = {
  companyName: 'Your Plumbing Co.',
  logoUrl: 'https://picsum.photos/seed/plumberlogo/200/50',
  primaryColor: '#EF4444', // red-500
  contactPhone: '1-800-555-PLUM',
  contactEmail: 'contact@yourplumbing.co',
  calendarLink: 'https://calendly.com/your-link',
  customQuoteText: 'Installation prices vary. Contact us for a precise quote tailored to your home.',
  privacyPolicyUrl: 'https://plumber-dominance.com/privacy-policy-8401',
  termsOfUseUrl: 'https://plumber-dominance.com/terms',
};

export const US_CLIMATE_ZONES: ClimateZone[] = [
  { name: 'Deep South & Florida (FL, LA, MS, AL, GA)', temperature: 72 },
  { name: 'Southwest (AZ, NM, Southern NV)', temperature: 68 },
  { name: 'Southern California', temperature: 65 },
  { name: 'Texas & Oklahoma', temperature: 62 },
  { name: 'Central California & Bay Area', temperature: 60 },
  { name: 'Southeast (SC, NC, TN, AR, KY)', temperature: 58 },
  { name: 'Pacific Northwest (WA, OR, Northern CA)', temperature: 52 },
  { name: 'Mid-Atlantic & Lower Midwest (VA, WV, MO, MD, DE)', temperature: 50 },
  { name: 'Northeast & Great Lakes (NY, PA, OH, MI, IL, IN, New England)', temperature: 45 },
  { name: 'Upper Midwest & High Plains (MN, WI, IA, NE, ND, SD)', temperature: 42 },
  { name: 'Rocky Mountains (CO, UT, ID, WY, MT)', temperature: 40 },
  { name: 'Alaska', temperature: 35 },
];