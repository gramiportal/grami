import React, { useState } from 'react';
import { X, Mail, ArrowRight, ShieldCheck, LogIn, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

export function AuthModal({ isOpen, onClose, initialMode = 'login' }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const { loginWithGoogle } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleAuth = async () => {
    setIsLoading(true);
    try {
      await loginWithGoogle();
      onClose();
    } catch (error) {
      console.error('Auth error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-surface rounded-[2.5rem] overflow-hidden shadow-2xl border border-outline-variant/10"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 hover:bg-surface-container-low rounded-full transition-colors z-10"
          >
            <X className="w-5 h-5 text-on-surface-variant" />
          </button>

          {/* Header Image/Pattern */}
          <div className="h-32 bg-primary-container relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-xl">
              {mode === 'login' ? <LogIn className="w-8 h-8 text-white" /> : <UserPlus className="w-8 h-8 text-white" />}
            </div>
          </div>

          <div className="p-8 md:p-10">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-headline font-extrabold text-on-surface mb-2">
                {mode === 'login' ? 'Bem-vindo de volta' : 'Crie sua conta'}
              </h2>
              <p className="text-on-surface-variant font-body text-sm">
                {mode === 'login' 
                  ? 'Acesse seu refúgio e suas ambientações favoritas.' 
                  : 'Comece sua jornada no ecossistema Grami hoje.'}
              </p>
            </div>

            <div className="space-y-4">
              <button 
                onClick={handleGoogleAuth}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-outline-variant/20 hover:border-primary-container/30 text-on-surface font-headline font-bold py-4 rounded-2xl transition-all active:scale-95 shadow-sm group"
              >
                <img 
                  src="https://www.google.com/favicon.ico" 
                  alt="Google" 
                  className="w-5 h-5" 
                  referrerPolicy="no-referrer"
                />
                <span>Continuar com Gmail</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              <div className="flex items-center gap-3 py-2">
                <div className="flex-1 h-[1px] bg-outline-variant/20"></div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Segurança Grami</span>
                <div className="flex-1 h-[1px] bg-outline-variant/20"></div>
              </div>

              <div className="bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/10 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-primary-container shrink-0 mt-0.5" />
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  Para sua segurança e praticidade, o Grami utiliza exclusivamente a autenticação do **Google (Gmail)**. Não armazenamos senhas.
                </p>
              </div>
            </div>

            <div className="mt-10 text-center">
              <p className="text-sm text-on-surface-variant font-body">
                {mode === 'login' ? (
                  <>
                    Não tem uma conta?{' '}
                    <button 
                      onClick={() => setMode('register')}
                      className="text-primary-container font-bold hover:underline"
                    >
                      Registre-se agora
                    </button>
                  </>
                ) : (
                  <>
                    Já possui uma conta?{' '}
                    <button 
                      onClick={() => setMode('login')}
                      className="text-primary-container font-bold hover:underline"
                    >
                      Entrar
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
