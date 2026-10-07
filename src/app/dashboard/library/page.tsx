"use client";

import React, { useState, useEffect } from "react";
import { BookOpen, Search, Download } from "lucide-react";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { useI18n } from "@/i18n";
import { DigitalLibrarySkeleton } from "@/components/dashboard/student/library/DigitalLibrarySkeleton";

interface LibraryItem {
  id: string;
  title: string;
  category: string;
  author: string;
  format: string;
  pages: number;
}

const SEED_MANUSCRIPTS: LibraryItem[] = [
  { id: "1", title: "መጽሐፈ ሄኖክ (Book of Enoch)", category: "Manuscript", author: "Patriarchal Tradition", format: "PDF", pages: 128 },
  { id: "2", title: "ግጻዌና ጾመ ድጓ (Gitsawe & Tsome Digua)", category: "Liturgical", author: "Saint Yared", format: "PDF", pages: 340 },
  { id: "3", title: "መጽሐፈ ቅዳሴ (Liturgy of the Church)", category: "Liturgical", author: "Holy Fathers", format: "PDF", pages: 215 },
  { id: "4", title: "ሃይማኖተ አበው (Faith of the Fathers)", category: "Theology", author: "Ecumenical Synods", format: "PDF", pages: 412 },
  { id: "5", title: "መጽሐፈ አክሲማሮስ (Aksimaros)", category: "Theology", author: "St. Epiphanius", format: "PDF", pages: 96 },
  { id: "6", title: "የግዕዝ ሰዋስው መማሪያ (Ge'ez Grammar)", category: "Language", author: "Aleka Kidane Wold", format: "PDF", pages: 184 },
];

export default function StudentDigitalLibraryPage() {
  const { ready, allowed } = useRoleGuard(["student", "committee", "admission"]);
  const { language } = useI18n();
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (!ready || !allowed || isLoading) {
    return <DigitalLibrarySkeleton />;
  }

  const isAm = language === "am";
  const categories = ["All", "Manuscript", "Liturgical", "Theology", "Language"];
  const filtered = SEED_MANUSCRIPTS.filter((item) => {
    const matchesCat = selectedCat === "All" || item.category === selectedCat;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || item.author.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12 font-manrope">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bricolage font-bold text-[#1A2016] dark:text-[#ECF0E7]">
            {isAm ? "ዲጂታል ቤተ መጻሕፍት" : "Digital Library"}
          </h1>
          <p className="text-xs sm:text-sm text-[#707669] dark:text-[#A4AB9D] mt-1">
            {isAm ? "የጥንታዊ የብራና ጽሑፎችን እና የመማሪያ ምንጮችን ያግኙ።" : "Access classical manuscripts, liturgical texts, and learning references."}
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#707669]" />
          <input
            type="text"
            placeholder={isAm ? "መጻሕፍትን ይፈልጉ..." : "Search repository..."}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl bg-white dark:bg-[#1E261B] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7]"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition shrink-0 cursor-pointer ${
              selectedCat === cat ? "bg-[#30402C] text-white" : "bg-white dark:bg-[#1E261B] text-[#707669] border border-[#E8E6DC] dark:border-[#2A3624]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <div key={item.id} className="rounded-2xl border border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#1C2218] p-5 shadow-2xs hover:border-[#D9A441]/50 transition flex flex-col justify-between">
            <div className="flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-[#30402C]/10 text-[#30402C] dark:text-[#D9A441] shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="space-y-1 min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D9A441]">{item.category}</span>
                <h4 className="text-sm font-bold text-[#1A2016] dark:text-[#ECF0E7] truncate">{item.title}</h4>
                <p className="text-xs text-[#707669] dark:text-[#A4AB9D]">{item.author}</p>
              </div>
            </div>
            <div className="pt-4 mt-3 border-t border-[#E8E6DC]/60 dark:border-[#2A3624]/60 flex items-center justify-between text-xs">
              <span className="text-[11px] text-[#8C9284]">{item.pages} pages · {item.format}</span>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold bg-[#F5F4EE] dark:bg-[#252E20] text-[#30402C] dark:text-[#C5D8B8] hover:bg-[#30402C] hover:text-white transition"
              >
                <Download className="w-3.5 h-3.5" /> View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
