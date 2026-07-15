"use client";

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ChevronRight, ChevronLeft, User as UserIcon, BookOpen, Target, Zap } from 'lucide-react'
import { useAuthStore } from '@/app/stores/authStore'
import { toast } from 'sonner'
import { Spinner } from '@/components/ui/spinner'
import Confetti from 'react-confetti'
import { useWindowSize } from 'react-use'
import type { User as AppUser } from '@/app/types/types'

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
  { id: 'scripture', label: 'Scripture Studies', icon: '/icons/write.svg' },
  { id: 'liturgy', label: 'Liturgy', icon: '/icons/star.svg' },
  { id: 'history', label: 'Church History', icon: '/icons/clock.svg' },
  { id: 'theology', label: 'Theology', icon: '/icons/content.svg' },
  { id: 'languages', label: 'Languages', icon: '/icons/language.svg' },
  { id: 'traditions', label: 'Traditions', icon: '/icons/file.svg' },
]

const goalOptions = [
  { id: 'deepen', label: 'Deepen My Faith', desc: 'Personal spiritual growth' },
  { id: 'educate', label: 'Get Educated', desc: 'Comprehensive knowledge' },
  { id: 'teach', label: 'Become A Teacher', desc: 'Teaching certification' },
  { id: 'casual', label: 'Casual Learner', desc: 'Learn at my own pace' },
]

const buildProfileFromUser = (user: AppUser | null): UserProfile => ({
  role: (user?.role as UserProfile['role']) || 'student',
  firstName: user?.name?.split(' ')[0] || '',
  lastName: user?.name?.split(' ').slice(1).join(' ') || '',
  interests: user?.interests || [],
  learningGoal: user?.learningGoal || '',
  dailyTarget: user?.dailyTarget || 30,
})

