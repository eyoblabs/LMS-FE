'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ChevronRight, ChevronLeft, CheckCircle2, User, BookOpen, Target, Zap } from 'lucide-react'

type OnboardingStep = 'role' | 'profile' | 'interests' | 'goals' | 'complete'

interface UserProfile {
  role: 'student' | 'teacher' | 'admin' | null
  firstName: string
  lastName: string
  interests: string[]
  learningGoal: string
  dailyTarget: number
}

const interestOptions = [
  { id: 'scripture', label: 'Scripture Studies', icon: '📖' },
  { id: 'liturgy', label: 'Liturgy', icon: '⛪' },
  { id: 'history', label: 'Church History', icon: '📜' },
  { id: 'theology', label: 'Theology', icon: '🙏' },
  { id: 'languages', label: 'Languages', icon: '🗣️' },
  { id: 'traditions', label: 'Traditions', icon: '🎭' },
]

const goalOptions = [
  { id: 'deepen', label: 'Deepen My Faith', desc: 'Personal spiritual growth' },
  { id: 'educate', label: 'Get Educated', desc: 'Comprehensive knowledge' },
  { id: 'teach', label: 'Become A Teacher', desc: 'Teaching certification' },
  { id: 'casual', label: 'Casual Learner', desc: 'Learn at my own pace' },
]

