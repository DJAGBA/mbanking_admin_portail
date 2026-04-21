'use client';

import { UserData } from '@/src/types/user';
import { Pencil, XCircle, CheckCircle, RotateCcw, Trash2, Lock } from 'lucide-react';

interface UserTableProps {
  readonly users: UserData[];
  readonly onEdit: (user: UserData) => void;
  readonly onActivate?: (id: string) => void;
  readonly onDeactivate?: (id: string) => void;
  readonly onResetPassword?: (id: string) => void;
  readonly onRevokeToken?: (id: string) => void;
  readonly onDelete: (id: string) => void;
}

export function UserTable({
  users,
  onEdit,
  onActivate,
  onDeactivate,
  onResetPassword,
  onRevokeToken,
  onDelete,
}: UserTableProps) {
  return (
    <table className="w-full">
      <thead>
        <tr className="border-b border-gray-200 bg-gray-50">
          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Utilisateur 
          </th>
          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Email
          </th>
          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Nom Complet
          </th>
          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Statut
          </th>
          <th className="px-6 py-4 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Actions
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {users.map((user) => (
          <tr key={user.id} className="hover:bg-gray-50 transition-colors">
            <td className="px-6 py-4">
              <span className="font-medium text-gray-900">{user.username}</span>
            </td>
            <td className="px-6 py-4">
              <span className="text-gray-600">{user.email}</span>
            </td>
            <td className="px-6 py-4">
              <span className="text-gray-600">{user.name || '—'}</span>
            </td>
            <td className="px-6 py-4">
              {user.active ? (
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm font-medium">
                  <span className="block w-2 h-2 rounded-full bg-green-600" />{' '}
                  Actif
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-sm font-medium">
                  <span className="block w-2 h-2 rounded-full bg-red-600" />{' '}
                  Inactif
                </span>
              )}
            </td>
            <td className="px-6 py-4 text-right">
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => onEdit(user)}
                  className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                  title="Éditer"
                >
                  <Pencil className="w-4 h-4" />
                </button>

                {user.active ? (
                  <button
                    onClick={() => onDeactivate?.(user.id)}
                    className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                    title="Désactiver"
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => onActivate?.(user.id)}
                    className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition-colors"
                    title="Activer"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={() => onResetPassword?.(user.id)}
                  className="p-2 hover:bg-purple-50 text-purple-600 rounded-lg transition-colors"
                  title="Réinitialiser le mot de passe"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onRevokeToken?.(user.id)}
                  className="p-2 hover:bg-yellow-50 text-yellow-600 rounded-lg transition-colors"
                  title="Révoquer les tokens"
                >
                  <Lock className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onDelete(user.id)}
                  className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}