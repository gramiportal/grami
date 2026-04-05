// src/modules/marketplace/components/PonteButton.tsx

import React, { useState } from 'react';
import { MessageCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { db, auth, handleFirestoreError, OperationType } from '../../../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../../../context/AuthContext';
import { trackSponsorEvent } from '../../marketplace/services/sponsorService';

interface PonteButtonProps {
  parceiroId: string;
  refugioId?: string;
  ambientacaoId?: string;
  parceiroNome: string;
  contatoWhatsApp: string;
  itemNome: string;
}

/**
 * PonteButton: O componente que materializa a conexão entre o Consumidor e o Parceiro.
 * Registra a Ponte no Firestore e redireciona para o WhatsApp.
 */
export function PonteButton({ 
  parceiroId, 
  refugioId, 
  ambientacaoId, 
  parceiroNome, 
  contatoWhatsApp,
  itemNome
}: PonteButtonProps) {
  const { user } = useAuth();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleCreatePonte = async () => {
    if (!user) {
      // Se não estiver logado, poderíamos abrir o modal de login, 
      // mas por simplicidade vamos apenas alertar ou deixar o botão inativo.
      // (O Header já cuida do login)
      return;
    }

    setIsConnecting(true);
    const pontePath = 'pontes';

    try {
      // 1. Registrar a Ponte no Firestore (O Cânone de Marketplace)
      await addDoc(collection(db, pontePath), {
        consumidor_id: user.uid,
        parceiro_id: parceiroId,
        origem_refugio_id: refugioId || null,
        origem_ambientacao_id: ambientacaoId || null,
        status: 'Iniciada',
        data_criacao: serverTimestamp(),
        item_nome: itemNome
      });

      // 2. Track Sponsor Metric (Element Y)
      await trackSponsorEvent(parceiroId, 'clique_ponte', itemNome);

      // 3. Redirecionar para o WhatsApp (A Ponte Real)
      const message = encodeURIComponent(
        `Olá, vi o anúncio de "${itemNome}" no Grami e gostaria de mais informações.`
      );
      window.open(`https://wa.me/${contatoWhatsApp}?text=${message}`, '_blank');

    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, pontePath);
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleCreatePonte}
      disabled={isConnecting || !user}
      className={`
        w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-headline font-bold transition-all
        ${user 
          ? 'bg-primary-container text-white shadow-lg shadow-primary-container/20 hover:bg-primary-container/90' 
          : 'bg-outline-variant/20 text-on-surface-variant cursor-not-allowed'}
      `}
    >
      {isConnecting ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <MessageCircle className="w-5 h-5" />
      )}
      <span>
        {user ? `Falar com ${parceiroNome}` : 'Entre para falar com o parceiro'}
      </span>
    </motion.button>
  );
}
