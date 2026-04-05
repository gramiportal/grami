// src/modules/marketplace/services/sponsorService.ts

import { useState, useEffect } from 'react';
import { db, collection, query, where, onSnapshot, handleFirestoreError, OperationType, addDoc, serverTimestamp } from '../../../firebase';
import { MetricaPatrocinio, Parceiro, TrendGravata } from '../../../core/types/grami.types';

/**
 * Hook para buscar métricas de um patrocinador específico.
 */
export function useSponsorMetrics(sponsorId: string | undefined) {
  const [metrics, setMetrics] = useState<MetricaPatrocinio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sponsorId) return;

    const path = 'metricas_patrocinio';
    const q = query(collection(db, path), where('sponsorId', '==', sponsorId));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as MetricaPatrocinio[];
        setMetrics(data);
        setLoading(false);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, path);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [sponsorId]);

  return { metrics, loading };
}

/**
 * Hook para buscar tendências globais de Gravatá.
 */
export function useTrends() {
  const [trends, setTrends] = useState<TrendGravata | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const path = 'trends_gravata';
    const q = query(collection(db, path));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          setTrends({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as TrendGravata);
        }
        setLoading(false);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, path);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return { trends, loading };
}

/**
 * Função para registrar um evento de métrica (clique, visualização IA, etc).
 */
export async function trackSponsorEvent(sponsorId: string, tipoEvento: MetricaPatrocinio['tipoEvento'], contexto?: string) {
  try {
    await addDoc(collection(db, 'metricas_patrocinio'), {
      sponsorId,
      tipoEvento,
      contexto,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Erro ao trackear evento:', error);
  }
}
