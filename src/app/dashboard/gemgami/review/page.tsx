"use client";

import { use, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function GemgamiReviewRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const router = useRouter();
  const { id } = use(searchParams);

  useEffect(() => {
    if (id) {
      router.replace(`/dashboard/gemgami/review/${id}`);
    } else {
      router.replace("/dashboard/gemgami/queue");
    }
  }, [id, router]);

  return null;
}
