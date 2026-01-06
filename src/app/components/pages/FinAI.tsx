import { useState, useRef, useEffect } from 'react';
import { Send, Bot } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { motion } from 'motion/react';

export function FinAI() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai' as const,
      text: 'Hello! I\'m FinAI, your personal finance assistant. How can I help you today?',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'Explain stocks',
    'Is SIP safe?',
    'Plan my finances',
    'Best investment for beginners',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user' as const,
      text: inputValue,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        type: 'ai' as const,
        text: `I understand you're asking about "${inputValue}". This is a personalized response based on your portfolio and risk profile. Let me help you with that...`,
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const handleQuickPrompt = (prompt: string) => {
    setInputValue(prompt);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem-4rem)] pb-24">
      {/* Header */}
      <div className="bg-[#121216] border-b border-[rgba(212,175,55,0.2)] p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#f4d03f] flex items-center justify-center">
            <Bot className="w-6 h-6 text-[#0B0B0E]" />
          </div>
          <div>
            <h2 className="text-white">FinAI</h2>
            <p className="text-xs text-[#2ECC71]">● Online</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.type === 'user'
                  ? 'bg-[#D4AF37] text-[#0B0B0E]'
                  : 'bg-[#121216] text-white border border-[rgba(212,175,55,0.2)]'
              }`}
            >
              <p>{message.text}</p>
            </div>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="px-4 py-2 border-t border-[rgba(212,175,55,0.2)]">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleQuickPrompt(prompt)}
              className="flex-shrink-0 px-4 py-2 bg-[#121216] border border-[rgba(212,175,55,0.2)] rounded-full text-sm text-gray-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-[rgba(212,175,55,0.2)] bg-[#0B0B0E]">
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything about finance..."
            className="flex-1 bg-[#121216] border-[rgba(212,175,55,0.2)] text-white"
          />
          <Button
            onClick={handleSend}
            className="bg-[#D4AF37] text-[#0B0B0E] hover:bg-[#c9a233]"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
