"use client";

import React, { useMemo, useState } from "react";
import { Search, ChevronDown, BookOpen, Video, ClipboardList, Radio, MessagesSquare, Wallet, FileText, CalendarRange } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";

interface HelpArticle {
  id: string;
  title: string;
  icon: React.ReactNode;
  intro: string;
  steps: string[];
  tips?: string[];
}

const ARTICLES: HelpArticle[] = [
  {
    id: "course-statuses",
    title: "Course statuses explained",
    icon: <BookOpen className="w-4 h-4" />,
    intro: "What Draft, Under Review, Needs Revision and Published actually mean.",
    steps: [
      "Draft — visible only to you. Edit freely in the Course Builder; students can't see it.",
      "Under Review — you submitted it and our academic team is checking curriculum quality. Usually done in 1–2 days.",
      "Needs Revision — the reviewer requested changes. Open the builder, address each note, then submit again.",
      "Published — approved and live. Students can enroll and see all published content immediately.",
      "Archived — retired from catalogs. Existing students keep access; new enrollments stop.",
    ],
    tips: [
      "You never publish directly — every course passes review so students get consistent quality.",
      "The colored banner on each course card always shows its current status.",
    ],
  },
  {
    id: "create-course",
    title: "Create a course",
    icon: <BookOpen className="w-4 h-4" />,
    intro: "Courses start as drafts — students only see them once published.",
    steps: [
      "Go to My Courses and click “Create course”.",
      "Choose how you want to publish: build it yourself (Course Builder) or submit materials for assisted review.",
      "In the builder, fill in Basics (English + Amharic titles, description) and click Save — your course is stored as a draft.",
      "Open Modules & Lessons to add your curriculum: lessons, durations, and order (drag to reorder).",
      "Add pricing under the Pricing tab if you charge for the course.",
      "When everything looks good, use Submit for review. Our team reviews the course before it goes live.",
    ],
    tips: [
      "You can keep editing a draft at any time from My Courses → Open builder.",
      "Published courses show a “Published” badge and appear in student catalogs automatically after approval.",
    ],
  },
  {
    id: "upload-video",
    title: "Upload videos & lesson content",
    icon: <Video className="w-4 h-4" />,
    intro: "Uploads run in the background with progress tracking and automatic transcoding.",
    steps: [
      "Open My Courses → Open builder on your course.",
      "Go to Modules & Lessons and select the lesson you want to fill.",
      "Click upload and choose your file — you'll see live progress (0% → 100%).",
      "Leave the page open until the upload finishes; “Transcoding will start shortly” means processing began.",
      "Students get smooth streaming video as soon as transcoding completes — nothing else to do.",
    ],
    tips: [
      "Videos: MP4 (H.264) recommended · up to 1 GB per file.",
      "Audio: MP3 / M4A · Documents: PDF.",
      "Keep files under ~500 MB for the fastest processing, and stay on Wi-Fi for large uploads.",
    ],
  },
  {
    id: "quizzes",
    title: "Create & manage quizzes",
    icon: <ClipboardList className="w-4 h-4" />,
    intro: "Quizzes are auto-scored. Students see results immediately after submitting.",
    steps: [
      "Open Quizzes and click “Create quiz”.",
      "Pick the course and the lesson it belongs to — every quiz must attach to a lesson, so create lessons first if your course is empty.",
      "Set a title, time limit (minutes), passing score (%), and max attempts per student.",
      "Save it — new quizzes start as drafts so you can refine questions first.",
      "Use Manage → Attempts & Analytics to watch submissions roll in with scores.",
      "Publish when you're ready; unpublish any time to pull it back to draft.",
    ],
    tips: [
      "Passing score defaults to 60%. Students see PASS/FAIL against it instantly.",
      "Attempts count updates live on each quiz card.",
    ],
  },
  {
    id: "grading",
    title: "Grade assignments & audio feedback",
    icon: <FileText className="w-4 h-4" />,
    intro: "Submissions land in your Assignments view; grades reach students instantly.",
    steps: [
      "Open Assignments and choose the assignment.",
      "Click a submission to review the student's work (or listen to audio submissions under Audio Feedback).",
      "Enter a score and optional feedback text, then save.",
      "The student is notified immediately with their grade.",
    ],
    tips: ["Voice feedback carries tone — students consistently prefer it for language courses."],
  },
  {
    id: "live-classes",
    title: "Schedule & run live classes",
    icon: <Radio className="w-4 h-4" />,
    intro: "Live classes run on LiveKit with one-click joining for you and your students.",
    steps: [
      "Open Live Classes → “Schedule live class”.",
      "Choose the course, set the date/time, and save.",
      "When it's time, open the class card and hit Join Session — the room opens in a new tab.",
      "Students see the session in their portal and join with the same link.",
    ],
    tips: ["Start the room 2–3 minutes early to check your camera and mic."],
  },
  {
    id: "forums",
    title: "Moderate course forums",
    icon: <MessagesSquare className="w-4 h-4" />,
    intro: "Every course has its own discussion space that you moderate.",
    steps: [
      "Open Course Forums and select the course.",
      "Pin important threads so they stay at the top.",
      "Lock a thread to freeze replies (e.g., after an exam is announced).",
      "Remove inappropriate replies directly from the conversation panel.",
      "Reply to questions — the thread author gets notified instantly.",
    ],
  },
  {
    id: "fees",
    title: "Set course fees",
    icon: <Wallet className="w-4 h-4" />,
    intro: "Fee schedules define what students pay to enroll.",
    steps: [
      "Open Course Fees and select the course.",
      "Click “Add fee schedule”, enter the amount in ETB and a due date.",
      "Toggle it active when it should take effect; remove schedules you no longer need.",
    ],
  },
  {
    id: "cohorts",
    title: "Cohorts & waitlists",
    icon: <CalendarRange className="w-4 h-4" />,
    intro: "A cohort is a scheduled batch of students taking a course together.",
    steps: [
      "Open Cohorts → “Create cohort” and pick the course, start/end dates, and capacity.",
      "Enroll students from the cohort's Enrollments panel — capacity is enforced automatically.",
      "When a cohort fills up, extra students join the course waitlist instead of being rejected.",
      "If you cancel a cohort, everyone enrolled is notified and the next waitlisted student gets offered the seat (48-hour window).",
    ],
    tips: [
      "Think of the course as the content and the cohort as the calendar — one course can run many cohorts.",
    ],
  },
];

