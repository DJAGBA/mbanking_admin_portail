'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getBankById, updateBank, addService, deleteService } from '@/services/bank.service';
import { Bank, UpdateBankRequest, CreateServiceRequest } from '@/src/types/bank';
import { BankForm } from '../components/bankForm';
import { ServiceForm } from '../components/serviceForm';
import { ConfirmDialog } from '@/components/ui/confirmDialog';
import { ArrowLeft, AlertCircle, X, Plus, Trash2, Pencil } from 'lucide-react';
import { toast } from 'sonner';

export default function BankDetailPage() {
  const params = useParams();
  const router = useRouter();
  const bankId = params.id as string;

  const [bank, setBank] = useState<Bank | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showEditForm, setShowEditForm] = useState(false);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogConfig, setDialogConfig] = useState<{
    title: string;
    message: string;
    description?: string;
    isDangerous?: boolean;
    onConfirm: () => void;
  } | null>(null);

  const fetchBank = async () => {
    try {
      setLoading(true);
      const response = await getBankById(bankId);
      setBank(response);
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (bankId) fetchBank();
  }, [bankId]);

  const handleUpdate = async (data: UpdateBankRequest) => {
    try {
      await updateBank(bankId, data);
      setShowEditForm(false);
      if (process.env.NEXT_PUBLIC_USE_MOCK === 'true') {
        setBank(prev => prev ? { ...prev, ...data } : null);
      } else {
        await fetchBank();
      }
      toast.success('Banque modifiée avec succès !');
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Erreur lors de la modification');
    }
  };

  const handleAddService = async (data: CreateServiceRequest) => {
    try {
      const newService = await addService(bankId, data);
      setShowServiceForm(false);
      if (process.env.NEXT_PUBLIC_USE_MOCK === 'true' && newService) {
        setBank(prev => prev ? {
          ...prev,
          services: [...(prev.services || []), newService]
        } : null);
      } else {
        await fetchBank();
      }
      toast.success('Service ajouté avec succès !');
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || "Erreur lors de l'ajout du service");
    }
  };

  const handleDeleteService = (serviceId: string) => {
    setDialogConfig({
      title: 'Supprimer le service',
      message: 'Êtes-vous sûr de vouloir supprimer ce service ?',
      isDangerous: true,
      onConfirm: async () => {
        try {
          await deleteService(bankId, serviceId);
          if (process.env.NEXT_PUBLIC_USE_MOCK === 'true') {
            setBank(prev => prev ? {
              ...prev,
              services: prev.services?.filter(s => String(s.id) !== serviceId) || []
            } : null);
          } else {
            await fetchBank();
          }
          setDialogOpen(false);
          toast.success('Service supprimé avec succès !');
        } catch (err: unknown) {
          const error = err as Error;
          setError(error?.message || 'Erreur lors de la suppression');
          setDialogOpen(false);
        }
      }
    });
    setDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center">
        <div
          className="w-10 h-10 rounded-full border-4 border-gray-200 animate-spin mb-4"
          style={{ borderTopColor: '#1e3a8a' }}
        />
        <p className="text-gray-600 font-medium">Chargement...</p>
      </div>
    );
  }

  if (!bank) {
    return (
      <div className="space-y-6">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-blue-900 hover:text-blue-900">
          <ArrowLeft className="w-4 h-4" /> Retour
        </button>
        <p className="text-gray-600">Banque introuvable</p>
      </div>
    );
  }

  return (
    <>
      {dialogConfig && (
        <ConfirmDialog
          isOpen={dialogOpen}
          title={dialogConfig.title}
          message={dialogConfig.message}
          description={dialogConfig.description}
          isDangerous={dialogConfig.isDangerous}
          confirmText="Confirmer"
          cancelText="Annuler"
          onConfirm={dialogConfig.onConfirm}
          onCancel={() => setDialogOpen(false)}
        />
      )}

      {showEditForm && (
        <BankForm
          bank={bank}
          onSubmit={async (data) => await handleUpdate(data as UpdateBankRequest)}
          onCancel={() => setShowEditForm(false)}
        />
      )}

      {showServiceForm && (
        <ServiceForm
          onSubmit={handleAddService}
          onCancel={() => setShowServiceForm(false)}
        />
      )}

      <div className="space-y-6">

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-blue-900 hover:text-blue-900 mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> Retour
            </button>
            <h1 className="text-3xl font-bold text-gray-900">{bank.bankName}</h1>
            <p className="font-mono text-gray-600 mt-1">{bank.bankAlias}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              bank.active
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}>
              {bank.active ? 'Actif' : 'Inactif'}
            </span>
            <button
              onClick={() => setShowEditForm(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-900 hover:bg-blue-950 text-white font-medium rounded-lg transition-colors text-sm"
            >
              <Pencil className="w-4 h-4" />
              Modifier
            </button>
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-4">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-800 font-medium">{error}</p>
            </div>
            <button onClick={() => setError('')} className="text-red-600 hover:text-red-800 shrink-0">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* INFOS PRINCIPALES */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Informations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Nom</p>
              <p className="font-medium text-gray-900">{bank.bankName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Alias</p>
              <p className="font-mono font-medium text-gray-900">{bank.bankAlias}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Identifiant connecteur</p>
              <p className="font-medium text-gray-900">{bank.bankUsername}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Version</p>
              <p className="font-medium text-gray-900">{bank.version || '—'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Longueur compte</p>
              <p className="font-medium text-gray-900">
                {bank.accountFormat
                  ? bank.accountFormat
                  : (bank.minValue || bank.maxValue)
                    ? `${bank.minValue || '—'} — ${bank.maxValue || '—'}`
                    : '—'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Catégorie</p>
              <p className="font-medium text-gray-900">{bank.bankCategory}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Validité OTP</p>
              <p className="font-medium text-gray-900">
                {bank.otpValidity ? `${bank.otpValidity} secondes` : '—'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Seuil mini-relevé</p>
              <p className="font-medium text-gray-900">{bank.miniStatementTreshold || '—'}</p>
            </div>
          </div>
        </div>

        {/* URLs */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">URLs des services</h2>
          <div className="space-y-4">
            {[
              { label: 'URL Token', value: bank.bankTokenUrl },
              { label: 'URL Solde', value: bank.bankBalanceEnquiryUrl },
              { label: 'URL Banque → Wallet', value: bank.bankToWalletTransferUrl },
              { label: 'URL Wallet → Banque', value: bank.walletToBankTransferUrl },
              { label: 'URL Banque → Banque', value: bank.bankToBankTransferUrl },
              { label: 'URL Mini-relevé', value: bank.bankMiniStatementUrl },
              { label: 'URL Frais', value: bank.bankFeesUrl },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-start gap-4 py-2 border-b border-gray-100 last:border-0">
                <p className="text-sm text-gray-500 w-40 shrink-0">{label}</p>
                <p className="font-mono text-sm text-gray-900 break-all">{value || '—'}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SERVICES USSD */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">
              Services USSD ({bank.services?.length || 0})
            </h2>
            <button
              onClick={() => setShowServiceForm(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-900 hover:bg-blue-950 text-white font-medium rounded-lg transition-colors text-sm"
            >
              <Plus className="w-4 h-4" />
              Ajouter un service
            </button>
          </div>

          {!bank.services || bank.services.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              Aucun service configuré
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-base text-left bg-white">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Libellé</th>
                    <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Code</th>
                    <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Type</th>
                    <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Chiffre USSD</th>
                    <th scope="col" className="px-6 py-4 font-semibold text-gray-900">Position</th>
                    <th scope="col" className="px-6 py-4 text-right font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bank.services.map((service) => (
                    <tr key={service.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-medium text-gray-900">{service.label}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-gray-600">{service.code || '—'}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-gray-600">
                          {service.operationType || service.menuHeader || service.parentLabel || '—'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-gray-600">{service.optionDigit}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-gray-600">{service.position}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end">
                          <div className="relative group/btn">
                            <button
                              onClick={() => handleDeleteService(String(service.id))}
                              className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/btn:block bg-gray-900 text-white text-[10px] py-1 px-2 rounded shadow-lg whitespace-nowrap pointer-events-none z-50">
                              Supprimer
                            </span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </>
  );
}