import React, { useState } from 'react';
import { X, Bot, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { GramiChat } from './GramiChat';

export function GramiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Hide floating button on Home page as it has an inline assistant
  if (location.pathname === '/' && !isOpen) {
    return null;
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-[60] bg-primary-container text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 group"
      >
        <Bot className="w-6 h-6 group-hover:animate-pulse" />
        <span className="absolute -top-2 -right-2 bg-tertiary text-on-tertiary text-[10px] font-bold px-2 py-0.5 rounded-full animate-bounce">
          IA
        </span>
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 z-[70] w-[90vw] max-w-[400px] h-[60vh] bg-surface rounded-3xl shadow-2xl border border-outline-variant/20 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary-container p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-sm">Grami Assistant</h3>
                  <span className="text-[10px] font-medium opacity-80 uppercase tracking-widest">Especialista em Gravatá</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <a 
                  href="https://wa.me/5581999999999" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  title="Falar com Consultor"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                </a>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Content */}
            <GramiChat />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
