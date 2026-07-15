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
  ChevronDown,
  User,
  Bell,
  CreditCard,
  Users,
  BarChart3,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/app/stores/authStore'
import { cn } from '@/lib/utils'

const sidebarItems = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard',
  },
  {
    title: 'My Courses',
    icon: BookOpen,
    href: '/dashboard/my-courses',
  },
  {
    title: 'Browse Courses',
    icon: BookOpen,
    href: '/dashboard/courses',
  },
  {
    title: 'Assignments',
    icon: FileText,
    href: '/dashboard/assignments',
  },
  {
    title: 'Forums',
    icon: MessageSquare,
    href: '/dashboard/forums',
  },
  {
    title: 'Student Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard/student',
  },
  {
    title: 'Teacher Dashboard',
    icon: Users,
    href: '/dashboard/teacher',
  },
  {
    title: 'Admin Panel',
    icon: BarChart3,
    href: '/dashboard/admin',
  },
  {
    title: 'Payments',
    icon: CreditCard,
    href: '/dashboard/payments',
  },
]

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
  const [open, setOpen] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    router.push('/login')
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      {/* Mobile Toggle */}
      <div className="sticky top-0 z-40 md:hidden flex items-center justify-between bg-card border-b border-border p-4">
        <Image
          src="/assets/logo.png"
          alt="Logo"
          width={32}
          height={32}
          className="rounded-full bg-[#282906]"
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card transition-transform duration-300 md:relative md:z-0 md:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-border px-6 py-4 hidden md:flex">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Image
              src="/assets/logo.png"
              alt="Logo"
              width={32}
              height={32}
              className="rounded-full bg-[#282906]"
            />
            <span className="font-bricolage font-bold text-lg">GLMDLE</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-6">
          <div className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      'w-full justify-start gap-3 rounded-lg px-4 py-2.5 font-medium transition-colors',
                      active
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground/70 hover:text-foreground hover:bg-accent/50'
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

        {/* Bottom Items */}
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
                    active
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground/70 hover:text-foreground hover:bg-accent/50'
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
            className="w-full justify-start gap-3 rounded-lg px-4 py-2.5 font-medium text-destructive hover:text-destructive hover:bg-destructive/10 transition-colors"
            onClick={() => {
              setMobileOpen(false)
              handleLogout()
            }}
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </Button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  )
}
