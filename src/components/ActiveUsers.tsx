import React from 'react';
import { motion } from 'framer-motion';
import { users } from '../data/mockData';

interface ActiveUsersProps {
  className?: string;
}

const ActiveUsers: React.FC<ActiveUsersProps> = ({ className }) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring" as const, 
        stiffness: 100, 
        damping: 20, 
        delayChildren: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className={`bg-white p-6 rounded-2xl shadow-md ${className}`}
    >
      <h2 className="text-lg font-bold text-gray-800 mb-4">Utilisateurs Actifs</h2>
      
      <div className="space-y-4">
        {users.map((user) => (
          <motion.div 
            key={user.id} 
            variants={itemVariants}
            className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors"
          >
            <div className="flex items-center">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-10 h-10 rounded-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=100&q=80';
                }}
              />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-800">{user.name}</p>
                <p className="text-xs text-gray-500">{user.role}</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className={`w-2 h-2 rounded-full ${
                user.lastActive === 'En ligne' ? 'bg-green-500' : 'bg-amber-500'
              } mr-2`}></div>
              <span className="text-xs text-gray-500">{user.lastActive}</span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
        >
          Voir tous les utilisateurs
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ActiveUsers;
