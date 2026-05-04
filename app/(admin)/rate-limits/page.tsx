'use client';

import { useState, useEffect, useCallback } from 'react';
import { getRateLimits, assignPlan, deactivateUserPlan } from '@/services/rate-limits.service';
import { RateLimit, AssignPlanRequest } from '@/src/types/rate-limit';
import { RateLimitTable } from './components/rateLimitTable';
import { RateLimitFilters } from './components/rateLimitFilters';
import { AssignPlanForm } from './components/assignPlanForm';
import { Pagination } from '@/components/ui/pagination';
import { ConfirmDialog } from '@/components/ui/confirmDialog';
import { RotateCw, AlertCircle, X } from 'lucide-react';
import { toast } from 'sonner';

export default function RateLimitsPage() {
  const [rateLimits, setRateLimits] = useState<RateLimit[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [planName, setPlanName] = useState<string | undefined>(undefined);
  const [active, setActive] = useState<boolean | undefined>(undefined);
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogConfig, setDialogConfig] = useState<{
    title: string;
    message: string;
    description?: string;
    isDangerous?: boolean;
    onConfirm: () => void;
  } | null>(null);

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

  const handleAssign = async (data: AssignPlanRequest) => {
  if (!selectedUserId) return;
  try {
    await assignPlan(selectedUserId, data);
    setShowAssignForm(false);
    setSelectedUserId(null);

    if (process.env.NEXT_PUBLIC_USE_MOCK === 'true') {
      setRateLimits(prev => prev.map(r =>
        String(r.userId) === selectedUserId
          ? { ...r, planName: data.planName }
          : r
      ));
    } else {
      await fetchRateLimits();
    }
    toast.success('Plan affecté avec succès !');
  } catch (err: unknown) {
    const error = err as Error;
    setError(error?.message || "Erreur lors de l'affectation");
  }
};

  const handleDeactivate = (userId: string) => {
    setDialogConfig({
      title: 'Désactiver le plan',
      message: 'Êtes-vous sûr de vouloir désactiver le plan de cet utilisateur ?',
      isDangerous: true,
      onConfirm: async () => {
        try {
          await deactivateUserPlan(userId);
          await fetchRateLimits();
          setDialogOpen(false);
          toast.success('Plan désactivé avec succès !');
        } catch (err: unknown) {
          const error = err as Error;
          setError(error?.message || 'Erreur lors de la désactivation');
          setDialogOpen(false);
        }
      }
    });
    setDialogOpen(true);
  };

  function renderContent() {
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

    if (rateLimits.length > 0) {
      return (
        <>
          <div className="overflow-x-auto">
            <RateLimitTable
              rateLimits={rateLimits}
              onAssign={(userId) => {
                setSelectedUserId(userId);
                setShowAssignForm(true);
              }}
              onDeactivate={handleDeactivate}
            />
          </div>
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

      {showAssignForm && selectedUserId && (
        <AssignPlanForm
          userId={selectedUserId}
          onSubmit={handleAssign}
          onCancel={() => {
            setShowAssignForm(false);
            setSelectedUserId(null);
          }}
        />
      )}

      <div className="space-y-6">

        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Limites de taux</h1>
          <p className="text-gray-600">Gestion des plans et quotas par utilisateur</p>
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
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCw className="w-4 h-4" />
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