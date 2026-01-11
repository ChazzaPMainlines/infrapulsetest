
import React from 'react';
import { Pillar } from '../types';
import { PillarIcons } from './icons/PillarIcons';

interface PillarCardProps {
  pillar: Pillar;
}

export const PillarCard: React.FC<PillarCardProps> = ({ pillar }) => {
  return (
    <div className="bg-brand-secondary p-4 rounded-lg shadow-md hover:shadow-lg hover:border-brand-accent border-2 border-transparent transition-all duration-300 flex flex-col h-full">
      <div className="flex items-center mb-3">
        <div className="text-brand-accent mr-3">
          <PillarIcons category={pillar.category} />
        </div>
        <h4 className="font-bold text-md text-white font-display">{pillar.category}</h4>
      </div>
      <p className="text-sm text-brand-text-secondary flex-grow">{pillar.summary}</p>
      <div className="mt-4 border-t border-gray-700 pt-3">
        {pillar.dataPoints.slice(0, 2).map((dp, index) => (
          <div key={index} className="flex justify-between text-xs mb-1">
            <span className="text-gray-400">{dp.label}:</span>
            <span className="font-medium text-white">{dp.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
