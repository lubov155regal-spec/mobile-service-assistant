// src/components/Chat/ChatMessages.jsx
import React from 'react';

const ChatMessages = ({ messages }) => (
  <div className="flex-1 overflow-y-auto p-4">
    <div className="space-y-4">
      {messages.map(message => (
        <div 
          key={message.id}
          className={`p-4 rounded-lg ${
            message.type === 'assistant' ? 'bg-blue-50' : 'bg-gray-100'
          }`}
        >
          <p>{message.content}</p>
        </div>
      ))}
    </div>
  </div>
);

export default ChatMessages;

