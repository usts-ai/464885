import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiArrowUp } from 'react-icons/fi';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
  delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, trend, icon, delay }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 100 }}
      whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0, 0, 0, 0.1)" }}
      className="bg-white p-5 rounded-2xl shadow-md flex items-start justify-between overflow-hidden relative"
    >
      <div>
        <h3 className="text-gray-500 text-sm font-medium mb-2">{title}</h3>
        <div className="flex items-baseline">
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          <div className={`ml-2 flex items-center text-sm font-medium ${
            trend === 'up' ? 'text-green-500' : 'text-red-500'
          }`}>
            {trend === 'up' ? <FiArrowUp className="mr-1" /> : <FiArrowDown className="mr-1" />}
            {change}
          </div>
        </div>
      </div>
      <div className="bg-blue-50 p-3 rounded-xl">
        {icon}
      </div>
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-50 rounded-full opacity-30"></div>
    </motion.div>
  );
};

export default StatCard;
