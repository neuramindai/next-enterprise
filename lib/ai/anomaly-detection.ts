/**
 * Anomaly Detection AI Module
 * Detects unusual patterns in time series data using statistical methods
 */

import { mean, standardDeviation, quantile } from "simple-statistics"
import type { Anomaly } from "@/types"

export interface TimeSeriesDataPoint {
  date: string
  value: number
}

export interface AnomalyResult {
  dataPoint: TimeSeriesDataPoint
  expectedValue: number
  deviation: number
  severity: "critical" | "warning" | "info"
  zScore: number
  isAnomaly: boolean
}

/**
 * Calculate z-score for a value
 */
function calculateZScore(value: number, mean: number, stdDev: number): number {
  if (stdDev === 0) return 0
  return Math.abs((value - mean) / stdDev)
}

/**
 * Detect anomalies using z-score method
 * Z-score > 3 is typically considered an anomaly
 */
export function detectAnomaliesZScore(
  data: TimeSeriesDataPoint[],
  threshold: number = 3
): AnomalyResult[] {
  if (data.length < 3) return []

  const values = data.map((d) => d.value)
  const meanValue = mean(values)
  const stdDev = standardDeviation(values)

  return data.map((point) => {
    const zScore = calculateZScore(point.value, meanValue, stdDev)
    const deviation = ((point.value - meanValue) / meanValue) * 100
    const isAnomaly = zScore > threshold

    let severity: AnomalyResult["severity"] = "info"
    if (zScore > 5) severity = "critical"
    else if (zScore > threshold) severity = "warning"

    return {
      dataPoint: point,
      expectedValue: meanValue,
      deviation,
      severity,
      zScore,
      isAnomaly,
    }
  })
}

/**
 * Detect anomalies using Interquartile Range (IQR) method
 * More robust to outliers than z-score
 */
export function detectAnomaliesIQR(
  data: TimeSeriesDataPoint[]
): AnomalyResult[] {
  if (data.length < 4) return []

  const values = data.map((d) => d.value)
  const q1 = quantile(values, 0.25)
  const q3 = quantile(values, 0.75)
  const iqr = q3 - q1

  const lowerBound = q1 - 1.5 * iqr
  const upperBound = q3 + 1.5 * iqr
  const medianValue = quantile(values, 0.5)

  return data.map((point) => {
    const isAnomaly = point.value < lowerBound || point.value > upperBound
    const deviation = ((point.value - medianValue) / medianValue) * 100
    const distanceFromBounds = Math.min(
      Math.abs(point.value - lowerBound),
      Math.abs(point.value - upperBound)
    )

    let severity: AnomalyResult["severity"] = "info"
    if (isAnomaly) {
      if (Math.abs(deviation) > 50) severity = "critical"
      else if (Math.abs(deviation) > 25) severity = "warning"
    }

    return {
      dataPoint: point,
      expectedValue: medianValue,
      deviation,
      severity,
      zScore: 0, // Not applicable for IQR method
      isAnomaly,
    }
  })
}

/**
 * Detect anomalies using moving average
 */
export function detectAnomaliesMovingAverage(
  data: TimeSeriesDataPoint[],
  windowSize: number = 7
): AnomalyResult[] {
  if (data.length < windowSize) return []

  const results: AnomalyResult[] = []

  for (let i = windowSize - 1; i < data.length; i++) {
    // Calculate moving average
    const window = data.slice(i - windowSize + 1, i + 1).map((d) => d.value)
    const movingAvg = mean(window)
    const movingStdDev = standardDeviation(window)

    const point = data[i]
    if (!point) continue

    const zScore = calculateZScore(point.value, movingAvg, movingStdDev)
    const deviation = ((point.value - movingAvg) / movingAvg) * 100
    const isAnomaly = zScore > 2.5

    let severity: AnomalyResult["severity"] = "info"
    if (zScore > 4) severity = "critical"
    else if (zScore > 2.5) severity = "warning"

    results.push({
      dataPoint: point,
      expectedValue: movingAvg,
      deviation,
      severity,
      zScore,
      isAnomaly,
    })
  }

  return results
}

/**
 * Detect revenue anomalies and create detailed anomaly reports
 */
