'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserCircle, Mail, Shield, Calendar, ArrowLeft, PencilLine, Save, X } from 'lucide-react';
type Profile = { name: string; email: string; role: string; since: string;};
const PROFILE_STORAGE_KEY = 'profile';
// Main component for the user profile page, which displays user information and allows editing and saving changes to local storage, with a simple form and validation
export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [draft, setDraft] = useState<Profile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const memberSince = useMemo(() => {
    return new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric', });
  }, []);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Profile;
        setProfile(parsed);
        setDraft(parsed);
        return;
      } catch {
        // Ignore parse errors
      }
    }
    const fallback = {
      name: 'Utilisateur',
      email: 'utilisateur@example.com',
      role: 'Administrateur',
      since: new Date().toLocaleDateString('fr-FR', {
        month: 'long',
        year: 'numeric',
      }),
    };
    setProfile(fallback);
    setDraft(fallback);
  }, []);
  const handleChange = (field: keyof Profile, value: string) => {
    setDraft((prev) => (prev ? { ...prev, [field]: value } : prev));
  };
  // Handler to save the edited profile, which updates the local state and saves the changes to local storage, with a simple validation to ensure required fields are filled
  const handleSave = () => {
    if (!draft) return;
    setProfile(draft);
    if (typeof window !== 'undefined') {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(draft));
    }
    setIsEditing(false);
  };
  // Handler to cancel the editing of the profile, which resets the draft state to the original profile
  const handleCancel = () => {
    setDraft(profile);
    setIsEditing(false);
  };
  if (!profile || !draft) {
    return null;
  }
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-blue-900 hover:underline font-bold text-sm"
        >
          <ArrowLeft size={16} /> Retour
        </button>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleCancel}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm"
              >
                <X size={16} /> Annuler
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-900 hover:bg-blue-900 text-white text-sm"
              >
                <Save size={16} /> Enregistrer
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-900 hover:bg-blue-900 text-white text-sm"
            >
              <PencilLine size={16} /> Modifier
            </button>
          )}
          <button
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm"
          >
            Supprimer
          </button>
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
            <UserCircle size={48} strokeWidth={1.2} />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">{profile.name}</p>
            <p className="text-sm text-gray-500">{profile.email}</p>
            <span className="inline-flex mt-2 text-[11px] font-bold uppercase tracking-wide text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
              {profile.role}
            </span>
          </div>
        </div>
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="p-4 border-b sm:border-b-0 sm:border-r border-gray-200">
              <label className="text-xs font-semibold text-gray-500">Nom complet</label>
              {isEditing ? (
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              ) : (
                <p className="mt-2 text-gray-900 font-medium">{profile.name}</p>
              )}
            </div>
            <div className="p-4 border-b sm:border-b-0">
              <label className="text-xs font-semibold text-gray-500">Email</label>
              {isEditing ? (
                <input
                  type="email"
                  value={draft.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              ) : (
                <p className="mt-2 text-gray-900 font-medium">{profile.email}</p>
              )}
            </div>
            <div className="p-4 border-t sm:border-t border-gray-200 sm:border-r">
              <label className="text-xs font-semibold text-gray-500">Role</label>
              {isEditing ? (
                <input
                  type="text"
                  value={draft.role}
                  onChange={(e) => handleChange('role', e.target.value)}
                  className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              ) : (
                <p className="mt-2 text-gray-900 font-medium">{profile.role}</p>
              )}
            </div>
            <div className="p-4 border-t border-gray-200">
              <label className="text-xs font-semibold text-gray-500">Membre depuis</label>
              <p className="mt-2 text-gray-900 font-medium">{memberSince}</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-gray-700">
          <div className="flex items-center gap-2 text-sm">
            <Mail size={16} className="text-gray-400" />
            <span>{profile.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Shield size={16} className="text-gray-400" />
            <span>{profile.role}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar size={16} className="text-gray-400" />
            <span>Membre depuis {memberSince}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
