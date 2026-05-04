'use client';

import { useState } from 'react';
import { UpdateCustomLimitsRequest, RateLimit } from '@/src/types/rate-limit';
import { X } from 'lucide-react';

type customLimitsFormProps = {
  rateLimit: RateLimit
  onSubmit: (data: UpdateCustomLimitsRequest) => Promise<void>
  onCancel: () => void
}

export function CustomLimitsForm({ rateLimit, onSubmit, onCancel }: customLimitsFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    customPointsPerMinute: rateLimit.customPointsPerMinute?.toString() || '',
    customPointsPerHour: rateLimit.customPointsPerHour?.toString() || '',
    customPointsPerDay: rateLimit.customPointsPerDay?.toString() || '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data: UpdateCustomLimitsRequest = {
        // null = revenir à la valeur du plan
        customPointsPerMinute: formData.customPointsPerMinute
          ? Number(formData.customPointsPerMinute)
          : null,
        customPointsPerHour: formData.customPointsPerHour
          ? Number(formData.customPointsPerHour)
          : null,
        customPointsPerDay: formData.customPointsPerDay
          ? Number(formData.customPointsPerDay)
          : null,
        ...(formData.notes && { notes: formData.notes }),
      };

      await onSubmit(data);
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onCancel}>
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Limites personnalisées</h2>
            <p className="text-sm text-gray-500 mt-1">
              {rateLimit.username} — Plan {rateLimit.planDisplayName}
            </p>
          </div>
          <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* INFO PLAN */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <p className="text-sm font-semibold text-blue-900 mb-2">
            Valeurs du plan {rateLimit.planDisplayName} :
          </p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-blue-600">Par minute</p>
              <p className="text-lg font-bold text-blue-900">{rateLimit.pointsPerMinute}</p>
            </div>
            <div>
              <p className="text-xs text-blue-600">Par heure</p>
              <p className="text-lg font-bold text-blue-900">{rateLimit.pointsPerHour}</p>
            </div>
            <div>
              <p className="text-xs text-blue-600">Par jour</p>
              <p className="text-lg font-bold text-blue-900">{rateLimit.pointsPerDay || '—'}</p>
            </div>
          </div>
          <p className="text-xs text-blue-600 mt-3">
            💡 Laissez vide pour revenir à la valeur du plan
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
            <p className="text-red-800 text-sm font-medium">{error}</p>
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Quota/minute
              </label>
              <input
                type="number"
                name="customPointsPerMinute"
                value={formData.customPointsPerMinute}
                onChange={handleChange}
                min={1}
                placeholder={rateLimit.pointsPerMinute.toString()}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Quota/heure
              </label>
              <input
                type="number"
                name="customPointsPerHour"
                value={formData.customPointsPerHour}
                onChange={handleChange}
                min={1}
                placeholder={rateLimit.pointsPerHour.toString()}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Quota/jour
              </label>
              <input
                type="number"
                name="customPointsPerDay"
                value={formData.customPointsPerDay}
                onChange={handleChange}
                min={1}
                placeholder={rateLimit.pointsPerDay?.toString() || '—'}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
              maxLength={500}
              placeholder="Note libre (max 500 caractères)"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              {formData.notes.length}/500 caractères
            </p>
          </div>

          {/* FOOTER */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2.5 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#1e3a8a' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1e27a7'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1e3a8a'}
            >
              {loading ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}