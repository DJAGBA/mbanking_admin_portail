'use client';

import { useRouter } from 'next/navigation';
import { UserCircle, Mail, Shield, Calendar, ArrowLeft } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();

  const user = {
    name: "Véronique D.",
    email: "veronique@exemple.tg",
    role: "Administrateur",
    since: "Mai 2026"
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      {/* Bouton retour */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-700 hover:underline font-bold text-sm"
      >
        <ArrowLeft size={16} /> Retour
      </button>

      {/* Titre */}
      <h1 className="text-2xl font-black text-gray-900">Mon Profil</h1>

      {/* Avatar + Nom */}
      <div className="flex flex-col items-center space-y-2">
        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
          <UserCircle size={64} strokeWidth={1.2} />
        </div>
        <span className="text-lg font-bold text-gray-900">{user.name}</span>
        <span className="text-xs font-black uppercase text-gray-600">
          {user.role}
        </span>
      </div>

      {/* Infos simples */}
      <div className="space-y-4 text-gray-700">
        <div className="flex items-center gap-3">
          <Mail size={18} className="text-gray-400" />
          <span>{user.email}</span>
        </div>
        <div className="flex items-center gap-3">
          <Shield size={18} className="text-gray-400" />
          <span>{user.role}</span>
        </div>
        <div className="flex items-center gap-3">
          <Calendar size={18} className="text-gray-400" />
          <span>Membre depuis {user.since}</span>
        </div>
      </div>
    </div>
  );
}
