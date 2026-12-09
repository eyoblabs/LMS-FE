"use client";

import { useState, useCallback } from "react";
import { Users, TrendingUp, ClipboardList, BookOpen, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useI18n, type TranslationKey } from "@/i18n";
import { PortalPrintButton } from "@/components/shared/PortalPrintButton";
import {
  generateAttendanceCsv,
  generateProgressCsv,
  generateAssignmentCsv,
  generatePerformanceCsv,
} from "@/lib/report-generators";

type ReportId = "attendance" | "progress" | "assignment" | "performance";
type ReportStatus = "idle" | "generating" | "generated";
type TFunc = (key: TranslationKey) => string;

const generators: Record<ReportId, () => Promise<{ rowCount: number }>> = {
  attendance: generateAttendanceCsv,
  progress: generateProgressCsv,
  assignment: generateAssignmentCsv,
  performance: generatePerformanceCsv,
};

const reportsMeta: { id: ReportId; titleKey: TranslationKey; descKey: TranslationKey; icon: React.ReactNode }[] = [
  { id: "attendance", titleKey: "reports.attendanceTitle", descKey: "reports.attendanceDesc", icon: <Users className="w-4 h-4 text-[#556B3A]" /> },
  { id: "progress", titleKey: "reports.studentProgressTitle", descKey: "reports.studentProgressDesc", icon: <TrendingUp className="w-4 h-4 text-[#556B3A]" /> },
  { id: "assignment", titleKey: "reports.assignmentTitle", descKey: "reports.assignmentDesc", icon: <ClipboardList className="w-4 h-4 text-[#556B3A]" /> },
  { id: "performance", titleKey: "reports.coursePerformanceTitle", descKey: "reports.coursePerformanceDesc", icon: <BookOpen className="w-4 h-4 text-[#556B3A]" /> },
];

const ReportCard = ({ rep, s, t, onGenerate }: { rep: (typeof reportsMeta)[number]; s: ReportStatus; t: TFunc; onGenerate: (id: ReportId) => void }) => (
  <div className="bg-white border border-[#E8E6DC] rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-[#D6DCBF] transition-all">
    <div className="flex items-start gap-3.5">
      <div className="w-9 h-9 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center shrink-0">{rep.icon}</div>
      <div>
        <h3 className="font-bold text-sm font-bricolage text-[#292907]">{t(rep.titleKey)}</h3>
        <p className="text-xs text-[#77796E] mt-0.5">{t(rep.descKey)}</p>
      </div>
    </div>
    <div className="flex justify-end pt-2 border-t border-[#F2F1EA]">
      <button type="button" disabled={s === "generating"} onClick={() => onGenerate(rep.id)}
        className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${s === "generated" ? "bg-[#E0ECD7] text-[#477337]" : "bg-[#30402C] text-white hover:bg-[#42563A]"}`}>
        {s === "generating" ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> {t("reports.generating")}</>
          : s === "generated" ? <><Download className="w-3.5 h-3.5" /> {t("reports.downloadCsv")}</>
          : t("reports.generateReport")}
      </button>
    </div>
  </div>
);

export function TeacherReportsView() {
  const { t } = useI18n();
  const [status, setStatus] = useState<Record<ReportId, ReportStatus>>({
    attendance: "idle", progress: "idle", assignment: "idle", performance: "idle",
  });

  const generate = useCallback(async (id: ReportId) => {
    setStatus((s) => ({ ...s, [id]: "generating" }));
    try {
      const { rowCount } = await generators[id]();
      if (rowCount === 0) toast.info(t("reports.emptyData"));
      setStatus((s) => ({ ...s, [id]: "generated" }));
    } catch {
      toast.error(t("reports.generateFailed"));
      setStatus((s) => ({ ...s, [id]: "idle" }));
    }
  }, [t]);

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">{t("reports.title")}</h1>
          <p className="text-xs text-[#77796E] mt-1.5">{t("reports.subtitle")}</p>
        </div>
        <PortalPrintButton label={t("simplePrint.printSummary")} />
      </section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportsMeta.map((rep) => <ReportCard rep={rep} s={status[rep.id]} t={t} onGenerate={generate} key={rep.id} />)}
      </div>
    </div>
  );
}