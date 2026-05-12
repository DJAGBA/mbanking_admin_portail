'use client';

import { useState } from 'react';
import { Bank, CreateBankRequest, UpdateBankRequest } from '@/src/types/bank';
import { X, Plus, Trash2 } from 'lucide-react';

type BankFormProps = {
  bank?: Bank | null;
  onSubmit: (data: CreateBankRequest | UpdateBankRequest) => Promise<void>;
  onCancel: () => void;
};

export function BankForm({ bank, onSubmit, onCancel }: BankFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    bankName: bank?.bankName || '',
    bankAlias: bank?.bankAlias || '',
    bankUsername: bank?.bankUsername || '',
    bankPassword: '',
    minValue: bank?.minValue || '',
    maxValue: bank?.maxValue || '',
    accountFormat: bank?.accountFormat || '',
    bankCategory: bank?.bankCategory?.toString() || '',
    bankSpecification: bank?.bankSpecification || '',
    version: bank?.version || 'v1',
    redirectIp: bank?.redirectIp || '',
    bankTokenUrl: bank?.bankTokenUrl || '',
    bankAccountLinkRequestUrl: bank?.bankAccountLinkRequestUrl || '',
    bankAccountLinkValidateUrl: bank?.bankAccountLinkValidateUrl || '',
    bankAccountListUrl: bank?.bankAccountListUrl || '',
    bankBalanceEnquiryUrl: bank?.bankBalanceEnquiryUrl || '',
    bankCheckStatusUrl: bank?.bankCheckStatusUrl || '',
    bankFailedNotifUrl: bank?.bankFailedNotifUrl || '',
    bankToWalletTransferUrl: bank?.bankToWalletTransferUrl || '',
    walletToBankTransferUrl: bank?.walletToBankTransferUrl || '',
    bankToBankTransferUrl: bank?.bankToBankTransferUrl || '',
    bankMiniStatementUrl: bank?.bankMiniStatementUrl || '',
    bankFeesUrl: bank?.bankFeesUrl || '',
    miniStatementTreshold: bank?.miniStatementTreshold?.toString() || '',
    otpValidity: bank?.otpValidity?.toString() || '',
  });

  const [services, setServices] = useState(
    bank?.services?.map(s => ({
      label: s.label,
      optionDigit: s.optionDigit.toString(),
      position: s.position.toString(),
      menuLevelId: s.menuLevelId.toString(),
      operationType: s.operationType || '',
    })) || []
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addService = () => {
    setServices(prev => [...prev, {
      label: '',
      optionDigit: '',
      position: '',
      menuLevelId: '2',
      operationType: '',
    }]);
  };

  const removeService = (index: number) => {
    setServices(prev => prev.filter((_, i) => i !== index));
  };

  const handleServiceChange = (index: number, field: string, value: string) => {
    setServices(prev => prev.map((s, i) =>
      i === index ? { ...s, [field]: value } : s
    ));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data: CreateBankRequest | UpdateBankRequest = {
        bankName: formData.bankName,
        bankAlias: formData.bankAlias,
        bankUsername: formData.bankUsername,
        ...(formData.bankPassword && { bankPassword: formData.bankPassword }),
        minValue: formData.minValue,
        maxValue: formData.maxValue,
        ...(formData.accountFormat && { accountFormat: formData.accountFormat }),
        bankCategory: Number(formData.bankCategory),
        ...(formData.bankSpecification && { bankSpecification: formData.bankSpecification }),
        ...(formData.version && { version: formData.version }),
        ...(formData.redirectIp && { redirectIp: formData.redirectIp }),
        ...(formData.bankTokenUrl && { bankTokenUrl: formData.bankTokenUrl }),
        ...(formData.bankAccountLinkRequestUrl && { bankAccountLinkRequestUrl: formData.bankAccountLinkRequestUrl }),
        ...(formData.bankAccountLinkValidateUrl && { bankAccountLinkValidateUrl: formData.bankAccountLinkValidateUrl }),
        ...(formData.bankAccountListUrl && { bankAccountListUrl: formData.bankAccountListUrl }),
        ...(formData.bankBalanceEnquiryUrl && { bankBalanceEnquiryUrl: formData.bankBalanceEnquiryUrl }),
        ...(formData.bankCheckStatusUrl && { bankCheckStatusUrl: formData.bankCheckStatusUrl }),
        ...(formData.bankFailedNotifUrl && { bankFailedNotifUrl: formData.bankFailedNotifUrl }),
        ...(formData.bankToWalletTransferUrl && { bankToWalletTransferUrl: formData.bankToWalletTransferUrl }),
        ...(formData.walletToBankTransferUrl && { walletToBankTransferUrl: formData.walletToBankTransferUrl }),
        ...(formData.bankToBankTransferUrl && { bankToBankTransferUrl: formData.bankToBankTransferUrl }),
        ...(formData.bankMiniStatementUrl && { bankMiniStatementUrl: formData.bankMiniStatementUrl }),
        ...(formData.bankFeesUrl && { bankFeesUrl: formData.bankFeesUrl }),
        ...(formData.miniStatementTreshold && { miniStatementTreshold: Number(formData.miniStatementTreshold) }),
        ...(formData.otpValidity && { otpValidity: Number(formData.otpValidity) }),
        ...(!bank && services.length > 0 && {
          services: services.map(s => ({
            label: s.label,
            optionDigit: Number(s.optionDigit),
            position: Number(s.position),
            menuLevelId: Number(s.menuLevelId),
            ...(s.operationType && { operationType: s.operationType }),
          }))
        }),
      };

      await onSubmit(data);
    } catch (err: unknown) {
      const error = err as Error;
      setError(error?.message || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const urlPlaceholders: Record<string, string> = {
    bankTokenUrl: 'https://connector.example.tg/api/mbanking/auth',
    bankAccountLinkRequestUrl: 'https://connector.example.tg/api/subscription/account-link-request',
    bankAccountLinkValidateUrl: 'https://connector.example.tg/api/subscription/account-link-validate',
    bankAccountListUrl: 'https://connector.example.tg/api/subscription/account-list',
    bankBalanceEnquiryUrl: 'https://connector.example.tg/api/mbanking/balance-enquiry',
    bankCheckStatusUrl: 'https://connector.example.tg/api/mbanking/check-status',
    bankFailedNotifUrl: 'https://connector.example.tg/api/mbanking/transfer/send-b2w-failed-notif',
    bankToWalletTransferUrl: 'https://connector.example.tg/api/mbanking/transfer/b2w-transfer',
    walletToBankTransferUrl: 'https://connector.example.tg/api/mbanking/transfer/w2b-transfer',
    bankToBankTransferUrl: 'https://connector.example.tg/api/mbanking/transfer/b2b-transfer',
    bankMiniStatementUrl: 'https://connector.example.tg/api/mbanking/transfer/mini-statement',
    bankFeesUrl: 'https://connector.example.tg/api/mbanking/transfer/get-bank-fees',
  };

  return (
    <div
    className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    onKeyDown={e => { if (e.key === 'Escape') onCancel(); }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onCancel} />
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl mx-4 p-6 max-h-[90vh] overflow-y-auto scrollbar-rounded [&_input]:rounded-2xl [&_textarea]:rounded-2xl [&_button]:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {bank ? 'Modifier la banque' : 'Créer une banque'}
          </h2>
          <button onClick={onCancel} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-3 mb-4">
            <p className="text-red-800 text-sm font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} autoComplete="off" className="space-y-6">

          {/* INFOS PRINCIPALES */}
          <div>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Informations principales</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Nom de la banque <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="bankName"
                  value={formData.bankName}
                  onChange={handleChange}
                  required
                  placeholder="ex: New Bank"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Alias <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="bankAlias"
                  value={formData.bankAlias}
                  onChange={handleChange}
                  required
                  placeholder="ex: 22821548"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Identifiant connecteur <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="bankUsername"
                  value={formData.bankUsername}
                  onChange={handleChange}
                  required
                  placeholder="ex: mbanking_service"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Mot de passe {!bank && <span className="text-red-600">*</span>}
                </label>
                <input
                  type="password"
                  name="bankPassword"
                  value={formData.bankPassword}
                  onChange={handleChange}
                  required={!bank}
                  placeholder={bank ? 'Laisser vide pour ne pas changer' : '••••••••'}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Longueur min compte <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="minValue"
                  value={formData.minValue}
                  onChange={handleChange}
                  required
                  placeholder="ex: 5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Longueur max compte <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="maxValue"
                  value={formData.maxValue}
                  onChange={handleChange}
                  required
                  placeholder="ex: 30"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Catégorie <span className="text-red-600">*</span>
                </label>
                <input
                  type="number"
                  name="bankCategory"
                  value={formData.bankCategory}
                  onChange={handleChange}
                  required
                  min={1}
                  placeholder="ex: 1"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Version</label>
                <input
                  type="text"
                  name="version"
                  value={formData.version}
                  onChange={handleChange}
                  placeholder="ex: v2"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Format compte</label>
                <input
                  type="text"
                  name="accountFormat"
                  value={formData.accountFormat}
                  onChange={handleChange}
                  placeholder="ex: length:5:30"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Spécification</label>
                <input
                  type="text"
                  name="bankSpecification"
                  value={formData.bankSpecification}
                  onChange={handleChange}
                  placeholder="ex: NEW"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">IP de redirection</label>
                <input
                  type="text"
                  name="redirectIp"
                  value={formData.redirectIp}
                  onChange={handleChange}
                  placeholder="ex: 192.168.10.10"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
            </div>
          </div>

          {/* URLs */}
          <div>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">URLs des services</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'bankTokenUrl', label: 'URL Token' },
                { name: 'bankAccountLinkRequestUrl', label: 'URL Account Link Request' },
                { name: 'bankAccountLinkValidateUrl', label: 'URL Account Link Validate' },
                { name: 'bankAccountListUrl', label: 'URL Account List' },
                { name: 'bankBalanceEnquiryUrl', label: 'URL Solde' },
                { name: 'bankCheckStatusUrl', label: 'URL Check Status' },
                { name: 'bankFailedNotifUrl', label: 'URL Failed Notif' },
                { name: 'bankToWalletTransferUrl', label: 'URL Banque → Wallet' },
                { name: 'walletToBankTransferUrl', label: 'URL Wallet → Banque' },
                { name: 'bankToBankTransferUrl', label: 'URL Banque → Banque' },
                { name: 'bankMiniStatementUrl', label: 'URL Mini-relevé' },
                { name: 'bankFeesUrl', label: 'URL Frais' },
              ].map(({ name, label }) => (
                <div key={name}>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">{label}</label>
                  <input
                    type="url"
                    name={name}
                    value={formData[name as keyof typeof formData]}
                    onChange={handleChange}
                    placeholder={urlPlaceholders[name] || 'https://...'}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Seuil mini-relevé</label>
                <input
                  type="number"
                  name="miniStatementTreshold"
                  value={formData.miniStatementTreshold}
                  onChange={handleChange}
                  placeholder="ex: 3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Validité OTP (secondes)</label>
                <input
                  type="number"
                  name="otpValidity"
                  value={formData.otpValidity}
                  onChange={handleChange}
                  placeholder="ex: 30"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                />
              </div>
            </div>
          </div>

          {/* SERVICES — seulement à la création */}
          {!bank && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Services USSD</h3>
                <button
                  type="button"
                  onClick={addService}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-900 hover:bg-blue-950 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Ajouter
                </button>
              </div>

              {services.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-4 border border-dashed border-gray-200 rounded-2xl">
                  Aucun service ajouté
                </p>
              ) : (
                <div className="space-y-4">
                  {services.map((service, index) => (
                    <div key={index} className="border border-gray-200 rounded-2xl p-4 relative">
                      <button
                        type="button"
                        onClick={() => removeService(index)}
                        className="absolute top-3 right-3 p-1 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Libellé <span className="text-red-600">*</span>
                          </label>
                          <input
                            type="text"
                            value={service.label}
                            onChange={(e) => handleServiceChange(index, 'label', e.target.value)}
                            required
                            placeholder="ex: Bank to Wallet"
                            className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">Type opération</label>
                          <input
                            type="text"
                            value={service.operationType}
                            onChange={(e) => handleServiceChange(index, 'operationType', e.target.value)}
                            placeholder="ex: b2w"
                            className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Chiffre USSD <span className="text-red-600">*</span>
                          </label>
                          <input
                            type="number"
                            value={service.optionDigit}
                            onChange={(e) => handleServiceChange(index, 'optionDigit', e.target.value)}
                            required
                            min={1}
                            placeholder="ex: 1"
                            className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Position <span className="text-red-600">*</span>
                          </label>
                          <input
                            type="number"
                            value={service.position}
                            onChange={(e) => handleServiceChange(index, 'position', e.target.value)}
                            required
                            min={1}
                            placeholder="ex: 1"
                            className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* FOOTER */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2.5 text-white font-medium rounded-lg bg-blue-900 hover:bg-blue-950 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Enregistrement...' : bank ? 'Modifier' : 'Créer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}