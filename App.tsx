import React, { useState, useEffect, useCallback } from 'react';
import { BrandingSettings, CalculatorFormState, RecommendationData } from './types';
import { DEFAULT_BRANDING_SETTINGS } from './constants';
import Header from './components/Header';
import Calculator from './components/Calculator';
import Recommendation from './components/Recommendation';
import BrandingPanel from './components/BrandingPanel';
import { getWaterHeaterRecommendation } from './services/geminiService';
import { SettingsIcon, ExclamationTriangleIcon } from './components/Icons';

const App: React.FC = () => {
  const [brandingSettings, setBrandingSettings] = useState<BrandingSettings>(() => {
    try {
      const savedSettings = localStorage.getItem('brandingSettings');
      const parsedSettings = savedSettings ? JSON.parse(savedSettings) : {};
      // Merge saved settings over defaults to ensure all keys are present for new features
      return { ...DEFAULT_BRANDING_SETTINGS, ...parsedSettings };
    } catch (error) {
      console.error('Error parsing branding settings from localStorage', error);
      return DEFAULT_BRANDING_SETTINGS;
    }
  });

  const [isBrandingPanelOpen, setIsBrandingPanelOpen] = useState(false);
  const [recommendation, setRecommendation] = useState<RecommendationData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'calculator' | 'results'>('calculator');
  const [isAdminMode, setIsAdminMode] = useState(false);

  useEffect(() => {
    // Check for admin mode on initial load
    const params = new URLSearchParams(window.location.search);
    if (params.get('edit') === 'true') {
      setIsAdminMode(true);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('brandingSettings', JSON.stringify(brandingSettings));
    } catch (error) {
      console.error('Error saving branding settings to localStorage', error);
    }
  }, [brandingSettings]);

  const handleCalculate = useCallback(async (formData: CalculatorFormState) => {
    setIsLoading(true);
    setError(null);
    setRecommendation(null);
    setView('results'); // Switch view immediately
    try {
      const result = await getWaterHeaterRecommendation(formData);
      setRecommendation(result);
    } catch (e) {
      setError('An error occurred while getting your recommendation. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleStartOver = useCallback(() => {
    setRecommendation(null);
    setError(null);
    setView('calculator');
  }, []);

  const handleSettingsUpdate = useCallback((newSettings: BrandingSettings) => {
    setBrandingSettings(newSettings);
  }, []);
  
  const renderResultsContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-6 min-h-[70vh]">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-lg font-semibold text-gray-700">Analyzing your needs...</p>
          <p className="text-gray-500">Our expert system is calculating the perfect fit.</p>
        </div>
      );
    }
    
    if (error) {
       return (
         <div className="flex items-center justify-center min-h-[70vh]">
            <div className="p-6 bg-red-50 border-l-4 border-red-500 rounded-lg text-red-800">
              <div className="flex items-center">
                <ExclamationTriangleIcon className="w-6 h-6 mr-3" />
                <h3 className="text-lg font-bold">Calculation Error</h3>
              </div>
              <p className="mt-2">{error}</p>
                <button onClick={handleStartOver} className="mt-4 text-sm font-semibold text-red-700 hover:underline">Try Again</button>
            </div>
         </div>
       );
    }

    if (recommendation) {
      return (
          <Recommendation
              recommendation={recommendation}
              settings={brandingSettings}
              onStartOver={handleStartOver}
          />
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header settings={brandingSettings} />
      
      <main className="container mx-auto p-4 md:p-8">
        <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
          {isAdminMode && (
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={() => setIsBrandingPanelOpen(!isBrandingPanelOpen)}
                className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-md"
                aria-label="Toggle branding settings"
              >
                <SettingsIcon className="w-6 h-6" />
              </button>
            </div>
          )}

          <BrandingPanel
            isOpen={isBrandingPanelOpen}
            settings={brandingSettings}
            onUpdate={handleSettingsUpdate}
            onClose={() => setIsBrandingPanelOpen(false)}
          />

          {view === 'calculator' ? (
             <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh]">
                <div className="px-6 md:px-10 pt-12 pb-6 md:pb-10 bg-blue-700 text-white flex flex-col justify-start text-center">
                  <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
                    What Size Water Heater Do I Need?
                  </h1>
                  <p className="text-lg text-blue-200 mb-6">
                    Get an expert recommendation in seconds. This tool helps you choose the right tank-style water heater for your home.
                  </p>
                  <div className="my-8">
                    <img 
                      src="https://storage.googleapis.com/msgsndr/AjggFwML2T70ztqLTmUc/media/6903ada0ab91c225f0504e24.png"
                      alt="Tank-style water heater" 
                      className="w-auto mx-auto h-96 lg:h-[32rem] drop-shadow-2xl"
                    />
                  </div>
                </div>
                <div className="p-6 md:p-10 flex flex-col justify-center">
                  <Calculator onSubmit={handleCalculate} isLoading={isLoading} primaryColor={brandingSettings.primaryColor} />
                </div>
            </div>
          ) : (
            <div className="p-6 md:p-10">
              {renderResultsContent()}
            </div>
          )}
        </div>
      </main>
      
      <footer className="text-center p-4 text-gray-500 text-sm mt-8">
        <p>Powered by {brandingSettings.companyName}</p>
        <div className="mt-2">
          <a href={brandingSettings.privacyPolicyUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Privacy Policy</a>
          <span className="mx-2">|</span>
          <a href={brandingSettings.termsOfUseUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Terms of Use</a>
        </div>
      </footer>
    </div>
  );
};

export default App;