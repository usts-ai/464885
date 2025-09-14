import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiHome, 
  FiBarChart2, 
  FiSquare, 
  FiSettings, 
  FiUsers, 
  FiHelpCircle, 
  FiMenu,
  FiChevronRight,
  FiX
} from 'react-icons/fi';

interface SidebarProps {
  isMobile: boolean;
  toggleSidebar: () => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, toggleSidebar, isOpen }) => {
  const [activeItem, setActiveItem] = useState('dashboard');

  const sidebarItems = [
    { id: 'dashboard', icon: <FiHome />, title: 'Dashboard' },
    { id: 'qrcodes', icon: <FiQr />, title: 'QR Codes' },
    { id: 'analytics', icon: <FiBarChart2 />, title: 'Analyses' },
    { id: 'users', icon: <FiUsers />, title: 'Utilisateurs' },
    { id: 'settings', icon: <FiSettings />, title: 'Paramètres' },
    { id: 'help', icon: <FiHelpCircle />, title: 'Aide' }
  ];

  const handleItemClick = (id: string) => {
    setActiveItem(id);
    if (isMobile) {
      toggleSidebar();
    }
  };

  const sidebarVariants = {
    open: { 
      x: 0,
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 30 
      } 
    },
    closed: { 
      x: isMobile ? "-100%" : 0,
      opacity: isMobile ? 0 : 1,
      width: isMobile ? "0px" : "80px",
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 30 
      } 
    }
  };

  const itemVariants = {
    open: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    }),
    closed: {
      opacity: 0,
      x: -20,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    }
  };

  return (
    <>
      {isMobile && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed top-4 left-4 z-50 p-2 bg-white rounded-full shadow-lg"
          onClick={toggleSidebar}
          whileTap={{ scale: 0.95 }}
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </motion.button>
      )}
      
      <motion.div
        className={`fixed left-0 top-0 h-full bg-gradient-to-b from-[#007BFF] to-[#7B1FA2] text-white shadow-xl z-40 
        ${isMobile ? (isOpen ? 'w-64' : 'w-0') : (isOpen ? 'w-64' : 'w-20')} overflow-hidden transition-all duration-300`}
        variants={sidebarVariants}
        animate={isOpen || !isMobile ? "open" : "closed"}
        initial={isMobile ? "closed" : "open"}
      >
        <div className="p-5 h-full flex flex-col">
          <motion.div 
            className="flex items-center mb-10"
            animate={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -20 }}
            transition={{ delay: 0.2 }}
          >
            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
              <FiQr className="text-[#007BFF] text-xl" />
            </div>
            {isOpen && (
              <motion.span 
                className="ml-3 font-bold text-xl"
                animate={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -20 }}
                transition={{ delay: 0.3 }}
              >
                QRScan
              </motion.span>
            )}
          </motion.div>
          
          <div className="flex-1">
            {sidebarItems.map((item, i) => (
              <motion.div
                key={item.id}
                custom={i}
                variants={itemVariants}
                initial="closed"
                animate={isOpen ? "open" : "closed"}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleItemClick(item.id)}
                className={`mb-2 p-3 flex items-center rounded-lg cursor-pointer ${
                  activeItem === item.id 
                    ? 'bg-white bg-opacity-20' 
                    : 'hover:bg-white hover:bg-opacity-10'
                } transition-all duration-300`}
              >
                <div className="text-xl">{item.icon}</div>
                {isOpen && (
                  <span className="ml-3">{item.title}</span>
                )}
                {activeItem === item.id && isOpen && (
                  <motion.div 
                    className="ml-auto" 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <FiChevronRight />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="mt-auto pt-4 border-t border-white border-opacity-20"
            animate={{ opacity: isOpen ? 1 : 0 }}
            initial={{ opacity: 0 }}
            transition={{ delay: 0.5 }}
          >
            {isOpen && (
              <div className="flex items-center p-2">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&w=100&q=80" 
                  alt="Profile" 
                  className="w-8 h-8 rounded-full"
                />
                <div className="ml-2">
                  <p className="text-sm font-medium">Claire Dubois</p>
                  <p className="text-xs opacity-70">Administrateur</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;
