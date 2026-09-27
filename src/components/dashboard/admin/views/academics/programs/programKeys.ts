import type { TranslationKey } from "@/i18n";
import type { ProgramStatus, ProgramType } from "@/types/admin/academics";

/** `ProgramStatus` is a fixed backend enum — map it, never compare translated text. */
export const PROGRAM_STATUS_KEY: Record<ProgramStatus, TranslationKey> = {
  Active: "adminStatus.active",
  Draft: "adminStatus.draft",
  Review: "adminStatus.inReview",
  Archived: "adminStatus.archived",
};

export const PROGRAM_TYPE_KEY: Record<ProgramType, TranslationKey> = {
  long_term: "adminStatus.traditional",
  diploma: "adminPrograms.typeDiploma",
  certificate: "adminPrograms.typeCertificate",
  advanced: "adminPrograms.typeAdvanced",
};

export const PROGRAM_TYPE_OPTIONS: ProgramType[] = ["long_term", "diploma", "certificate", "advanced"];

export const PROGRAM_STATUS_OPTIONS: ProgramStatus[] = ["Active", "Draft", "Review", "Archived"];
