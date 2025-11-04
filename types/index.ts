// Common application types

export interface DateRange {
  from: Date
  to: Date
}

export interface ChartDataPoint {
  date: string
  value: number
  label?: string
}

export interface MetricCard {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  trend?: "up" | "down" | "neutral"
  icon?: React.ReactNode
}

export interface FilterOptions {
  dateRange?: DateRange
  channels?: number[]
  categories?: number[]
  customerSegments?: string[]
  paymentMethods?: string[]
  status?: string[]
}

export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    pagination: {
      total: number
      count: number
      per_page: number
      current_page: number
      total_pages: number
    }
  }
}

export interface ApiError {
  status: number
  title: string
  detail?: string
  errors?: Record<string, string[]>
}

export interface LoadingState {
  isLoading: boolean
  error: ApiError | null
}

export type SortDirection = "asc" | "desc"

export interface SortConfig {
  key: string
  direction: SortDirection
}

// Re-export BigCommerce types
export * from "./bigcommerce"
