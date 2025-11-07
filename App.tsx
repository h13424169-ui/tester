import React, { useState, useEffect } from 'react';
import { fetchGenomicData } from './services/geminiService';
import type { GenomicData } from './types';
import Header from './components/Header';
import ChartCard from './components/ChartCard';
import { DnaIcon } from './components/icons/DnaIcon';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  PieChart, Pie, Cell,
} from 'recharts';

const App: React.FC = () => {
  const [data, setData] = useState<GenomicData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  const PIE_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await fetchGenomicData();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const renderSkeleton = () => (
    <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg animate-pulse">
      <div className="h-6 bg-slate-700 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-slate-700 rounded w-1/2 mb-6"></div>
      <div className="h-64 bg-slate-700 rounded-md"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative text-center" role="alert">
            <strong className="font-bold">오류:</strong>
            <span className="block sm:inline ml-2">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {loading ? (
            <>
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className={index === 3 ? 'md:col-span-2 lg:col-span-1' : ''}>
                    {renderSkeleton()}
                </div>
              ))}
            </>
          ) : data && (
            <>
              <ChartCard title="주요 유전 변이 빈도" description="한국인 주요 대사 관련 유전 변이 유병률.">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.variantFrequency} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
                    <Legend />
                    <Bar dataKey="frequency" fill="#22d3ee" name="빈도 (%)" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="연령별 유전체 마커" description="다양한 연령대별 특정 후성유전학적 마커 유병률 변화.">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data.ageMarkers} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                    <XAxis dataKey="ageGroup" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
                    <Legend />
                    <Line type="monotone" dataKey="markerPrevalence" name="마커 유병률 (%)" stroke="#34d399" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }}/>
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="질병 위험도 연관성" description="주요 복합 질환에 대한 상대적 유전 위험도.">
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data.diseaseRisk}>
                    <PolarGrid stroke="rgba(255, 255, 255, 0.2)" />
                    <PolarAngleAxis dataKey="disease" stroke="#cbd5e1" />
                    <PolarRadiusAxis angle={30} domain={[0, 2]} stroke="#94a3b8" />
                    <Radar name="상대 위험도" dataKey="riskFactor" stroke="#f472b6" fill="#f472b6" fillOpacity={0.6} />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="지역별 하플로그룹 분포" description="대한민국 주요 지역별 유전적 혈통 분포.">
                 <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={data.haplogroupDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={110}
                      fill="#8884d8"
                      dataKey="value"
                      nameKey="name"
                    >
                      {data.haplogroupDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                     <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
                     <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            </>
          )}
        </div>

        {!loading && data && (
           <div className="mt-12 text-center text-slate-500 flex items-center justify-center space-x-2">
             <DnaIcon className="h-5 w-5" />
            <span>
              이 데이터는 Gemini AI에 의해 생성된 가상 데이터이며, 실제 환자 데이터가 아닙니다.
            </span>
           </div>
        )}
      </main>
    </div>
  );
};

export default App;