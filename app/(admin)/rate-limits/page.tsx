'use client';

import { useState, useEffect, useCallback } from 'react';
import { getRateLimits, assignPlan, deactivateUserPlan, updateCustomLimits } from '@/services/rate-limits.service';
import { RateLimit, AssignPlanRequest } from '@/src/types/rate-limit';
import { RateLimitTable } from './components/rateLimitTable';
import { RateLimitFilters } from './components/rateLimitFilters';
import { AssignPlanForm } from './components/assignPlanForm';
import { CustomLimitsForm } from './components/customLimitsForm';
import { Pagination } from '@/components/ui/pagination';
import { ConfirmDialog } from '@/components/ui/confirmDialog';
import { RotateCw, AlertCircle, X } from 'lucide-react';
import { toast } from 'sonner';
import RateLimitDetailModal from './components/rateLimitDetailModal';
// Main page component for managing rate limits, including listing, filtering, assigning plans, editing custom limits, and viewing details
export default function RateLimitsPage() {
  const [rateLimits, setRateLimits] = useState<RateLimit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [planName, setPlanName] = useState<string | undefined>(undefined);
  const [active, setActive] = useState<boolean | undefined>(undefined);
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [detailUserId, setDetailUserId] = useState<string | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editingRateLimit, setEditingRateLimit] = useState<RateLimit | null>(null);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogConfig, setDialogConfig] = useState<{ title: string; message: string; description?: string; isDangerous?: boolean; onConfirm: () => void;} | null>(null);
  const fetchRateLimits = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getRateLimits(page, limit, planName, active);
      if (response?.data?.items) {
        setRateLimits(response.data.items);
        setTotal(response.data.pagination?.total || 0);
        setTotalPages(response.data.pagination?.totalPages || 0);
      }
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  }, [page, limit, planName, active]);

  useEffect(() => {
    fetchRateLimits();
  }, [fetchRateLimits]);
// Handle the assignment of a plan to one or multiple users with API call and error handling
  const handleAssign = async (userIds: string[], data: AssignPlanRequest) => {
    try {
      setLoading(true);
      for (const userId of userIds) {
        await assignPlan(userId, data);
      }
      setShowAssignForm(false);
      setSelectedUserId(null);
      await fetchRateLimits();
      toast.success(`Plan affecté à ${userIds.length} utilisateur(s) avec succès !`);
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || "Erreur lors de l'affectation");
    } finally {
      setLoading(false);
    }
  };
// Handle the deactivation of a user's plan with confirmation dialogs and API call
  const handleDeactivate = (userId: string) => {
  setDialogConfig({
    title: 'Désactiver le plan',
    message: 'Êtes-vous sûr de vouloir désactiver le plan de cet utilisateur ?',
    isDangerous: true,
    onConfirm: () => {
      // Deuxième confirmation
      setDialogConfig({
        title: 'Confirmer la désactivation',
        message: 'Cette action est irréversible. Voulez-vous vraiment continuer ?',
        isDangerous: true,
        onConfirm: async () => {
          try {
            await deactivateUserPlan(userId);
            setDialogOpen(false);
            await fetchRateLimits();
            toast.success('Plan désactivé avec succès !');
          } catch (err: unknown) {
            const error = err as Error;
            setDialogOpen(false);
            setError(error?.message || 'Erreur lors de la désactivation');
          }
        },
      });
    },
  });
  setDialogOpen(true);
};
// Props for the CustomLimitsForm component, which includes the current rate limit details and handlers for submission and cancellation
  const handleEdit = (userId: string) => {
    const rateLimit = rateLimits.find(r => String(r.userId) === userId);
    if (rateLimit) {
      setEditingRateLimit(rateLimit);
      setEditingUserId(userId);
      setShowCustomForm(true);
    }
  };
  function renderContent() {
    if (loading) {
      return (
        <div className="py-20 flex flex-col items-center justify-center">
          <div className="w-10 h-10 rounded-full border-4 border-gray-200 border-blue-900 animate-spin mb-4" />
          <p className="text-gray-600 font-medium">Chargement...</p>
        </div>
      );
    }
    if (rateLimits.length > 0) {
      return (
        <>
         <RateLimitTable
  rateLimits={rateLimits}
  onAssign={(userId) => {
    setSelectedUserId(userId);
    setShowAssignForm(true);
  }}
  onEdit={handleEdit}
  onDeactivate={handleDeactivate}
  onDetail={(userId) => { return setDetailUserId(userId); }}
/>
          <div className="border-t border-gray-200">
            <Pagination
              page={page}
              totalPages={totalPages}
              total={total}
              limit={limit}
              onPageChange={setPage}
              onLimitChange={(newLimit) => {
                setLimit(newLimit);
                setPage(1);
              }}
            />
          </div>
        </>
      );
    }
    return (
      <div className="py-20 flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucune limite configurée</h3>
        <p className="text-gray-500">Aucun utilisateur n&apos;a de plan actif pour le moment</p>
      </div>
    );
  }

  return (
    <>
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

      {detailUserId && (
        <RateLimitDetailModal
          userId={detailUserId}
          onClose={() => setDetailUserId(null)}
        />
      )}

      {showAssignForm && selectedUserId && (
        <AssignPlanForm
          initialPlanName=""
          onSubmit={handleAssign}
          onCancel={() => {
            setShowAssignForm(false);
            setSelectedUserId(null);
          }}
        />
      )}

      {showCustomForm && editingRateLimit && (
        <CustomLimitsForm
          rateLimit={editingRateLimit}
          onSubmit={async (data) => {
            try {
              await updateCustomLimits(editingUserId!, data);
              setShowCustomForm(false);
              setEditingUserId(null);
              setEditingRateLimit(null);
              await fetchRateLimits();
              toast.success('Limites mises à jour !');
            } catch (err: unknown) {
              const error = err as Error;
              toast.error(error?.message || 'Erreur lors de la mise à jour');
            }
          }}
          onCancel={() => {
            setShowCustomForm(false);
            setEditingUserId(null);
            setEditingRateLimit(null);
          }}
        />
      )}

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Limites de taux</h1>
            <p className="text-gray-600">Administrez les privilèges d&apos;accès et régulez les limites de consommation de données assignées à chaque utilisateur.</p>
          </div>
        </div>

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

        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <RateLimitFilters
            planName={planName}
            active={active}
            onPlanNameChange={(value) => {
              setPlanName(value);
              setPage(1);
            }}
            onActiveChange={(value) => {
              setActive(value);
              setPage(1);
            }}
          />

          <button
            onClick={() => fetchRateLimits()}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-600 hover:bg-gray-700 text-white text-base font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Actualiser
          </button>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {renderContent()}
        </div>
      </div>
    </>
  );
}