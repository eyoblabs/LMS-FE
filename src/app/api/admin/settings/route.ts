import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { SystemSettingsState } from "@/types/admin/settings";

let cachedSettings: SystemSettingsState = {
  organization: {
    instituteName: "Gubaye Orthodox Theological Institute",
    instituteNameAmharic: "ጉባኤ የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ መንፈሳዊ ተቋም",
    dioceseAffiliation: "Ethiopian Orthodox Tewahedo Church Holy Synod",
    contactEmail: "admin@gubaye.et",
    contactPhone: "+251 11 123 4567",
    address: "Sidist Kilo, Arat Kilo Patriarchate Ave, Addis Ababa, Ethiopia",
    timezone: "Africa/Addis_Ababa",
  },
  storage: {
    provider: "Wasabi",
    bucketName: "gubaye-orthodox-media-prod",
    region: "eu-central-1",
    cdnEndpoint: "https://media.gubaye.et",
    maxUploadSizeMb: 500,
    backupRetentionDays: 90,
  },
  branding: {
    portalTitle: "Gubaye — Sacred Learning Platform",
    primaryColor: "#30402C",
    goldAccentColor: "#D9A441",
    backgroundColor: "#F8F7F0",
    customCssEnabled: true,
  },
  integrations: {
    chapaPublicKey: "CHAPUBK_TEST-live-e1291884029141",
    chapaWebhookEnabled: true,
    livekitHost: "wss://live.gubaye.et",
    meilisearchHost: "https://search.gubaye.et",
    smtpServer: "smtp.mailgun.org",
    smtpPort: 587,
  },
  certificates: {
    signatoryOneName: "His Grace Archbishop Abraham",
    signatoryOneTitle: "General Secretary of the Holy Synod",
    signatoryTwoName: "Liqe Liqawunt Eshete",
    signatoryTwoTitle: "Dean of Faculty & Ecclesiastical Studies",
    includeQrValidation: true,
    certificateWatermarkText: "Gubaye Patriarchal Validation Seal",
  },
  security: {
    displayName: "Gubae Orthodox LMS",
    defaultLanguage: "English (Ethiopia)",
    adminEmail: "admin@gubae.edu.et",
    timezone: "Africa/Addis_Ababa",
    enablePlatformProtection: true,
  },
  languages: {
    defaultPlatformLanguage: "Amharic",
  },
};

async function getAuthHeaders() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ENV.jwtCookieName)?.value;
  return token ? { Authorization: `Bearer ${token}` } : undefined;
}

function mergeSettings(source: Partial<SystemSettingsState>): SystemSettingsState {
  return {
    organization: { ...cachedSettings.organization, ...(source.organization || {}) },
    storage: { ...cachedSettings.storage, ...(source.storage || {}) },
    branding: { ...cachedSettings.branding, ...(source.branding || {}) },
    integrations: { ...cachedSettings.integrations, ...(source.integrations || {}) },
    certificates: { ...cachedSettings.certificates, ...(source.certificates || {}) },
    security: {
      displayName: source.security?.displayName ?? cachedSettings.security?.displayName ?? "Gubae Orthodox LMS",
      defaultLanguage: source.security?.defaultLanguage ?? cachedSettings.security?.defaultLanguage ?? "English (Ethiopia)",
      adminEmail: source.security?.adminEmail ?? cachedSettings.security?.adminEmail ?? "admin@gubae.edu.et",
      timezone: source.security?.timezone ?? cachedSettings.security?.timezone ?? "Africa/Addis_Ababa",
      enablePlatformProtection: source.security?.enablePlatformProtection ?? cachedSettings.security?.enablePlatformProtection ?? true,
    },
    languages: {
      defaultPlatformLanguage: source.languages?.defaultPlatformLanguage ?? cachedSettings.languages?.defaultPlatformLanguage ?? "Amharic",
    },
  };
}

export async function GET() {
  try {
    const authHeaders = await getAuthHeaders();
    const res = await serverAxiosInstance.get("/settings/", {
      headers: authHeaders,
      validateStatus: () => true,
    });

    if (res.status === 200 && res.data) {
      cachedSettings = mergeSettings(res.data);
      return NextResponse.json({ success: true, data: cachedSettings });
    }

    return NextResponse.json({ success: true, data: cachedSettings });
  } catch (error) {
    console.error("Failed to fetch settings from backend:", error);
    return NextResponse.json({ success: true, data: cachedSettings });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const authHeaders = await getAuthHeaders();

    const res = await serverAxiosInstance.patch("/settings/", body, {
      headers: authHeaders,
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      cachedSettings = mergeSettings(res.data);
      return NextResponse.json({
        success: true,
        message: "Settings saved successfully",
        data: cachedSettings,
      });
    }

    cachedSettings = mergeSettings(body);
    return NextResponse.json({
      success: true,
      message: "Settings updated",
      data: cachedSettings,
    });
  } catch (error) {
    console.error("Failed to update settings:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update settings", error: String(error) },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  return POST(req);
}

