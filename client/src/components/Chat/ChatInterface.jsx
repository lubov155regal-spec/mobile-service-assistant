import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, User } from 'lucide-react';

const Message = ({ message }) => {
  // Enhanced PID extraction that works anywhere in the message
  const pidRegex = /\[(\d+(?:,\s*\d+)*)\]/g;
  const matches = [...message.content.matchAll(pidRegex)];
  const uniquePids = new Set();
  
  matches.forEach(match => {
    match[1].split(',').forEach(pid => {
      uniquePids.add(pid.trim());
    });
  });
  
  // Remove all PID references from the content
  const content = message.content.replace(pidRegex, '').trim();

  return (
    <div className={`flex gap-2 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
        message.type === 'assistant' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
      }`}>
        {message.type === 'assistant' ? <MessageSquare className="w-3 h-3" /> : <User className="w-3 h-3" />}
      </div>
      <div className={`flex-1 ${message.type === 'user' ? 'text-right' : ''}`}>
        <div className={`inline-block max-w-[85%] rounded-lg px-3 py-1.5 ${
          message.type === 'assistant' ? 'bg-blue-50 text-gray-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {uniquePids.size > 0 && (
            <div className="mb-1 flex flex-wrap gap-1">
              {[...uniquePids].map((pid) => (
                <span 
                  key={pid}
                  className="inline-block px-1.5 py-0.5 bg-blue-100 text-blue-800 text-xs font-medium rounded"
                >
                  Plán #{pid}
                </span>
              ))}
            </div>
          )}
          <p className="text-xs whitespace-pre-wrap">{content}</p>
        </div>
      </div>
    </div>
  );
};

const ChatInterface = ({ onRecommendation = () => {} }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: 'Vitajte! Som tu, aby som vám pomohol nájsť najvhodnejší paušál. Ako plánujete využívať svoj mobilný paušál?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handlePIDExtraction = (content) => {
    const pidRegex = /\[(\d+(?:,\s*\d+)*)\]/g;
    const matches = [...content.matchAll(pidRegex)];
    const uniquePids = new Set();
    
    matches.forEach(match => {
      match[1].split(',').forEach(pid => {
        uniquePids.add(parseInt(pid.trim()));
      });
    });
    
    if (uniquePids.size > 0) {
      onRecommendation([...uniquePids]);
    }
  };

  const sendMessageToClaude = async (userMessage) => {
    try {
      const response = await fetch('https://nodejs-lubo-f6db6297c13e.herokuapp.com/api/claude/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          history: messages
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from Claude');
      }

      const data = await response.json();
      return data.response;
    } catch (error) {
      console.error('Error communicating with Claude:', error);
      return 'Prepáčte, momentálne sa mi nepodarilo spracovať vašu požiadavku. Skúste to prosím znova.';
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const claudeResponse = await sendMessageToClaude(input.trim());
    handlePIDExtraction(claudeResponse);

    setMessages(prev => [...prev, {
      id: prev.length + 1,
      type: 'assistant',
      content: claudeResponse
    }]);
    
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map(message => (
          <Message key={message.id} message={message} />
        ))}
        {isLoading && (
          <div className="flex gap-2 items-center text-gray-500">
            <div className="animate-pulse">...</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t p-2">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Napíšte správu..."
            className="flex-1 px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
            disabled={isLoading}
          />
          <button 
            type="submit"
            className={`bg-blue-500 text-white px-3 py-1.5 rounded-lg hover:bg-blue-600 flex items-center gap-1 ${
              isLoading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            disabled={isLoading}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;