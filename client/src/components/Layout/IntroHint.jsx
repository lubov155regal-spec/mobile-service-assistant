import React, { useState } from 'react';
import { MessageSquare, Pin, Search, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AccordionItem = ({ icon: Icon, title, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="border-b border-gray-100 last:border-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-gray-50 transition-colors rounded-lg px-3 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 
            ${Icon === MessageSquare ? 'bg-blue-100' : 
              Icon === Pin ? 'bg-purple-100' : 'bg-emerald-100'}`}>
            <Icon className={`w-4 h-4 
              ${Icon === MessageSquare ? 'text-blue-600' : 
                Icon === Pin ? 'text-purple-600' : 'text-emerald-600'}`} />
          </div>
          <h3 className="text-sm font-medium text-gray-700">{title}</h3>
        </div>
        <motion.div
          animate={{ rotate: isHovered ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </motion.div>
      </div>
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-14 pb-3">
              <p className="text-sm text-gray-500">{children}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const IntroHint = () => {
  const sections = [
    {
      id: 'chat',
      icon: MessageSquare,
      title: 'Chatujte s asistentom',
      content: 'Náš asistent vám pomôže nájsť paušál podľa vašich potrieb. Stačí mu povedať, ako plánujete využívať svoj paušál.'
    },
    {
      id: 'compare',
      icon: Pin,
      title: 'Porovnajte paušály',
      content: 'Pripnite si až dva paušály a jednoducho porovnajte ich vlastnosti. Pripnuté paušály sa zobrazia v strede obrazovky.'
    },
    {
      id: 'explore',
      icon: Search,
      title: 'Preskúmajte detaily',
      content: 'Prezrite si všetky dostupné paušály a ich podrobné vlastnosti. Nájdite ten, ktorý najlepšie vyhovuje vašim potrebám.'
    }
  ];

  return (
    <div className="p-4 bg-white rounded-xl">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Nájdite svoj ideálny paušál
      </h2>
      
      <div className="space-y-1">
        {sections.map((section) => (
          <AccordionItem
            key={section.id}
            icon={section.icon}
            title={section.title}
          >
            {section.content}
          </AccordionItem>
        ))}
      </div>
    </div>
  );
};

export default IntroHint;