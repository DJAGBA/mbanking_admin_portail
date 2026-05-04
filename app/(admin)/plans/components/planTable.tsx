'use client';

import React from 'react';
import { Plan } from '@/src/types/plan';
import { Eye, Pencil } from 'lucide-react';

interface PlanTableProps {
  readonly plans: readonly Plan[];
  readonly onEdit: (plan: Plan) => void;
  readonly onDetail?: (plan: Plan) => void;
}

interface ActionButtonProps {
  onClick: () => void;
  icon: React.ElementType;
  label: string;
  variant?: 'blue' | 'green';
}

const StatusBadge = ({ active }: { active: boolean }) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${
    active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
  }`}>
    <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-green-600' : 'bg-red-600'}`} />
    {active ? 'Actif' : 'Inactif'}
  </span>
);

const ActionButton = ({ onClick, icon: Icon, label, variant = 'blue' }: ActionButtonProps) => {
  const variants = {
    blue: 'text-blue-600 hover:bg-blue-50',
    green: 'text-green-600 hover:bg-green-50',
  };

  return (
    <div className="relative group/btn">
      <button
        onClick={onClick}
        className={`p-2 rounded-lg transition-all ${variants[variant]}`}
        aria-label={label}
      >
        <Icon className="w-6 h-6" />
      </button>
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/btn:block 
                       bg-gray-900 text-white text-[10px] py-1 px-2 rounded shadow-lg 
                       whitespace-nowrap pointer-events-none z-50">
        {label}
      </span>
    </div>
  );
};

export function PlanTable({ plans, onEdit, onDetail }: PlanTableProps) {

  if (plans.length === 0) {
    return (
      <div className="py-12 text-center text-gray-400">
        Aucun plan trouvé
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full text-base text-left bg-white">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Nom</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Nom d&apos;affichage</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Quota/min</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Quota/heure</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Quota/jour</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Statut</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Créé le</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Modifié le</th>
            <th scope="col" className="px-6 py-4 text-right font-semibold text-gray-900">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {plans.map((plan) => (
            <tr key={plan.id} className="hover:bg-gray-50/80 transition-colors group">
              {/* Nom */}
              <td className="px-6 py-4">
                <span className="font-mono font-medium text-gray-900">{plan.name}</span>
              </td>

              {/* Nom d'affichage */}
              <td className="px-6 py-4">
                <span className="font-medium text-gray-900">{plan.displayName}</span>
              </td>

              {/* Quota/min */}
              <td className="px-6 py-4">
                <span className="text-gray-700">{plan.pointsPerMinute ?? '—'}</span>
              </td>

              {/* Quota/heure */}
              <td className="px-6 py-4">
                <span className="text-gray-700">{plan.pointsPerHour ?? '—'}</span>
              </td>

              {/* Quota/jour */}
              <td className="px-6 py-4">
                <span className="text-gray-700">
                  {plan.pointsPerDay != null ? plan.pointsPerDay.toLocaleString() : '—'}
                </span>
              </td>

              {/* Statut */}
              <td className="px-6 py-4">
                <StatusBadge active={plan.active} />
              </td>

              {/* Créé le */}
              <td className="px-6 py-4">
                <span className="text-xs text-gray-500 font-mono whitespace-nowrap">
                  {plan.createdAt
                    ? new Date(plan.createdAt).toLocaleDateString('fr-FR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                      })
                    : '—'}
                </span>
              </td>

              {/* Modifié le */}
              <td className="px-6 py-4">
                <span className="text-xs text-gray-500 font-mono whitespace-nowrap">
                  {plan.updatedAt
                    ? new Date(plan.updatedAt).toLocaleDateString('fr-FR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                      })
                    : '—'}
                </span>
              </td>

              {/* Actions */}
              <td className="px-6 py-4">
                <div className="flex justify-end items-center gap-1">
                  <ActionButton
                    icon={Eye}
                    label="Voir détails"
                    onClick={() => onDetail?.(plan)}
                  />

                  <ActionButton
                    icon={Pencil}
                    label="Modifier"
                    variant="green"
                    onClick={() => onEdit(plan)}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}