import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/form-validation";
import serverAxiosInstance from "@/lib/server-axios";

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const parseResult = contactFormSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parseResult.error.flatten() },
        { status: 400 }
      );
    }

    const { fullName, email, subject, message } = parseResult.data;

    const res = await serverAxiosInstance.post("/contact/", {
      fullName,
      email,
      subject,
      message,
    });

    return NextResponse.json(res.data, { status: res.status });
  } catch (error: unknown) {
    const axiosErr = error as {
      response?: {
        status?: number;
        data?: { error?: string; detail?: string; message?: string };
      };
    };
    const status = axiosErr?.response?.status || 500;
    const message =
      axiosErr?.response?.data?.error ||
      axiosErr?.response?.data?.detail ||
      axiosErr?.response?.data?.message ||
      "Failed to send message. Please try again later.";
    return NextResponse.json({ error: message }, { status });
  }
};


