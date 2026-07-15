'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { OnboardingFlow } from '../../../components/Onboarding/OnboardingFlow'

export default function OnboardingPage() {
  const router = useRouter()

  useEffect(() => {
    const isComplete = localStorage.getItem('onboardingComplete')
    if (isComplete) {
      router.push('/dashboard')
    }
  }, [router])

  const handleComplete = () => {
    router.push('/dashboard')
  }

  return <OnboardingFlow onComplete={handleComplete} />
}
