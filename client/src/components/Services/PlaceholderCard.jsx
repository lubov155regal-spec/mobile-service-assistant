import React from 'react';
import { Pin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PlaceholderCard = ({ isVisible }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          className="h-full flex flex-col top-10 h-[calc(100vh-7rem)]"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <div className="flex-1 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 p-6 flex flex-col items-center justify-center text-center space-y-4">
            <motion.div 
              className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, -10, 10, -10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3
              }}
            >
              <Pin className="w-6 h-6 text-gray-400" />
            </motion.div>
            <div className="max-w-sm">
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                Priestor pre pripnuté paušály
              </h3>
              <p className="text-sm text-gray-500">
                Tu sa zobrazia paušály, ktoré si pripnete pre porovnanie. Môžete si pripnúť až dva paušály a porovnať ich vlastnosti.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PlaceholderCard;