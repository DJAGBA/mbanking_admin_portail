'use client';

import { useState } from 'react';
import { AssignPlanRequest } from '@/src/types/rate-limit';
import { X } from 'lucide-react';

type assignPlanFormProps = {
  userId: string
  onSubmit: (data: AssignPlanRequest) => Promise<void>
  onCancel: () => void
}

export function AssignPlanForm({ userId, onSubmit, onCancel }: assignPlanFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    planName: '',
    customPointsPerMinute: '',
    customPointsPerHour: '',
    customPointsPerDay: '',
    endDate: '',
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
      const data: AssignPlanRequest = {
        planName: formData.planName,
        ...(formData.customPointsPerMinute && {
          customPointsPerMinute: Number(formData.customPointsPerMinute)
        }),
        ...(formData.customPointsPerHour && {
          customPointsPerHour: Number(formData.customPointsPerHour)
        }),
        ...(formData.customPointsPerDay && {
          customPointsPerDay: Number(formData.customPointsPerDay)
        }),
        ...(formData.endDate && { endDate: formData.endDate }),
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
        className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Affecter un plan</h2>
          <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
            <p className="text-red-800 text-sm font-medium">{error}</p>
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Nom du plan <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="planName"
              value={formData.planName}
              onChange={handleChange}
              required
              placeholder="ex: premium, free..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
            />
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm font-semibold text-gray-900 mb-3">
              Limites personnalisées <span className="text-gray-400 font-normal">(optionnel)</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quota/minute
                </label>
                <input
                  type="number"
                  name="customPointsPerMinute"
                  value={formData.customPointsPerMinute}
                  onChange={handleChange}
                  min={1}
                  placeholder="ex: 60"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quota/heure
                </label>
                <input
                  type="number"
                  name="customPointsPerHour"
                  value={formData.customPointsPerHour}
                  onChange={handleChange}
                  min={1}
                  placeholder="ex: 1000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quota/jour
                </label>
                <input
                  type="number"
                  name="customPointsPerDay"
                  value={formData.customPointsPerDay}
                  onChange={handleChange}
                  min={1}
                  placeholder="ex: 10000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date de fin
            </label>
            <input
              type="datetime-local"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
            />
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
              {loading ? 'Affectation...' : 'Affecter le plan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}