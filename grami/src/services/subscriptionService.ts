import { db, doc, getDoc, handleFirestoreError, OperationType } from '../firebase';
import { UserSubscription } from '../core/types/grami.types';

/**
 * Busca a assinatura de um usuário.
 */
export async function getUserSubscription(userId: string): Promise<UserSubscription | null> {
  const path = `users/${userId}/config/subscription`;
  try {
    const subSnap = await getDoc(doc(db, path));
    if (subSnap.exists()) {
      return subSnap.data() as UserSubscription;
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

/**
 * Middleware de Validação: Verifica se o usuário tem saldo para realizar uma ação.
 */
export async function checkUserQuota(userId: string): Promise<{ hasQuota: boolean; subscription: UserSubscription | null }> {
  const subscription = await getUserSubscription(userId);
  
  if (!subscription) {
    return { hasQuota: false, subscription: null };
  }

  const hasQuota = subscription.inventario.saldo_atual > 0;
  
  return { hasQuota, subscription };
}
