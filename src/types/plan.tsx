export type Plan = {
  id: number
  name: string
  displayName: string
  pointsPerMinute: number
  pointsPerHour: number
  pointsPerDay?: number
  description?: string
  active: boolean
  createdAt?: string
  updatedAt?: string
}

export type PaginatedPlans = {
  items: Plan[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export type CreatePlanRequest = {
  name: string
  displayName: string
  pointsPerMinute: number
  pointsPerHour: number
  pointsPerDay?: number
  description?: string
}

export type UpdatePlanRequest = Partial<CreatePlanRequest>

export type ListPlansResponse = {
  status: {
    code: number
    message: string
    description?: string
  }
  data: PaginatedPlans
}

export type GetPlanResponse = {
  status: {
    code: number
    message: string
    description?: string
  }
  data: Plan
}