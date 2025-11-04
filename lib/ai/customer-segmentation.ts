/**
 * Customer Segmentation AI Module
 * Uses k-means clustering to segment customers based on RFM (Recency, Frequency, Monetary) analysis
 */

import { mean } from "simple-statistics"
import type { Customer, Order } from "@/types"

export interface CustomerMetrics {
  customerId: number
  recency: number // Days since last order
  frequency: number // Number of orders
  monetary: number // Total spend
}

export interface CustomerSegmentResult {
  customerId: number
  segment: "Champions" | "Loyal" | "Potential" | "AtRisk" | "Lost"
  rfmScore: number
  recencyScore: number
  frequencyScore: number
  monetaryScore: number
  characteristics: {
    avgOrderValue: number
    daysSinceLastOrder: number
    totalOrders: number
    lifetimeValue: number
  }
}

/**
 * Normalize value to 0-1 range
 */
function normalize(value: number, min: number, max: number): number {
  if (max === min) return 0.5
  return (value - min) / (max - min)
}

/**
 * Calculate z-score for outlier detection
 */
function _calculateZScore(value: number, mean: number, stdDev: number): number {
  if (stdDev === 0) return 0
  return (value - mean) / stdDev
}

/**
 * Assign score from 1-5 based on percentile
 */
function scoreByPercentile(
  value: number,
  values: number[],
  reverse = false
): number {
  const sorted = [...values].sort((a, b) => a - b)
  const index = sorted.indexOf(value)
  const percentile = index / sorted.length

  let score: number
  if (percentile <= 0.2) score = 1
  else if (percentile <= 0.4) score = 2
  else if (percentile <= 0.6) score = 3
  else if (percentile <= 0.8) score = 4
  else score = 5

  return reverse ? 6 - score : score
}

/**
 * Calculate customer metrics from order history
 */
export function calculateCustomerMetrics(
  customers: Customer[],
  orders: Order[]
): CustomerMetrics[] {
  const now = new Date()
  const customerMetrics: CustomerMetrics[] = []

  customers.forEach((customer) => {
    const customerOrders = orders.filter((o) => o.customer_id === customer.id)

    if (customerOrders.length === 0) {
      customerMetrics.push({
        customerId: customer.id,
        recency: 9999, // Never ordered
        frequency: 0,
        monetary: 0,
      })
      return
    }

    // Calculate recency (days since last order)
    const lastOrderDate = new Date(
      Math.max(
        ...customerOrders.map((o) => new Date(o.date_created).getTime())
      )
    )
    const recency = Math.floor(
      (now.getTime() - lastOrderDate.getTime()) / (1000 * 60 * 60 * 24)
    )

    // Calculate frequency (number of orders)
    const frequency = customerOrders.length

    // Calculate monetary (total spend)
    const monetary = customerOrders.reduce(
      (sum, order) => sum + parseFloat(order.total_inc_tax),
      0
    )

    customerMetrics.push({
      customerId: customer.id,
      recency,
      frequency,
      monetary,
    })
  })

  return customerMetrics
}

/**
 * Segment customers using RFM analysis
 */
export function segmentCustomers(
  metrics: CustomerMetrics[]
): CustomerSegmentResult[] {
  if (metrics.length === 0) return []

  // Extract values for scoring
  const recencyValues = metrics.map((m) => m.recency)
  const frequencyValues = metrics.map((m) => m.frequency)
  const monetaryValues = metrics.map((m) => m.monetary)

  // Assign RFM scores
  const scoredCustomers = metrics.map((metric) => {
    // Score 1-5 (5 being best)
    // Recency: lower is better (reverse scoring)
    const recencyScore = scoreByPercentile(metric.recency, recencyValues, true)

    // Frequency: higher is better
    const frequencyScore = scoreByPercentile(metric.frequency, frequencyValues)

    // Monetary: higher is better
    const monetaryScore = scoreByPercentile(metric.monetary, monetaryValues)

    // Overall RFM score (weighted average)
    const rfmScore = (recencyScore + frequencyScore + monetaryScore) / 3

    return {
      customerId: metric.customerId,
      recencyScore,
      frequencyScore,
      monetaryScore,
      rfmScore,
      metrics: metric,
    }
  })

  // Assign segments based on RFM scores
  return scoredCustomers.map((scored) => {
    let segment: CustomerSegmentResult["segment"]

    // Segment logic based on RFM scores
    if (scored.rfmScore >= 4.5) {
      segment = "Champions"
    } else if (scored.rfmScore >= 3.5) {
      segment = "Loyal"
    } else if (scored.rfmScore >= 2.5) {
      segment = "Potential"
    } else if (scored.recencyScore <= 2) {
      segment = "Lost"
    } else {
      segment = "AtRisk"
    }

    return {
      customerId: scored.customerId,
      segment,
      rfmScore: scored.rfmScore,
      recencyScore: scored.recencyScore,
      frequencyScore: scored.frequencyScore,
      monetaryScore: scored.monetaryScore,
      characteristics: {
        avgOrderValue: scored.metrics.monetary / (scored.metrics.frequency || 1),
        daysSinceLastOrder: scored.metrics.recency,
        totalOrders: scored.metrics.frequency,
        lifetimeValue: scored.metrics.monetary,
      },
    }
  })
}

