import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { weeklyScans, monthlyScans } from '../data/mockData';

interface ActivityChartProps {
  className?: string;
}

const ActivityChart: React.FC<ActivityChartProps> = ({ className }) => {
  const [timeframe, setTimeframe] = useState<'semaine' | 'mois'>('semaine');
  const data = timeframe === 'semaine' ? weeklyScans : monthlyScans;

  const chartVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20, delay: 0.3 }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={chartVariants}
      className={`bg-white p-6 rounded-2xl shadow-md ${className}`}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-800">Activité de Scan</h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setTimeframe('semaine')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
              timeframe === 'semaine' 
                ? 'bg-blue-500 text-white shadow-md' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Semaine
          </button>
          <button 
            onClick={() => setTimeframe('mois')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
              timeframe === 'mois' 
                ? 'bg-blue-500 text-white shadow-md' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Mois
          </button>
        </div>
      </div>

      <motion.div 
        key={timeframe}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="h-64"
      >
        <ResponsiveContainer width="100%" height="100%">
          {timeframe === 'semaine' ? (
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7B1FA2" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#7B1FA2" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '8px', 
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  padding: '10px'
                }}
                formatter={(value) => [`${value} scans`, 'Scans']}
                labelFormatter={(name) => `${name}`}
              />
              <Bar 
                dataKey="scans" 
                fill="url(#colorScans)" 
                radius={[4, 4, 0, 0]} 
                barSize={30}
                animationDuration={1500}
              />
            </BarChart>
          ) : (
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#007BFF" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#007BFF" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '8px', 
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  padding: '10px'
                }}
                formatter={(value) => [`${value} scans`, 'Scans']}
                labelFormatter={(name) => `${name}`}
              />
              <Area 
                type="monotone" 
                dataKey="scans" 
                stroke="#007BFF" 
                fillOpacity={1} 
                fill="url(#colorScans)" 
                animationDuration={1500}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </motion.div>

      <div className="flex justify-between mt-4">
        <div>
          <p className="text-xs text-gray-500">Total Scans ({timeframe})</p>
          <p className="text-lg font-bold text-gray-800">
            {timeframe === 'semaine' ? '1,207' : '14,850'}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Moyenne par jour</p>
          <p className="text-lg font-bold text-gray-800">
            {timeframe === 'semaine' ? '172' : '495'}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Pic</p>
          <p className="text-lg font-bold text-gray-800">
            {timeframe === 'semaine' ? '245' : '2,580'}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ActivityChart;
