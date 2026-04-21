'use client';

import { useState, SyntheticEvent } from 'react';
import { UserData, CreateUserRequest } from '@/src/types/user';
import { X, AlertCircle } from 'lucide-react';

interface UserFormProps {
  readonly user?: UserData | null;
  readonly onSubmit: (data: CreateUserRequest) => Promise<void>;
  readonly onCancel: () => void;
}

type FieldErrors = Record<string, string>;

export function UserForm({ user, onSubmit, onCancel }: UserFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formData, setFormData] = useState<CreateUserRequest>({
    username: user?.username || '',
    email: user?.email || '',
    name: user?.name || '',
    version: user?.version || '',
    operation: user?.operation || '',
    callbackUrl: user?.callbackUrl || '',
    corporateMomoAccount: user?.corporateMomoAccount || '',
    corporateMomoCode: user?.corporateMomoCode || '',
    momoAlias: user?.momoAlias || '',
    momoCode: user?.momoCode || '',
    active: user?.active ?? true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
    // Effacer l'erreur du champ quand l'utilisateur change la valeur
    if (fieldErrors[name]) {
      setFieldErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setLoading(true);

    try {
      if (!formData.username || !formData.email) {
        setError('Username et Email sont requis');
        setLoading(false);
        return;
      }
      await onSubmit(formData);
    } catch (err: unknown) {
      const error = err as Error;
      const errorMessage = error?.message || 'Erreur lors de la sauvegarde';
      
      // Essayer de parser les erreurs de validation par champ
      try {
        const errorData = JSON.parse(errorMessage);
        if (errorData && typeof errorData === 'object') {
          // Si c'est un objet d'erreurs de champs
          setFieldErrors(errorData);
        } else {
          setError(errorMessage);
        }
      } catch {
        // Si ce n'est pas du JSON, afficher comme erreur générale
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto pointer-events-auto">
        
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {user ? 'Modifier utilisateur' : 'Créer utilisateur'}
          </h2>
          <button
            onClick={onCancel}
            className="p-1 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <div className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="username" className="block text-sm font-semibold text-gray-900 mb-2">
                  Username <span className="text-red-600">*</span> {fieldErrors.username && <span className="text-red-600">✗</span>}
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  disabled={!!user}
                  placeholder="johndoe"
                  maxLength={60}
                  required
                  className={`w-full px-4 py-2 border rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 bg-white ${
                    fieldErrors.username ? 'border-red-500 focus:ring-red-600' : 'border-gray-300 focus:ring-blue-600'
                  }`}
                  style={{ '--tw-ring-color': fieldErrors.username ? '#dc2626' : '#1e3a8a' } as React.CSSProperties}
                />
                {fieldErrors.username && (
                  <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle size={14} /> {fieldErrors.username}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                  Email <span className="text-red-600">*</span> {fieldErrors.email && <span className="text-red-600">✗</span>}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!!user}
                  placeholder="john@example.com"
                  required
                  className={`w-full px-4 py-2 border rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 bg-white ${
                    fieldErrors.email ? 'border-red-500 focus:ring-red-600' : 'border-gray-300 focus:ring-blue-600'
                  }`}
                  style={{ '--tw-ring-color': fieldErrors.email ? '#dc2626' : '#1e3a8a' } as React.CSSProperties}
                />
                {fieldErrors.email && (
                  <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle size={14} /> {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent bg-white"
                  style={{ '--tw-ring-color': '#1e3a8a' } as React.CSSProperties}
                />
              </div>

              <div>
                <label htmlFor="version" className="block text-sm font-semibold text-gray-900 mb-2">
                  Version
                </label>
                <input
                  type="text"
                  id="version"
                  name="version"
                  value={formData.version}
                  onChange={handleChange}
                  placeholder="v1"
                  maxLength={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent bg-white"
                  style={{ '--tw-ring-color': '#1e3a8a' } as React.CSSProperties}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="operation" className="block text-sm font-semibold text-gray-900 mb-2">
                  Opération
                </label>
                <input
                  type="text"
                  id="operation"
                  name="operation"
                  value={formData.operation}
                  onChange={handleChange}
                  placeholder="Opération"
                  maxLength={25}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent bg-white"
                  style={{ '--tw-ring-color': '#1e3a8a' } as React.CSSProperties}
                />
              </div>

              <div>
                <label htmlFor="callbackUrl" className="block text-sm font-semibold text-gray-900 mb-2">
                  URL Callback
                </label>
                <input
                  type="text"
                  id="callbackUrl"
                  name="callbackUrl"
                  value={formData.callbackUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/callback"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent bg-white"
                  style={{ '--tw-ring-color': '#1e3a8a' } as React.CSSProperties}
                />
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Informations MoMo</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="momoCode" className="block text-sm font-medium text-gray-700 mb-2">
                    Code MoMo
                  </label>
                  <input
                    type="text"
                    id="momoCode"
                    name="momoCode"
                    value={formData.momoCode}
                    onChange={handleChange}
                    placeholder="MOMO001"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent bg-white"
                    style={{ '--tw-ring-color': '#1e3a8a' } as React.CSSProperties}
                  />
                </div>

                <div>
                  <label htmlFor="momoAlias" className="block text-sm font-medium text-gray-700 mb-2">
                    Alias MoMo
                  </label>
                  <input
                    type="text"
                    id="momoAlias"
                    name="momoAlias"
                    value={formData.momoAlias}
                    onChange={handleChange}
                    placeholder="John Mobile"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent bg-white"
                    style={{ '--tw-ring-color': '#1e3a8a' } as React.CSSProperties}
                  />
                </div>

                <div>
                  <label htmlFor="corporateMomoAccount" className="block text-sm font-medium text-gray-700 mb-2">
                    Compte Corporate
                  </label>
                  <input
                    type="text"
                    id="corporateMomoAccount"
                    name="corporateMomoAccount"
                    value={formData.corporateMomoAccount}
                    onChange={handleChange}
                    placeholder="ACC123"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent bg-white"
                    style={{ '--tw-ring-color': '#1e3a8a' } as React.CSSProperties}
                  />
                </div>

                <div>
                  <label htmlFor="corporateMomoCode" className="block text-sm font-medium text-gray-700 mb-2">
                    Code Corporate
                  </label>
                  <input
                    type="text"
                    id="corporateMomoCode"
                    name="corporateMomoCode"
                    value={formData.corporateMomoCode}
                    onChange={handleChange}
                    placeholder="CORP001"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent bg-white"
                    style={{ '--tw-ring-color': '#1e3a8a' } as React.CSSProperties}
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="active"
                  checked={formData.active ?? true}
                  onChange={handleChange}
                  className="w-5 h-5 rounded border-gray-300 focus:ring-2"
                  style={{ accentColor: '#1e3a8a', '--tw-ring-color': '#1e3a8a' } as React.CSSProperties}
                />
                <span className="font-medium text-gray-900">Utilisateur actif</span>
              </label>
            </div>
          </div>

          <div className="mt-8 flex gap-3 pt-6 border-t border-gray-200">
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
              {(() => {
                if (loading) return 'Sauvegarde...';
                return user ? 'Mettre à jour' : 'Créer';
              })()}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}