'use client';

import React from 'react';
import { RateLimit } from '@/src/types/rate-limit';
import { Eye, Pencil, XCircle, ClipboardList } from 'lucide-react';
import { useRouter } from 'next/navigation';
interface RateLimitTableProps {
  readonly rateLimits: RateLimit[];
  readonly onDeactivate: (userId: string) => void;
  readonly onEdit?: (userId: string) => void;
  readonly onAssign?: (userId: string) => void;
   readonly onDetail?: (userId: string) => void
}
interface ActionButtonProps {
  onClick: () => void;
  icon: React.ElementType;
  label: string;
  variant?: 'blue' | 'red' | 'green' | 'amber';
}
// Component to display the status of a rate limit (active/inactive) with a badge
const StatusBadge = ({ active }: { active: boolean }) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${
    active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
  }`}>
    <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-green-600' : 'bg-red-600'}`} />
    {active ? 'Actif' : 'Inactif'}
  </span>
);
// Reusable action button component with tooltip for rate limit actions (view details, edit, assign plan, deactivate)
const ActionButton = ({ onClick, icon: Icon, label, variant = 'blue' }: ActionButtonProps) => {
  const variants = {
    blue: 'text-blue-900 hover:bg-blue-50',
    red: 'text-red-600 hover:bg-red-50',
    green: 'text-green-600 hover:bg-green-50',
    amber: 'text-amber-600 hover:bg-amber-50',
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
// Main component to display a table of rate limits with their details and actions
export function RateLimitTable({ rateLimits, onDeactivate, onEdit, onAssign }: RateLimitTableProps) {
  const router = useRouter();
  if (rateLimits.length === 0) {
    return (
      <div className="py-12 text-center text-gray-400">
        Aucune limite de taux trouvée
      </div>
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-base text-left bg-white">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Plan</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900 text-center">Req/min</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900 text-center">Req/h</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900 text-center">Req/jour</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900 hidden md:table-cell">Fin</th>
            <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Statut</th>
            <th scope="col" className="px-6 py-4 pr-8 font-semibold text-gray-900 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rateLimits.map((item) => (
            <tr key={item.userId} className="hover:bg-gray-50/80 transition-colors group">
              <td className="px-6 py-4">
                <div>
                  <p className="font-medium text-gray-900">{item.planDisplayName}</p>
                  <p className="text-sm font-mono text-gray-500">{item.planName}</p>
                </div>
              </td>
              <td className="px-6 py-4 text-center">
                <span className="text-gray-700">
                  {item.customPointsPerMinute ?? item.pointsPerMinute}
                </span>
              </td>
              <td className="px-6 py-4 text-center">
                <span className="text-gray-700">
                  {item.customPointsPerHour ?? item.pointsPerHour}
                </span>
              </td>
              <td className="px-6 py-4 text-center">
                <span className="text-gray-700">
                  {item.customPointsPerDay ?? item.pointsPerDay ?? '—'}
                </span>
              </td>
              <td className="px-6 py-4 hidden md:table-cell">
                <span className="text-sm text-gray-500 font-mono whitespace-nowrap">
                  {item.endDate
                    ? new Date(item.endDate).toLocaleDateString('fr-FR')
                    : '—'}
                </span>
              </td>
              <td className="px-6 py-4">
                <StatusBadge active={item.active} />
              </td>
              <td className="px-6 py-4 pr-8">
                <div className="flex justify-end items-center gap-1">
                  <ActionButton
                    icon={Eye}
                    label="Voir détails"
                    onClick={() => router.push(`/rate-limits/${item.userId}`)}
                  />
                  <ActionButton
                    icon={ClipboardList}
                    label="Affecter un plan"
                    variant="amber"
                    onClick={() => onAssign?.(String(item.userId))}
                  />
                  <ActionButton
                    icon={Pencil}
                    label="Modifier limites"
                    variant="green"
                    onClick={() => onEdit?.(String(item.userId))}
                  />
                  <ActionButton
                    icon={XCircle}
                    label="Désactiver"
                    variant="red"
                    onClick={() => onDeactivate(String(item.userId))}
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