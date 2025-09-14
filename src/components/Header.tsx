import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBell, FiSearch, FiPlus, FiX } from 'react-icons/fi';
import { notifications } from '../data/mockData';

const Header: React.FC = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.2 }}
      className="bg-white shadow-md px-6 py-4 flex justify-between items-center"
    >
      <div className="flex items-center">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">Dashboard</h1>
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
          className="ml-4 px-3 py-1 bg-blue-100 rounded-full text-blue-600 text-xs font-medium hidden md:block"
        >
          Professionnel
        </motion.div>
      </div>
      
      <div className="flex items-center space-x-2 md:space-x-4">
        {!showSearch ? (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowSearch(true)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <FiSearch className="text-gray-600 text-xl" />
          </motion.button>
        ) : (
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "200px", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="relative"
          >
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher..."
              className="w-full border border-gray-300 rounded-full py-1 px-4 pl-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <FiSearch className="absolute left-2 top-2 text-gray-400" />
            <button 
              onClick={() => setShowSearch(false)}
              className="absolute right-2 top-2 text-gray-400 hover:text-gray-600"
            >
              <FiX />
            </button>
          </motion.div>
        )}
        
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-full hover:bg-gray-100 relative"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <FiBell className="text-gray-600 text-xl" />
            {unreadCount > 0 && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center"
              >
                {unreadCount}
              </motion.div>
            )}
          </motion.button>
          
          {showNotifications && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg overflow-hidden z-50"
            >
              <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                <h3 className="font-medium">Notifications</h3>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notification) => (
                  <motion.div 
                    key={notification.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className={`p-3 border-b border-gray-100 hover:bg-gray-50 ${
                      notification.read ? 'opacity-60' : ''
                    }`}
                  >
                    <p className="text-sm font-medium text-gray-800">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                  </motion.div>
                ))}
              </div>
              <div className="p-2 bg-gray-50 text-center">
                <button className="text-sm text-blue-600 font-medium hover:text-blue-800">
                  Voir toutes les notifications
                </button>
              </div>
            </motion.div>
          )}
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg shadow transition-all"
        >
          <FiPlus />
          <span>Nouveau QR Code</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="md:hidden flex items-center space-x-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white p-2 rounded-lg shadow transition-all"
        >
          <FiPlus />
        </motion.button>
      </div>
    </motion.header>
  );
};

export default Header;
