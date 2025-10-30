import React, { useState } from 'react';
import { CalculatorFormState } from '../types';
import { US_CLIMATE_ZONES } from '../constants';
import { UsersIcon, CheckCircleIcon, ChevronDownIcon, ShowerIcon, FireIcon, BoltIcon, ClockIcon, ThermometerIcon } from './Icons';

interface CalculatorProps {
  onSubmit: (data: CalculatorFormState) => void;
  isLoading: boolean;
  primaryColor: string;
}

const Calculator: React.FC<CalculatorProps> = ({ onSubmit, isLoading, primaryColor }) => {
  const [people, setPeople] = useState(2);
  const [simultaneousShowers, setSimultaneousShowers] = useState(1);
  const [dishwasher, setDishwasher] = useState(true);
  const [washingMachine, setWashingMachine] = useState(true);
  const [soakingTub, setSoakingTub] = useState(false);
  const [multiHeadShower, setMultiHeadShower] = useState(false);
  const [bodySprayers, setBodySprayers] = useState(false);
  const [fuelType, setFuelType] = useState<'gas' | 'electric'>('gas');
  const [usagePattern, setUsagePattern] = useState<'typical' | 'peak' | 'high'>('typical');
  const [climateZone, setClimateZone] = useState(US_CLIMATE_ZONES[4]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      people,
      simultaneousShowers,
      dishwasher,
      washingMachine,
      soakingTub,
      multiHeadShower,
      bodySprayers,
      fuelType,
      usagePattern,
      climateZone,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label htmlFor="people" className="flex items-center text-lg font-semibold text-gray-800 mb-2">
          <UsersIcon className="w-6 h-6 mr-3 text-blue-500" />
          How many people in your home?
        </label>
        <div className="flex items-center space-x-4">
          <input
            id="people" type="range" min="1" max="10" value={people}
            onChange={(e) => setPeople(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            style={{ accentColor: primaryColor }}
          />
          <span className="font-bold text-xl text-gray-800 w-10 text-center">{people}{people === 10 && '+'}</span>
        </div>
      </div>
      
      <div>
        <label htmlFor="simultaneousShowers" className="flex items-center text-lg font-semibold text-gray-800 mb-2">
          <ShowerIcon className="w-6 h-6 mr-3 text-blue-500" />
          Max showers running at once?
        </label>
        <div className="flex items-center space-x-4">
          <input
            id="simultaneousShowers" type="range" min="1" max="5" value={simultaneousShowers}
            onChange={(e) => setSimultaneousShowers(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            style={{ accentColor: primaryColor }}
          />
          <span className="font-bold text-xl text-gray-800 w-10 text-center">{simultaneousShowers}{simultaneousShowers === 5 && '+'}</span>
        </div>
      </div>

      <SegmentedControl
        label="What is your heater's fuel type?"
        icon={<FireIcon className="w-6 h-6 mr-3 text-blue-500" />}
        selectedValue={fuelType}
        onChange={(val) => setFuelType(val as 'gas'|'electric')}
        options={[
            { value: 'gas', label: 'Gas', icon: <FireIcon className="w-5 h-5 mr-2" /> },
            { value: 'electric', label: 'Electric', icon: <BoltIcon className="w-5 h-5 mr-2" /> },
        ]}
      />

      <div>
        <span className="flex items-center text-lg font-semibold text-gray-800 mb-3">
            <CheckCircleIcon className="w-6 h-6 mr-3 text-blue-500" />
            High-Demand Fixtures & Appliances
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ToggleButton active={dishwasher} onClick={() => setDishwasher(!dishwasher)} text="Dishwasher" />
            <ToggleButton active={washingMachine} onClick={() => setWashingMachine(!washingMachine)} text="Washing Machine" />
            <ToggleButton active={soakingTub} onClick={() => setSoakingTub(!soakingTub)} text="Large Soaking Tub" />
            <ToggleButton active={multiHeadShower} onClick={() => setMultiHeadShower(!multiHeadShower)} text="Multi-Head Shower" />
            <ToggleButton active={bodySprayers} onClick={() => setBodySprayers(!bodySprayers)} text="Body Sprayers" />
        </div>
      </div>

       <SegmentedControl
        label="What are your usage habits?"
        icon={<ClockIcon className="w-6 h-6 mr-3 text-blue-500" />}
        selectedValue={usagePattern}
        onChange={(val) => setUsagePattern(val as 'typical'|'peak'|'high')}
        options={[
            { value: 'typical', label: 'Typical' },
            { value: 'peak', label: 'Peak Hours' },
            { value: 'high', label: 'High Demand' },
        ]}
      />

      <div className="relative">
        <label htmlFor="climateZone" className="flex items-center text-lg font-semibold text-gray-800 mb-2">
            <ThermometerIcon className="w-6 h-6 mr-3 text-blue-500" />
            What is your climate zone?
        </label>
        <select
            id="climateZone"
            value={climateZone.name}
            onChange={(e) => setClimateZone(US_CLIMATE_ZONES.find(z => z.name === e.target.value) || US_CLIMATE_ZONES[0])}
            className="w-full p-3 border border-gray-300 rounded-lg appearance-none bg-white font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
            {US_CLIMATE_ZONES.map(zone => (
                <option key={zone.name} value={zone.name}>{zone.name}</option>
            ))}
        </select>
        <ChevronDownIcon className="absolute right-3 top-12 w-5 h-5 text-gray-500 pointer-events-none" />
        <p className="text-sm text-gray-500 mt-1">This helps estimate your incoming water temperature.</p>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full text-white font-bold py-4 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ backgroundColor: primaryColor, boxShadow: `0 4px 14px 0 ${primaryColor}77` }}
      >
        {isLoading ? 'Calculating...' : 'Get My Recommendation'}
      </button>
    </form>
  );
};

interface SegmentedControlProps<T extends string> {
  label: string;
  icon: React.ReactNode;
  options: { value: T; label: string; icon?: React.ReactNode }[];
  selectedValue: T;
  onChange: (value: T) => void;
}

const SegmentedControl = <T extends string>({ label, icon, options, selectedValue, onChange }: SegmentedControlProps<T>) => (
    <div>
        <label className="flex items-center text-lg font-semibold text-gray-800 mb-2">
            {icon}
            {label}
        </label>
        <div className="flex w-full bg-gray-200 rounded-lg p-1">
            {options.map(({ value, label, icon: optionIcon }) => (
                <button
                    key={value}
                    type="button"
                    onClick={() => onChange(value)}
                    className={`w-full p-2 rounded-md transition-all duration-300 text-sm font-semibold flex items-center justify-center ${
                        selectedValue === value
                            ? 'bg-white text-blue-600 shadow'
                            : 'bg-transparent text-gray-600 hover:bg-white/50'
                    }`}
                >
                    {optionIcon}
                    {label}
                </button>
            ))}
        </div>
    </div>
);

interface ToggleButtonProps {
    active: boolean;
    onClick: () => void;
    text: string;
}

const ToggleButton: React.FC<ToggleButtonProps> = ({ active, onClick, text }) => (
    <button
        type="button"
        onClick={onClick}
        className={`w-full p-3 rounded-lg border-2 text-left transition-all duration-200 ${
            active 
            ? 'bg-blue-500 border-blue-500 text-white shadow-md' 
            : 'bg-white border-gray-300 text-gray-800 hover:border-blue-400'
        }`}
    >
        <div className="flex items-center">
            <div className={`w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center ${active ? 'border-white bg-blue-500' : 'border-gray-400'}`}>
                {active && <div className="w-2 h-2 rounded-full bg-white"></div>}
            </div>
            <span className="font-medium">{text}</span>
        </div>
    </button>
);

export default Calculator;