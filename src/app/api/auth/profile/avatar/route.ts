import { NextRequest, NextResponse } from "next/server";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { cookies } from "next/headers";
import { upload } from "@/lib/r2";

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("avatar") || formData.get("image") || formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "Image file is required" }, { status: 400 });
    }

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const key = `avatars/avatar_${Date.now()}.${ext}`;

    // 1. Upload directly to Cloudflare R2
    let r2Url: string | null = null;
    try {
      r2Url = await upload(fileBuffer, key, file.type || "image/jpeg");
    } catch (err) {
      console.warn("R2 avatar upload failed:", err);
    }

    // 2. Save to Django profile_picture
    const backendForm = new FormData();
    const blob = new Blob([fileBuffer], { type: file.type || "image/jpeg" });
    backendForm.append("profile_picture", blob, file.name);

    const res = await serverAxiosInstance.patch("/auth/profile/", backendForm, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
      validateStatus: () => true,
    });

    const avatarUrl = r2Url || res.data?.profilePicture || res.data?.profile_picture || "";

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json({ success: true, avatarUrl, ...res.data });
    }

    if (r2Url) {
      return NextResponse.json({ success: true, avatarUrl: r2Url });
    }

    return NextResponse.json({ error: "Upload failed" }, { status: res.status || 500 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server Error";
    console.error("Avatar Upload error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
};
