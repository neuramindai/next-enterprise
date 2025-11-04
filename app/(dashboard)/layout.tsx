/**
 * Dashboard layout with sidebar navigation
 */

"use client"

import { useSession } from "next-auth/react"
import { useRouter, usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { SpinnerFullPage } from "@/components/loaders/spinner"
import {
  BarChart3,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  AlertTriangle,
  Settings,
  LogOut,
  LayoutDashboard,
  CreditCard,
  Truck,
  Activity,
} from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
  { name: "Customers", href: "/dashboard/customers", icon: Users },
  { name: "Products", href: "/dashboard/products", icon: Package },
  { name: "Analytics", href: "/dashboard/analytics", icon: TrendingUp },
  { name: "Anomalies", href: "/dashboard/anomalies", icon: AlertTriangle },
  { name: "Payments", href: "/dashboard/payments", icon: CreditCard },
  { name: "Fulfillment", href: "/dashboard/fulfillment", icon: Truck },
  { name: "Performance", href: "/dashboard/performance", icon: Activity },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const pathname = usePathname()

  if (status === "loading") {
    return <SpinnerFullPage />
  }

  if (status === "unauthenticated") {
    router.push("/login")
    return null
  }

  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-[hsl(var(--card))] border-r border-[hsl(var(--border))] animate-slide-in">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center gap-2 border-b border-[hsl(var(--border))] px-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--brand-primary))] to-[hsl(var(--brand-secondary))] flex items-center justify-center">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="font-bold text-lg">CMG Pro</div>
              <div className="text-xs text-[hsl(var(--muted-foreground))]">Analytics</div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-4 custom-scrollbar overflow-y-auto">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-smooth hover-scale",
                    isActive
                      ? "bg-[hsl(var(--brand-primary))] text-white"
                      : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]"
                  )}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {item.name}
                </a>
              )
            })}
          </nav>

          {/* User section */}
          <div className="border-t border-[hsl(var(--border))] p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[hsl(var(--brand-primary))] to-[hsl(var(--brand-secondary))] flex items-center justify-center text-white font-bold">
                {session?.user?.email?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">
                  {session?.user?.email}
                </div>
                <div className="text-xs text-[hsl(var(--muted-foreground))]">
                  Administrator
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="w-full"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="pl-64">
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
