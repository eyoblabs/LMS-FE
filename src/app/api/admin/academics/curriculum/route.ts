import { NextResponse } from "next/server";
import serverAxiosInstance from "@/lib/server-axios";
import { CurriculumModule, CurriculumStats } from "@/types/admin/academics";

export const dynamic = "force-dynamic";

interface BackendCourseItem {
  id: string;
  title: string;
  courseType?: string;
  titleAmharic?: string;
}

export async function GET() {
  try {
    let courses: BackendCourseItem[] = [];
    try {
      const courseRes = await serverAxiosInstance.get("/courses/", { validateStatus: () => true });
      if (courseRes.status === 200 && Array.isArray(courseRes.data?.results)) {
        courses = courseRes.data.results;
      } else if (courseRes.status === 200 && Array.isArray(courseRes.data)) {
        courses = courseRes.data;
      }
    } catch (e) {
      console.warn("Failed to fetch courses from backend for curriculum:", e);
    }

    const defaultCurriculum: CurriculumModule[] = [
      {
        id: "curr-zema-1",
        code: "ZEMA-CURR-101",
        title: "Yaredic Hymnody: Digua Fundamentals",
        titleAmharic: "ድጓ መሰረታዊ ዜማ እና ምልክት",
        programId: "prog-zema",
        programName: "Zema Bet — Liturgical Chants & Digua",
        academicYear: 1,
        semester: 1,
        credits: 4,
        lectureHours: 32,
        practicalHours: 64,
        passingScore: 75,
        totalLessons: 24,
        competencies: ["Milikit Notation", "Ge'ez Notation", "Araray Chants", "Digua Recitation"],
        prerequisites: ["Introduction to Church Tradition"],
        assessmentMethod: "Oral Chanting Exam + Written Milikit Reading",
        status: "Active",
        description: "Comprehensive foundational study of St. Yared's Digua chants, melodic notation (Milikit), and recitation modes (Ge'ez, Ezel, Araray).",
        updatedAt: "2026-09-20",
      },
      {
        id: "curr-zema-2",
        code: "ZEMA-CURR-201",
        title: "Tsome Digua & Fasting Melodies",
        titleAmharic: "ጾመ ድጓ እና የጾም ዜማዎች",
        programId: "prog-zema",
        programName: "Zema Bet — Liturgical Chants & Digua",
        academicYear: 2,
        semester: 1,
        credits: 4,
        lectureHours: 28,
        practicalHours: 60,
        passingScore: 75,
        totalLessons: 20,
        competencies: ["Great Fast Cycles", "Hosaena Hymns", "Siklet Melodies"],
        prerequisites: ["ZEMA-CURR-101"],
        assessmentMethod: "Seasonal Liturgical Chanting Performance",
        status: "Active",
        description: "Specialized liturgical chants assigned for the season of Great Lent, Passion Week (Himamat), and feast celebrations.",
        updatedAt: "2026-09-18",
      },
      {
        id: "curr-qene-1",
        code: "QENE-CURR-101",
        title: "Grammar of Ge'ez (Sewasew) & Poetry Composition",
        titleAmharic: "የግዕዝ ሰዋስው እና የቅኔ መዋቅር",
        programId: "prog-qene",
        programName: "Qene Bet — Poetry, Rhetoric & Semitic Hermeneutics",
        academicYear: 1,
        semester: 1,
        credits: 5,
        lectureHours: 45,
        practicalHours: 45,
        passingScore: 80,
        totalLessons: 30,
        competencies: ["Ge'ez Morphosyntax", "Wax & Gold (Sem-na-Worq)", "Gubae Qana Composition"],
        prerequisites: ["Basic Ge'ez Reading"],
        assessmentMethod: "Daily Oral Qene Presentation + Semitic Rhyme Exam",
        status: "Active",
        description: "Rigorous study of Ge'ez grammar, vocabulary, meter, and the classic double-entendre rhetorical framework of Wax and Gold.",
        updatedAt: "2026-09-22",
      },
      {
        id: "curr-qene-2",
        code: "QENE-CURR-201",
        title: "Advanced Qene Modes: Maweddes, Kibt & Meweset",
        titleAmharic: "የከበሩ የቅኔ አይነቶች (መወድስ፣ ክብት፣ መውሰጥ)",
        programId: "prog-qene",
        programName: "Qene Bet — Poetry, Rhetoric & Semitic Hermeneutics",
        academicYear: 2,
        semester: 2,
        credits: 5,
        lectureHours: 40,
        practicalHours: 50,
        passingScore: 80,
        totalLessons: 28,
        competencies: ["Complex Meter", "Theological Symbolism", "Spontaneous Metrical Composition"],
        prerequisites: ["QENE-CURR-101"],
        assessmentMethod: "Spontaneous Evening Debre-Damo Style Defense",
        status: "Active",
        description: "Composition of higher multi-strophe poetic forms with stringent rhythmic, theological, and alliteration constraints.",
        updatedAt: "2026-09-15",
      },
      {
        id: "curr-mets-1",
        code: "METS-CURR-101",
        title: "Old Testament Exegesis (Metsehaft Brayet)",
        titleAmharic: "የብሉይ ኪዳን ትርጓሜ (ኦሪት እና ነቢያት)",
        programId: "prog-metsihaf",
        programName: "Metsihaf Bet — Biblical Hermeneutics & Patristics",
        academicYear: 1,
        semester: 2,
        credits: 4,
        lectureHours: 48,
        practicalHours: 32,
        passingScore: 70,
        totalLessons: 32,
        competencies: ["Octateuch Interpretation", "Prophetic Types", "Typological Exegesis"],
        prerequisites: ["QENE-CURR-101"],
        assessmentMethod: "Patristic Commentary Defense + Analytical Essay",
        status: "Active",
        description: "Traditional Andemta commentary applied to the 46 Old Testament books of the Ethiopian Orthodox Biblical Canon.",
        updatedAt: "2026-09-12",
      },
      {
        id: "curr-mets-2",
        code: "METS-CURR-201",
        title: "Patristic Theology: Haymanote Abaw",
        titleAmharic: "ሃይማኖተ አበው እና የነገረ መለኮት ትምህርት",
        programId: "prog-metsihaf",
        programName: "Metsihaf Bet — Biblical Hermeneutics & Patristics",
        academicYear: 2,
        semester: 1,
        credits: 4,
        lectureHours: 48,
        practicalHours: 24,
        passingScore: 75,
        totalLessons: 26,
        competencies: ["Alexandrian Christology", "St. Cyril Hermeneutics", "Ecumenical Councils"],
        prerequisites: ["METS-CURR-101"],
        assessmentMethod: "Dogmatic Essay + Oral Andemta Discourse",
        status: "Active",
        description: "In-depth study of the Faith of the Fathers (Haymanote Abaw), St. Athanasius, St. Cyril of Alexandria, and the Council of Ephesus.",
        updatedAt: "2026-09-19",
      },
      {
        id: "curr-lit-1",
        code: "LIT-CURR-101",
        title: "The 14 Anaphoras (Qeddase) & Deaconate Order",
        titleAmharic: "አሥራ አራቱ ቅዳሴያት እና ሥርዓተ ዲቁና",
        programId: "prog-liturgy",
        programName: "Liturgical Studies & Ecclesiastical Law",
        academicYear: 1,
        semester: 1,
        credits: 3,
        lectureHours: 30,
        practicalHours: 40,
        passingScore: 80,
        totalLessons: 18,
        competencies: ["Ser'ata Qeddase", "Diaconal Prayers", "Vestments & Sacred Vessels"],
        prerequisites: ["ZEMA-CURR-101"],
        assessmentMethod: "Practical Altar Ministry Rubric Exam",
        status: "Active",
        description: "Mastery of the prayers, rubrics, and diaconal responsibilities during the Eucharistic Liturgy across the 14 historical Anaphoras.",
        updatedAt: "2026-09-21",
      },
      {
        id: "curr-can-1",
        code: "CAN-CURR-201",
        title: "Fetha Nagast: Ecclesiastical & Civil Law",
        titleAmharic: "ፍትሐ ነገሥት እና ቀኖናዊ ሕግጋት",
        programId: "prog-liturgy",
        programName: "Liturgical Studies & Ecclesiastical Law",
        academicYear: 2,
        semester: 2,
        credits: 3,
        lectureHours: 36,
        practicalHours: 20,
        passingScore: 70,
        totalLessons: 22,
        competencies: ["Canonical Jurisprudence", "Fetha Nagast Part I", "Synodical Decrees"],
        prerequisites: ["LIT-CURR-101"],
        assessmentMethod: "Canonical Case Study Analysis",
        status: "Review",
        description: "Analysis of the Law of Kings (Fetha Nagast), canon law decrees of the universal synods, and church administrative statutes.",
        updatedAt: "2026-09-14",
      },
    ];

    const stats: CurriculumStats = {
      totalModules: defaultCurriculum.length + (courses.length > 0 ? Math.min(courses.length, 4) : 0),
      activeModules: defaultCurriculum.filter((m) => m.status === "Active").length,
      totalCreditHours: defaultCurriculum.reduce((acc, m) => acc + m.credits, 0),
      totalLessons: defaultCurriculum.reduce((acc, m) => acc + m.totalLessons, 0),
    };

    return NextResponse.json({
      modules: defaultCurriculum,
      stats,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
