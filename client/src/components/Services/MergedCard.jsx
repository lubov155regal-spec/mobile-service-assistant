// src/components/Services/MergedCard.jsx
import React from 'react';
import { 
  Phone, MessageSquare, Wifi, Clock, Globe, Gift, Info, X, Pin, 
  EuroIcon, AlertCircle, Tag, Monitor, Award, Zap, Radio, CheckCircle2
} from 'lucide-react';
const MergedCard = ({ services, onSelect, onUnpin }) => {
  const [service1, service2] = services;
  
  const operatorColors = {
    Orange: '#f97316',
    Telekom: '#db2777',
    O2: '#3b82f6',
    '4ka': '#a4d100'
  };

  const headerStyle = {
    background: `linear-gradient(to right, 
      ${operatorColors[service1.operator]} 0%, 
      ${operatorColors[service1.operator]} 45%, 
      ${operatorColors[service2.operator]} 55%, 
      ${operatorColors[service2.operator]} 100%
    )`
  };

  const getLabelColor = (Icon) => {
    switch(Icon) {
      case EuroIcon: return 'text-emerald-600';
      case Wifi: return 'text-blue-600';
      case Phone: return 'text-violet-600';
      case MessageSquare: return 'text-rose-600';
      case Globe: return 'text-cyan-600';
      case Gift: return 'text-orange-600';
      case Monitor: return 'text-indigo-600';
      default: return 'text-gray-600';
    }
  };

  const getStylesForIcon = (Icon) => {
    switch(Icon) {
      case EuroIcon:
        return { bg: 'bg-gray-100', color: 'text-emerald-600' };
      case Wifi:
        return { bg: 'bg-gray-100', color: 'text-blue-600' };
      case Phone:
        return { bg: 'bg-gray-100', color: 'text-violet-600' };
      case MessageSquare:
        return { bg: 'bg-gray-100', color: 'text-rose-600' };
      case Globe:
        return { bg: 'bg-gray-100', color: 'text-cyan-600' };
      case Gift:
        return { bg: 'bg-gray-100', color: 'text-orange-600' };
      case Monitor:
        return { bg: 'bg-gray-100', color: 'text-indigo-600' };
      default:
        return { bg: 'bg-gray-100', color: 'text-gray-600' };
    }
  };

  const Section = ({ icon: Icon, children }) => {
    return (
      <div className="mb-2">
        <div className="rounded-lg overflow-hidden bg-gray-100">
          <div className="py-2 px-3">
            {children}
          </div>
        </div>
      </div>
    );
  };

  const PriceDisplay = ({ price }) => (
    <div className="text-center">
      <div className="text-3xl font-bold text-gray-900">
        {price}€
      </div>

    </div>
  );

  const DataDisplay = ({ data }) => {
    if (!data?.baseDataAllowance) return (
      <div className="text-center">
        <div className="text-2xl font-bold text-gray-900">0 GB</div>
      </div>
    );
    
    const baseData = data.baseDataAllowance;
    const hasUnlimited = data.hasUnlimitedOption || 
                        (typeof baseData === 'string' && 
                        (baseData.toLowerCase().includes('nekonečné') || 
                         baseData.toLowerCase().includes('neobmedzené')));
    
    return (
      <div className="text-center">
        <div className="text-2xl font-bold text-gray-900">
          {hasUnlimited ? (
            typeof baseData === 'string' && 
            (baseData.toLowerCase().includes('nekonečné') || 
             baseData.toLowerCase().includes('neobmedzené')) ? 
              '∞ GB' : 
              `${baseData} + ∞`
          ) : baseData}
        </div>
      </div>
    );
  };


  const ComparisonRow = ({ icon: Icon, label, value1, value2, better1, better2, subItems1 = [], subItems2 = [] }) => (
    <div>
      <div className="flex items-center gap-3">
        <Icon className={`shrink-0 ${getLabelColor(Icon)}`} size={20} />
        <div className={`text-xs font-bold w-[19%] ${getLabelColor(Icon)}`}>{label}</div>
        <div className="flex-1 grid grid-cols-2 gap-2">
          <div className={`px-2 py-1.5 rounded text-xs relative ${
            better1 && better2 ? 'bg-blue-100 text-blue-800 font-medium' :
            better1 ? 'bg-green-200 text-green-900 font-medium border border-green-300 shadow-sm' :
            better2 ? 'bg-red-200 text-red-900' : 'bg-white'
          }`}>
            <div className="text-center">{value1}</div>
            {better1 && !better2 && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center shadow-sm">
                <CheckCircle2 size={12} className="text-white" />
              </div>
            )}
          </div>
          <div className={`px-2 py-1.5 rounded text-xs relative ${
            better1 && better2 ? 'bg-blue-100 text-blue-800 font-medium' :
            better2 ? 'bg-green-200 text-green-900 font-medium border border-green-300 shadow-sm' :
            better1 ? 'bg-red-200 text-red-900' : 'bg-white'
          }`}>
            <div className="text-center">{value2}</div>
            {better2 && !better1 && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center shadow-sm">
                <CheckCircle2 size={12} className="text-white" />
              </div>
            )}
          </div>
        </div>
      </div>
      {(subItems1.length > 0 || subItems2.length > 0) && (
        <div className="flex gap-3">
          <div className="w-[calc(20%+27px)]" />
          <div className="flex-1 grid grid-cols-2 gap-2">
            <div>
              {subItems1.map((item, idx) => (
                <div key={idx} className="px-2 py-1 rounded text-xs bg-white text-center">
                  {item}
                </div>
              ))}
            </div>
            <div>
              {subItems2.map((item, idx) => (
                <div key={idx} className="px-2 py-1 rounded text-xs bg-white text-center">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const formatDataAmount = (dataServices) => {
    if (!dataServices?.baseDataAllowance) return "0 GB";
    
    let baseData = dataServices.baseDataAllowance;
    const hasUnlimited = dataServices.hasUnlimitedOption || 
                        (typeof baseData === 'string' && 
                        (baseData.toLowerCase().includes('nekonečné') || 
                         baseData.toLowerCase().includes('neobmedzené')));
    
    if (hasUnlimited) {
      if (typeof baseData === 'string' && 
          (baseData.toLowerCase().includes('nekonečné') || 
           baseData.toLowerCase().includes('neobmedzené'))) {
        return "∞ GB";
      } else {
        // Keep the base data amount next to infinite sign
        return `${baseData} + ∞`;
      }
    }
    return baseData;
  };

  const formatMessaging = (messaging) => {
    if (!messaging) return { sms: "-", mms: "-" };
    
    const result = {
      sms: messaging.sms || "Žiadne správy",
      mms: messaging.mms || "Žiadne MMS",
      subItems: []
    };

    if (messaging.afterUsage) {
      result.subItems.push(
        `Po prečerpaní: ${messaging.afterUsage.price}€/${messaging.afterUsage.unit}`
      );
    }

    return result;
  };

  const formatVoiceServices = (voiceServices) => {
    if (!voiceServices) return { minutes: "Žiadne minúty", subItems: [] };
    
    const result = {
      minutes: voiceServices.minutes || "Žiadne minúty",
      subItems: []
    };

    if (voiceServices.internationalCalls) {
      const intl = voiceServices.internationalCalls;
      result.subItems.push(
        `Medzinárodné hovory: ${intl.price}€/${intl.unit} (${intl.zones.join(', ')})`
      );
    }

    if (voiceServices.internationalMinutes) {
      const intl = voiceServices.internationalMinutes;
      result.subItems.push(
        `${intl.amount} medzinárodných minút (${intl.zones.join(', ')})`
      );
    }

    if (voiceServices.afterUsage) {
      result.subItems.push(
        `Po prečerpaní: ${voiceServices.afterUsage.price}€/${voiceServices.afterUsage.unit}`
      );
    }

    if (voiceServices.specialFeatures) {
      result.subItems.push(...voiceServices.specialFeatures);
    }

    return result;
  };

  const getMainBenefits = (service) => {
    const benefits = [];
    
    if (service.bonuses) {
      if (service.bonuses.entertainment?.magioTV) {
        benefits.push(`${service.bonuses.entertainment.magioTV.type} (${service.bonuses.entertainment.magioTV.channels})`);
      }
      if (service.bonuses.entertainment?.subscriptionServices?.availableServices) {
        benefits.push(service.bonuses.entertainment.subscriptionServices.type);
      }
      if (service.bonuses.additional) {
        benefits.push(...service.bonuses.additional);
      }
      if (service.bonuses.deviceDiscount) {
        benefits.push(`Zľava na zariadenie ${service.bonuses.deviceDiscount.amount}€`);
      }
      if (service.bonuses.cashback) {
        benefits.push(`Cashback ${service.bonuses.cashback.amount}€`);
      }
    }

    return benefits;
  };

  const SectionTitle = ({ children, icon: Icon, color = 'text-gray-500' }) => (
    <div className="flex items-center gap-2 text-xs font-semibold text-gray-700 mb-2 mt-4">
      {Icon && <Icon size={16} className={color} />}
      {children}
    </div>
  );

  const isUnlimited = (value) => {
    if (!value) return false;
    return value.toString().toLowerCase().includes('nekonečné') || 
           value.toString().toLowerCase().includes('neobmedzené') ||
           value.toString().includes('∞');
  };
  
  const convertSpeedToKbps = (speedStr) => {
    if (!speedStr) return 0;
    if (speedStr.toLowerCase().includes('plná')) return Number.MAX_SAFE_INTEGER;
    
    const num = parseInt(speedStr);
    if (!num) return 0;
    
    if (speedStr.toLowerCase().includes('kbit')) return num;
    if (speedStr.toLowerCase().includes('mbit')) return num * 1024;
    if (speedStr.toLowerCase().includes('gbit')) return num * 1024 * 1024;
    
    return num;
  };
  
  const compareData = (data1, data2) => {
    if (!data1?.baseDataAllowance && !data2?.baseDataAllowance) return { better1: false, better2: false };
    if (!data1?.baseDataAllowance) return { better1: false, better2: true };
    if (!data2?.baseDataAllowance) return { better1: true, better2: false };
  
    const isUnlimited1 = isUnlimited(data1.baseDataAllowance);
    const isUnlimited2 = isUnlimited(data2.baseDataAllowance);
    
    if (isUnlimited1 && !isUnlimited2) return { better1: true, better2: false };
    if (!isUnlimited1 && isUnlimited2) return { better1: false, better2: true };
    if (isUnlimited1 && isUnlimited2) return { better1: true, better2: true };
    
    const num1 = parseInt(data1.baseDataAllowance);
    const num2 = parseInt(data2.baseDataAllowance);
    
    return {
      better1: num1 > num2,
      better2: num2 > num1
    };
  };
  
  const compareSpeed = (speed1, speed2) => {
    if (!speed1 && !speed2) return { better1: false, better2: false };
    if (!speed1) return { better1: false, better2: true };
    if (!speed2) return { better1: true, better2: false };
    
    const kbps1 = convertSpeedToKbps(speed1);
    const kbps2 = convertSpeedToKbps(speed2);
    
    return {
      better1: kbps1 > kbps2,
      better2: kbps2 > kbps1
    };
  };
  
  const extractMinutes = (minutesStr) => {
    if (!minutesStr) return 0;
    if (isUnlimited(minutesStr)) return Number.MAX_SAFE_INTEGER;
    
    const match = minutesStr.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  };


  // Helper function to extract numbers from strings
  const extractNumber = (str) => {
    const match = str.match(/\d+/);
    return match ? parseInt(match[0]) : 0;
  };

  const compareSpeeds = (speed1, speed2) => {
    if (!speed1 || !speed2) return 0;
    const num1 = parseInt(speed1.speedAfterFUP);
    const num2 = parseInt(speed2.speedAfterFUP);
    return num1 - num2;
  };

  return (
    <div className="h-full flex flex-col  shadow-xl overflow-hidden gap-1">
      {/* Pin Header */}

      <div className="flex items-center justify-between w-full gap-1">
      <button 
        onClick={() => onSelect(service2.PID)}
        className="w-1/2 bg-blue-100 hover:bg-blue-200 transition-colors px-3 py-1.5 flex items-center justify-between border-b border-blue-200 rounded-xl"
      >
        <Pin size={14} className="text-blue-600" />
        <span className="text-xs font-medium text-blue-700">Odobrať</span>
        <X size={14} className="text-blue-600" />
      </button>
      <button 
        onClick={() => onSelect(service1.PID)}
        className="w-1/2 bg-blue-100 hover:bg-blue-200 transition-colors px-3 py-1.5 flex items-center justify-between border-b border-blue-200 rounded-xl"
      >
        <Pin size={14} className="text-blue-600" />
        <span className="text-xs font-medium text-blue-700">Odobrať</span>
        <X size={14} className="text-blue-600" />
      </button>
    </div>

      {/* Main Card Content */}
      <div className="flex-1 flex flex-col bg-white min-h-0 rounded-t-xl">
        {/* Gradient Header */}
        <div className="rounded-t-xl h-20 shrink-0" style={headerStyle}>
          <div className="h-full flex justify-between items-center px-4 py-3">
            <div className="text-white">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-base font-bold leading-snug">{service1.name}</h2>
                {service1.dataServices?.fiveG && (
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-green-100 text-green-800">
                    5G
                  </span>
                )}
              </div>
              <p className="text-sm opacity-90 leading-snug">{service1.operator}</p>
              {service1.Info?.requirement && (
                <p className="text-xs mt-1 opacity-75">{service1.Info.requirement}</p>
              )}
            </div>
            <div className="text-white text-right">
              <div className="flex items-center gap-2 mb-1 justify-end">
                <h2 className="text-base font-bold leading-snug">{service2.name}</h2>
                {service2.dataServices?.fiveG && (
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-green-100 text-green-800">
                    5G
                  </span>
                )}
              </div>
              <p className="text-sm opacity-90 leading-snug">{service2.operator}</p>
              {service2.Info?.requirement && (
                <p className="text-xs mt-1 opacity-75">{service2.Info.requirement}</p>
              )}
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-3">
            {/* Price Section */}
            <Section title="Cenové informácie" icon={EuroIcon}>
              <ComparisonRow
                icon={EuroIcon}
                label="Mesačný poplatok"
                value1={<PriceDisplay price={service1.price} note={service1.priceNote} />}
                value2={<PriceDisplay price={service2.price} note={service2.priceNote} />}
                better1={service1.price <= service2.price}
                better2={service2.price <= service1.price}
              />
              {(service1.priceNote || service2.priceNote) && (
                <ComparisonRow
                  icon={Tag}
                  label="Poznámka"
                  value1={service1.priceNote || '-'}
                  value2={service2.priceNote || '-'}
                />
              )}
            </Section>

            {/* Basic Features */}
            {(service1.requirements || service2.requirements) && (
              <>
                <SectionTitle icon={AlertCircle} color="text-amber-500">Podmienky</SectionTitle>
                {(service1.requirements?.age || service2.requirements?.age) && (
                  <ComparisonRow
                    icon={Info}
                    label="Vek"
                    value1={service1.requirements?.age ? 
                      `${service1.requirements.age.min} - ${service1.requirements.age.max}` : '-'}
                    value2={service2.requirements?.age ? 
                      `${service2.requirements.age.min} - ${service2.requirements.age.max}` : '-'}
                  />
                )}
                {(service1.requirements?.status || service2.requirements?.status) && (
                  <ComparisonRow
                    icon={Info}
                    label="Status"
                    value1={service1.requirements?.status || '-'}
                    value2={service2.requirements?.status || '-'}
                  />
                )}
              </>
            )}

            {/* Internet Section */}
            <Section title="Internet" icon={Wifi}>
              <ComparisonRow
                icon={Wifi}
                label="Dátový balík"
                value1={<DataDisplay data={service1.dataServices} />}
                value2={<DataDisplay data={service2.dataServices} />}
                {...compareData(service1.dataServices, service2.dataServices)}
                subItems1={service1.dataServices?.additionalFeatures || []}
                subItems2={service2.dataServices?.additionalFeatures || []}
              />
              <ComparisonRow
                icon={Zap}
                label="Rýchlosť po prečerpaní"
                value1={service1.dataServices?.speedAfterFUP || '-'}
                value2={service2.dataServices?.speedAfterFUP || '-'}
                {...compareSpeed(service1.dataServices?.speedAfterFUP, service2.dataServices?.speedAfterFUP)}
              />
            </Section>

            {/* Voice Services Section */}
            <Section title="Hovory" icon={Phone}>
              {(() => {
                const voice1 = formatVoiceServices(service1.voiceServices);
                const voice2 = formatVoiceServices(service2.voiceServices);
                return (
                  <ComparisonRow
                    icon={Phone}
                    label="Volania"
                    value1={voice1.minutes}
                    value2={voice2.minutes}
                    better1={extractMinutes(voice1.minutes) > extractMinutes(voice2.minutes)}
                    better2={extractMinutes(voice2.minutes) > extractMinutes(voice1.minutes)}
                    subItems1={voice1.subItems}
                    subItems2={voice2.subItems}
                  />
                );
              })()}
            </Section>

            {/* Messaging Section */}
            <Section title="Správy" icon={MessageSquare}>
              {(() => {
                const msg1 = formatMessaging(service1.messaging);
                const msg2 = formatMessaging(service2.messaging);
                return (
                  <>
                    <ComparisonRow
                      icon={MessageSquare}
                      label="SMS"
                      value1={msg1.sms}
                      value2={msg2.sms}
                      better1={isUnlimited(msg1.sms) || (!isUnlimited(msg2.sms) && msg1.sms !== '-')}
                      better2={isUnlimited(msg2.sms) || (!isUnlimited(msg1.sms) && msg2.sms !== '-')}
                    />
                    <ComparisonRow
                      icon={MessageSquare}
                      label="MMS"
                      value1={msg1.mms}
                      value2={msg2.mms}
                      better1={isUnlimited(msg1.mms) || (!isUnlimited(msg2.mms) && msg1.mms !== '-')}
                      better2={isUnlimited(msg2.mms) || (!isUnlimited(msg1.mms) && msg2.mms !== '-')}
                      subItems1={msg1.subItems}
                      subItems2={msg2.subItems}
                    />
                  </>
                );
              })()}
            </Section>

            {/* Roaming Section */}
            <Section title="Roaming" icon={Globe}>
              <ComparisonRow
                icon={Globe}
                label="EU Roaming"
                value1={service1.dataServices?.euRoaming || '-'}
                value2={service2.dataServices?.euRoaming || '-'}
              />
              <ComparisonRow
                icon={Wifi}
                label="EU dáta"
                value1={service1.dataServices?.euDataAllowance || '-'}
                value2={service2.dataServices?.euDataAllowance || '-'}
                better1={parseInt(service1.dataServices?.euDataAllowance) > parseInt(service2.dataServices?.euDataAllowance)}
                better2={parseInt(service2.dataServices?.euDataAllowance) > parseInt(service1.dataServices?.euDataAllowance)}
              />
            </Section>

            {/* Benefits */}
            {(service1.bonuses || service2.bonuses) && (
              <>
                <Section title="Výhody a bonusy" icon={Gift}>
                  {Object.entries(service1.bonuses?.commitment || {}).map(([period, benefit], index) => (
                    <ComparisonRow
                      key={`commitment-${index}`}
                      icon={Award}
                      label={`Viazanosť ${period}`}
                      value1={benefit ? `${benefit.type}: ${benefit.value}` : '-'}
                      value2={service2.bonuses?.commitment?.[period] ? 
                        `${service2.bonuses.commitment[period].type}: ${service2.bonuses.commitment[period].value}` : '-'}
                    />
                  ))}
                  {(service1.bonuses?.additional || service2.bonuses?.additional) && (
                    <ComparisonRow
                      icon={Gift}
                      label="Dodatočné výhody"
                      value1="Bonusy"
                      value2="Bonusy"
                      subItems1={service1.bonuses?.additional || []}
                      subItems2={service2.bonuses?.additional || []}
                    />
                  )}
                </Section>
              </>
            )}
          </div>
        </div>

        
      </div>
    </div>
  );
};

export default MergedCard;