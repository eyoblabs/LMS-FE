'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRouter, usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  Users,
  BarChart3,
  GraduationCap,
  Sparkles,
  CreditCard,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/app/stores/authStore'
import { cn } from '@/lib/utils'

type DashboardRole = 'student' | 'teacher' | 'admin'

const roleBasedItems: Record<DashboardRole, Array<{ title: string; icon: typeof LayoutDashboard; href: string }>> = {
  student: [
    { title: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { title: 'My Courses', icon: BookOpen, href: '/dashboard/student' },
    { title: 'Assignments', icon: FileText, href: '/dashboard/student' },
    { title: 'Forums', icon: MessageSquare, href: '/dashboard/student' },
  ],
  teacher: [
    { title: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { title: 'Teaching Hub', icon: GraduationCap, href: '/dashboard/teacher' },
    { title: 'Students', icon: Users, href: '/dashboard/teacher' },
    { title: 'Assignments', icon: FileText, href: '/dashboard/teacher' },
  ],
  admin: [
    { title: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { title: 'Admin Panel', icon: BarChart3, href: '/dashboard/admin' },
    { title: 'Users', icon: Users, href: '/dashboard/admin' },
    { title: 'Payments', icon: CreditCard, href: '/dashboard/admin' },
  ],
}

const bottomItems = [
  {
    title: 'Settings',
    icon: Settings,
    href: '/dashboard/settings',
  },
]

export const Sidebar = () => {
  const router = useRouter()
  const pathname = usePathname()
  const { user, logout } = useAuthStore()
  const [mobileOpen, setMobileOpen] = useState(false)

  const role = ((user?.role || 'student').toLowerCase() as DashboardRole)
  const items = roleBasedItems[role] || roleBasedItems.student

  const handleLogout = async () => {
    await logout()
    router.push('/login')
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-card p-4 md:hidden">
        <Image src="/assets/logo.png" alt="Logo" width={32} height={32} className="rounded-full bg-[#282906]" />
        <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card transition-transform duration-300 md:relative md:z-0 md:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="hidden items-center justify-between gap-2 border-b border-border px-6 py-4 md:flex">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Image src="/assets/logo.png" alt="Logo" width={32} height={32} className="rounded-full bg-[#282906]" />
            <span className="font-bricolage text-lg font-bold">GLMDLE</span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-6">
          <div className="space-y-2">
            {items.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      'w-full justify-start gap-3 rounded-lg px-4 py-2.5 font-medium transition-colors',
                      active ? 'bg-primary/10 text-primary' : 'text-foreground/70 hover:bg-accent/50 hover:text-foreground'
                    )}
                    onClick={() => setMobileOpen(false)}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.title}</span>
                  </Button>
                </Link>
              )
            })}
          </div>
        </nav>

        <div className="border-t border-border px-3 py-4 space-y-2">
          {bottomItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    'w-full justify-start gap-3 rounded-lg px-4 py-2.5 font-medium transition-colors',
                    active ? 'bg-primary/10 text-primary' : 'text-foreground/70 hover:bg-accent/50 hover:text-foreground'
                  )}
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.title}</span>
                </Button>
              </Link>
            )
          })}

          <Button
            variant="ghost"
            className="w-full justify-start gap-3 rounded-lg px-4 py-2.5 font-medium text-destructive transition-colors hover:bg-destructive/10 hover:text-destructive"
            onClick={() => {
              setMobileOpen(false)
              void handleLogout()
            }}
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </Button>
        </div>
      </aside>

      {mobileOpen && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setMobileOpen(false)} />}
    </>
  )
}
