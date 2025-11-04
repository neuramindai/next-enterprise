/**
 * Churn Prediction AI Module
 * Predicts customer churn risk based on behavioral patterns
 */

import type { ChurnRisk } from "@/types"

export interface CustomerChurnData {
  customerId: number
  email: string
  firstName: string
  lastName: string
  daysSinceLastOrder: number
  totalOrders: number
  lifetimeValue: number
  avgOrderValue: number
  avgDaysBetweenOrders: number
  orderFrequencyTrend: number // Positive = increasing, Negative = decreasing
  lastOrderValue: number
}

/**
 * Calculate churn risk score (0-100)
 * Higher score = higher risk of churning
 */
export function calculateChurnScore(data: CustomerChurnData): number {
  let score = 0

  // Factor 1: Recency (40% weight)
  // More days since last order = higher churn risk
  const recencyScore = Math.min(
    (data.daysSinceLastOrder / data.avgDaysBetweenOrders) * 40,
    40
  )
  score += recencyScore

  // Factor 2: Order frequency trend (30% weight)
  // Negative trend (decreasing orders) = higher churn risk
  if (data.orderFrequencyTrend < 0) {
    score += Math.min(Math.abs(data.orderFrequencyTrend) * 30, 30)
  }

  // Factor 3: Last order value vs average (15% weight)
  // Decreasing order value = potential churn signal
  const orderValueRatio = data.lastOrderValue / data.avgOrderValue
  if (orderValueRatio < 0.7) {
    score += 15 * (1 - orderValueRatio)
  }

  // Factor 4: Total order count (15% weight)
  // Fewer orders = higher baseline churn risk
  if (data.totalOrders < 3) {
    score += 15
  } else if (data.totalOrders < 5) {
    score += 10
  } else if (data.totalOrders < 10) {
    score += 5
  }

  return Math.min(Math.round(score), 100)
}

/**
 * Determine churn risk level from score
 */
export function getChurnRiskLevel(
  score: number
): "high" | "medium" | "low" {
  if (score >= 70) return "high"
  if (score >= 40) return "medium"
  return "low"
}

/**
 * Predict when customer is likely to churn
 */
export function predictChurnDate(data: CustomerChurnData): string {
  const avgGap = data.avgDaysBetweenOrders
  const lastOrderDate = new Date()
  lastOrderDate.setDate(lastOrderDate.getDate() - data.daysSinceLastOrder)

  // Estimate churn date as 2x the average gap from last order
  const churnDate = new Date(lastOrderDate)
  churnDate.setDate(churnDate.getDate() + avgGap * 2)

  return churnDate.toISOString()
}

/**
 * Generate recommended actions based on churn risk
 */
export function generateChurnActions(
  data: CustomerChurnData,
  riskLevel: "high" | "medium" | "low"
): string[] {
  const actions: string[] = []

  if (riskLevel === "high") {
    actions.push("🎯 Send personalized win-back email immediately")
    actions.push("💰 Offer exclusive discount (15-20%)")

    if (data.lifetimeValue > 500) {
      actions.push("📞 Reach out via phone for VIP treatment")
      actions.push("🎁 Send surprise gift or loyalty reward")
    }

    actions.push("📊 Survey to understand dissatisfaction")
    actions.push("⚡ Priority customer service assignment")
  } else if (riskLevel === "medium") {
    actions.push("📧 Send re-engagement email campaign")
    actions.push("🏷️ Highlight new products matching their interests")

    if (data.avgOrderValue > 100) {
      actions.push("💳 Offer early access to sales")
    }

    actions.push("🔔 Enable personalized notifications")
    actions.push("📱 Encourage app download with incentive")
  } else {
    actions.push("✅ Monitor engagement patterns")
    actions.push("📬 Include in regular newsletter campaigns")
    actions.push("⭐ Request product reviews to increase engagement")
  }

  // Specific actions based on behavior
  if (data.orderFrequencyTrend < -0.5) {
    actions.push("🔍 Analyze recent competitor activity")
  }

  if (data.daysSinceLastOrder > data.avgDaysBetweenOrders * 1.5) {
    actions.push("⏰ Time-sensitive offer to create urgency")
  }

  return actions
}

/**
 * Predict churn for multiple customers
 */
