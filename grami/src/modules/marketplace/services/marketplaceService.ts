// src/modules/marketplace/services/marketplaceService.ts

import { useState, useEffect } from 'react';
import { db, onSnapshot, doc, handleFirestoreError, OperationType } from '../../../firebase';
import { Parceiro } from '../../../core/types/grami.types';

/**
 * Hook para buscar um Parceiro específico em tempo real.
 */
export function useParceiro(parceiroId: string | undefined) {
  const [parceiro, setParceiro] = useState<Parceiro | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!parceiroId) {
      setLoading(false);
      return;
    }

    const parceiroPath = `parceiros/${parceiroId}`;
    const unsubscribe = onSnapshot(
      doc(db, 'parceiros', parceiroId),
      (docSnap) => {
        if (docSnap.exists()) {
          setParceiro({ id: docSnap.id, ...docSnap.data() } as Parceiro);
        } else {
          setParceiro(null);
        }
        setLoading(false);
      },
      (err) => {
        handleFirestoreError(err, OperationType.GET, parceiroPath);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [parceiroId]);

  return { parceiro, loading };
}
