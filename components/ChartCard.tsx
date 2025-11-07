
import React from 'react';
import { ChartIcon } from './icons/ChartIcon';

interface ChartCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, description, children }) => {
  return (
    <div className="bg-slate-800/50 p-4 sm:p-6 rounded-2xl shadow-lg border border-slate-700/50 transition-all duration-300 hover:border-cyan-500/50 hover:shadow-cyan-500/10">
      <div className="flex items-start space-x-3 mb-4">
        <div className="flex-shrink-0 bg-slate-700/80 p-2 rounded-lg">
          <ChartIcon className="h-6 w-6 text-cyan-400" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-100">{title}</h2>
          <p className="text-sm text-slate-400">{description}</p>
        </div>
      </div>
      <div className="w-full h-auto">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;
   