// src/components/Services/ServiceCard.jsx
import React from 'react';
import { 
  Phone, 
  MessageSquare, 
  Wifi, 
  Clock, 
  Globe, 
  Gift, 
  Info, 
  X, 
  Pin, 
  EuroIcon,
  AlertCircle,
  Bell,
  Tag,
  FileText,
  CalendarDays,
  CreditCard,
  CheckCircle2,
  Monitor,
  Award,
  Percent,
  Zap,
  Radio
} from 'lucide-react';

const ServiceCard = ({ service, isExpanded, isPinned, onSelect, isRecommended  }) => {
  if (!service) return null;

  const operatorColors = {
    Orange: '#f97316',
    Telekom: '#db2777',
    O2: '#3b82f6',
    '4ka': '#a4d100'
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

  const Section = ({  icon: Icon, children }) => {
    const style = getStylesForIcon(Icon);
    return (
      <div className="mb-2">
        <div className={`rounded-lg overflow-hidden ${style.bg}`}>
          <div className="flex items-center">
          </div>
          <div className="py-2 px-3">
            {children}
          </div>
        </div>
      </div>
    );
  };

  const FeatureRow = ({ icon: Icon, label, value, subItems = [] }) => (
    <div>
      <div className="flex items-center gap-3 ">
        <Icon className={`shrink-0 ${getLabelColor(Icon)}`} size={20} />
        <div className={`text-xs font-bold w-[19%] ${getLabelColor(Icon)}`}>{label}</div>
        <div className="flex-1">
          <div className="px-2 py-1.5 rounded text-xs bg-white  text-center">
            {value}
          </div>
        </div>
      </div>
      {subItems.length > 0 && (
        <div className="flex gap-3">
          <div className="w-[calc(20%+27px)]" />
          <div className="flex-1 ">
            {subItems.map((item, idx) => (
              <div key={idx} className="px-2 py-1 rounded text-xs bg-white  text-center">
                {item}
              </div>
            ))}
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
        return `${baseData} + ∞`;
      }
    }
    return baseData;
  };


  const Badge = ({ children, color = "blue" }) => (
    <span className={`px-2 py-0.5 text-xs font-medium rounded-full bg-${color}-100 text-${color}-800`}>
      {children}
    </span>
  );

  const formatVoiceServices = (voiceServices) => {
    if (!voiceServices) return { minutes: "Žiadne minúty" };
    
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

  const formatMessaging = (messaging) => {
    if (!messaging) return { sms: "Žiadne správy", mms: "Žiadne MMS" };
    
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

  const formatSpeed = (dataServices) => {
    if (!dataServices?.speedAfterFUP) return "Neuvedené";
    return dataServices.speedAfterFUP;
  };

  const getContractLength = (service) => {
    if (service.bonuses?.commitment?.['24months']) return 24;
    if (service.bonuses?.commitment?.['12months']) return 12;
    return 0;
  };

  const formatPriceNote = (priceNote) => {
    if (!priceNote) return null;
    if (typeof priceNote === 'string') return priceNote;
    return priceNote.current || priceNote;
  };

  const getAllBenefits = (service) => {
    const benefits = [];
    
    if (service.bonuses) {
      // Commitment benefits
      if (service.bonuses.commitment) {
        Object.entries(service.bonuses.commitment).forEach(([period, benefit]) => {
          benefits.push(`${benefit.type}: ${benefit.value} (${period})`);
        });
      }

      // Entertainment benefits
      if (service.bonuses.entertainment) {
        if (service.bonuses.entertainment.magioTV) {
          const magioTV = service.bonuses.entertainment.magioTV;
          benefits.push(`${magioTV.type} - ${magioTV.channels}`);
          if (magioTV.features) {
            benefits.push(...magioTV.features);
          }
        }
        if (service.bonuses.entertainment.subscriptionServices) {
          const subs = service.bonuses.entertainment.subscriptionServices;
          benefits.push(`${subs.type}`);
          if (subs.availableServices) {
            benefits.push(`Dostupné služby: ${subs.availableServices.join(', ')}`);
          }
        }
      }

      // Device and online discounts
      if (service.bonuses.deviceDiscount) {
        benefits.push(`Zľava na zariadenie: ${service.bonuses.deviceDiscount.amount}€`);
      }
      if (service.bonuses.onlineDiscount?.device) {
        benefits.push(`Online zľava: ${service.bonuses.onlineDiscount.device.amount}€`);
      }

      // Additional benefits
      if (service.bonuses.additional) {
        benefits.push(...service.bonuses.additional);
      }

      // Insurance benefits
      if (service.bonuses.insurance) {
        benefits.push(`Poistenie: ${service.bonuses.insurance.description}`);
      }
    }

    return benefits;
  };

  const cardContent = (
    <div className="flex-1 flex flex-col rounded-md min-h-0 rounded-xl py-1">
      {/* Operator Header */}
      <div 
        className="h-20 shrink-0 rounded-t-xl" 
        style={{ backgroundColor: operatorColors[service.operator] }}
      >
        <div className="h-full flex justify-between items-start px-4 py-4">
          <div className="text-white">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-base font-bold leading-snug">{service.name}</h2>
              {service.dataServices?.fiveG && (
                <Badge color="green">5G</Badge>
              )}
            </div>
            <p className="text-sm opacity-90 leading-snug">{service.operator}</p>
            {service.Info?.requirement && (
              <p className="text-xs mt-1 opacity-75">{service.Info.requirement}</p>
            )}
          </div>
          {!isPinned && (
            <div className="text-right text-white">
              <div className="text-lg font-bold">{service.price}€</div>
              <div className="text-xs opacity-90">/mesiac</div>
            </div>
          )}
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto bg-white">
        <div className="p-1.5">
          {/* Price Section */}
          <Section icon={EuroIcon}>
            <FeatureRow
              icon={EuroIcon}
              label="Mesačný poplatok"
              value={<div className="text-2xl font-bold">{service.price}€</div>}
            />
            {service.priceNote && (
              <FeatureRow
                icon={Tag}
                label="Poznámka"
                value={service.priceNote}
              />
            )}
          </Section>

          {/* Internet Section */}
          <Section title="Internet" icon={Wifi}>
            <FeatureRow
              icon={Wifi}
              label="Dátový balík"
              value={<div className="text-2xl font-bold">{formatDataAmount(service.dataServices)}</div>}
              subItems={service.dataServices?.additionalFeatures || []}
            />
            <FeatureRow
              icon={Zap}
              label="Rýchlosť po prečerpaní"
              value={service.dataServices?.speedAfterFUP || '-'}
            />
          </Section>

          {/* Voice Services Section */}
          <Section title="Hovory" icon={Phone}>
            {(() => {
              const voice = formatVoiceServices(service.voiceServices);
              return (
                <FeatureRow
                  icon={Phone}
                  label="Volania"
                  value={voice.minutes}
                  subItems={voice.subItems}
                />
              );
            })()}
          </Section>

          {/* Messaging Section */}
          <Section title="Správy" icon={MessageSquare}>
            {(() => {
              const msg = formatMessaging(service.messaging);
              return (
                <>
                  <FeatureRow
                    icon={MessageSquare}
                    label="SMS"
                    value={msg.sms}
                  />
                  <FeatureRow
                    icon={MessageSquare}
                    label="MMS"
                    value={msg.mms}
                    subItems={msg.subItems}
                  />
                </>
              );
            })()}
          </Section>

          {/* Roaming Section */}
          <Section title="Roaming" icon={Globe}>
            {service.dataServices?.euRoaming && (
              <FeatureRow
                icon={Globe}
                label="EU Roaming"
                value={service.dataServices.euRoaming}
              />
            )}
            {service.dataServices?.euDataAllowance && (
              <FeatureRow
                icon={Wifi}
                label="EU dáta"
                value={
                  typeof service.dataServices.euDataAllowance === 'object'
                    ? `${service.dataServices.euDataAllowance.min} - ${service.dataServices.euDataAllowance.max}`
                    : service.dataServices.euDataAllowance
                }
              />
            )}
          </Section>

          {/* Benefits Section */}
          {service.bonuses && (
            <Section title="Výhody a bonusy" icon={Gift}>
              {/* Commitment Benefits */}
              {service.bonuses.commitment && Object.entries(service.bonuses.commitment).map(([period, benefit], index) => (
                <FeatureRow
                  key={`commitment-${index}`}
                  icon={Award}
                  label={`Viazanosť ${period}`}
                  value={`${benefit.type}: ${benefit.value}`}
                />
              ))}

              {/* Entertainment Benefits */}
              {service.bonuses.entertainment && (
                <FeatureRow
                  icon={Monitor}
                  label="Zábava"
                  value="Dostupné služby"
                  subItems={[
                    ...(service.bonuses.entertainment.magioTV ? 
                      [`${service.bonuses.entertainment.magioTV.type} (${service.bonuses.entertainment.magioTV.channels})`] : 
                      []),
                    ...(service.bonuses.entertainment.voyo ? 
                      [`VOYO: ${service.bonuses.entertainment.voyo.trial}`] : 
                      []),
                    ...(service.bonuses.entertainment.subscriptionServices?.availableServices || [])
                  ].filter(Boolean)}
                />
              )}

              {/* Device Discount */}
              {service.bonuses.deviceDiscount && (
                <FeatureRow
                  icon={Gift}
                  label="Zľava na zariadenie"
                  value={`${service.bonuses.deviceDiscount.amount}€`}
                />
              )}

              {/* Additional Benefits */}
              {service.bonuses.additional && service.bonuses.additional.length > 0 && (
                <FeatureRow
                  icon={Gift}
                  label="Ďalšie výhody"
                  value="Bonusy"
                  subItems={service.bonuses.additional}
                />
              )}

              {/* Online Discount */}
              {service.bonuses.onlineDiscount?.device && (
                <FeatureRow
                  icon={Gift}
                  label="Online zľava"
                  value={`${service.bonuses.onlineDiscount.device.amount}€`}
                />
              )}

              {/* Insurance Benefits */}
              {service.bonuses.insurance && (
                <FeatureRow
                  icon={Gift}
                  label="Poistenie"
                  value={service.bonuses.insurance.description}
                />
              )}
            </Section>
          )}
          
        </div>
      </div>
    </div>
  );

  if (isPinned) {
    return (
      <div className="h-full flex flex-col rounded-md shadow-xl overflow-hidden ">
        <button 
          onClick={() => onSelect(service.PID)}
          className="bg-blue-100 hover:bg-blue-200 transition-colors px-3 py-1.5 flex items-center justify-between border-b border-blue-200 rounded-xl"
        >
          <Pin size={14} className="text-blue-600" />
          <span className="text-xs font-medium text-blue-700">Odobrať</span>
          <X size={14} className="text-blue-600" />
        </button>
        {cardContent}
      </div>
    );
  }

  return (
    <div 
      style={{ backgroundColor: operatorColors[service.operator] }}
      className="bg-white rounded-lg overflow-hidden cursor-pointer transition-all duration-200 shadow-xl hover:shadow-2xl hover:-translate-y-1"
      onClick={() => onSelect(service.PID)}
    >

      {/* Pin Indicator */}
      <div className="px-3 pt-1.5 flex items-center gap-3">
        <Pin size={14} className="text-white" />
        <span className="text-xs text-white">Pripnúť</span>
      </div>

      {/* Compact Header */}
      <div 
        className="px-3 pb-3"
        style={{ backgroundColor: operatorColors[service.operator] }}
      >
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-lg font-bold text-white">{service.name}</h2>
            {service.dataServices?.fiveG && (
              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-green-100 text-green-800">
                5G
              </span>
            )}
            <p className="text-sm text-white/90">{service.operator}</p>
          </div>
          <div className="text-right text-white">
            <p className="text-xl font-bold">{service.price} €</p>
            {service.priceNote && (
              <p className="text-sm text-white/75">{formatPriceNote(service.priceNote)}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;