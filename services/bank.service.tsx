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
    bankName: 'New Bank',
    bankAlias: '22821548',
    bankUsername: 'mbanking_service',
    accountFormat: 'length:5:30',
    bankCategory: 1,
    bankSpecification: 'NEW',
    version: 'v2',
    redirectIp: null,
    bankTokenUrl: 'https://connector.example.tg/api/mbanking/auth',
    bankAccountLinkRequestUrl: 'https://connector.example.tg/api/subscription/account-link-request',
    bankAccountLinkValidateUrl: 'https://connector.example.tg/api/subscription/account-link-validate',
    bankAccountListUrl: 'https://connector.example.tg/api/subscription/account-list',
    bankBalanceEnquiryUrl: 'https://connector.example.tg/api/mbanking/balance-enquiry',
    bankCheckStatusUrl: '',
    bankFailedNotifUrl: 'https://connector.example.tg/api/mbanking/transfer/send-b2w-failed-notif',
    bankMiniStatementUrl: 'https://connector.example.tg/api/mbanking/transfer/mini-statement',
    bankToBankTransferUrl: 'https://connector.example.tg/api/mbanking/transfer/b2b-transfer',
    bankToWalletTransferUrl: 'https://connector.example.tg/api/mbanking/transfer/b2w-transfer',
    walletToBankTransferUrl: 'https://connector.example.tg/api/mbanking/transfer/w2b-transfer',
    bankFeesUrl: 'https://connector.example.tg/api/mbanking/transfer/get-bank-fees',
    miniStatementTreshold: 3,
    otpValidity: 30,
    services: [
      {
        id: 1,
        label: 'Bank to Wallet',
        code: '011',
        optionDigit: 1,
        position: 1,
        menuLevelId: 2,
        menuHeader: 'New Bank',
        parentId: 10,
        parentLabel: 'New Bank',
        bankAlias: '22821548',
      },
      {
        id: 2,
        label: 'Wallet To Bank',
        code: '012',
        optionDigit: 2,
        position: 2,
        menuLevelId: 2,
        menuHeader: 'New Bank',
        parentId: 10,
        parentLabel: 'New Bank',
        bankAlias: '22821548',
      },
      {
        id: 3,
        label: 'Balance',
        code: '013',
        optionDigit: 3,
        position: 3,
        menuLevelId: 2,
        menuHeader: 'New Bank',
        parentId: 10,
        parentLabel: 'New Bank',
        bankAlias: '22821548',
      },
      {
        id: 4,
        label: 'Mini Statement',
        code: '014',
        optionDigit: 4,
        position: 4,
        menuLevelId: 2,
        menuHeader: 'New Bank',
        parentId: 10,
        parentLabel: 'New Bank',
        bankAlias: '22821548',
      },
      {
        id: 5,
        label: 'Bank To Bank',
        code: '015',
        optionDigit: 5,
        position: 5,
        menuLevelId: 2,
        menuHeader: 'New Bank',
        parentId: 10,
        parentLabel: 'New Bank',
        bankAlias: '22821548',
      },
    ],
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