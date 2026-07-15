'use client'

import { useState } from 'react'
import { ArrowLeft, Mail, User, Phone, MapPin, Edit2, Save, X } from 'lucide-react'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuthStore } from '@/app/stores/authStore'

export default function ProfilePage() {
  const { user } = useAuthStore()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+251911234567',
    location: 'Addis Ababa, Ethiopia',
    bio: 'Orthodox learning enthusiast',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    // TODO: Call API to update profile
    setIsEditing(false)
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
        <h1 className="text-3xl font-bold">My Profile</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <Card className="lg:col-span-1 p-6 border border-border text-center">
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <User className="h-12 w-12 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-1">{user?.name}</h2>
          <p className="text-foreground/60 mb-4">{user?.email}</p>
          <div className="space-y-2 text-sm text-foreground/70">
            <p>Member since July 2024</p>
            <p>Role: Student</p>
          </div>
        </Card>

        {/* Personal Information */}
        <Card className="lg:col-span-2 p-6 border border-border">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Personal Information</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
              className="gap-2"
            >
              {isEditing ? (
                <>
                  <X className="h-4 w-4" />
                  Cancel
                </>
              ) : (
                <>
                  <Edit2 className="h-4 w-4" />
                  Edit
                </>
              )}
            </Button>
          </div>

          <div className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="text-sm font-medium text-foreground/70 flex items-center gap-2 mb-2">
                <User className="h-4 w-4" />
                Full Name
              </label>
              <Input
                disabled={!isEditing}
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="disabled:opacity-60"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-foreground/70 flex items-center gap-2 mb-2">
                <Mail className="h-4 w-4" />
                Email Address
              </label>
              <Input
                disabled
                value={formData.email}
                className="disabled:opacity-60"
              />
              <p className="text-xs text-foreground/50 mt-1">Email cannot be changed</p>
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-medium text-foreground/70 flex items-center gap-2 mb-2">
                <Phone className="h-4 w-4" />
                Phone Number
              </label>
              <Input
                disabled={!isEditing}
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="disabled:opacity-60"
              />
            </div>

            {/* Location */}
            <div>
              <label className="text-sm font-medium text-foreground/70 flex items-center gap-2 mb-2">
                <MapPin className="h-4 w-4" />
                Location
              </label>
              <Input
                disabled={!isEditing}
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="disabled:opacity-60"
              />
            </div>

            {/* Bio */}
            <div>
              <label className="text-sm font-medium text-foreground/70 mb-2 block">
                Bio
              </label>
              <textarea
                disabled={!isEditing}
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground disabled:opacity-60 resize-none h-24"
              />
            </div>

            {/* Save Button */}
            {isEditing && (
              <Button onClick={handleSave} className="w-full gap-2">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            )}
          </div>
        </Card>
      </div>

      {/* Security Section */}
      <Card className="p-6 border border-border">
        <h2 className="text-xl font-bold mb-4">Security</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
            <div>
              <p className="font-medium">Change Password</p>
              <p className="text-sm text-foreground/60">Update your password regularly</p>
            </div>
            <Link href="/dashboard/change-password">
              <Button variant="outline">Change</Button>
            </Link>
          </div>
          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
            <div>
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-foreground/60">Add an extra layer of security</p>
            </div>
            <Button variant="outline">Enable</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
