/**
 * Dashboard Overview Page
 * Main dashboard with KPIs, charts, and insights
 */

"use client"

import { useState, useEffect } from "react"
import {
  DollarSign,
  ShoppingCart,
  Users,
  TrendingUp,
  Package,
  CreditCard,
  AlertCircle,
  Target,
} from "lucide-react"
import { MetricCard } from "@/components/dashboard/metric-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/loaders/skeleton"
import { formatCurrency, formatNumber, formatPercentage } from "@/lib/utils/format"

// Sample data - In production, this would come from your BigCommerce API
const getDashboardData = async () => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1500))

  return {
    metrics: {
      revenue: {
        value: 125430.5,
        change: 12.5,
        trend: "up" as const,
      },
      orders: {
        value: 1234,
        change: 8.3,
        trend: "up" as const,
      },
      customers: {
        value: 856,
        change: -2.1,
        trend: "down" as const,
      },
      avgOrderValue: {
        value: 101.63,
        change: 3.8,
        trend: "up" as const,
      },
      conversionRate: {
        value: 3.24,
        change: 0.5,
        trend: "up" as const,
      },
      abandonmentRate: {
        value: 68.5,
        change: -4.2,
        trend: "up" as const,
      },
    },
    topProducts: [
      { name: "Premium Widget Pro", sales: 245, revenue: 12250 },
      { name: "Deluxe Gadget Plus", sales: 189, revenue: 9450 },
      { name: "Standard Tool Kit", sales: 156, revenue: 4680 },
      { name: "Essential Bundle", sales: 134, revenue: 6700 },
      { name: "Advanced Module", sales: 98, revenue: 7840 },
    ],
    recentOrders: [
      { id: "#12345", customer: "John Doe", amount: 156.99, status: "Completed" },
      { id: "#12344", customer: "Jane Smith", amount: 89.50, status: "Processing" },
      { id: "#12343", customer: "Bob Johnson", amount: 234.75, status: "Shipped" },
      { id: "#12342", customer: "Alice Brown", amount: 45.00, status: "Completed" },
      { id: "#12341", customer: "Charlie Wilson", amount: 678.25, status: "Pending" },
    ],
    alerts: [
      {
        type: "warning" as const,
        message: "Cart abandonment rate increased by 4% this week",
        time: "2 hours ago",
      },
      {
        type: "info" as const,
        message: "15 high-value customers at churn risk",
        time: "4 hours ago",
      },
      {
        type: "success" as const,
        message: "Revenue target exceeded by 12%",
        time: "1 day ago",
      },
    ],
  }
}

export default function DashboardPage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getDashboardData>> | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getDashboardData().then((result) => {
      setData(result)
      setIsLoading(false)
    })
  }, [])

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-[hsl(var(--muted-foreground))] mt-2">
          Welcome back! Here's what's happening with your store today.
        </p>
      </div>

      {/* KPI Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Revenue"
          value={data ? formatCurrency(data.metrics.revenue.value) : ""}
          change={data?.metrics.revenue.change}
          changeLabel="vs last month"
          trend={data?.metrics.revenue.trend}
          icon={<DollarSign className="h-5 w-5" />}
          isLoading={isLoading}
        />
        <MetricCard
          title="Orders"
          value={data ? formatNumber(data.metrics.orders.value) : ""}
          change={data?.metrics.orders.change}
          changeLabel="vs last month"
          trend={data?.metrics.orders.trend}
          icon={<ShoppingCart className="h-5 w-5" />}
          isLoading={isLoading}
        />
        <MetricCard
          title="Customers"
          value={data ? formatNumber(data.metrics.customers.value) : ""}
          change={data?.metrics.customers.change}
          changeLabel="vs last month"
          trend={data?.metrics.customers.trend}
          icon={<Users className="h-5 w-5" />}
          isLoading={isLoading}
        />
        <MetricCard
          title="Avg Order Value"
          value={data ? formatCurrency(data.metrics.avgOrderValue.value) : ""}
          change={data?.metrics.avgOrderValue.change}
          changeLabel="vs last month"
          trend={data?.metrics.avgOrderValue.trend}
          icon={<TrendingUp className="h-5 w-5" />}
          isLoading={isLoading}
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid gap-4 md:grid-cols-2">
        <MetricCard
          title="Conversion Rate"
          value={data ? formatPercentage(data.metrics.conversionRate.value) : ""}
          change={data?.metrics.conversionRate.change}
          changeLabel="vs last month"
          trend={data?.metrics.conversionRate.trend}
          icon={<Target className="h-5 w-5" />}
          isLoading={isLoading}
        />
        <MetricCard
          title="Cart Abandonment"
          value={data ? formatPercentage(data.metrics.abandonmentRate.value) : ""}
          change={data?.metrics.abandonmentRate.change}
          changeLabel="decrease is good"
          trend={data?.metrics.abandonmentRate.change && data.metrics.abandonmentRate.change < 0 ? "up" : "down"}
          icon={<AlertCircle className="h-5 w-5" />}
          isLoading={isLoading}
        />
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-[hsl(var(--brand-primary))]" />
              Top Performing Products
            </CardTitle>
            <CardDescription>Best sellers this month</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between">
                    <Skeleton className="h-4 w-48" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {data?.topProducts.map((product, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-[hsl(var(--muted))] transition-smooth"
                  >
                    <div className="flex-1">
                      <div className="font-medium">{product.name}</div>
                      <div className="text-sm text-[hsl(var(--muted-foreground))]">
                        {product.sales} sales
                      </div>
                    </div>
                    <div className="font-bold text-[hsl(var(--brand-primary))]">
                      {formatCurrency(product.revenue)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-[hsl(var(--brand-primary))]" />
              Recent Orders
            </CardTitle>
            <CardDescription>Latest transactions</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {data?.recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-[hsl(var(--muted))] transition-smooth"
                  >
                    <div className="flex-1">
                      <div className="font-medium">{order.id}</div>
                      <div className="text-sm text-[hsl(var(--muted-foreground))]">
                        {order.customer}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{formatCurrency(order.amount)}</div>
                      <div className="text-xs text-[hsl(var(--muted-foreground))]">
                        {order.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Alerts & Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-[hsl(var(--brand-primary))]" />
            AI Insights & Alerts
          </CardTitle>
          <CardDescription>Important updates and recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {data?.alerts.map((alert, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-lg border border-[hsl(var(--border))] hover:border-[hsl(var(--brand-primary))] transition-smooth"
                >
                  <div
                    className={`mt-0.5 ${
                      alert.type === "warning"
                        ? "text-yellow-500"
                        : alert.type === "info"
                          ? "text-blue-500"
                          : "text-green-500"
                    }`}
                  >
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{alert.message}</p>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">
                      {alert.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
