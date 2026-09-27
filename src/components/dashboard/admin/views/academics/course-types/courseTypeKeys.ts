import type { TranslationKey } from "@/i18n";
import type { CourseDeliveryMode } from "@/types/admin/courseType";

/** `CourseDeliveryMode` is a fixed backend enum - map it, never compare translated text. */
export const DELIVERY_MODE_LABEL_KEY: Record<CourseDeliveryMode, TranslationKey> = {
  Live: "adminCourseTypes.modeLive",
  "Self-Paced": "adminStatus.selfPaced",
  Hybrid: "adminCourseTypes.modeHybrid",
  "Traditional Gubaye": "adminCourseTypes.modeTraditionalGubaye",
  Audit: "adminCourseTypes.modeAudit",
};

export type DeliveryFilter = "All" | CourseDeliveryMode;

/** Filter pills keep the stable enum ids; only their labels are translated. */
export const DELIVERY_FILTER_KEY: Record<DeliveryFilter, TranslationKey> = {
  All: "adminCommon.all",
  ...DELIVERY_MODE_LABEL_KEY,
};

export const DELIVERY_FILTERS: DeliveryFilter[] = [
  "All",
  "Live",
  "Self-Paced",
  "Hybrid",
  "Traditional Gubaye",
  "Audit",
];
