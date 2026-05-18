import React, { useState } from 'react';
import { MessageSquare, Maximize2, Minimize2 } from 'lucide-react';
import ChatInterface from './ChatInterface';

const RetractableChat = ({ onRecommendation }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed inset-x-0 bottom-0 w-1/3 pointer-events-none">
      <div 
        className={`
          relative
          rounded-xl
          flex flex-col
          transition-transform duration-300 ease-out
          pointer-events-auto
          bg-white
          ${isExpanded ? 'h-[calc(100vh-6rem)]' : 'h-14'}
          transform ${isExpanded ? 'translate-y-0' : 'translate-y-[calc(100%-3.5rem)]'}
        `}
      >
        {/* Header Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="
            relative z-50 h-14 w-full
            bg-gradient-to-b from-gray-100 to-gray-50
            border-2 border-gray-200
            shadow-md hover:shadow-lg
            rounded-xl
            transition-colors duration-150
            hover:from-white hover:to-gray-50
            active:from-gray-100 active:to-gray-200
          "
        >
          <div className="flex items-center justify-between px-4 h-full">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-700">Asistent Orange</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <span className="text-sm font-medium">
                {isExpanded ? 'Zavrieť chat' : 'Otvoriť chat'}
              </span>
              {isExpanded ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </div>
          </div>
        </button>

        {/* Chat Content */}
        <div className="
          relative z-40
          flex-1
          bg-white
          shadow-2xl
          overflow-hidden
          rounded-b-xl
        ">
          <div className="h-full">
            <ChatInterface onRecommendation={onRecommendation} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RetractableChat;