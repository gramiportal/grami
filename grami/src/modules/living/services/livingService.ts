// src/modules/living/services/livingService.ts

import { useState, useEffect } from 'react';
import { db, onSnapshot, collection, query, where, orderBy, handleFirestoreError, OperationType } from '../../../firebase';
import { Ambientacao } from '../../../core/types/grami.types';

/**
 * Hook para buscar Ambientações em tempo real.
 */
export function useAmbientacoes(filters?: { categoria?: string; vendor_id?: string }) {
  const [ambientacoes, setAmbientacoes] = useState<Ambientacao[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ambientacoesPath = 'ambientacoes';
    let q = query(collection(db, ambientacoesPath));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Ambientacao[];
        setAmbientacoes(data);
        setLoading(false);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, ambientacoesPath);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [filters?.categoria, filters?.vendor_id]);

  return { ambientacoes, loading, error };
}
