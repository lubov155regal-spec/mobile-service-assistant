// src/components/Services/ComparisonCard.jsx
import React from 'react';
import { Phone, Wifi, Clock, Globe, Gift, Info, Check } from 'lucide-react';

const ComparisonCard = ({ services, onSelect }) => {
  const operatorColors = {
    Orange: 'from-orange-500',
    Telekom: 'from-pink-600',
    O2: 'from-blue-500',
    '4ka': 'from-green-500'
  };

  const ComparisonRow = ({ label, value1, value2, icon: Icon, isBetter1, isBetter2 }) => (
    <div className="flex items-center gap-4 py-2">
      <div className="flex items-center gap-2 w-6">
        <Icon size={16} className="text-gray-500" />
      </div>
      <div className="flex-1 grid grid-cols-2 gap-4">
        <div className={`flex items-center gap-2 ${isBetter1 ? 'font-medium' : ''}`}>
          {value1}
          {isBetter1 && <Check size={16} className="text-green-500" />}
        </div>
        <div className={`flex items-center gap-2 ${isBetter2 ? 'font-medium' : ''}`}>
          {value2}
          {isBetter2 && <Check size={16} className="text-green-500" />}
        </div>
      </div>
    </div>
  );

  const compareValues = (val1, val2, higherIsBetter = true) => {
    if (val1 === val2) return [false, false];
    if (higherIsBetter) {
      return [val1 > val2, val2 > val1];
    }
    return [val1 < val2, val2 < val1];
  };

  const [service1, service2] = services;
  const gradient = `bg-gradient-to-r ${operatorColors[service1.operator]} via-white to-${operatorColors[service2.operator].split('-')[1]}`;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className={gradient}>
        <div className="flex justify-between items-center p-3">
          <div className="flex-1 text-white">
            <h2 className="text-lg font-bold">{service1.name}</h2>
            <p className="text-sm opacity-90">{service1.operator}</p>
          </div>
          <div className="text-center px-4">
            <span className="text-sm font-medium text-gray-700">VS</span>
          </div>
          <div className="flex-1 text-right text-white">
            <h2 className="text-lg font-bold">{service2.name}</h2>
            <p className="text-sm opacity-90">{service2.operator}</p>
          </div>
        </div>
      </div>

      {/* Comparison Content */}
      <div className="p-4 space-y-4">
        {/* Price Comparison */}
        <div className="flex justify-between items-center pb-4 border-b">
          <div className="text-2xl font-bold">{service1.price}€</div>
          <div className="text-sm text-gray-500">Mesačný poplatok</div>
          <div className="text-2xl font-bold">{service2.price}€</div>
        </div>

        {/* Features Comparison */}
        <div className="space-y-2">
          <ComparisonRow
            label="Volania"
            value1={service1.voiceServices.minutes}
            value2={service2.voiceServices.minutes}
            icon={Phone}
            isBetter1={service1.voiceServices.minutes.includes('Neobmedzené')}
            isBetter2={service2.voiceServices.minutes.includes('Neobmedzené')}
          />

          <ComparisonRow
            label="Dáta"
            value1={service1.dataServices.dataAllowance}
            value2={service2.dataServices.dataAllowance}
            icon={Wifi}
            isBetter1={parseInt(service1.dataServices.dataAllowance) > parseInt(service2.dataServices.dataAllowance)}
            isBetter2={parseInt(service2.dataServices.dataAllowance) > parseInt(service1.dataServices.dataAllowance)}
          />

          <ComparisonRow
            label="Viazanosť"
            value1={`${service1.contractLength} mesiacov`}
            value2={`${service2.contractLength} mesiacov`}
            icon={Clock}
            isBetter1={service1.contractLength < service2.contractLength}
            isBetter2={service2.contractLength < service1.contractLength}
          />

          {/* Additional Features */}
          <div className="pt-4 border-t">
            <h3 className="text-sm font-semibold mb-2">Dodatočné služby</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                {service1.bundleServices.map((bundle, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <Gift size={14} className="text-gray-500" />
                    <span>{bundle}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                {service2.bundleServices.map((bundle, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <Gift size={14} className="text-gray-500" />
                    <span>{bundle}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonCard;