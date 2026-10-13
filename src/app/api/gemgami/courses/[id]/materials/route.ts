import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const res = await serverAxiosInstance.post(
      `/courses/${id}/materials/`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
        validateStatus: () => true,
      }
    );

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json(res.data, { status: res.status });
    }

    return NextResponse.json(
      { error: res.data?.error || "Failed to upload material" },
      { status: res.status }
    );
  } catch (error: unknown) {
    console.error("Assisted publishing material upload error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
