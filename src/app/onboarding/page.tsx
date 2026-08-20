"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useWindowSize } from "react-use";
import { toast } from "sonner";
import axiosInstance from "@/lib/axios";
import { useAuthStore } from "@/stores/authStore";
import type { User as AppUser } from "@/types/types";
import {
  OnboardingProgressBar,
  OnboardingStep,
} from "@/components/OnboardingProgressBar";
import { RoleStep } from "@/components/RoleStep";
import { ProfileStep } from "@/components/ProfileStep";
import { PhoneStep } from "@/components/PhoneStep";
import { ReferralStep } from "@/components/ReferralStep";
import { InterestsStep } from "@/components/InterestsStep";
import { GoalsStep } from "@/components/GoalsStep";
import { CompleteStep } from "@/components/CompleteStep";

interface UserProfile {
  role: "student" | "teacher" | "admin" | null;
  firstName: string;
  lastName: string;
  phone: string;
  referralSource: string;
  interests: string[];
  learningGoals: string[];
  dailyTarget: number;
}

const buildProfileFromUser = (user: AppUser | null): UserProfile => ({
  role: (user?.role as UserProfile["role"]) || "student",
  firstName: user?.name?.split(" ")[0] || "",
  lastName: user?.name?.split(" ").slice(1).join(" ") || "",
  phone: "",
  referralSource: "",
  interests: user?.interests || [],
  learningGoals: user?.learningGoals || [],
  dailyTarget: user?.dailyTarget || 30,
});

const allSteps: OnboardingStep[] = [
  "role",
  "profile",
  "phone",
  "referral",
  "interests",
  "goals",
  "complete",
];

export default function OnboardingPage() {
  const router = useRouter();
  const { width, height } = useWindowSize();
  const { updateProfile, fetchCurrentUser, user } = useAuthStore();
  const [step, setStep] = useState<OnboardingStep>("role");
  const [profile, setProfile] = useState<UserProfile>(() => buildProfileFromUser(user));
  const [isLoading, setIsLoading] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const savedStep = sessionStorage.getItem("onboarding_step") as OnboardingStep;
    const savedProfile = sessionStorage.getItem("onboarding_profile");

    if (savedStep) setStep(savedStep);
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setProfile({
          ...buildProfileFromUser(user),
          ...parsed,
          learningGoals: parsed.learningGoals || [],
          interests: parsed.interests || [],
        });
      } catch { }
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      sessionStorage.setItem("onboarding_step", step);
      sessionStorage.setItem("onboarding_profile", JSON.stringify(profile));
    }
  }, [step, profile, isHydrated]);

  useEffect(() => {
    if (user?.isOnboardingComplete) {
      sessionStorage.removeItem("onboarding_step");
      sessionStorage.removeItem("onboarding_profile");
      if (user.role === "teacher") router.replace("/dashboard/teacher");
      else router.replace("/dashboard");
      return;
    }
    if (user?.name && !isHydrated) {
      setProfile(buildProfileFromUser(user));
    }
  }, [router, user, isHydrated]);

  const toggleInterest = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter((i) => i !== id)
        : [...prev.interests, id],
    }));
  };

  const toggleLearningGoal = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      learningGoals: prev.learningGoals.includes(id)
        ? prev.learningGoals.filter((g) => g !== id)
        : [...prev.learningGoals, id],
    }));
  };

  const handleComplete = async () => {
    setIsLoading(true);
    try {
      const payload = {
        first_name: profile.firstName,
        last_name: profile.lastName,
        phone: profile.phone || undefined,
        referral_source: profile.referralSource || undefined,
        interests: profile.interests,
        learning_goals: profile.learningGoals,
        daily_target: profile.dailyTarget,
        is_onboarding_complete: true,
        role: profile.role || "student",
      };
      await updateProfile(payload);
      await fetchCurrentUser();
      await new Promise((resolve) => setTimeout(resolve, 200));

      const freshUser = useAuthStore.getState().user;
      if (!freshUser?.isOnboardingComplete) {
        throw new Error("Onboarding completion failed - flag not set on server");
      }

      try {
        await axiosInstance.post("/api/auth/refresh");
      } catch (e) {
        console.warn("Token refresh failed:", e);
      }

      toast.success("Onboarding complete!");
      sessionStorage.removeItem("onboarding_step");
      sessionStorage.removeItem("onboarding_profile");

      const targetRole = freshUser?.role || profile.role;
      if (targetRole === "teacher") router.push("/dashboard/teacher");
      else router.push("/dashboard");
    } catch {
      toast.error("Failed to complete onboarding. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[20%] h-[140%] w-6.25 rotate-35 bg-linear-to-b from-transparent via-[#d9a441]/20 to-transparent blur-2xl" />
        <div className="absolute top-[-20%] right-[30%] h-[140%] w-37.5 rotate-[-25deg] bg-linear-to-b from-transparent via-[#d9a441]/15 to-transparent blur-[50px]" />
      </div>

      <OnboardingProgressBar step={step} allSteps={allSteps} />

      <div className="w-full max-w-2xl mt-16 z-10">
        {step === "role" && (
          <RoleStep
            onSelectRole={(role) => {
              setProfile({ ...profile, role });
              setStep("profile");
            }}
          />
        )}

        {step === "profile" && (
          <ProfileStep
            firstName={profile.firstName}
            lastName={profile.lastName}
            onChangeFirst={(v) => setProfile({ ...profile, firstName: v })}
            onChangeLast={(v) => setProfile({ ...profile, lastName: v })}
            onBack={() => setStep("role")}
            onNext={() => setStep("phone")}
          />
        )}

        {step === "phone" && (
          <PhoneStep
            phone={profile.phone}
            onChangePhone={(v) => setProfile({ ...profile, phone: v })}
            onBack={() => setStep("profile")}
            onNext={() => setStep("referral")}
          />
        )}

        {step === "referral" && (
          <ReferralStep
            referralSource={profile.referralSource}
            onSelectSource={(src) => setProfile({ ...profile, referralSource: src })}
            onBack={() => setStep("phone")}
            onNext={() => setStep("interests")}
          />
        )}

        {step === "interests" && (
          <InterestsStep
            role={profile.role}
            interests={profile.interests}
            onToggleInterest={toggleInterest}
            onBack={() => setStep("referral")}
            onNext={() => setStep(profile.role === "teacher" ? "complete" : "goals")}
          />
        )}

        {step === "goals" && (
          <GoalsStep
            learningGoals={profile.learningGoals}
            dailyTarget={profile.dailyTarget}
            onToggleGoal={toggleLearningGoal}
            onChangeDailyTarget={(val) => setProfile({ ...profile, dailyTarget: val })}
            onBack={() => setStep("interests")}
            onNext={() => setStep("complete")}
          />
        )}

        {step === "complete" && (
          <CompleteStep
            role={profile.role}
            firstName={profile.firstName}
            lastName={profile.lastName}
            interestsCount={profile.interests.length}
            dailyTarget={profile.dailyTarget}
            isLoading={isLoading}
            windowWidth={width}
            windowHeight={height}
            onComplete={handleComplete}
          />
        )}
      </div>
    </div>
  );
}