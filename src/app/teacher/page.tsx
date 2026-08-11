"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import TeacherPortal from "./TeacherPortal";
import "./teacher.css";

export default function TeacherPage() {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isLoading && mounted) {
      if (!user) {
        router.push("/login");
      } else if (user.role !== "teacher" && user.role !== "admin") {
        router.push("/dashboard");
      }
    }
  }, [user, isLoading, router, mounted]);

  if (!mounted || isLoading || !user || (user.role !== "teacher" && user.role !== "admin")) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  // Define onNavigate to sync with router or handle internally
  const handleNavigate = (view: string) => {
    // Optionally we could sync this with URL params
    console.log("Navigated to", view);
  };

  return <TeacherPortal onNavigate={handleNavigate} />;
}
