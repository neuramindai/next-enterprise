/**
 * BigCommerce API Client
 * Handles all interactions with the BigCommerce REST API
 */

import { env } from "@/env.mjs"
import type {
  Cart,
  Channel,
  Checkout,
  Customer,
  FulfillmentMethod,
  Order,
  PaginatedResponse,
  PaymentMethod,
  Product,
  StoreLog,
  Transaction,
} from "@/types"

const BASE_URL = `https://api.bigcommerce.com/stores/${env.BIGCOMMERCE_STORE_HASH}`

/**
 * Base fetch wrapper with authentication and error handling
 */
async function bcFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`

  const headers = {
    "X-Auth-Token": env.BIGCOMMERCE_ACCESS_TOKEN,
    "Content-Type": "application/json",
    Accept: "application/json",
    ...options.headers,
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      let errorTitle = response.statusText
      try {
        const errorData: any = await response.json()
        errorTitle = errorData.title || errorTitle
      } catch {
        // Use default error title
      }

      throw new Error(`BigCommerce API Error: ${errorTitle}`)
    }

    return (await response.json()) as T
  } catch (error) {
    console.error("BigCommerce API request failed:", error)
    throw error
  }
}

/**
 * Customer API methods
 */
export const customers = {
  /**
   * Get all customers with pagination
   */
  async getAll(params?: {
    page?: number
    limit?: number
  }): Promise<PaginatedResponse<Customer>> {
    const queryParams = new URLSearchParams()
    if (params?.page) queryParams.set("page", params.page.toString())
    if (params?.limit) queryParams.set("limit", params.limit.toString())

    return bcFetch<PaginatedResponse<Customer>>(
      `/v3/customers?${queryParams.toString()}`
    )
  },

  /**
   * Get a single customer by ID
   */
  async getById(id: number): Promise<Customer> {
    const response = await bcFetch<{ data: Customer }>(
      `/v3/customers?id:in=${id}`
    )
    return response.data
  },

  /**
   * Get customer orders
   */
  async getOrders(customerId: number): Promise<Order[]> {
    const response = await bcFetch<PaginatedResponse<Order>>(
      `/v2/orders?customer_id=${customerId}`
    )
    return response.data
  },
}

/**
 * Order API methods
 */
export const orders = {
  /**
   * Get all orders with optional filters
   */
  async getAll(params?: {
    page?: number
    limit?: number
    min_date_created?: string
    max_date_created?: string
    status_id?: number
    customer_id?: number
  }): Promise<PaginatedResponse<Order>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.set(key, value.toString())
        }
      })
    }

    return bcFetch<PaginatedResponse<Order>>(
      `/v2/orders?${queryParams.toString()}`
    )
  },

  /**
   * Get a single order by ID
   */
  async getById(id: number): Promise<Order> {
    return bcFetch<Order>(`/v2/orders/${id}`)
  },

  /**
   * Get order products
   */
  async getProducts(orderId: number) {
    return bcFetch(`/v2/orders/${orderId}/products`)
  },

  /**
   * Get order transactions
   */
  async getTransactions(orderId: number): Promise<Transaction[]> {
    const response = await bcFetch<{ data: Transaction[] }>(
      `/v3/orders/${orderId}/transactions`
    )
    return response.data
  },

  /**
   * Count orders by status
   */
  async countByStatus(): Promise<Record<string, number>> {
    const response = await bcFetch<PaginatedResponse<Order>>(`/v2/orders`)
    // Group by status - this would need server-side aggregation in production
    const statusCounts: Record<string, number> = {}

    response.data.forEach((order) => {
      statusCounts[order.status] = (statusCounts[order.status] || 0) + 1
    })

    return statusCounts
  },
}

/**
 * Product API methods
 */
export const products = {
  /**
   * Get all products with pagination
   */
  async getAll(params?: {
    page?: number
    limit?: number
    include?: string[]
  }): Promise<PaginatedResponse<Product>> {
    const queryParams = new URLSearchParams()
    if (params?.page) queryParams.set("page", params.page.toString())
    if (params?.limit) queryParams.set("limit", params.limit.toString())
    if (params?.include) queryParams.set("include", params.include.join(","))

    return bcFetch<PaginatedResponse<Product>>(
      `/v3/catalog/products?${queryParams.toString()}`
    )
  },

  /**
   * Get a single product by ID
   */
  async getById(id: number): Promise<Product> {
    const response = await bcFetch<{ data: Product }>(
      `/v3/catalog/products/${id}`
    )
    return response.data
  },

  /**
   * Get product metafields (for custom data)
   */
  async getMetafields(productId: number) {
    return bcFetch(`/v3/catalog/products/${productId}/metafields`)
  },
}

/**
 * Cart API methods
 */
export const carts = {
  /**
   * Get all carts
   */
  async getAll(params?: { page?: number; limit?: number }): Promise<Cart[]> {
    const queryParams = new URLSearchParams()
    if (params?.page) queryParams.set("page", params.page.toString())
    if (params?.limit) queryParams.set("limit", params.limit.toString())

    const response = await bcFetch<{ data: Cart[] }>(
      `/v3/carts?${queryParams.toString()}`
    )
    return response.data
  },

  /**
   * Get a single cart by ID
   */
  async getById(id: string): Promise<Cart> {
    const response = await bcFetch<{ data: Cart }>(`/v3/carts/${id}`)
    return response.data
  },
}

/**
 * Checkout API methods
 */
export const checkouts = {
  /**
   * Get checkout by ID
   */
  async getById(id: string): Promise<Checkout> {
    const response = await bcFetch<{ data: Checkout }>(`/v3/checkouts/${id}`)
    return response.data
  },
}

/**
 * Channel API methods
 */
export const channels = {
  /**
   * Get all channels
   */
  async getAll(): Promise<Channel[]> {
    const response = await bcFetch<{ data: Channel[] }>(`/v3/channels`)
    return response.data
  },

  /**
   * Get channel by ID
   */
  async getById(id: number): Promise<Channel> {
    const response = await bcFetch<{ data: Channel }>(`/v3/channels/${id}`)
    return response.data
  },

  /**
   * Get channel listings (products available on a channel)
   */
  async getListings(channelId: number, params?: { page?: number; limit?: number }) {
    const queryParams = new URLSearchParams()
    if (params?.page) queryParams.set("page", params.page.toString())
    if (params?.limit) queryParams.set("limit", params.limit.toString())

    return bcFetch(`/v3/channels/${channelId}/listings?${queryParams.toString()}`)
  },
}

/**
 * Payment Methods API
 */
export const paymentMethods = {
  /**
   * Get all accepted payment methods
   */
  async getAll(): Promise<PaymentMethod[]> {
    const response = await bcFetch<{ data: PaymentMethod[] }>(
      `/v3/payments/methods`
    )
    return response.data
  },
}

/**
 * Fulfillment API methods
 */
export const fulfillment = {
  /**
   * Get fulfillment methods
   */
  async getMethods(): Promise<FulfillmentMethod[]> {
    // Note: This endpoint structure depends on your BigCommerce version
    const response = await bcFetch<{ data: FulfillmentMethod[] }>(
      `/v3/shipping/methods`
    )
    return response.data
  },

  /**
   * Get order shipments
   */
  async getOrderShipments(orderId: number) {
    return bcFetch(`/v2/orders/${orderId}/shipments`)
  },
}

/**
 * Store Logs API
 */
export const storeLogs = {
  /**
   * Get store system logs
   */
  async getAll(params?: {
    type?: string
    page?: number
    limit?: number
  }): Promise<StoreLog[]> {
    const queryParams = new URLSearchParams()
    if (params?.type) queryParams.set("type", params.type)
    if (params?.page) queryParams.set("page", params.page.toString())
    if (params?.limit) queryParams.set("limit", params.limit.toString())

    // Note: Adjust endpoint based on actual BigCommerce API availability
    const response = await bcFetch<{ data: StoreLog[] }>(
      `/v3/store/systemlogs?${queryParams.toString()}`
    )
    return response.data
  },
}

/**
 * Analytics helper methods
 */
export const analytics = {
  /**
   * Get orders within a date range
   */
  async getOrdersByDateRange(startDate: Date, endDate: Date): Promise<Order[]> {
    const response = await orders.getAll({
      min_date_created: startDate.toISOString(),
      max_date_created: endDate.toISOString(),
      limit: 250,
    })
    return response.data
  },

  /**
   * Get revenue by date range
   */
  async getRevenueByDateRange(
    startDate: Date,
    endDate: Date
  ): Promise<number> {
    const ordersList = await this.getOrdersByDateRange(startDate, endDate)
    return ordersList.reduce(
      (sum, order) => sum + parseFloat(order.total_inc_tax),
      0
    )
  },

  /**
   * Get abandoned carts (carts with items but no associated order)
   */
  async getAbandonedCarts(): Promise<Cart[]> {
    const allCarts = await carts.getAll({ limit: 250 })
    // Filter carts that haven't been converted to orders
    // This logic would need enhancement based on your business rules
    return allCarts.filter(
      (cart) => cart.line_items.physical_items.length > 0
    )
  },
}

// Export all as a single client object
export const bigCommerceClient = {
  customers,
  orders,
  products,
  carts,
  checkouts,
  channels,
  paymentMethods,
  fulfillment,
  storeLogs,
  analytics,
}