interface TeacherHelpCenterProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Searchable, LinkedIn/Notion-style help center docked to the right.
 * Static, curated content — fast, offline-safe, zero backend calls.
 */
export function TeacherHelpCenter({ open, onClose }: TeacherHelpCenterProps) {
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>("create-course");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ARTICLES;
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.intro.toLowerCase().includes(q) ||
        a.steps.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="w-full gap-0 bg-white p-0 sm:max-w-md flex flex-col">
        {/* HEADER */}
        <header className="px-5 pt-5 pb-3 border-b border-[#E8E6DC] shrink-0 pr-14">
          <h2 className="font-bricolage text-base font-bold text-[#292907]">Help center</h2>
          <p className="font-manrope text-xs text-[#77796E] mt-0.5">
            Step-by-step guides for everything in your portal.
          </p>
          <div className="relative mt-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A397]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help articles…"
              className="w-full pl-9 pr-3 py-2 border border-[#E8E6DC] rounded-xl font-manrope text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
            />
          </div>
        </header>

        {/* ARTICLE LIST */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 bg-[#FAFAF6]">
          {filtered.length === 0 ? (
            <p className="text-center font-manrope text-xs text-[#77796E] py-10">
              No articles match “{query}”. Try “upload” or “quiz”.
            </p>
          ) : (
            filtered.map((article) => {
              const expanded = expandedId === article.id;
              return (
                <div
                  key={article.id}
                  className="bg-white border border-[#E8E6DC] rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? null : article.id)}
                    aria-expanded={expanded}
                    className="w-full flex items-center gap-3 px-3.5 py-3 text-left hover:bg-[#FAFBF5] transition-colors cursor-pointer"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF2E5] text-[#40572D]">
                      {article.icon}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-manrope text-xs font-bold text-[#292907] truncate">
                        {article.title}
                      </span>
                      <span className="block font-manrope text-[11px] text-[#77796E] truncate">
                        {article.intro}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#A1A397] transition-transform shrink-0 ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expanded && (
                    <div className="px-4 pb-4 pt-1 border-t border-[#EFEEE7]">
                      <ol className="space-y-2 mt-2">
                        {article.steps.map((step, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF2E5] font-manrope text-[10px] font-bold text-[#40572D] mt-0.5">
                              {i + 1}
                            </span>
                            <span className="font-manrope text-xs leading-relaxed text-[#38452E]">
                              {step}
                            </span>
                          </li>
                        ))}
                      </ol>
                      {article.tips && (
                        <div className="mt-3 bg-[#FBF4E4] border border-[#EBDDBB] rounded-lg p-2.5">
                          {article.tips.map((tip, i) => (
                            <p key={i} className="font-manrope text-[11px] leading-relaxed text-[#6B5A20]">
                              💡 {tip}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* FOOTER */}
        <footer className="shrink-0 border-t border-[#E8E6DC] bg-white px-5 py-3 space-y-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              window.dispatchEvent(new Event("gubaye:start-tour"));
            }}
            className="w-full flex items-center justify-center gap-1.5 px-4 py-2 border border-[#D8D8CC] rounded-lg font-manrope text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors cursor-pointer"
          >
            ▶ Replay the guided tour
          </button>
          <p className="font-manrope text-[11px] text-[#77796E] text-center">
            Stuck on something specific? Ask the AI assistant (bottom-right) or contact
            <span className="font-bold text-[#40572D]"> support@gubaye.org</span>.
          </p>
        </footer>
      </SheetContent>
    </Sheet>
  );
}
