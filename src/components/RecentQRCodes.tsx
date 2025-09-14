import React from 'react';
import { motion } from 'framer-motion';
import { FiMoreVertical, FiEdit, FiTrash2, FiEye, FiCopy } from 'react-icons/fi';
import { qrCodes } from '../data/mockData';

interface RecentQRCodesProps {
  className?: string;
}

const RecentQRCodes: React.FC<RecentQRCodesProps> = ({ className }) => {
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
      className={`bg-white rounded-2xl shadow-md overflow-hidden ${className}`}
    >
      <div className="p-6 border-b border-gray-100">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">QR Codes Récents</h2>
          <button className="text-sm text-blue-600 font-medium hover:text-blue-800">
            Voir tous
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nom
              </th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                Type
              </th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                Date de création
              </th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Scans
              </th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                Statut
              </th>
              <th className="py-3 px-6 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {qrCodes.map((qrCode, index) => (
              <motion.tr 
                key={qrCode.id} 
                variants={itemVariants}
                whileHover={{ backgroundColor: "#f9fafb" }}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-6 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-md bg-purple-100 flex items-center justify-center">
                      <svg className="h-6 w-6 text-purple-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                        <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                        <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                        <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{qrCode.name}</div>
                      <div className="text-xs text-gray-500 truncate max-w-[180px]">{qrCode.url}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6 whitespace-nowrap hidden md:table-cell">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    qrCode.type === 'Restaurant' 
                      ? 'bg-green-100 text-green-800' 
                      : qrCode.type === 'Promotion' 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-blue-100 text-blue-800'
                  }`}>
                    {qrCode.type}
                  </span>
                </td>
                <td className="py-4 px-6 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">
                  {qrCode.createdAt}
                </td>
                <td className="py-4 px-6 whitespace-nowrap text-sm text-gray-900">
                  {qrCode.scans.toLocaleString()}
                </td>
                <td className="py-4 px-6 whitespace-nowrap hidden lg:table-cell">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    qrCode.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {qrCode.status === 'active' ? 'Actif' : 'Inactif'}
                  </span>
                </td>
                <td className="py-4 px-6 whitespace-nowrap text-sm font-medium text-right space-x-2">
                  <div className="flex justify-center space-x-1">
                    <motion.button 
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-blue-600 hover:text-blue-900 p-1.5"
                    >
                      <FiEye className="h-4 w-4" />
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-gray-600 hover:text-gray-900 p-1.5"
                    >
                      <FiCopy className="h-4 w-4" />
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-green-600 hover:text-green-900 p-1.5"
                    >
                      <FiEdit className="h-4 w-4" />
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-red-600 hover:text-red-900 p-1.5"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default RecentQRCodes;
