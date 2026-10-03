export interface OrganizationSettings {
  instituteName: string;
  instituteNameAmharic: string;
  dioceseAffiliation: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  timezone: string;
}

export interface StorageSettings {
  provider: "AWS S3" | "Wasabi" | "MinIO" | "Local Storage";
  bucketName: string;
  region: string;
  cdnEndpoint: string;
  maxUploadSizeMb: number;
  backupRetentionDays: number;
}

export interface BrandingSettings {
  portalTitle: string;
  primaryColor: string;
  goldAccentColor: string;
  backgroundColor: string;
  customCssEnabled: boolean;
}

export interface IntegrationSettings {
  chapaPublicKey: string;
  chapaWebhookEnabled: boolean;
  livekitHost: string;
  meilisearchHost: string;
  smtpServer: string;
  smtpPort: number;
}

export interface CertificateSettings {
  signatoryOneName: string;
  signatoryOneTitle: string;
  signatoryTwoName: string;
  signatoryTwoTitle: string;
  includeQrValidation: boolean;
  certificateWatermarkText: string;
}

export interface SecuritySettings {
  displayName: string;
  defaultLanguage: string;
  adminEmail: string;
  timezone: string;
  enablePlatformProtection: boolean;
}

export interface LanguagesSettings {
  defaultPlatformLanguage: string;
}

export interface SystemSettingsState {
  organization: OrganizationSettings;
  storage: StorageSettings;
  branding: BrandingSettings;
  integrations: IntegrationSettings;
  certificates: CertificateSettings;
  security?: SecuritySettings;
  languages?: LanguagesSettings;
}
