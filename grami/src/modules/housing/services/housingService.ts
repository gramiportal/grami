// src/modules/housing/services/housingService.ts

import { useState, useEffect } from 'react';
import { db, onSnapshot, collection, query, where, orderBy, handleFirestoreError, OperationType } from '../../../firebase';
import { Refugio } from '../../../core/types/grami.types';

/**
 * Hook para buscar Refúgios em tempo real.
 * Filtra por status de curadoria 'Aprovado' por padrão.
 */
export function useRefugios(filters?: { tipo?: string; subtipo?: string; localidade_id?: string }) {
  const [refugios, setRefugios] = useState<Refugio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const refugiosPath = 'refugios';
    let q = query(collection(db, refugiosPath));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Refugio[];
        
        // Client-side filtering for 'Aprovado' status
        const approved = data.filter(r => r.status_curadoria === 'Aprovado');
        setRefugios(approved);
        setLoading(false);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, refugiosPath);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [filters?.tipo, filters?.subtipo, filters?.localidade_id]);

  return { refugios, loading, error };
}
