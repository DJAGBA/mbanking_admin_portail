'use client';

import { useState } from 'react';
import { Plan, CreatePlanRequest, UpdatePlanRequest } from '@/src/types/plan';
import { X } from 'lucide-react';

type PlanFormProps = Readonly<{
  plan?: Plan | null;
  onSubmit: (data: CreatePlanRequest | UpdatePlanRequest) => Promise<void>;
  onCancel: () => void;
}>;

export function PlanForm({ plan, onSubmit, onCancel }: PlanFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: plan?.name || '',
    displayName: plan?.displayName || '',
    pointsPerMinute: plan?.pointsPerMinute || '',
    pointsPerHour: plan?.pointsPerHour || '',
    pointsPerDay: plan?.pointsPerDay || '',
    description: plan?.description || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = {
        name: formData.name,
        displayName: formData.displayName,
        pointsPerMinute: Number(formData.pointsPerMinute),
        pointsPerHour: Number(formData.pointsPerHour),
        ...(formData.pointsPerDay && { pointsPerDay: Number(formData.pointsPerDay) }),
        ...(formData.description && { description: formData.description }),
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onCancel}
      role="dialog"
      tabIndex={0}
      onKeyDown={e => {
        if (e.key === 'Escape') onCancel();
      }}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="document"
        tabIndex={-1}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {plan ? 'Modifier le plan' : 'Créer un plan'}
          </h2>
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
            <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
              Nom <span className="text-red-600">*</span>
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={!!plan}
              required
              maxLength={50}
              placeholder="ex: standard, premium..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
            <p className="text-xs text-gray-500 mt-1 text-right">
              {formData.name.length}/50
            </p>
          </div>

          <div>
            <label htmlFor="displayName" className="block text-sm font-semibold text-gray-900 mb-2">
              Nom d&apos;affichage <span className="text-red-600">*</span>
            </label>
            <input
              id="displayName"
              type="text"
              name="displayName"
              value={formData.displayName}
              onChange={handleChange}
              required
              maxLength={100}
              placeholder="ex: Plan Standard, Plan Premium..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent bg-white"
            />
            <p className="text-xs text-gray-500 mt-1 text-right">
              {formData.displayName.length}/100
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="pointsPerMinute" className="block text-sm font-semibold text-gray-900 mb-2">
                Quota/minute <span className="text-red-600">*</span>
              </label>
              <input
                id="pointsPerMinute"
                type="number"
                name="pointsPerMinute"
                value={formData.pointsPerMinute}
                onChange={handleChange}
                required
                min={1}
                placeholder="ex: 60"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent bg-white"
              />
            </div>
            <div>
              <label htmlFor="pointsPerHour" className="block text-sm font-semibold text-gray-900 mb-2">
                Quota/heure <span className="text-red-600">*</span>
              </label>
              <input
                id="pointsPerHour"
                type="number"
                name="pointsPerHour"
                value={formData.pointsPerHour}
                onChange={handleChange}
                required
                min={1}
                placeholder="ex: 1000"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent bg-white"
              />
            </div>
            <div>
              <label htmlFor="pointsPerDay" className="block text-sm font-semibold text-gray-900 mb-2">
                Quota/jour
              </label>
              <input
                id="pointsPerDay"
                type="number"
                name="pointsPerDay"
                value={formData.pointsPerDay}
                onChange={handleChange}
                min={1}
                placeholder="ex: 10000"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent bg-white"
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-semibold text-gray-900 mb-2">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              maxLength={255}
              placeholder="Description du plan"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent bg-white resize-none"
            />
            <p className="text-xs text-gray-500 mt-1 text-right">
              {formData.description.length}/255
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
              className="flex-1 px-4 py-2.5 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-blue-900 hover:bg-blue-950"
            >
              {loading
                ? 'Enregistrement...'
                : plan
                  ? 'Modifier'
                  : 'Créer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}