import React from 'react';
import { RecommendationData, BrandingSettings } from '../types';
import { InfoIcon, UsersIcon, ShowerIcon, ThermometerIcon, ArrowUturnLeftIcon } from './Icons';

interface RecommendationProps {
  recommendation: RecommendationData | null;
  settings: BrandingSettings;
  onStartOver: () => void;
}

const Recommendation: React.FC<RecommendationProps> = ({ recommendation, settings, onStartOver }) => {
  if (!recommendation) {
    return null;
  }

  return (
    <div className="animate-fade-in w-full max-w-4xl mx-auto py-8">
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800">Your Custom Recommendation</h2>
        <p className="text-lg text-gray-500 mt-2">Based on your household's unique needs, here is our expert recommendation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center mb-8">
          <div className="p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
          <p className="text-sm font-semibold text-blue-700">Recommended Tank Size</p>
          <p className="text-6xl font-bold text-blue-600">{recommendation.recommendedTankSize}</p>
          <p className="text-xl font-medium text-blue-800">Gallons</p>
          </div>
          <div className="p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
          <p className="text-sm font-semibold text-blue-700">First Hour Rating (FHR)</p>
          <p className="text-6xl font-bold text-blue-600">{recommendation.recommendedFHR}</p>
          <p className="text-xl font-medium text-blue-800">Gallons/Hour</p>
          </div>
      </div>
      
      <div className="mt-6 p-6 bg-gray-50 rounded-lg">
          <h3 className="flex items-center text-xl font-bold text-gray-800 mb-3">
              <InfoIcon className="w-6 h-6 mr-3 text-blue-500" />
              Why We Recommend This Size
          </h3>
          <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">{recommendation.explanation}</p>
      </div>

      <div className="mt-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Key Sizing Factors</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <FactorCard
                  icon={<UsersIcon className="w-8 h-8 mx-auto text-blue-500 mb-2" />}
                  title="Household Size"
                  value={recommendation.factors.householdSize}
              />
              <FactorCard
                  icon={<ShowerIcon className="w-8 h-8 mx-auto text-blue-500 mb-2" />}
                  title="Water Usage"
                  value={recommendation.factors.waterUsage}
              />
              <FactorCard
                  icon={<ThermometerIcon className="w-8 h-8 mx-auto text-blue-500 mb-2" />}
                  title="Climate & Fuel"
                  description={recommendation.factors.climateImpact}
              />
          </div>
      </div>

      <div className="mt-10 text-center p-6 border-t-2 border-dashed border-gray-200">
          <h3 className="text-2xl font-bold text-gray-800">Ready for the Next Step?</h3>
          <p className="text-lg text-gray-600 my-4 max-w-2xl mx-auto">{settings.customQuoteText}</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                  onClick={onStartOver}
                  className="inline-flex items-center justify-center bg-gray-200 text-gray-800 font-bold py-3 px-8 rounded-lg transition-all duration-300 ease-in-out transform hover:bg-gray-300 w-full sm:w-auto"
              >
                  <ArrowUturnLeftIcon className="w-5 h-5 mr-2" />
                  Calculate Again
              </button>
              <a
                  href={settings.calendarLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 w-full sm:w-auto"
                  style={{ backgroundColor: settings.primaryColor, boxShadow: `0 4px 14px 0 ${settings.primaryColor}55` }}
              >
                  Get A FREE Quote
              </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">or call us at <a href={`tel:${settings.contactPhone}`} className="font-semibold" style={{color: settings.primaryColor}}>{settings.contactPhone}</a></p>
      </div>
    </div>
  );
};

interface FactorCardProps {
    icon: React.ReactNode;
    title: string;
    value?: string;
    description?: string;
}

const FactorCard: React.FC<FactorCardProps> = ({ icon, title, value, description }) => (
    <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
        {icon}
        <p className="font-semibold text-gray-700">{title}</p>
        {value && <p className="text-2xl font-bold" style={{color: '#EF4444'}}>{value}</p>}
        {description && <p className="text-sm text-gray-600 mt-1">{description}</p>}
    </div>
)


export default Recommendation;