export default function OnboardingPage() {
  const router = useRouter()
  const { width, height } = useWindowSize()
  const { updateProfile, user } = useAuthStore()
  const [step, setStep] = useState<OnboardingStep>('role')

  const [profile, setProfile] = useState<UserProfile>(() => buildProfileFromUser(user))

  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (user?.isOnboardingComplete) {
      router.replace('/dashboard')
      return
    }

    if (user?.name) {
      setProfile(buildProfileFromUser(user))
    }
  }, [router, user])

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
    try {
      // 1. Update first/last name in backend
      await updateProfile({
        first_name: profile.firstName,
        last_name: profile.lastName,
        interests: profile.interests,
        learning_goal: profile.learningGoal,
        daily_target: profile.dailyTarget,
        is_onboarding_complete: true,
      })
      // All data is now saved to the backend database
      toast.success('Onboarding complete!')
      router.push('/dashboard')
    } catch (error) {
      toast.error('Failed to complete onboarding. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f5f0] flex items-center justify-center p-4 relative overflow-hidden">

      {/* Background accents matching AuthBackground */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[20%] h-[140%] w-6.25 rotate-35 bg-linear-to-b from-transparent via-[#d9a441]/20 to-transparent blur-2xl" />
        <div className="absolute top-[-20%] right-[30%] h-[140%] w-37.5 rotate-[-25deg] bg-linear-to-b from-transparent via-[#d9a441]/15 to-transparent blur-[50px]" />
      </div>

      {/* Progress indicator */}
      <div className="absolute top-8 left-0 right-0 z-10">
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-[#575757]">
              Step {['role', 'profile', 'interests', 'goals', 'complete'].indexOf(step) + 1} of 5
            </span>
            <span className="text-sm text-[#575757]">{((['role', 'profile', 'interests', 'goals', 'complete'].indexOf(step) + 1) / 5) * 100}%</span>
          </div>
          <div className="h-2 bg-[#e9e9e9] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#d9a441] transition-all duration-500"
              style={{ width: `${((['role', 'profile', 'interests', 'goals', 'complete'].indexOf(step) + 1) / 5) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="w-full max-w-2xl mt-16 z-10">
        {/* Role Selection */}
        {step === 'role' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="text-center space-y-2 mb-8">
              <h1 className="text-4xl font-bricolage font-bold text-[#292907]">Welcome to Gubaye bet</h1>
              <p className="text-lg font-manrope text-[#575757]">What's your role?</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { role: 'student' as const, title: 'Student', desc: 'Learn and grow', icon: '/icons/icon-1.svg' },
                { role: 'teacher' as const, title: 'Teacher', desc: 'Share knowledge', icon: '/icons/icon-2.svg' },
                { role: 'admin' as const, title: 'Administrator', desc: 'Manage platform', icon: '/icons/icon-3.svg' },
              ].map(({ role, title, desc, icon }) => (
                <Card
                  key={role}
                  className="p-8 cursor-pointer border-2 border-[#e9e9e9] hover:border-[#d9a441] bg-white transition-all duration-300 hover:scale-105 hover:shadow-lg group"
                  onClick={() => handleRoleSelect(role)}
                >
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Image src={icon} alt={title} width={48} height={48} />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[#292907]">{title}</h3>
                  <p className="text-sm text-[#575757]">{desc}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Profile Setup */}
        {step === 'profile' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center space-y-2 mb-8">
              <UserIcon className="w-12 h-12 mx-auto text-[#d9a441]" />
              <h1 className="text-3xl font-bricolage font-bold text-[#292907]">Complete Your Profile</h1>
              <p className="font-manrope text-[#575757]">Help us personalize your learning experience</p>
            </div>

            <Card className="p-8 space-y-6 border-[#e9e9e9] bg-white shadow-md">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-manrope font-medium mb-2 text-[#292907]">First Name</label>
                  <Input
                    placeholder="John"
                    value={profile.firstName}
                    onChange={e => setProfile({ ...profile, firstName: e.target.value })}
                    className="bg-transparent border-[#babab4] text-[#292907] focus-visible:ring-[#d9a441]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-manrope font-medium mb-2 text-[#292907]">Last Name</label>
                  <Input
                    placeholder="Doe"
                    value={profile.lastName}
                    onChange={e => setProfile({ ...profile, lastName: e.target.value })}
                    className="bg-transparent border-[#babab4] text-[#292907] focus-visible:ring-[#d9a441]"
                  />
                </div>
              </div>
            </Card>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep('role')}
                className="flex-1 rounded-[42px] h-12 font-manrope font-bold text-[#292907] border-[#babab4] hover:bg-[#e9e9e9]"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={handleProfileNext}
                disabled={!profile.firstName || !profile.lastName}
                className="flex-1 rounded-[42px] h-12 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90"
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
              <h1 className="text-3xl font-bricolage font-bold text-[#292907]">What Interests You?</h1>
              <p className="font-manrope text-[#575757]">Select at least one interest</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {interestOptions.map(({ id, label, icon }) => (
                <Card
                  key={id}
                  className={`p-4 cursor-pointer border-2 transition-all duration-300 hover:scale-105 bg-white ${profile.interests.includes(id)
                    ? 'border-[#d9a441] bg-[#faf8f2]'
                    : 'border-[#e9e9e9] hover:border-[#d9a441]/50'
                    }`}
                  onClick={() => toggleInterest(id)}
                >
                  <div className="flex items-center gap-3">
                    <Image src={icon} alt={label} width={24} height={24} />
                    <div className="flex-1">
                      <p className="font-manrope font-medium text-[#292907]">{label}</p>
                    </div>
                    {profile.interests.includes(id) && (
                      <Image src="/icons/checkmark.svg" alt="Selected" width={20} height={20} />
                    )}
                  </div>
                </Card>
              ))}
            </div>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep('profile')}
                className="flex-1 rounded-[42px] h-12 font-manrope font-bold text-[#292907] border-[#babab4] hover:bg-[#e9e9e9]"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={() => setStep('goals')}
                disabled={profile.interests.length === 0}
                className="flex-1 rounded-[42px] h-12 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90"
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
              <h1 className="text-3xl font-bricolage font-bold text-[#292907]">What's Your Goal?</h1>
              <p className="font-manrope text-[#575757]">Select your primary learning objective</p>
            </div>

            <div className="space-y-3">
              {goalOptions.map(({ id, label, desc }) => (
                <Card
                  key={id}
                  className={`p-4 cursor-pointer border-2 transition-all duration-300 hover:scale-105 bg-white ${profile.learningGoal === id
                    ? 'border-[#d9a441] bg-[#faf8f2]'
                    : 'border-[#e9e9e9] hover:border-[#d9a441]/50'
                    }`}
                  onClick={() => setProfile({ ...profile, learningGoal: id })}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <p className="font-manrope font-medium text-[#292907]">{label}</p>
                      <p className="text-sm text-[#575757] font-manrope">{desc}</p>
                    </div>
                    {profile.learningGoal === id && (
                      <Image src="/icons/checkmark.svg" alt="Selected" width={20} height={20} />
                    )}
                  </div>
                </Card>
              ))}
            </div>

            {/* Daily Target */}
            <Card className="p-6 border-[#e9e9e9] bg-white shadow-sm space-y-4 mt-8">
              <div className="flex items-center gap-2 text-[#292907]">
                <Zap className="w-5 h-5 text-[#d9a441]" />
                <h3 className="font-semibold font-manrope">Daily Learning Target</h3>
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
                    className="flex-1 h-2 bg-[#e9e9e9] rounded-lg appearance-none cursor-pointer accent-[#d9a441]"
                  />
                  <span className="text-lg font-bold font-bricolage text-[#d9a441] min-w-fit">{profile.dailyTarget} min</span>
                </div>
                <p className="text-sm font-manrope text-[#575757]">How much time can you dedicate daily?</p>
              </div>
            </Card>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep('interests')}
                className="flex-1 rounded-[42px] h-12 font-manrope font-bold text-[#292907] border-[#babab4] hover:bg-[#e9e9e9]"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={() => setStep('complete')}
                disabled={!profile.learningGoal}
                className="flex-1 rounded-[42px] h-12 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90"
              >
                Finish Setup
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Completion Screen */}
        {step === 'complete' && (
          <>
            <Confetti width={width} height={height} numberOfPieces={300} recycle={false} />
            <div className="space-y-8 animate-in fade-in duration-500 text-center relative z-20">
              <div className="space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-[#faf8f2] flex items-center justify-center animate-bounce border-2 border-[#d9a441]">
                  <Image src="/icons/checkmark.svg" alt="Complete" width={40} height={40} />
                </div>
                <h1 className="text-4xl font-bricolage font-bold text-[#292907]">You're All Set!</h1>
                <p className="text-lg font-manrope text-[#575757] max-w-md mx-auto">
                  Your profile is ready. Let's start your learning journey with personalized recommendations just for you.
                </p>
              </div>

              <Card className="p-8 border-[#e9e9e9] bg-white shadow-sm space-y-4">
                <div className="space-y-2 text-left">
                  <p className="text-sm font-manrope font-medium text-[#575757]">Profile Summary</p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="p-3 rounded-lg bg-[#f5f5f0] border border-[#e9e9e9]">
                      <p className="text-xs font-manrope text-[#575757] mb-1">Role</p>
                      <p className="font-semibold text-[#292907] capitalize">{profile.role}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#f5f5f0] border border-[#e9e9e9]">
                      <p className="text-xs font-manrope text-[#575757] mb-1">Name</p>
                      <p className="font-semibold text-[#292907]">{profile.firstName} {profile.lastName}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#f5f5f0] border border-[#e9e9e9]">
                      <p className="text-xs font-manrope text-[#575757] mb-1">Interests</p>
                      <p className="font-semibold text-[#292907]">{profile.interests.length} selected</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#f5f5f0] border border-[#e9e9e9]">
                      <p className="text-xs font-manrope text-[#575757] mb-1">Daily Target</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Button
                onClick={handleComplete}
                disabled={isLoading}
                className="w-full rounded-[42px] bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90 h-14 text-lg cursor-pointer"
              >
                {isLoading ? <Spinner className="mr-2" /> : 'Go to Dashboard'}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
