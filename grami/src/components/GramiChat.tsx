import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Sparkles, MessageCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { askGrami } from '../services/geminiService';
import { trackSponsorEvent } from '../modules/marketplace/services/sponsorService';

interface Message {
  role: 'user' | 'grami';
  text: string;
  showWhatsApp?: boolean;
}

interface GramiChatProps {
  initialMessage?: string;
  className?: string;
  onClose?: () => void;
  isInline?: boolean;
}

export function GramiChat({ initialMessage, className = '', onClose, isInline = false }: GramiChatProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'grami', text: initialMessage || 'Olá! Sou o Grami, seu guia em Gravatá. Como posso ajudar você hoje com seu refúgio ou ambientação?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await askGrami(userMessage);
      // Check if user is asking for contact or showing high interest
      const needsHuman = userMessage.toLowerCase().includes('visitar') || 
                        userMessage.toLowerCase().includes('comprar') || 
                        userMessage.toLowerCase().includes('preço') ||
                        userMessage.toLowerCase().includes('contato');

      setMessages(prev => [...prev, { 
        role: 'grami', 
        text: response || 'Desculpe, não consegui processar sua pergunta.',
        showWhatsApp: needsHuman
      }]);

      if (needsHuman) {
        trackSponsorEvent('sponsor_1', 'visualizacao_ia', userMessage);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'grami', text: 'Ocorreu um erro ao falar com o Grami.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`flex flex-col h-full ${className}`}>
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar bg-surface-container-lowest/50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-2xl text-sm font-body leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-primary text-white rounded-tr-none shadow-md'
                  : 'bg-white text-on-surface rounded-tl-none border border-outline-variant/10 shadow-sm'
              }`}
            >
              <div className="markdown-content">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
              {msg.showWhatsApp && (
                <div className="mt-4 pt-4 border-t border-outline-variant/10 bg-surface-container-low/30 -mx-3 -mb-3 p-4 rounded-b-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-[#25D366]/10 flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Consultoria Humana</p>
                      <p className="text-[11px] text-secondary font-medium">Fale com um especialista agora</p>
                    </div>
                  </div>
                  <a 
                    href={`https://wa.me/5581999999999?text=Olá! Estava conversando com o Grami sobre: "${messages[messages.length-2]?.text}" e gostaria de mais detalhes.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSponsorEvent('sponsor_1', 'clique_ponte', 'GramiChat')}
                    className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-2.5 px-4 rounded-xl font-headline font-bold text-xs hover:scale-[1.02] transition-transform active:scale-95 shadow-lg shadow-[#25D366]/20"
                  >
                    Chamar no WhatsApp
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-outline-variant/10 flex gap-1 shadow-sm">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className={`p-4 ${isInline ? 'bg-white/10' : 'bg-surface border-t border-outline-variant/20'}`}>
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Pergunte sobre Gravatá..."
            className={`w-full rounded-full py-3 pl-4 pr-12 text-sm font-body focus:ring-2 focus:ring-primary/20 outline-none transition-all ${
              isInline 
                ? 'bg-white text-on-surface placeholder:text-outline' 
                : 'bg-surface-container-low text-on-surface'
            }`}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-2 bg-primary text-white rounded-full disabled:opacity-50 transition-all active:scale-90 shadow-lg"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        {!isInline && (
          <p className="text-[10px] text-center text-outline mt-2 font-medium uppercase tracking-widest">
            Powered by Google AI Studio
          </p>
        )}
      </div>
    </div>
  );
}
