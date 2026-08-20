import { redirect } from "next/navigation";

export default function LegacyTeacherPage() {
  redirect("/dashboard/teacher");
}
