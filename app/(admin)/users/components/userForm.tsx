'use client';

import { useState, SyntheticEvent, useEffect } from 'react';
import { UserData, CreateUserRequest } from '@/src/types/user';
import { X, AlertCircle, Loader2 } from 'lucide-react';

// Types
interface UserFormProps {
  readonly user?: UserData | null;
  readonly onSubmit: (data: CreateUserRequest) => Promise<void>;
  readonly onCancel: () => void;
}

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

// Composant Input réutilisable
const InputField = ({ label, error, required, id, className, ...props }: InputFieldProps) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id || props.name} className="text-sm font-semibold text-gray-700">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      id={id || props.name}
      required={required}
      {...props}
      className={`w-full px-4 py-2 border rounded-lg transition-all focus:ring-2 focus:outline-none ${
        error 
          ? 'border-red-500 focus:ring-red-200' 
          : 'border-gray-300 focus:ring-blue-100 focus:border-blue-600'
      } ${props.disabled ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : 'bg-white text-gray-900'} ${className || ''}`}
    />
    {error && (
      <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
        <AlertCircle size={12}/> {error}
      </p>
    )}
  </div>
);

export function UserForm({ user, onSubmit, onCancel }: UserFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  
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

  // Gestion touche Échap
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { 
      if (e.key === 'Escape' && !loading) onCancel(); 
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onCancel, loading]);

  // Gestion changements formulaire
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    
    // Effacer l'erreur du champ modifié
    if (fieldErrors[name]) {
      setFieldErrors(({ [name]: _, ...rest }) => rest);
    }
  };

  // Soumission
  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await onSubmit(formData);
    } catch (err: unknown) {
      const error = err as Error;
      const msg = error?.message || 'Erreur lors de la sauvegarde';
      
      if (msg.startsWith('{') || msg.startsWith('[')) {
        try {
          const parsed = JSON.parse(msg);
          if (parsed && typeof parsed === 'object') {
            setFieldErrors(parsed);
            return;
          }
        } catch {
          // Parsing failed, continue to show raw error
        }
      }
      
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay identique à UserDetailModal, bien positionné */}
      <div
        style={{ zIndex: 51 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => !loading && onCancel()}
        aria-hidden="true"
      />
      {/* Modal */}
      <div className="relative z-60 bg-white rounded-xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[95vh]">
        <form onSubmit={handleSubmit} className="flex flex-col max-h-[95vh]">
          {/* Header */}
          <div className="p-6 border-b flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              {user ? "Modifier l'utilisateur" : 'Nouvel utilisateur'}
            </h2>
            <button 
              type="button"
              onClick={onCancel} 
              className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
            >
              <X size={20}/>
            </button>
          </div>

          {/* Corps scrollable */}
          <div className="overflow-y-auto p-6 space-y-8">
            {/* Alerte erreur générale */}
            {error && (
              <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm flex gap-3 rounded-r-lg">
                <AlertCircle size={18} className="shrink-0"/> 
                <span>{error}</span>
              </div>
            )}

            {/* Section Identité */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField 
                label="Nom d'utilisateur" 
                name="Nom d'utilisateur " 
                required
                maxLength={50}
                value={formData.username} 
                onChange={handleChange} 
                disabled={!!user}
                error={fieldErrors.username} 
                placeholder="johndoe"
                autoComplete="username"
              />
              <InputField 
                label="Email" 
                name="email" 
                type="email" 
                required
                maxLength={100}
                value={formData.email} 
                onChange={handleChange}
                error={fieldErrors.email} 
                placeholder="john@example.com"
                autoComplete="email"
              />
            </div>

            {/* Section Détails */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField 
                label="Nom complet" 
                name="name"
                  required
                maxLength={100}
                value={formData.name} 
                onChange={handleChange}
                placeholder="John Doe"
              />
              <InputField 
                label="Version" 
                name="version"
                  required
                maxLength={10}
                value={formData.version} 
                onChange={handleChange}
                placeholder="v1.0"
              />
              <InputField 
                label="Opération" 
                name="operation"
                  required
                maxLength={50}
                value={formData.operation} 
                onChange={handleChange}
                placeholder="payment"
              />
              <InputField 
                label="Callback URL" 
                name="callbackUrl" 
                type="url"
                  required
                maxLength={255}
                value={formData.callbackUrl} 
                onChange={handleChange}
                placeholder="https://example.com/callback"
              />
            </div>

            {/* Section MoMo */}
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
              <h3 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">
                Informations MoMo Corporate
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField 
                  label="Compte Corporate" 
                  name="corporateMomoAccount"
                  maxLength={50}
                  value={formData.corporateMomoAccount} 
                  onChange={handleChange}
                  placeholder="ACC-12345"
                />
                <InputField 
                  label="Code Corporate" 
                  name="corporateMomoCode"
                  maxLength={50}
                  value={formData.corporateMomoCode} 
                  onChange={handleChange}
                  placeholder="CORP-001"
                />
                <InputField 
                  label="Alias MoMo" 
                  name="momoAlias"
                  maxLength={50}
                  value={formData.momoAlias} 
                  onChange={handleChange}
                  placeholder="John Mobile"
                />
                <InputField 
                  label="Code MoMo" 
                  name="momoCode"
                  maxLength={50}
                  value={formData.momoCode} 
                  onChange={handleChange}
                  placeholder="MOMO-001"
                />
              </div>
            </div>

            {/* Statut */}
            <label className="flex items-center gap-3 p-4 bg-[#e6eaf3] rounded-xl cursor-pointer border border-[#1e3a8a] hover:bg-[#d3d8e3] transition-colors w-fit">
              <input 
                type="checkbox" 
                name="active" 
                checked={formData.active} 
                onChange={handleChange}
                className="w-5 h-5 rounded border-gray-300 text-[#1e3a8a] focus:ring-[#1e3a8a]"
              />
              <span className="text-sm font-semibold text-[#1e3a8a]">Utilisateur Actif</span>
            </label>
          </div>

          {/* Footer */}
          <div className="p-6 border-t bg-gray-50 flex gap-3 rounded-b-xl">
            <button 
              type="button" 
              onClick={onCancel}
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-red-600 border border-red-700 rounded-lg font-semibold hover:bg-red-700 transition-all shadow-sm disabled:opacity-50 text-white"
            >
              Annuler
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-[#1e3a8a] hover:bg-[#162a63] text-white rounded-lg font-semibold transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {user ? 'Mettre à jour' : "Créer l'utilisateur"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}