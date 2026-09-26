import { NextRequest, NextResponse } from "next/server";
import { SystemSettingsState } from "@/types/admin/settings";

let currentSettings: SystemSettingsState = {
  organization: {
    instituteName: "Gubaye Orthodox Theological Institute",
    instituteNameAmharic: "ጉባኤ የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ መንፈሳዊ ተቋም",
    dioceseAffiliation: "Ethiopian Orthodox Tewahedo Church Holy Synod",
    contactEmail: "admin@gubaye.et",
    contactPhone: "+251 11 123 4567",
    address: "Sidist Kilo, Arat Kilo Patriarchate Ave, Addis Ababa, Ethiopia",
    timezone: "Africa/Addis_Ababa (EAT, UTC+3)",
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
};

export async function GET() {
  return NextResponse.json({ success: true, data: currentSettings });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    currentSettings = { ...currentSettings, ...body };
    return NextResponse.json({ success: true, message: "Settings saved successfully", data: currentSettings });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to update settings", error: String(error) }, { status: 500 });
  }
}
