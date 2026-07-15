'use client'

import { useState } from 'react'
import { ArrowLeft, Bell, Eye, Lock, Globe, LogOut } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/app/stores/authStore'

interface Notification {
  id: string
  label: string
  description: string
  enabled: boolean
}

export default function SettingsPage() {
  const router = useRouter()
  const { logout } = useAuthStore()
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'course-updates',
      label: 'Course Updates',
      description: 'Get notified when instructors update courses',
      enabled: true,
    },
    {
      id: 'assignments',
      label: 'Assignment Reminders',
      description: 'Reminders about upcoming assignments',
      enabled: true,
    },
    {
      id: 'forum-replies',
      label: 'Forum Replies',
      description: 'Notifications for replies to your forum posts',
      enabled: false,
    },
    {
      id: 'announcements',
      label: 'Important Announcements',
      description: 'Only critical platform updates',
      enabled: true,
    },
  ])

  const [preferences, setPreferences] = useState({
    theme: 'dark' as 'light' | 'dark' | 'auto',
    language: 'en' as 'en' | 'am',
    emailFrequency: 'daily' as 'daily' | 'weekly' | 'never',
  })

  const toggleNotification = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, enabled: !n.enabled } : n))
    )
  }

  const handleLogout = async () => {
    await logout()
    router.push('/login')
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Settings</h1>
      </div>

      {/* Notification Preferences */}
      <Card className="p-6 border border-border">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notification Preferences
        </h2>

        <div className="space-y-4">
          {notifications.map(notification => (
            <div
              key={notification.id}
              className="flex items-center justify-between p-4 bg-background/50 rounded-lg hover:bg-background/75 transition-colors"
            >
              <div className="flex-1">
                <p className="font-medium">{notification.label}</p>
                <p className="text-sm text-foreground/60">{notification.description}</p>
              </div>
              <button
                onClick={() => toggleNotification(notification.id)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notification.enabled ? 'bg-primary' : 'bg-foreground/20'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notification.enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Display Preferences */}
      <Card className="p-6 border border-border">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Eye className="h-5 w-5" />
          Display Preferences
        </h2>

        <div className="space-y-6">
          {/* Theme */}
          <div>
            <label className="text-sm font-medium mb-3 block">Theme</label>
            <div className="grid grid-cols-3 gap-3">
              {(['light', 'dark', 'auto'] as const).map(theme => (
                <button
                  key={theme}
                  onClick={() => setPreferences(prev => ({ ...prev, theme }))}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-all capitalize ${
                    preferences.theme === theme
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border text-foreground/60 hover:border-foreground/30'
                  }`}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>

          {/* Language */}
          <div>
            <label className="text-sm font-medium mb-3 block flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Language
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  { value: 'en' as const, label: 'English' },
                  { value: 'am' as const, label: 'Amharic' },
                ] as const
              ).map(lang => (
                <button
                  key={lang.value}
                  onClick={() => setPreferences(prev => ({ ...prev, language: lang.value }))}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                    preferences.language === lang.value
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border text-foreground/60 hover:border-foreground/30'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Email Frequency */}
          <div>
            <label className="text-sm font-medium mb-3 block">Email Frequency</label>
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  { value: 'daily' as const, label: 'Daily' },
                  { value: 'weekly' as const, label: 'Weekly' },
                  { value: 'never' as const, label: 'Never' },
                ] as const
              ).map(freq => (
                <button
                  key={freq.value}
                  onClick={() =>
                    setPreferences(prev => ({ ...prev, emailFrequency: freq.value }))
                  }
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-all capitalize ${
                    preferences.emailFrequency === freq.value
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border text-foreground/60 hover:border-foreground/30'
                  }`}
                >
                  {freq.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Security */}
      <Card className="p-6 border border-border">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Lock className="h-5 w-5" />
          Security & Account
        </h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
            <div>
              <p className="font-medium">Change Password</p>
              <p className="text-sm text-foreground/60">Update your password</p>
            </div>
            <Link href="/dashboard/change-password">
              <Button variant="outline" size="sm">
                Change
              </Button>
            </Link>
          </div>

          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
            <div>
              <p className="font-medium">Active Sessions</p>
              <p className="text-sm text-foreground/60">Manage your login sessions</p>
            </div>
            <Button variant="outline" size="sm">
              View
            </Button>
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="p-6 border border-destructive/50 bg-destructive/5">
        <h2 className="text-xl font-bold mb-4 text-destructive">Danger Zone</h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
            <div>
              <p className="font-medium">Logout from all devices</p>
              <p className="text-sm text-foreground/60">End all active sessions</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
            <div>
              <p className="font-medium">Delete Account</p>
              <p className="text-sm text-foreground/60">Permanently delete your account</p>
            </div>
            <Button variant="destructive" size="sm">
              Delete
            </Button>
          </div>
        </div>
      </Card>

      {/* Save Button */}
      <Button className="w-full" size="lg">
        Save All Settings
      </Button>
    </div>
  )
}
