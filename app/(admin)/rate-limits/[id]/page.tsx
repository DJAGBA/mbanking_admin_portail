'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  getRateLimitByUser,
  assignPlan,
  updateCustomLimits,
  deactivateUserPlan,
  getRateLimitHistory
} from '@/services/rate-limits.service';
import { RateLimit, RateLimitHistory, AssignPlanRequest, UpdateCustomLimitsRequest } from '@/src/types/rate-limit';
import { AssignPlanForm } from '../components/assignPlanForm';
import { CustomLimitsForm } from '../components/customLimitsForm';
import { HistoryTable } from '../components/historyTable';
import { ConfirmDialog } from '@/components/ui/confirmDialog';
import { ArrowLeft, AlertCircle, X } from 'lucide-react';
import { toast } from 'sonner';

export default function RateLimitDetailPage() {
  const params = useParams();
  const router = useRouter();
  const userId = params.userId as string;

  const [rateLimit, setRateLimit] = useState<RateLimit | null>(null);
  const [history, setHistory] = useState<RateLimitHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [historyAction, setHistoryAction] = useState<string | undefined>(undefined);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogConfig, setDialogConfig] = useState<{
    title: string;
    message: string;
    description?: string;
    isDangerous?: boolean;
    onConfirm: () => void;
  } | null>(null);

  const fetchRateLimit = async () => {
    try {
      setLoading(true);
      const response = await getRateLimitByUser(userId);
      setRateLimit(response);
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async (action?: string) => {
    try {
      setHistoryLoading(true);
      const response = await getRateLimitHistory(userId, 1, 20, action);
      if (response?.data?.items) {
        setHistory(response.data.items);
      }
    } catch (err: unknown) {
      console.error('Erreur historique:', err);
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchRateLimit();
      fetchHistory();
    }
  }, [userId]);

  const handleAssign = async (data: AssignPlanRequest) => {
    try {
      await assignPlan(userId, data);
      setShowAssignForm(false);
      await fetchRateLimit();
      await fetchHistory();
      toast.success('Plan affecté avec succès !');
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || "Erreur lors de l'affectation");
    }
  };

  const handleUpdateCustomLimits = async (data: UpdateCustomLimitsRequest) => {
    try {
      await updateCustomLimits(userId, data);
      setShowCustomForm(false);
      await fetchRateLimit();
      await fetchHistory();
      toast.success('Limites mises à jour !');
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors de la mise à jour');
    }
  };

  const handleDeactivate = () => {
    setDialogConfig({
      title: 'Désactiver le plan',
      message: 'Êtes-vous sûr de vouloir désactiver le plan de cet utilisateur ?',
      isDangerous: true,
      onConfirm: async () => {
        try {
          await deactivateUserPlan(userId);
          await fetchRateLimit();
          await fetchHistory();
          setDialogOpen(false);
          toast.success('Plan désactivé !');
        } catch (err: unknown) {
          const error = err as Error;
          setError(error?.message || 'Erreur lors de la désactivation');
          setDialogOpen(false);
        }
      }
    });
    setDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center">
        <div
          className="w-10 h-10 rounded-full border-4 border-gray-200 animate-spin mb-4"
          style={{ borderTopColor: '#1e3a8a' }}
        />
        <p className="text-gray-600 font-medium">Chargement...</p>
      </div>
    );
  }

  if (!rateLimit) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" /> Retour
        </button>
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-600 font-medium mb-4">
            Aucun plan actif pour cet utilisateur
          </p>
          <button
            onClick={() => setShowAssignForm(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-white font-medium rounded-lg transition-colors"
            style={{ backgroundColor: '#1e3a8a' }}
          >
            Affecter un plan
          </button>
        </div>
        {showAssignForm && (
          <AssignPlanForm
            userId={userId}
            onSubmit={handleAssign}
            onCancel={() => setShowAssignForm(false)}
          />
        )}
      </div>
    );
  }

  return (
    <>
      {/* DIALOG */}
      {dialogConfig && (
        <ConfirmDialog
          isOpen={dialogOpen}
          title={dialogConfig.title}
          message={dialogConfig.message}
          description={dialogConfig.description}
          isDangerous={dialogConfig.isDangerous}
          confirmText="Confirmer"
          cancelText="Annuler"
          onConfirm={dialogConfig.onConfirm}
          onCancel={() => setDialogOpen(false)}
        />
      )}

      {/* FORMS */}
      {showAssignForm && (
        <AssignPlanForm
          userId={userId}
          onSubmit={handleAssign}
          onCancel={() => setShowAssignForm(false)}
        />
      )}

      {showCustomForm && rateLimit && (
        <CustomLimitsForm
          rateLimit={rateLimit}
          onSubmit={handleUpdateCustomLimits}
          onCancel={() => setShowCustomForm(false)}
        />
      )}

      <div className="space-y-6">

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> Retour
            </button>
            <h1 className="text-3xl font-bold text-gray-900">{rateLimit.username}</h1>
            <p className="text-gray-600">{rateLimit.email}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            rateLimit.active
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {rateLimit.active ? 'Actif' : 'Inactif'}
          </span>
        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-4">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-800 font-medium">{error}</p>
            </div>
            <button onClick={() => setError('')} className="text-red-600 hover:text-red-800 shrink-0">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* PLAN INFO */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Plan actif</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setShowAssignForm(true)}
                className="px-4 py-2 text-white font-medium rounded-lg transition-colors text-sm"
                style={{ backgroundColor: '#1e3a8a' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1e27a7'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1e3a8a'}
              >
                Changer de plan
              </button>
              <button
                onClick={() => setShowCustomForm(true)}
                className="px-4 py-2 bg-blue-100 text-blue-800 font-medium rounded-lg hover:bg-blue-200 transition-colors text-sm"
              >
                Limites personnalisées
              </button>
              {rateLimit.active && (
                <button
                  onClick={handleDeactivate}
                  className="px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors text-sm"
                >
                  Désactiver
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Plan</p>
              <p className="text-gray-900 font-semibold">{rateLimit.planDisplayName}</p>
              <p className="text-xs font-mono text-gray-500">{rateLimit.planName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Date de fin</p>
              <p className="text-gray-900 font-medium">
                {rateLimit.endDate
                  ? new Date(rateLimit.endDate).toLocaleDateString('fr-FR')
                  : '—'}
              </p>
            </div>
          </div>

          {/* QUOTAS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Quota / minute</p>
              <p className="text-2xl font-bold text-blue-900">
                {rateLimit.customPointsPerMinute ?? rateLimit.pointsPerMinute}
              </p>
              {rateLimit.customPointsPerMinute && (
                <p className="text-xs text-blue-600 mt-1">Personnalisé</p>
              )}
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Quota / heure</p>
              <p className="text-2xl font-bold text-blue-900">
                {rateLimit.customPointsPerHour ?? rateLimit.pointsPerHour}
              </p>
              {rateLimit.customPointsPerHour && (
                <p className="text-xs text-blue-600 mt-1">Personnalisé</p>
              )}
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Quota / jour</p>
              <p className="text-2xl font-bold text-blue-900">
                {rateLimit.customPointsPerDay ?? rateLimit.pointsPerDay ?? '—'}
              </p>
              {rateLimit.customPointsPerDay && (
                <p className="text-xs text-blue-600 mt-1">Personnalisé</p>
              )}
            </div>
          </div>
        </div>

        {/* HISTORIQUE */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Historique</h2>
              <div className="flex gap-2">
                {['tous', 'created', 'updated', 'expired', 'cancelled'].map((action) => (
                  <button
                    key={action}
                    onClick={() => {
                      const value = action === 'tous' ? undefined : action;
                      setHistoryAction(value);
                      fetchHistory(value);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                      (action === 'tous' && !historyAction) || historyAction === action
                        ? 'bg-blue-900 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {action === 'tous' ? 'Tous' : action}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            {historyLoading ? (
              <div className="py-12 flex items-center justify-center">
                <div
                  className="w-8 h-8 rounded-full border-4 border-gray-200 animate-spin"
                  style={{ borderTopColor: '#1e3a8a' }}
                />
              </div>
            ) : (
              <HistoryTable history={history} />
            )}
          </div>
        </div>

      </div>
    </>
  );
}