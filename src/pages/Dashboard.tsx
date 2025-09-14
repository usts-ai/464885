import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiQr, FiBarChart2, FiUsers, FiGrid } from 'react-icons/fi';

// Composants
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import ActivityChart from '../components/ActivityChart';
import RecentQRCodes from '../components/RecentQRCodes';
import ActiveUsers from '../components/ActiveUsers';
import QuickCreateWidget from '../components/QuickCreateWidget';

// Données
import { statistics } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  
  // Gestion du responsive
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      if (!mobile && !sidebarOpen) {
        setSidebarOpen(true);
      } else if (mobile && sidebarOpen) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [sidebarOpen]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const icons = [
    <FiQr size={24} className="text-blue-600" />,
    <FiBarChart2 size={24} className="text-blue-600" />,
    <FiUsers size={24} className="text-blue-600" />,
    <FiGrid size={24} className="text-blue-600" />
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar 
        isMobile={isMobile} 
        toggleSidebar={toggleSidebar} 
        isOpen={sidebarOpen} 
      />
      
      <div 
        className={`transition-all duration-300 ${
          sidebarOpen ? (isMobile ? 'ml-0' : 'ml-64') : 'ml-0'
        }`}
      >
        <Header />
        
        <main className="p-4 md:p-6 max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {statistics.map((stat, i) => (
              <StatCard 
                key={stat.title}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                trend={stat.trend as 'up' | 'down'}
                icon={icons[i]}
                delay={0.2 + (i * 0.1)}
              />
            ))}
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <ActivityChart className="lg:col-span-2" />
            <ActiveUsers className="h-full" />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <QuickCreateWidget className="lg:col-span-1" />
            
            <RecentQRCodes className="lg:col-span-2" />
          </div>
          
          <motion.footer 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-10 border-t border-gray-200 pt-6 pb-4 text-center text-gray-500 text-sm flex justify-between items-center flex-wrap"
          >
            <div className="flex space-x-4 mb-2 md:mb-0">
              <a href="#" className="hover:text-gray-700 transition-colors">Termes et conditions</a>
              <a href="#" className="hover:text-gray-700 transition-colors">Confidentialité</a>
              <a href="#" className="hover:text-gray-700 transition-colors">Aide</a>
            </div>
            <p>&copy; 2024 QRScan. Tous droits réservés.</p>
          </motion.footer>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
