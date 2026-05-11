import axios from '@/lib/axios';
import type {
  Bank,
  CreateBankRequest,
  UpdateBankRequest,
  CreateServiceRequest,
  ListBanksResponse,
  GetBankResponse,
} from '@/src/types/bank';

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

const MOCK_BANKS: Bank[] = [
  {
    id: 1,
    bankName: 'Ecobank Togo',
    bankAlias: '22890000001',
    bankUsername: 'ecobank_connector',
    bankCategory: 1,
    version: 'v1',
    active: true,
    minValue: '10',
    maxValue: '20',
    bankTokenUrl: 'https://ecobank.tg/api/token',
    bankBalanceEnquiryUrl: 'https://ecobank.tg/api/balance',
    bankToWalletTransferUrl: 'https://ecobank.tg/api/b2w',
    walletToBankTransferUrl: 'https://ecobank.tg/api/w2b',
    miniStatementTreshold: 10,
    otpValidity: 300,
    services: [
      {
        id: 1,
        label: 'Transfert Banque vers Wallet',
        optionDigit: 1,
        position: 1,
        menuLevelId: 2,
        operationType: 'b2w',
        code: 'ECO001',
      },
      {
        id: 2,
        label: 'Consultation Solde',
        optionDigit: 2,
        position: 2,
        menuLevelId: 2,
        operationType: 'balance',
        code: 'ECO002',
      },
    ],
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 2,
    bankName: 'UTB Togo',
    bankAlias: '22890000002',
    bankUsername: 'utb_connector',
    bankCategory: 1,
    version: 'v1',
    active: true,
    minValue: '5',
    maxValue: '15',
    services: [],
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z',
  },
];

// GET /banks
export const getBanks = async (page: number = 1, limit: number = 20) => {
  if (USE_MOCK) {
    const total = MOCK_BANKS.length;
    const startIndex = (page - 1) * limit;
    const items = MOCK_BANKS.slice(startIndex, startIndex + limit);
    return {
      data: {
        items,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        }
      }
    };
  }

  const response = await axios.get<ListBanksResponse>(
    `/banks?page=${page}&limit=${limit}`
  );
  return response.data;
};

// GET /banks/:id
export const getBankById = async (id: string) => {
  if (USE_MOCK) {
    const found = MOCK_BANKS.find(b => b.id === Number(id));
    if (!found) throw new Error('Banque introuvable');
    return found;
  }

  const response = await axios.get<GetBankResponse>(`/banks/${id}`);
  return response.data.data;
};

// POST /banks
export const createBank = async (data: CreateBankRequest) => {
  if (USE_MOCK) {
    if (!data.bankName || !data.bankAlias || !data.bankUsername) {
      throw new Error('Champs obligatoires manquants');
    }
    const exists = MOCK_BANKS.find(b => b.bankAlias === data.bankAlias);
    if (exists) throw new Error('Cet alias existe déjà');

    return {
      id: Date.now(),
      ...data,
      active: true,
      services: data.services?.map((s, i) => ({
        ...s,
        id: i + 1,
        code: `${data.bankAlias}00${i + 1}`,
      })) || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as Bank;
  }

  const response = await axios.post<GetBankResponse>('/banks', data);
  return response.data.data;
};

// PUT /banks/:id
export const updateBank = async (id: string, data: UpdateBankRequest) => {
  if (USE_MOCK) {
    const found = MOCK_BANKS.find(b => b.id === Number(id));
    if (!found) throw new Error('Banque introuvable');
    return { ...found, ...data };
  }

  const response = await axios.put<GetBankResponse>(`/banks/${id}`, data);
  return response.data.data;
};

// DELETE /banks/:id
export const deleteBank = async (id: string) => {
  if (USE_MOCK) {
    const found = MOCK_BANKS.find(b => b.id === Number(id));
    if (!found) throw new Error('Banque introuvable');
    return { success: true };
  }

  const response = await axios.delete(`/banks/${id}`);
  return response.data;
};

// POST /banks/:id/services
export const addService = async (id: string, data: CreateServiceRequest) => {
  if (USE_MOCK) {
    const found = MOCK_BANKS.find(b => b.id === Number(id));
    if (!found) throw new Error('Banque introuvable');
    return {
      id: Date.now(),
      ...data,
      code: `${found.bankAlias}00${(found.services?.length || 0) + 1}`,
    };
  }

  const response = await axios.post<GetBankResponse>(
    `/banks/${id}/services`,
    data
  );
  return response.data.data;
};

// DELETE /banks/:id/services/:serviceId
export const deleteService = async (id: string, serviceId: string) => {
  if (USE_MOCK) {
    const found = MOCK_BANKS.find(b => b.id === Number(id));
    if (!found) throw new Error('Banque introuvable');
    return { success: true };
  }

  const response = await axios.delete(`/banks/${id}/services/${serviceId}`);
  return response.data;
};