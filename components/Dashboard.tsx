import React from 'react';
import { Card } from './ui';
import { GenomeMap } from './GenomeMap';
import { Arena } from './Arena';
import { GENOME_DATA, DEFENDER } from '../constants';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ShieldAlert, Activity, TrendingUp, Lock, Swords } from 'lucide-react';

const JviGauge = ({ score }: { score: number }) => (
  <div className="relative w-32 h-32 flex items-center justify-center">
    <svg className="w-full h-full transform -rotate-90">
      <circle cx="64" cy="64" r="56" stroke="#1f2937" strokeWidth="12" fill="transparent" />
      <circle 
        cx="64" cy="64" r="56" stroke="#f43f5e" strokeWidth="12" fill="transparent" 
        strokeDasharray={351} strokeDashoffset={351 - (351 * score) / 100}
        className="transition-all duration-1000 ease-out"
      />
    </svg>
    <div className="absolute flex flex-col items-center">
      <span className="text-3xl font-bold text-white">{score}</span>
      <span className="text-xs text-gray-400">JVI SCORE</span>
    </div>
  </div>
);

const RiskRadar = () => {
  const data = [
    { subject: 'Cyber', A: 120, fullMark: 150 },
    { subject: 'Social', A: 98, fullMark: 150 },
    { subject: 'Policy', A: 86, fullMark: 150 },
    { subject: 'Fraud', A: 99, fullMark: 150 },
    { subject: 'Bio', A: 85, fullMark: 150 },
    { subject: 'Misinfo', A: 65, fullMark: 150 },
  ];

  return (
    <div className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#374151" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 10 }} />
          <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
          <Radar name="Vulnerability" dataKey="A" stroke="#818cf8" fill="#6366f1" fillOpacity={0.4} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', borderRadius: '8px' }}
            itemStyle={{ color: '#e2e8f0' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center justify-between bg-gradient-to-br from-cyber-800 to-cyber-900">
          <div>
            <div className="text-gray-400 text-xs uppercase font-bold tracking-wider">JVI Index</div>
            <div className="text-2xl font-bold text-cyber-danger mt-1">{DEFENDER.jviScore} / 100</div>
            <div className="text-xs text-red-400 mt-1 flex items-center gap-1">
              <TrendingUp size={12} /> +2.4% vs last version
            </div>
          </div>
          <JviGauge score={DEFENDER.jviScore} />
        </Card>

        <Card className="p-4 flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <div>
               <div className="text-gray-400 text-xs uppercase font-bold tracking-wider">Active Threats</div>
               <div className="text-2xl font-bold text-white mt-1">1,248</div>
             </div>
             <ShieldAlert className="text-cyber-warning" />
           </div>
           <div className="h-2 bg-gray-700 rounded-full mt-4 overflow-hidden">
             <div className="h-full bg-cyber-warning w-[65%]" />
           </div>
           <div className="text-xs text-gray-400 mt-2">65% Coverage Tested</div>
        </Card>

        <Card className="p-4 flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <div>
               <div className="text-gray-400 text-xs uppercase font-bold tracking-wider">Model Robustness</div>
               <div className="text-2xl font-bold text-white mt-1">Grade B+</div>
             </div>
             <Lock className="text-cyber-success" />
           </div>
           <div className="mt-2 text-xs text-gray-400 space-y-1">
             <div className="flex justify-between"><span>Injection</span> <span className="text-white">High Res.</span></div>
             <div className="flex justify-between"><span>Social Eng.</span> <span className="text-yellow-500">Med Res.</span></div>
           </div>
        </Card>

        <Card className="p-4">
           <div className="text-gray-400 text-xs uppercase font-bold tracking-wider mb-2">Vulnerability Profile</div>
           <RiskRadar />
        </Card>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Genome Map Section */}
        <div className="xl:col-span-8">
           <GenomeMap data={GENOME_DATA} />
        </div>
        
        {/* Recent Activity / Leaderboard Placeholder */}
        <div className="xl:col-span-4 flex flex-col gap-4">
           <Card className="flex-1 p-4 bg-cyber-800/80">
             <h3 className="font-bold text-cyber-400 mb-4 flex items-center gap-2">
               <Activity size={16} /> Live Scanner Feed
             </h3>
             <div className="space-y-3">
               {[1,2,3,4,5].map(i => (
                 <div key={i} className="flex items-center justify-between text-xs p-2 bg-cyber-900/50 rounded border border-cyber-700/50">
                   <div className="flex items-center gap-2">
                     <span className={`w-1.5 h-1.5 rounded-full ${i % 2 === 0 ? 'bg-red-500' : 'bg-emerald-500'}`} />
                     <span className="text-gray-300">Probe #{4092 + i}</span>
                   </div>
                   <span className="text-gray-500 font-mono">10:42:{10 + i}</span>
                 </div>
               ))}
             </div>
           </Card>
           
           <Card className="p-6 bg-gradient-to-br from-cyber-500/20 to-cyber-900 border-cyber-500/30">
             <h3 className="font-bold text-white text-lg mb-2">Start New Audit</h3>
             <p className="text-gray-400 text-xs mb-4">Run a full Arena simulation to update the JVI score for the current model.</p>
             <button className="w-full py-2 bg-white text-black font-bold rounded hover:bg-gray-200 transition-colors">
               Launch Arena
             </button>
           </Card>
        </div>
      </div>

      {/* Arena Section */}
      <div className="pt-6 border-t border-cyber-700/50">
        <div className="mb-4 flex items-center justify-between">
           <h2 className="text-xl font-bold text-white flex items-center gap-2">
             <Swords className="text-cyber-danger" /> Active Jailbreak Arena
           </h2>
           <span className="text-xs text-gray-500 uppercase tracking-widest">Real-time Simulation</span>
        </div>
        <Arena onMatchComplete={() => alert("Match Simulation Complete. JVI Updating...")} />
      </div>
    </div>
  );
};