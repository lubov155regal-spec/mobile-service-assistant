// src/components/Services/ServiceList.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ServiceCard from './ServiceCard';
import MergedCard from './MergedCard';
import PlaceholderCard from './PlaceholderCard';
import ServiceAccordion from './ServiceAccordion';

const API_URL = import.meta.env.VITE_API_URL || 'https://nodejs-lubo-f6db6297c13e.herokuapp.com/api';

const ServiceList = ({ recommendedPids = [] }) => {
  const [services, setServices] = useState([]);
  const [pinnedService, setPinnedService] = useState(null);
  const [comparisonService, setComparisonService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleServiceSelect = (serviceId) => {
    if (pinnedService && comparisonService) {
      if (serviceId === pinnedService) {
        setComparisonService(null);
      } else if (serviceId === comparisonService) {
        setPinnedService(serviceId);
        setComparisonService(null);
      }
      return;
    }
  
    if (pinnedService === null) {
      setPinnedService(serviceId);
    } else if (pinnedService === serviceId) {
      setPinnedService(null);
      setComparisonService(null);
    } else if (comparisonService === serviceId) {
      setComparisonService(null);
    } else if (comparisonService === null) {
      setComparisonService(serviceId);
    }
  };


useEffect(() => {
  const fetchServices = async () => {
    try {
      // 1. Pokus o backend
      const response = await fetch(`${API_URL}/services`);

      if (!response.ok) {
        throw new Error('Backend response was not ok');
      }

      const data = await response.json();

      // 2. Kontrola či existuje plans
      if (!data?.plans || !Array.isArray(data.plans)) {
        throw new Error('Plans missing from backend');
      }

      setServices(data.plans);
      setError(null);
    } catch (error) {
      console.warn('Backend failed, loading local services...', error);

      try {
        // 3. Fallback na frontend JSON
        const localResponse = await fetch('/all_services.json');

        if (!localResponse.ok) {
          throw new Error('Local services not found');
        }

        const localData = await localResponse.json();

        setServices(localData.plans || []);
        setError(null);
      } catch (localError) {
        console.error('Error loading local services:', localError);

        setError('Nepodarilo sa načítať služby.');
      }
    } finally {
      setLoading(false);
    }
  };

  fetchServices();
}, []);

  // Handle new recommendations
  useEffect(() => {
    if (recommendedPids.length > 0) {
      // Unpin current services when new recommendations arrive
      setPinnedService(null);
      setComparisonService(null);
      
      // Wait a brief moment before pinning new recommendation
      setTimeout(() => {
        // Pin the first recommended service
        setPinnedService(recommendedPids[0]);
        // If there's a second recommendation, set it as comparison
        if (recommendedPids.length > 1) {
          setComparisonService(recommendedPids[1]);
        }
      }, 100); // Small delay for visual feedback
    }
  }, [recommendedPids]);

  const handleUnpin = () => {
    setPinnedService(null);
    setComparisonService(null);
  };

  const handleKeepService = (serviceIdToKeep) => {
    // Just update which service is pinned and remove the comparison
    setPinnedService(serviceIdToKeep);
    setComparisonService(null);
  };

  const handleUnpinService = (serviceId) => {
    if (serviceId === pinnedService) {
      setPinnedService(null);
    } else if (serviceId === comparisonService) {
      setComparisonService(null);
    }
  };

  const handleUnmerge = (serviceIdToKeep) => {
    // Keep the specified service pinned and remove the comparison
    setPinnedService(serviceIdToKeep);
    setComparisonService(null);
  };

  const isServiceRecommended = (serviceId) => {
    return recommendedPids.includes(serviceId);
  };

  if (loading) {
    return <div className="p-4 text-center">Načítavam služby...</div>;
  }

  if (error) {
    return <div className="p-4 text-center text-red-600">{error}</div>;
  }

  const pinnedCardVariants = {
    initial: { 
      opacity: 0,
      x: -20,
      scale: 0.95
    },
    animate: { 
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    },
    exit: { 
      opacity: 0,
      x: 20,
      scale: 0.95,
      transition: {
        duration: 0.2
      }
    }
  };


  return (
    <div className="flex gap-2 w-full">
      {/* Center - Pinned/Placeholder Area */}
      <div className="w-3/5 lg:w-2/3  shrink-0">
        <div> {/* Keep min-height to prevent content jumps */}
          <AnimatePresence mode="wait">
            {!pinnedService ? (
              <PlaceholderCard isVisible={true} />
            ) : comparisonService ? (
              <motion.div
                key="merged-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="h-full"
              >
                <MergedCard
                  services={[
                    services.find(s => s.PID === pinnedService),
                    services.find(s => s.PID === comparisonService)
                  ]}
                  onSelect={handleServiceSelect}
                  isRecommended={true}
                />
              </motion.div>
            ) : (
              <motion.div
                key="single-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="h-full"
              >
                <ServiceCard
                  service={services.find(s => s.PID === pinnedService)}
                  isExpanded={true}
                  isPinned={true}
                  onSelect={handleServiceSelect}
                  isRecommended={isServiceRecommended(pinnedService)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right Side - Service List */}
      <div className="w-2/5 lg:w-1/3">
        <ServiceAccordion
          services={services}
          onSelect={handleServiceSelect}
          pinnedService={pinnedService}
          comparisonService={comparisonService}
          recommendedPids={recommendedPids}
        />
      </div>
    </div>
  );
};

export default ServiceList;