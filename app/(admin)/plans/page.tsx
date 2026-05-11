'use client';

import { useState, useEffect, useCallback } from 'react';
import { getPlans, createPlan, updatePlan } from '@/services/plans.service';
import { Plan, CreatePlanRequest, UpdatePlanRequest } from '@/src/types/plan';
import { PlanTable } from './components/planTable';
import { PlanFilters } from './components/planFilters';
import { PlanForm } from './components/planForm';
import PlanDetailModal from './components/planDetailModal';
import { Pagination } from '@/components/ui/pagination';
import { Plus, RotateCw, AlertCircle, X } from 'lucide-react';
import { toast } from 'sonner';

export default function PlansPage() {

  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [active, setActive] = useState<boolean | undefined>(undefined);
  const [showForm, setShowForm] = useState(false);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchPlans = useCallback(async (options?: { page?: number }) => {
    const nextPage = options?.page ?? page;
    setLoading(true);
    setError('');
    try {
      const response = await getPlans(nextPage, limit, active);
      if (response?.data?.items) {
        setPlans(response.data.items);
        setTotal(response.data.pagination?.total || 0);
        setTotalPages(response.data.pagination?.totalPages || 0);
      }
      if (options?.page !== undefined && options.page !== page) {
        setPage(options.page);
      }
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  }, [page, limit, active]);

  useEffect(() => {
    fetchPlans();
  }, [fetchPlans]);

 const handleCreate = async (data: CreatePlanRequest) => {
  try {
    const newPlan = await createPlan(data);
    setShowForm(false);

    if (process.env.NEXT_PUBLIC_USE_MOCK === 'true' && newPlan) {
      setPlans(prev => [newPlan, ...prev]);
      setTotal(prev => {
        const nextTotal = prev + 1;
        setTotalPages(Math.ceil(nextTotal / limit));
        return nextTotal;
      });
    } else {
      await fetchPlans({ page: 1 });
    }
    toast.success('Plan créé avec succès !');
  } catch (err: unknown) {
    const error = err as Error;
    setError(error?.message || 'Erreur lors de la création');
  }
};

 const handleUpdate = async (data: UpdatePlanRequest) => {
  try {
    if (editingPlan) {
      const updatedPlan = await updatePlan(String(editingPlan.id), data);
      setEditingPlan(null);
      setShowForm(false);

      if (process.env.NEXT_PUBLIC_USE_MOCK === 'true') {
        setPlans(prev => prev.map(p =>
          p.id === editingPlan.id
            ? { ...p, ...updatedPlan, createdAt: updatedPlan.createdAt ?? p.createdAt }
            : p
        ));
      } else {
        await fetchPlans();
      }
      toast.success('Plan modifié avec succès !');
    }
  } catch (err: unknown) {
    const error = err as Error;
    setError(error?.message || 'Erreur lors de la modification');
  }
};

  // ========== RENDER CONTENT ==========
  function renderContent() {
    if (loading) {
      return (
        <div className="py-20 flex flex-col items-center justify-center">
          <div className="w-10 h-10 rounded-full border-4 border-gray-200 border-t-blue-900 animate-spin mb-4" />
          <p className="text-gray-600 font-medium">Chargement...</p>
        </div>
      );
    }

    if (plans.length > 0) {
      return (
        <>
          <PlanTable
            plans={plans}
            onEdit={(plan) => {
              setEditingPlan(plan);
              setShowForm(true);
            }}
            onDetail={(plan) => setSelectedPlan(plan)}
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
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucun plan</h3>
        <p className="text-gray-500 mb-6">Commencez par créer un plan tarifaire</p>
        <button
          onClick={() => {
            setEditingPlan(null);
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-900 hover:bg-blue-950 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Créer un plan
        </button>
      </div>
    );
  }

  // ========== RETURN ==========
  return (
    <div className="space-y-6">

      {/* PLAN DETAIL MODAL */}
      {selectedPlan && (
        <PlanDetailModal
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
        />
      )}

      {/* FORM MODAL */}
      {showForm && (
        <PlanForm
          plan={editingPlan}
          onSubmit={async (data: CreatePlanRequest | UpdatePlanRequest) => {
            if (editingPlan) {
              await handleUpdate(data as UpdatePlanRequest);
            } else {
              await handleCreate(data as CreatePlanRequest);
            }
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingPlan(null);
          }}
        />
      )}

      {/* PAGE HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Plans tarifaires</h1>
        <p className="text-gray-600">Configurez les seuils de consommation et supervisez la distribution des quotas de requêtes par palier temporel.</p>
      </div>

      {/* ERROR ALERT */}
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

      {/* TOOLBAR */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <PlanFilters
          active={active}
          onActiveChange={(value) => {
            setActive(value);
            setPage(1);
          }}
        />
        <div className="flex gap-3 shrink-0">
          <button
            onClick={async () => {
              setIsRefreshing(true);
              await fetchPlans();
              setIsRefreshing(false);
            }}
            disabled={loading || isRefreshing}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            <RotateCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Actualiser
          </button>
          <button
            onClick={() => {
              setEditingPlan(null);
              setShowForm(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-900 hover:bg-blue-950 text-white font-medium rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Créer un plan
          </button>
        </div>
      </div>

      {/* CONTENT CARD */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {renderContent()}
      </div>

    </div>
  );
}