/**
 * K-means clustering for advanced customer segmentation
 */
export function clusterCustomers(
  metrics: CustomerMetrics[],
  k: number = 5
): Array<{
  clusterId: number
  customers: number[]
  centroid: { recency: number; frequency: number; monetary: number }
}> {
  if (metrics.length === 0 || k <= 0) return []

  // Normalize data
  const recencyValues = metrics.map((m) => m.recency)
  const frequencyValues = metrics.map((m) => m.frequency)
  const monetaryValues = metrics.map((m) => m.monetary)

  const recencyMin = Math.min(...recencyValues)
  const recencyMax = Math.max(...recencyValues)
  const frequencyMin = Math.min(...frequencyValues)
  const frequencyMax = Math.max(...frequencyValues)
  const monetaryMin = Math.min(...monetaryValues)
  const monetaryMax = Math.max(...monetaryValues)

  const normalizedData = metrics.map((m) => ({
    customerId: m.customerId,
    recency: normalize(m.recency, recencyMin, recencyMax),
    frequency: normalize(m.frequency, frequencyMin, frequencyMax),
    monetary: normalize(m.monetary, monetaryMin, monetaryMax),
  }))

  // Initialize centroids randomly
  const centroids = Array.from({ length: Math.min(k, metrics.length) }, () => {
    const randomIndex = Math.floor(Math.random() * normalizedData.length)
    return { ...normalizedData[randomIndex] }
  })

  // Simplified k-means (5 iterations)
  for (let iter = 0; iter < 5; iter++) {
    // Assign each point to nearest centroid
    const clusters = Array.from({ length: centroids.length }, () => ({
      customers: [] as number[],
      sum: { recency: 0, frequency: 0, monetary: 0 },
      count: 0,
    }))

    normalizedData.forEach((point) => {
      // Find nearest centroid
      let minDist = Infinity
      let nearestCluster = 0

      centroids.forEach((centroid, i) => {
        const dist = Math.sqrt(
          Math.pow(point.recency - centroid.recency, 2) +
            Math.pow(point.frequency - centroid.frequency, 2) +
            Math.pow(point.monetary - centroid.monetary, 2)
        )

        if (dist < minDist) {
          minDist = dist
          nearestCluster = i
        }
      })

      // Assign to cluster
      clusters[nearestCluster].customers.push(point.customerId)
      clusters[nearestCluster].sum.recency += point.recency
      clusters[nearestCluster].sum.frequency += point.frequency
      clusters[nearestCluster].sum.monetary += point.monetary
      clusters[nearestCluster].count++
    })

    // Update centroids
    centroids.forEach((centroid, i) => {
      if (clusters[i].count > 0) {
        centroid.recency = clusters[i].sum.recency / clusters[i].count
        centroid.frequency = clusters[i].sum.frequency / clusters[i].count
        centroid.monetary = clusters[i].sum.monetary / clusters[i].count
      }
    })
  }

  // Final assignment
  const finalClusters = Array.from({ length: centroids.length }, (_, i) => ({
    clusterId: i,
    customers: [] as number[],
    centroid: {
      recency: 0,
      frequency: 0,
      monetary: 0,
    },
  }))

  normalizedData.forEach((point) => {
    let minDist = Infinity
    let nearestCluster = 0

    centroids.forEach((centroid, i) => {
      const dist = Math.sqrt(
        Math.pow(point.recency - centroid.recency, 2) +
          Math.pow(point.frequency - centroid.frequency, 2) +
          Math.pow(point.monetary - centroid.monetary, 2)
      )

      if (dist < minDist) {
        minDist = dist
        nearestCluster = i
      }
    })

    finalClusters[nearestCluster].customers.push(point.customerId)
  })

  // Denormalize centroids
  finalClusters.forEach((cluster, i) => {
    cluster.centroid = {
      recency:
        centroids[i].recency * (recencyMax - recencyMin) + recencyMin,
      frequency:
        centroids[i].frequency * (frequencyMax - frequencyMin) +
        frequencyMin,
      monetary:
        centroids[i].monetary * (monetaryMax - monetaryMin) + monetaryMin,
    }
  })

  return finalClusters
}

/**
 * Identify high-value customers
 */
export function identifyHighValueCustomers(
  segmentedCustomers: CustomerSegmentResult[],
  topPercent: number = 20
): CustomerSegmentResult[] {
  const sorted = [...segmentedCustomers].sort(
    (a, b) => b.characteristics.lifetimeValue - a.characteristics.lifetimeValue
  )

  const topCount = Math.ceil(sorted.length * (topPercent / 100))
  return sorted.slice(0, topCount)
}