export function predictCustomerChurn(
  customersData: CustomerChurnData[]
): ChurnRisk[] {
  return customersData.map((data) => {
    const riskScore = calculateChurnScore(data)
    const riskLevel = getChurnRiskLevel(riskScore)
    const predictedChurnDate = predictChurnDate(data)
    const recommendedActions = generateChurnActions(data, riskLevel)

    return {
      customerId: data.customerId,
      email: data.email,
      name: `${data.firstName} ${data.lastName}`,
      riskScore,
      riskLevel,
      daysSinceLastOrder: data.daysSinceLastOrder,
      previousOrderFrequency: data.totalOrders,
      lifetimeValue: data.lifetimeValue,
      predictedChurnDate,
      recommendedActions,
    }
  })
}

/**
 * Identify customers most at risk (for prioritization)
 */
export function identifyHighRiskCustomers(
  churnRisks: ChurnRisk[],
  limit: number = 20
): ChurnRisk[] {
  return churnRisks
    .filter((risk) => risk.riskLevel === "high" || risk.riskLevel === "medium")
    .sort((a, b) => {
      // Prioritize by risk score and lifetime value
      const scoreA = a.riskScore * (a.lifetimeValue / 100)
      const scoreB = b.riskScore * (b.lifetimeValue / 100)
      return scoreB - scoreA
    })
    .slice(0, limit)
}

/**
 * Calculate overall churn metrics for the customer base
 */
export function calculateChurnMetrics(churnRisks: ChurnRisk[]): {
  totalCustomers: number
  highRisk: number
  mediumRisk: number
  lowRisk: number
  avgRiskScore: number
  estimatedChurnRate: number
  valueAtRisk: number
} {
  const total = churnRisks.length

  const highRisk = churnRisks.filter((r) => r.riskLevel === "high").length
  const mediumRisk = churnRisks.filter((r) => r.riskLevel === "medium").length
  const lowRisk = churnRisks.filter((r) => r.riskLevel === "low").length

  const avgRiskScore =
    churnRisks.reduce((sum, r) => sum + r.riskScore, 0) / total

  // Estimate actual churn rate based on high risk percentage
  const estimatedChurnRate = (highRisk / total) * 100

  // Calculate total lifetime value of high and medium risk customers
  const valueAtRisk = churnRisks
    .filter((r) => r.riskLevel === "high" || r.riskLevel === "medium")
    .reduce((sum, r) => sum + r.lifetimeValue, 0)

  return {
    totalCustomers: total,
    highRisk,
    mediumRisk,
    lowRisk,
    avgRiskScore: Math.round(avgRiskScore),
    estimatedChurnRate: Math.round(estimatedChurnRate * 10) / 10,
    valueAtRisk: Math.round(valueAtRisk),
  }
}

/**
 * Cohort analysis for churn prediction
 */
export function analyzeCohortChurn(
  churnRisks: ChurnRisk[],
  cohortField: "daysSinceLastOrder" | "previousOrderFrequency"
): Array<{
  cohort: string
  count: number
  avgRiskScore: number
  churnRate: number
}> {
  // Define cohort buckets
  let buckets: Array<{ label: string; min: number; max: number }>

  if (cohortField === "daysSinceLastOrder") {
    buckets = [
      { label: "0-30 days", min: 0, max: 30 },
      { label: "31-60 days", min: 31, max: 60 },
      { label: "61-90 days", min: 61, max: 90 },
      { label: "91-180 days", min: 91, max: 180 },
      { label: "180+ days", min: 181, max: Infinity },
    ]
  } else {
    buckets = [
      { label: "1-2 orders", min: 1, max: 2 },
      { label: "3-5 orders", min: 3, max: 5 },
      { label: "6-10 orders", min: 6, max: 10 },
      { label: "11-20 orders", min: 11, max: 20 },
      { label: "20+ orders", min: 21, max: Infinity },
    ]
  }

  return buckets.map((bucket) => {
    const cohortCustomers = churnRisks.filter((r) => {
      const value = r[cohortField]
      return value >= bucket.min && value <= bucket.max
    })

    const count = cohortCustomers.length
    const avgRiskScore = count
      ? cohortCustomers.reduce((sum, c) => sum + c.riskScore, 0) / count
      : 0
    const highRiskCount = cohortCustomers.filter(
      (c) => c.riskLevel === "high"
    ).length
    const churnRate = count ? (highRiskCount / count) * 100 : 0

    return {
      cohort: bucket.label,
      count,
      avgRiskScore: Math.round(avgRiskScore),
      churnRate: Math.round(churnRate * 10) / 10,
    }
  })
}