export function detectRevenueAnomalies(
  revenueData: TimeSeriesDataPoint[],
  method: "zscore" | "iqr" | "moving" = "moving"
): Anomaly[] {
  let results: AnomalyResult[]

  switch (method) {
    case "zscore":
      results = detectAnomaliesZScore(revenueData)
      break
    case "iqr":
      results = detectAnomaliesIQR(revenueData)
      break
    case "moving":
      results = detectAnomaliesMovingAverage(revenueData)
      break
  }

  // Convert to Anomaly format
  return results
    .filter((r) => r.isAnomaly)
    .map((result, index) => ({
      id: `revenue-${result.dataPoint.date}-${index}`,
      type: "revenue" as const,
      severity: result.severity,
      title: `Unusual Revenue Pattern Detected`,
      description: `Revenue on ${result.dataPoint.date} was ${result.deviation > 0 ? "significantly higher" : "significantly lower"} than expected (${Math.abs(result.deviation).toFixed(1)}% deviation).`,
      detectedAt: new Date().toISOString(),
      metric: "Revenue",
      expectedValue: result.expectedValue,
      actualValue: result.dataPoint.value,
      deviation: result.deviation,
      affectedEntities: [result.dataPoint.date],
    }))
}

/**
 * Detect order volume anomalies
 */
export function detectOrderAnomalies(
  orderData: TimeSeriesDataPoint[]
): Anomaly[] {
  const results = detectAnomaliesMovingAverage(orderData)

  return results
    .filter((r) => r.isAnomaly)
    .map((result, index) => ({
      id: `orders-${result.dataPoint.date}-${index}`,
      type: "orders" as const,
      severity: result.severity,
      title: `Unusual Order Volume Detected`,
      description: `Order count on ${result.dataPoint.date} was ${Math.abs(result.deviation).toFixed(1)}% ${result.deviation > 0 ? "above" : "below"} the expected value.`,
      detectedAt: new Date().toISOString(),
      metric: "Orders",
      expectedValue: result.expectedValue,
      actualValue: result.dataPoint.value,
      deviation: result.deviation,
      affectedEntities: [result.dataPoint.date],
    }))
}

/**
 * Detect conversion rate anomalies
 */
export function detectConversionAnomalies(
  conversionData: TimeSeriesDataPoint[]
): Anomaly[] {
  const results = detectAnomaliesZScore(conversionData, 2.5)

  return results
    .filter((r) => r.isAnomaly)
    .map((result, index) => ({
      id: `conversion-${result.dataPoint.date}-${index}`,
      type: "conversion" as const,
      severity: result.severity,
      title: `Conversion Rate Anomaly Detected`,
      description: `Conversion rate on ${result.dataPoint.date} was unusual. This could indicate issues with the checkout process or marketing campaigns.`,
      detectedAt: new Date().toISOString(),
      metric: "Conversion Rate",
      expectedValue: result.expectedValue,
      actualValue: result.dataPoint.value,
      deviation: result.deviation,
      affectedEntities: [result.dataPoint.date],
    }))
}

/**
 * Detect trend changes (sudden increases or decreases)
 */
export function detectTrendChanges(
  data: TimeSeriesDataPoint[],
  significanceThreshold: number = 20
): Array<{
  date: string
  changePercent: number
  type: "spike" | "drop"
}> {
  if (data.length < 2) return []

  const changes: Array<{
    date: string
    changePercent: number
    type: "spike" | "drop"
  }> = []

  for (let i = 1; i < data.length; i++) {
    const prev = data[i - 1]
    const current = data[i]

    if (!prev || !current) continue

    const prevValue = prev.value
    const currentValue = current.value

    if (prevValue === 0) continue

    const changePercent = ((currentValue - prevValue) / prevValue) * 100

    if (Math.abs(changePercent) >= significanceThreshold) {
      changes.push({
        date: current.date,
        changePercent,
        type: changePercent > 0 ? "spike" : "drop",
      })
    }
  }

  return changes
}

/**
 * Calculate rolling statistics for monitoring
 */
export function calculateRollingStats(
  data: TimeSeriesDataPoint[],
  windowSize: number = 7
): Array<{
  date: string
  value: number
  rollingMean: number
  rollingStdDev: number
  upperBound: number
  lowerBound: number
}> {
  if (data.length < windowSize) return []

  const results: Array<{
    date: string
    value: number
    rollingMean: number
    rollingStdDev: number
    upperBound: number
    lowerBound: number
  }> = []

  for (let i = windowSize - 1; i < data.length; i++) {
    const window = data.slice(i - windowSize + 1, i + 1).map((d) => d.value)
    const rollingMean = mean(window)
    const rollingStdDev = standardDeviation(window)

    const point = data[i]
    if (!point) continue

    // 2 standard deviations for 95% confidence interval
    const upperBound = rollingMean + 2 * rollingStdDev
    const lowerBound = rollingMean - 2 * rollingStdDev

    results.push({
      date: point.date,
      value: point.value,
      rollingMean,
      rollingStdDev,
      upperBound,
      lowerBound,
    })
  }

  return results
}