export function OnboardingFlow({ onComplete }: { onComplete?: () => void }) {
  const [step, setStep] = useState<OnboardingStep>('role')
  const [profile, setProfile] = useState<UserProfile>({
    role: null,
    firstName: '',
    lastName: '',
    interests: [],
    learningGoal: '',
    dailyTarget: 30,
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleRoleSelect = (role: 'student' | 'teacher' | 'admin') => {
    setProfile({ ...profile, role })
    setStep('profile')
  }

  const handleProfileNext = () => {
    if (profile.firstName && profile.lastName) {
      setStep('interests')
    }
  }

  const toggleInterest = (interestId: string) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(i => i !== interestId)
        : [...prev.interests, interestId]
    }))
  }

  const handleComplete = async () => {
    setIsLoading(true)
    // Simulate API call to save profile
    setTimeout(() => {
      localStorage.setItem('userProfile', JSON.stringify(profile))
      localStorage.setItem('onboardingComplete', 'true')
      onComplete?.()
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/50 flex items-center justify-center p-4">
      {/* Progress indicator */}
      <div className="absolute top-8 left-0 right-0">
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-foreground/60">
              Step {['role', 'profile', 'interests', 'goals', 'complete'].indexOf(step) + 1} of 5
            </span>
            <span className="text-sm text-foreground/60">{((['role', 'profile', 'interests', 'goals', 'complete'].indexOf(step) + 1) / 5) * 100}%</span>
          </div>
          <div className="h-2 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#d9a441] to-[#c89a2e] transition-all duration-500"
              style={{ width: `${((['role', 'profile', 'interests', 'goals', 'complete'].indexOf(step) + 1) / 5) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="w-full max-w-2xl mt-16">
        {/* Role Selection */}
        {step === 'role' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="text-center space-y-2 mb-8">
              <h1 className="text-4xl font-bold">Welcome to GLMDLE</h1>
              <p className="text-lg text-foreground/70">What's your role?</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { role: 'student' as const, title: 'Student', desc: 'Learn and grow', icon: '👨‍🎓' },
                { role: 'teacher' as const, title: 'Teacher', desc: 'Share knowledge', icon: '👨‍🏫' },
                { role: 'admin' as const, title: 'Administrator', desc: 'Manage platform', icon: '👨‍💼' },
              ].map(({ role, title, desc, icon }) => (
                <Card
                  key={role}
                  className="p-8 cursor-pointer border-2 border-border hover:border-[#d9a441] transition-all duration-300 hover:scale-105 hover:shadow-lg group"
                  onClick={() => handleRoleSelect(role)}
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
                  <h3 className="text-xl font-bold mb-2">{title}</h3>
                  <p className="text-sm text-foreground/60">{desc}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Profile Setup */}
        {step === 'profile' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center space-y-2 mb-8">
              <User className="w-12 h-12 mx-auto text-[#d9a441]" />
              <h1 className="text-3xl font-bold">Complete Your Profile</h1>
              <p className="text-foreground/70">Help us personalize your learning experience</p>
            </div>

            <Card className="p-8 space-y-6 border-border">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <Input
                    placeholder="John"
                    value={profile.firstName}
                    onChange={e => setProfile({ ...profile, firstName: e.target.value })}
                    className="bg-background/50 border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <Input
                    placeholder="Doe"
                    value={profile.lastName}
                    onChange={e => setProfile({ ...profile, lastName: e.target.value })}
                    className="bg-background/50 border-border"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-foreground/60 mb-4">You selected: <span className="font-semibold text-[#d9a441] capitalize">{profile.role}</span></p>
              </div>
            </Card>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep('role')}
                className="flex-1"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={handleProfileNext}
                disabled={!profile.firstName || !profile.lastName}
                className="flex-1 bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground hover:from-[#e6b84f] hover:to-[#d9a441]"
              >
                Continue
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Interests Selection */}
        {step === 'interests' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center space-y-2 mb-8">
              <BookOpen className="w-12 h-12 mx-auto text-[#d9a441]" />
              <h1 className="text-3xl font-bold">What Interests You?</h1>
              <p className="text-foreground/70">Select at least one interest</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {interestOptions.map(({ id, label, icon }) => (
                <Card
                  key={id}
                  className={`p-4 cursor-pointer border-2 transition-all duration-300 hover:scale-105 ${
                    profile.interests.includes(id)
                      ? 'border-[#d9a441] bg-[#d9a441]/10'
                      : 'border-border hover:border-[#d9a441]/50'
                  }`}
                  onClick={() => toggleInterest(id)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{icon}</span>
                    <div className="flex-1">
                      <p className="font-medium">{label}</p>
                    </div>
                    {profile.interests.includes(id) && (
                      <CheckCircle2 className="w-5 h-5 text-[#d9a441]" />
                    )}
                  </div>
                </Card>
              ))}
            </div>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep('profile')}
                className="flex-1"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={() => setStep('goals')}
                disabled={profile.interests.length === 0}
                className="flex-1 bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground hover:from-[#e6b84f] hover:to-[#d9a441]"
              >
                Continue
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Goals & Learning Target */}
        {step === 'goals' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center space-y-2 mb-8">
              <Target className="w-12 h-12 mx-auto text-[#d9a441]" />
              <h1 className="text-3xl font-bold">What's Your Goal?</h1>
              <p className="text-foreground/70">Select your primary learning objective</p>
            </div>

            <div className="space-y-3">
              {goalOptions.map(({ id, label, desc }) => (
                <Card
                  key={id}
                  className={`p-4 cursor-pointer border-2 transition-all duration-300 hover:scale-105 ${
                    profile.learningGoal === id
                      ? 'border-[#d9a441] bg-[#d9a441]/10'
                      : 'border-border hover:border-[#d9a441]/50'
                  }`}
                  onClick={() => setProfile({ ...profile, learningGoal: id })}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <p className="font-medium">{label}</p>
                      <p className="text-sm text-foreground/60">{desc}</p>
                    </div>
                    {profile.learningGoal === id && (
                      <CheckCircle2 className="w-5 h-5 text-[#d9a441]" />
                    )}
                  </div>
                </Card>
              ))}
            </div>

            {/* Daily Target */}
            <Card className="p-6 border-border space-y-4 mt-8">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#d9a441]" />
                <h3 className="font-semibold">Daily Learning Target</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="15"
                    max="120"
                    step="15"
                    value={profile.dailyTarget}
                    onChange={e => setProfile({ ...profile, dailyTarget: parseInt(e.target.value) })}
                    className="flex-1 h-2 bg-border rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-lg font-bold text-[#d9a441] min-w-fit">{profile.dailyTarget} min</span>
                </div>
                <p className="text-sm text-foreground/60">How much time can you dedicate daily?</p>
              </div>
            </Card>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep('interests')}
                className="flex-1"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={() => setStep('complete')}
                disabled={!profile.learningGoal}
                className="flex-1 bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground hover:from-[#e6b84f] hover:to-[#d9a441]"
              >
                Finish Setup
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Completion Screen */}
        {step === 'complete' && (
          <div className="space-y-8 animate-in fade-in duration-500 text-center">
            <div className="space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#d9a441]/20 to-[#d9a441]/5 flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-12 h-12 text-[#d9a441]" />
              </div>
              <h1 className="text-4xl font-bold">You're All Set!</h1>
              <p className="text-lg text-foreground/70 max-w-md mx-auto">
                Your profile is ready. Let's start your learning journey with personalized recommendations just for you.
              </p>
            </div>

            <Card className="p-8 border-border space-y-4">
              <div className="space-y-2 text-left">
                <p className="text-sm text-foreground/60">Profile Summary</p>
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="p-3 rounded-lg bg-background/50 border border-border">
                    <p className="text-xs text-foreground/60 mb-1">Role</p>
                    <p className="font-semibold capitalize">{profile.role}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background/50 border border-border">
                    <p className="text-xs text-foreground/60 mb-1">Name</p>
                    <p className="font-semibold">{profile.firstName} {profile.lastName}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background/50 border border-border">
                    <p className="text-xs text-foreground/60 mb-1">Interests</p>
                    <p className="font-semibold">{profile.interests.length} selected</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background/50 border border-border">
                    <p className="text-xs text-foreground/60 mb-1">Daily Target</p>
                    <p className="font-semibold">{profile.dailyTarget} minutes</p>
                  </div>
                </div>
              </div>
            </Card>

            <Button
              onClick={handleComplete}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground hover:from-[#e6b84f] hover:to-[#d9a441] h-12 text-lg"
            >
              {isLoading ? 'Setting up...' : 'Go to Dashboard'}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
