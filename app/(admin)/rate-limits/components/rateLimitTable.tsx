'use client';

import { RateLimit } from '@/src/types/rate-limit';
import { Eye } from 'lucide-react';
import { useRouter } from 'next/navigation';

type rateLimitTableProps = {
  rateLimits: RateLimit[]
  onAssign: (userId: string) => void
  onDeactivate: (userId: string) => void
}

export function RateLimitTable({ rateLimits }: rateLimitTableProps) {
  const router = useRouter();

  return (
    <table className="w-full">
      <thead>
        <tr className="bg-gray-50 border-b border-gray-200">
          <th className="text-sm font-semibold text-gray-900">
            Utilisateur
          </th>
          <th className="text-sm font-semibold text-gray-900">
            Plan
          </th>
          <th className="textsm font-semibold text-gray-900">
            Quota/min
          </th>
          <th className="text-sm font-semibold text-gray-900">
            Quota/heure
          </th>
          <th className="text-sm font-semibold text-gray-900">
            Quota/jour
          </th>
          <th className="text-sm font-semibold text-gray-900">
            Date de fin
          </th>
          <th className="text-sm font-semibold text-gray-900">
            Statut
          </th>
          <th className="text-sm font-semibold text-gray-900">
            Actions
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {rateLimits.map((item) => (
          <tr key={item.id} className="hover:bg-gray-50 transition-colors">

            <td className="px-6 py-4">
              <div>
                <p className="text-sm font-medium text-gray-900">{item.username}</p>
                <p className="text-xs text-gray-500">{item.email}</p>
              </div>
            </td>

            <td className="px-6 py-4">
              <div>
                <p className="text-sm font-medium text-gray-900">{item.planDisplayName}</p>
                <p className="text-sm font-mono text-gray-500">{item.planName}</p>
              </div>
            </td>

            <td className="px-6 py-4">
              <div>
                <p className="text-sm text-gray-900">
                  {item.customPointsPerMinute ?? item.pointsPerMinute} req/min
                </p>
                {item.customPointsPerMinute && (
                  <p className="text-xs text-blue-600">Personnalisé</p>
                )}
              </div>
            </td>

            <td className="px-6 py-4">
              <div>
                <p className="text-sm text-gray-900">
                  {item.customPointsPerHour ?? item.pointsPerHour} req/h
                </p>
                {item.customPointsPerHour && (
                  <p className="text-xs text-blue-600">Personnalisé</p>
                )}
              </div>
            </td>

            <td className="px-6 py-4">
              <div>
                <p className="text-sm text-gray-900">
                  {item.customPointsPerDay ?? item.pointsPerDay
                    ? `${item.customPointsPerDay ?? item.pointsPerDay} req/jour`
                    : '—'}
                </p>
                {item.customPointsPerDay && (
                  <p className="text-xs text-blue-600">Personnalisé</p>
                )}
              </div>
            </td>

            <td className="px-6 py-4">
              <p className="text-sm text-gray-900">
                {item.endDate
                  ? new Date(item.endDate).toLocaleDateString('fr-FR')
                  : '—'}
              </p>
            </td>

            <td className="px-6 py-4">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                item.active
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${
                  item.active ? 'bg-green-600' : 'bg-red-600'
                }`} />
                {item.active ? 'Actif' : 'Inactif'}
              </span>
            </td>

            <td className="px-6 py-4">
              <button
                onClick={() => router.push(`/rate-limits/plans/${item.userId}`)}
                className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Voir le détail"
              >
                <Eye className="w-4 h-4" />
              </button>
            </td>

          </tr>
        ))}
      </tbody>
    </table>
  );
}