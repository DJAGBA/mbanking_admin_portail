export type BankService = {
  id: number
  label: string
  optionDigit: number
  position: number
  menuLevelId: number
  operationType?: string
  code?: string
}

export type Bank = {
  id: number
  bankName: string
  bankAlias: string
  bankUsername: string
  bankCategory: number
  version?: string
  active?: boolean
  minValue?: string
  maxValue?: string
  bankTokenUrl?: string
  bankBalanceEnquiryUrl?: string
  bankToWalletTransferUrl?: string
  walletToBankTransferUrl?: string
  bankToBankTransferUrl?: string
  bankMiniStatementUrl?: string
  bankFeesUrl?: string
  miniStatementTreshold?: number
  otpValidity?: number
  services?: BankService[]
  createdAt?: string
  updatedAt?: string
}

export type CreateBankRequest = {
  bankName: string
  bankAlias: string
  bankUsername: string
  bankPassword: string
  minValue: string
  maxValue: string
  bankCategory: number
  version?: string
  bankTokenUrl?: string
  bankBalanceEnquiryUrl?: string
  bankToWalletTransferUrl?: string
  walletToBankTransferUrl?: string
  bankToBankTransferUrl?: string
  bankMiniStatementUrl?: string
  bankFeesUrl?: string
  miniStatementTreshold?: number
  otpValidity?: number
  services?: CreateServiceRequest[]
}

export type UpdateBankRequest = Partial<Omit<CreateBankRequest, 'bankPassword' | 'services'>>

export type CreateServiceRequest = {
  label: string
  optionDigit: number
  position: number
  menuLevelId: number
  operationType?: string
}

export type ListBanksResponse = {
  status: {
    code: number
    message: string
    description?: string
  }
  data: {
    items: Bank[]
    pagination: {
      page: number
      limit: number
      total: number
      totalPages: number
    }
  }
}

export type GetBankResponse = {
  status: {
    code: number
    message: string
    description?: string
  }
  data: Bank
}