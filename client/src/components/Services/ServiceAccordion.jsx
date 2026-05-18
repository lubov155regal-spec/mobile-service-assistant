import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ServiceCard from './ServiceCard';

const ServiceAccordion = ({ services, onSelect, pinnedService, comparisonService, recommendedPids }) => {
  const [openOperators, setOpenOperators] = useState(new Set());

  const groupedServices = services.reduce((acc, service) => {
    if (!acc[service.operator]) {
      acc[service.operator] = [];
    }
    acc[service.operator].push(service);
    return acc;
  }, {});

  const operatorColors = {
    Orange: '#f97316',
    Telekom: '#db2777',
    O2: '#3b82f6',
    '4ka': '#a4d100'
  };

  const toggleOperator = (operator) => {
    const newOpenOperators = new Set(openOperators);
    if (newOpenOperators.has(operator)) {
      newOpenOperators.delete(operator);
    } else {
      newOpenOperators.add(operator);
    }
    setOpenOperators(newOpenOperators);
  };

  const isServiceRecommended = (serviceId) => recommendedPids.includes(serviceId);

  return (
    <div className="sticky top-4 max-h-[calc(100vh-2rem)] overflow-y-auto">
      <div className="space-y-4 ">
        {Object.entries(groupedServices).map(([operator, operatorServices]) => {
          const filteredServices = operatorServices.filter(
            service => service.PID !== pinnedService && service.PID !== comparisonService
          );

          if (filteredServices.length === 0) return null;

          const isOpen = openOperators.has(operator);
          const operatorColor = operatorColors[operator];

          return (
            <div key={operator} className="relative overflow-hidden">
              {/* Background section that shows when expanded */}
              {isOpen && (
                <div 
                  className="absolute inset-0 rounded-xl"
                  style={{ 
                    backgroundColor: `${operatorColor}25`,
                  }}
                />
              )}
              
              {/* Button */}
              <div className="relative">
                <button
                  onClick={() => toggleOperator(operator)}
                  className=" w-full flex items-center justify-between transition-all duration-200 rounded-xl"
                  style={{
                    background: isOpen 
                      ? `linear-gradient(to bottom, ${operatorColor} 50%, transparent 95%)`
                      : operatorColor,
                    padding: '19px 26px',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-white text-lg">{operator}</span>
                    <span className="text-sm text-white/90 px-2 py-0.5 bg-white/10 rounded-full">
                      {filteredServices.length} paušálov
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 p-1 rounded-lg">
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-white" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-white" />
                    )}
                  </div>
                </button>
              </div>

              {/* Expanded content */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="relative space-y-3 px-3 p-4">
                      {filteredServices.map(service => (
                        <motion.div
                          key={service.PID}
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ServiceCard
                            service={service}
                            isExpanded={false}
                            isPinned={false}
                            onSelect={onSelect}
                            isRecommended={isServiceRecommended(service.PID)}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ServiceAccordion;