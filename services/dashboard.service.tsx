// services/dashboard.service.ts
import api from './api'; // Ou importe ton instance Axios configurée (comme dans tes autres servic
/**
 * Récupère les statistiques d'activité depuis le serveur.
 * Si le backend n'est pas encore prêt, cette fonction lèvera une erreur
 * qui sera interceptée par notre mécanisme de sécurité (fallback) dans le Dashboard.
 */
export async function getActivityStats(period: 'day' | 'week' | 'month') {
  try {
    // Si tu as déjà une route prête sur ton backend, décommente la ligne ci-dessous :
    // const response = await api.get(`/dashboard/activity`, { params: { period } });
    // return response.data;

    // En attendant le backend, on simule une attente ou une absence de route
    throw new Error("Backend non connecté");
  } catch (error) {
    throw error; // On propage l'erreur pour activer le mode "données fictives" du front
  }
}