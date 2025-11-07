import React from 'react';
import { DnaIcon } from './icons/DnaIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/60 backdrop-blur-md sticky top-0 z-10 border-b border-slate-700/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <DnaIcon className="h-8 w-8 text-cyan-400" />
            <h1 className="text-2xl md:text-3xl font-bold text-slate-100 tracking-tight">
              한국인 유전체 데이터 대시보드
            </h1>
          </div>
          <p className="hidden md:block text-slate-400">바이오 분석 플랫폼</p>
        </div>
      </div>
    </header>
  );
};

export default Header;