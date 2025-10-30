
import React, { useState, useEffect } from 'react';
import { BrandingSettings } from '../types';
import { XMarkIcon } from './Icons';

interface BrandingPanelProps {
  isOpen: boolean;
  settings: BrandingSettings;
  onUpdate: (newSettings: BrandingSettings) => void;
  onClose: () => void;
}

const BrandingPanel: React.FC<BrandingPanelProps> = ({ isOpen, settings, onUpdate, onClose }) => {
  const [localSettings, setLocalSettings] = useState(settings);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setLocalSettings(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onUpdate(localSettings);
    onClose();
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-xl font-bold text-gray-800">Branding Settings</h2>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
          <XMarkIcon className="w-6 h-6 text-gray-600" />
        </button>
      </div>
      
      <div className="p-6 space-y-4 overflow-y-auto h-[calc(100%-120px)]">
        <div>
          <label className="block text-sm font-medium text-gray-700">Company Name</label>
          <input type="text" name="companyName" value={localSettings.companyName} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Logo URL</label>
          <input type="text" name="logoUrl" value={localSettings.logoUrl} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
        </div>
         <div>
          <label className="block text-sm font-medium text-gray-700">Primary Color</label>
          <div className="flex items-center space-x-2 mt-1">
            <input type="color" name="primaryColor" value={localSettings.primaryColor} onChange={handleChange} className="h-10 w-10 p-1 border border-gray-300 rounded-md" />
            <input type="text" value={localSettings.primaryColor} onChange={handleChange} name="primaryColor" className="block w-full border border-gray-300 rounded-md shadow-sm p-2"/>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Contact Phone</label>
          <input type="tel" name="contactPhone" value={localSettings.contactPhone} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Contact Email</label>
          <input type="email" name="contactEmail" value={localSettings.contactEmail} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Scheduling Link (Calendly, etc.)</label>
          <input type="url" name="calendarLink" value={localSettings.calendarLink} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Privacy Policy URL</label>
          <input type="url" name="privacyPolicyUrl" value={localSettings.privacyPolicyUrl} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Terms of Use URL</label>
          <input type="url" name="termsOfUseUrl" value={localSettings.termsOfUseUrl} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Custom Quote Text</label>
          <textarea name="customQuoteText" value={localSettings.customQuoteText} onChange={handleChange} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full p-4 bg-gray-50 border-t">
        <button 
          onClick={handleSave} 
          className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default BrandingPanel;