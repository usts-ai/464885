import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCamera, FiCopy, FiDownload, FiShare2 } from 'react-icons/fi';

interface QuickCreateWidgetProps {
  className?: string;
}

const QuickCreateWidget: React.FC<QuickCreateWidgetProps> = ({ className }) => {
  const [qrType, setQrType] = useState('menu');
  const qrTypes = [
    { id: 'menu', name: 'Menu' },
    { id: 'promo', name: 'Promotion' },
    { id: 'info', name: 'Information' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, type: "spring", stiffness: 100, damping: 20 }}
      className={`bg-white p-6 rounded-2xl shadow-md relative overflow-hidden ${className}`}
    >
      <div className="relative z-10">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Créer un QR Code</h2>
        
        <div className="mb-4">
          <label className="text-sm text-gray-600 mb-1 block">Type de QR Code</label>
          <div className="flex space-x-2">
            {qrTypes.map(type => (
              <button
                key={type.id}
                onClick={() => setQrType(type.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  qrType === type.id 
                    ? 'bg-blue-500 text-white shadow-sm' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type.name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="mb-4">
          <label htmlFor="qr-name" className="text-sm text-gray-600 mb-1 block">Nom</label>
          <input
            type="text"
            id="qr-name"
            placeholder={qrType === 'menu' ? "ex: Menu du Jour" : qrType === 'promo' ? "ex: Promotion Printemps" : "ex: Horaires d'ouverture"}
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div className="mb-6">
          <label htmlFor="qr-url" className="text-sm text-gray-600 mb-1 block">URL ou Contenu</label>
          <textarea
            id="qr-url"
            rows={2}
            placeholder="https://votre-site.com/page ou contenu texte"
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
              title="Scanner un QR Code"
            >
              <FiCamera className="text-gray-700" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
              title="Copier"
            >
              <FiCopy className="text-gray-700" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
              title="Télécharger"
            >
              <FiDownload className="text-gray-700" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
              title="Partager"
            >
              <FiShare2 className="text-gray-700" />
            </motion.button>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg shadow-md"
          >
            Générer
          </motion.button>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 w-32 h-32">
        <svg 
          className="w-full h-full text-blue-100 opacity-40" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
          <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
          <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
          <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
    </motion.div>
  );
};

export default QuickCreateWidget;
