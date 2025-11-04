/**
 * Metric Card component for displaying KPIs
 */

"use client"

import { ArrowDown, ArrowUp, Minus } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils/cn"
import { Skeleton } from "@/components/loaders/skeleton"

interface MetricCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  trend?: "up" | "down" | "neutral"
  icon?: React.ReactNode
  isLoading?: boolean
  prefix?: string
  suffix?: string
}

export function MetricCard({
  title,
  value,
  change,
  changeLabel,
  trend = "neutral",
  icon,
  isLoading,
  prefix,
  suffix,
}: MetricCardProps) {
  if (isLoading) {
    return (
      <Card className="animate-fade-in">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-4 rounded" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-32 mb-2" />
          <Skeleton className="h-3 w-20" />
        </CardContent>
      </Card>
    )
  }

  const TrendIcon = trend === "up" ? ArrowUp : trend === "down" ? ArrowDown : Minus

  const trendColor =
    trend === "up"
      ? "text-[hsl(var(--success))]"
      : trend === "down"
        ? "text-[hsl(var(--error))]"
        : "text-[hsl(var(--muted-foreground))]"

  return (
    <Card className="animate-fade-in hover:border-[hsl(var(--brand-primary))] transition-colors">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-[hsl(var(--muted-foreground))]">
          {title}
        </CardTitle>
        {icon && (
          <div className="text-[hsl(var(--brand-primary))]">
            {icon}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold mb-1">
          {prefix}
          {value}
          {suffix}
        </div>
        {change !== undefined && (
          <div className={cn("flex items-center text-sm", trendColor)}>
            <TrendIcon className="mr-1 h-3 w-3" />
            <span className="font-medium">
              {change > 0 ? "+" : ""}
              {change.toFixed(1)}%
            </span>
            {changeLabel && (
              <span className="ml-1 text-[hsl(var(--muted-foreground))]">
                {changeLabel}
              </span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function MetricCardSkeleton() {
  return <MetricCard title="" value="" isLoading={true} />
}
