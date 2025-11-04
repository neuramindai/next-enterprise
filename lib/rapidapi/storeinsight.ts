/**
 * StoreInsight (RapidAPI) Integration
 * Provides AI-powered analytics and insights for BigCommerce store data
 */

import { env } from "@/env.mjs"

const RAPIDAPI_HOST = env.RAPIDAPI_HOST
const RAPIDAPI_KEY = env.RAPIDAPI_KEY

interface RapidAPIOptions extends RequestInit {
  params?: Record<string, string | number | boolean>
}

/**
 * Base fetch wrapper for RapidAPI calls
 */
async function rapidApiFetch<T>(
  endpoint: string,
  options: RapidAPIOptions = {}
): Promise<T> {
  const { params, ...fetchOptions } = options

  let url = `https://${RAPIDAPI_HOST}${endpoint}`

  if (params) {
    const queryParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      queryParams.set(key, value.toString())
    })
    url += `?${queryParams.toString()}`
  }

  const headers = {
    "X-RapidAPI-Key": RAPIDAPI_KEY,
    "X-RapidAPI-Host": RAPIDAPI_HOST,
    "Content-Type": "application/json",
    ...fetchOptions.headers,
  }

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers,
    })

    if (!response.ok) {
      let errorMessage = response.statusText
      try {
        const errorData: any = await response.json()
        errorMessage = errorData.message || errorMessage
      } catch {
        // Use default error message
      }
      throw new Error(`RapidAPI Error: ${errorMessage}`)
    }

    return (await response.json()) as T
  } catch (error) {
    console.error("RapidAPI request failed:", error)
    throw error
  }
}

/**
 * Customer Insights API
 */
export const customerInsights = {
  /**
   * Analyze customer segments using AI clustering
   */
  async segmentCustomers(customerData: Array<{
    id: number
    totalSpent: number
    orderCount: number
    avgOrderValue: number
    daysSinceLastOrder: number
  }>) {
    return rapidApiFetch("/customer/segment", {
      method: "POST",
      body: JSON.stringify({ customers: customerData }),
    })
  },

  /**
   * Predict customer churn risk
   */
  async predictChurnRisk(customerData: Array<{
    id: number
    daysSinceLastOrder: number
    orderFrequency: number
    lifetimeValue: number
    avgOrderValue: number
  }>) {
    return rapidApiFetch("/customer/churn-prediction", {
      method: "POST",
      body: JSON.stringify({ customers: customerData }),
    })
  },

  /**
   * Calculate customer lifetime value predictions
   */
  async predictLifetimeValue(customerId: number, orderHistory: unknown[]) {
    return rapidApiFetch("/customer/ltv-prediction", {
      method: "POST",
      body: JSON.stringify({ customerId, orders: orderHistory }),
    })
  },
}

/**
 * Product Analytics API
 */
export const productAnalytics = {
  /**
   * Forecast product trends
   */
  async forecastTrends(productData: Array<{
    id: number
    historicalSales: Array<{ date: string; quantity: number; revenue: number }>
  }>) {
    return rapidApiFetch("/product/trend-forecast", {
      method: "POST",
      body: JSON.stringify({ products: productData }),
    })
  },

  /**
   * Identify trending products
   */
  async identifyTrending(timeframe: "7d" | "30d" | "90d" = "30d") {
    return rapidApiFetch("/product/trending", {
      params: { timeframe },
    })
  },

  /**
   * Product recommendation engine
   */
  async getRecommendations(
    customerId: number,
    context: { recentViews?: number[]; cartItems?: number[] }
  ) {
    return rapidApiFetch("/product/recommendations", {
      method: "POST",
      body: JSON.stringify({ customerId, context }),
    })
  },
}

/**
 * Anomaly Detection API
 */
export const anomalyDetection = {
  /**
   * Detect anomalies in revenue patterns
   */
  async detectRevenueAnomalies(revenueData: Array<{
    date: string
    revenue: number
  }>) {
    return rapidApiFetch("/anomaly/revenue", {
      method: "POST",
      body: JSON.stringify({ data: revenueData }),
    })
  },

  /**
   * Detect anomalies in order patterns
   */
  async detectOrderAnomalies(orderData: Array<{
    date: string
    count: number
  }>) {
    return rapidApiFetch("/anomaly/orders", {
      method: "POST",
      body: JSON.stringify({ data: orderData }),
    })
  },

  /**
   * Detect anomalies in traffic patterns
   */
  async detectTrafficAnomalies(trafficData: Array<{
    date: string
    visitors: number
    pageviews: number
  }>) {
    return rapidApiFetch("/anomaly/traffic", {
      method: "POST",
      body: JSON.stringify({ data: trafficData }),
    })
  },
}

/**
 * Conversion Optimization API
 */
export const conversionOptimization = {
  /**
   * Analyze conversion funnel
   */
  async analyzeFunnel(funnelData: {
    visitors: number
    productViews: number
    addToCarts: number
    checkouts: number
    orders: number
  }) {
    return rapidApiFetch("/conversion/funnel-analysis", {
      method: "POST",
      body: JSON.stringify(funnelData),
    })
  },

  /**
   * Identify friction points in checkout
   */
  async identifyFriction(checkoutEvents: Array<{
    sessionId: string
    events: Array<{ step: string; timestamp: number; completed: boolean }>
  }>) {
    return rapidApiFetch("/conversion/friction-detection", {
      method: "POST",
      body: JSON.stringify({ sessions: checkoutEvents }),
    })
  },

  /**
   * Get cart abandonment recovery recommendations
   */
  async getRecoveryRecommendations(abandonedCarts: Array<{
    cartId: string
    value: number
    items: number
    hoursSinceAbandonment: number
  }>) {
    return rapidApiFetch("/conversion/cart-recovery", {
      method: "POST",
      body: JSON.stringify({ carts: abandonedCarts }),
    })
  },
}

/**
 * Actionable Insights API
 */
export const actionableInsights = {
  /**
   * Get general business recommendations
   */
  async getRecommendations(storeMetrics: {
    revenue: number
    orders: number
    customers: number
    conversionRate: number
    avgOrderValue: number
  }) {
    return rapidApiFetch("/insights/recommendations", {
      method: "POST",
      body: JSON.stringify(storeMetrics),
    })
  },

  /**
   * Get inventory optimization suggestions
   */
  async getInventoryOptimization(inventoryData: Array<{
    productId: number
    currentStock: number
    salesVelocity: number
    daysOfSupply: number
  }>) {
    return rapidApiFetch("/insights/inventory-optimization", {
      method: "POST",
      body: JSON.stringify({ inventory: inventoryData }),
    })
  },

  /**
   * Get pricing optimization suggestions
   */
  async getPricingOptimization(productData: Array<{
    productId: number
    currentPrice: number
    cost: number
    salesVolume: number
    competitorPrices: number[]
  }>) {
    return rapidApiFetch("/insights/pricing-optimization", {
      method: "POST",
      body: JSON.stringify({ products: productData }),
    })
  },
}

// Export all as a single client object
export const storeInsightClient = {
  customerInsights,
  productAnalytics,
  anomalyDetection,
  conversionOptimization,
  actionableInsights,
}
