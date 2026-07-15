'use client'

import { Bell, LogOut, Settings, User, ChevronDown } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/app/stores/authStore'

export const Header = () => {
  const router = useRouter()
  const { user, logout } = useAuthStore()
  const [notificationOpen, setNotificationOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    router.push('/login')
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-6 py-4">
        <div className="flex-1">
          <div className="text-sm text-foreground/60">Welcome back,</div>
          <div className="text-lg font-semibold text-foreground">{user?.name || 'Student'}</div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="relative rounded-lg hover:bg-accent"
            onClick={() => setNotificationOpen(!notificationOpen)}
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
          </Button>

          <div className="flex items-center gap-2 rounded-lg border border-border bg-background/70 px-3 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div className="hidden text-left sm:block">
              <div className="text-xs text-foreground/60">Account</div>
              <div className="text-sm font-medium">{user?.email || 'User'}</div>
            </div>
            <ChevronDown className="h-4 w-4 text-foreground/60" />
          </div>

          <Button
            variant="ghost"
            className="rounded-lg hover:bg-accent"
            onClick={() => router.push('/dashboard/settings')}
          >
            <Settings className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Settings</span>
          </Button>

          <Button variant="ghost" className="rounded-lg text-destructive hover:bg-destructive/10" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
