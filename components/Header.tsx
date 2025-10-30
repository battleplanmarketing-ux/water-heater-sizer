
import React from 'react';
import { BrandingSettings } from '../types';

interface HeaderProps {
  settings: BrandingSettings;
}

const Header: React.FC<HeaderProps> = ({ settings }) => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          {settings.logoUrl && (
             <img src={settings.logoUrl} alt={`${settings.companyName} Logo`} className="h-10 w-auto mr-4 object-contain" />
          )}
          <span className="text-xl font-bold text-gray-800 hidden sm:block">{settings.companyName}</span>
        </div>
        <div className="text-right">
          <a 
            href={`tel:${settings.contactPhone}`} 
            className="text-lg font-semibold text-gray-700 hover:text-red-500 transition-colors"
            style={{ '--hover-color': settings.primaryColor } as React.CSSProperties}
            onMouseOver={e => e.currentTarget.style.color = settings.primaryColor}
            onMouseOut={e => e.currentTarget.style.color = ''}
          >
            {settings.contactPhone}
          </a>
          <a href={`mailto:${settings.contactEmail}`} className="text-sm text-gray-500 block hover:text-red-500"
            style={{ '--hover-color': settings.primaryColor } as React.CSSProperties}
            onMouseOver={e => e.currentTarget.style.color = settings.primaryColor}
            onMouseOut={e => e.currentTarget.style.color = ''}
          >
            {settings.contactEmail}
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
