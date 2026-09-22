"use client";

import React, { useState, useEffect } from "react";
import { X, Search, Loader2, MessageSquarePlus } from "lucide-react";
import { MessagingContact } from "@/types/teacher";
import { useTeacherMessagingStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { TeacherConversationListSkeleton } from "../TeacherDashboardSkeleton";

interface NewConversationDialogProps {
  open: boolean;
  onClose: () => void;
}

export const NewConversationDialog = ({ open, onClose }: NewConversationDialogProps) => {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<MessagingContact | null>(null);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const { contacts, isLoadingContacts, fetchContacts, createConversation } = useTeacherMessagingStore();

  useEffect(() => {
    if (open) {
      fetchContacts();
    }
  }, [open, fetchContacts]);

  const handleClose = () => {
    setSearch("");
    setSelected(null);
    setCreateError(null);
    onClose();
  };

  const filtered = contacts.filter((c) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      c.firstName?.toLowerCase().includes(q) ||
      c.lastName?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q)
    );
  });

  // Group by role
  const teachers = filtered.filter((c) => c.role === "teacher");
  const students = filtered.filter((c) => c.role === "student");

  const handleCreate = async () => {
    if (!selected || creating) return;
    setCreating(true);
    setCreateError(null);
    const conv = await createConversation([selected.id]);
    setCreating(false);
    if (conv) {
      handleClose();
    } else {
      setCreateError(t("messaging.createFailed"));
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[rgba(41,41,7,0.25)] backdrop-blur-sm" onClick={handleClose} />

      {/* Dialog */}
      <div className="relative bg-white rounded-2xl border border-[#E8E6DC] shadow-xl w-full max-w-md mx-4 max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E6DC]">
          <div className="flex items-center gap-2">
            <MessageSquarePlus className="w-5 h-5 text-[#30402C]" />
            <h2 className="text-base font-bold text-[#292907]">{t("messaging.newConversation")}</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-lg hover:bg-[#FAFAF5] text-[#77796E] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search */}
        <div className="px-5 py-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A397]" />
            <input
              type="text"
              placeholder={t("messaging.searchByNameEmail")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
              className="w-full pl-9 pr-3 py-2.5 border border-[#E8E6DC] rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
            />
          </div>
        </div>

        {/* Contact list */}
        <div className="flex-1 overflow-y-auto px-5 pb-3">
          {isLoadingContacts && <TeacherConversationListSkeleton count={4} />}

          {!isLoadingContacts && filtered.length === 0 && (
            <div className="py-8 text-center text-xs text-[#77796E]">
              {search ? t("messaging.noContactsFound") : t("messaging.noContactsAvailable")}
            </div>
          )}

          {teachers.length > 0 && (
            <div className="mb-3">
              <h3 className="text-[10px] font-bold text-[#A1A397] uppercase tracking-wider mb-2">
                {t("messaging.teachers")}
              </h3>
              {teachers.map((c) => (
                <ContactItem
                  key={c.id}
                  contact={c}
                  selected={selected?.id === c.id}
                  onSelect={setSelected}
                />
              ))}
            </div>
          )}

          {students.length > 0 && (
            <div>
              <h3 className="text-[10px] font-bold text-[#A1A397] uppercase tracking-wider mb-2">
                {t("messaging.students")}
              </h3>
              {students.map((c) => (
                <ContactItem
                  key={c.id}
                  contact={c}
                  selected={selected?.id === c.id}
                  onSelect={setSelected}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-[#E8E6DC]">
          {createError && (
            <p className="text-xs text-[#A33A2C] bg-[#F8E3E3] rounded-lg px-3 py-2 mb-3">{createError}</p>
          )}
          <button
            type="button"
            onClick={handleCreate}
            disabled={!selected || creating}
            className="w-full py-2.5 bg-[#30402C] text-white text-xs font-bold rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {creating ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <>{t("messaging.startConversationWith", { name: selected ? [selected.firstName, selected.lastName].filter(Boolean).join(" ") || selected.email || "..." : "..." })}</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const ContactItem = ({
  contact,
  selected,
  onSelect,
}: {
  contact: MessagingContact;
  selected: boolean;
  onSelect: (c: MessagingContact) => void;
}) => {
  const initials = [contact.firstName?.[0], contact.lastName?.[0]]
    .filter(Boolean)
    .join("")
    .toUpperCase() || contact.email?.[0]?.toUpperCase() || "?";

  return (
    <button
      type="button"
      onClick={() => onSelect(contact)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer mb-1 ${
        selected ? "bg-[#F0F3E8] ring-1 ring-[#30402C]" : "hover:bg-[#FAFAF5]"
      }`}
    >
      <div className="w-8 h-8 rounded-full bg-[#30402C] flex items-center justify-center text-white text-xs font-bold shrink-0">
        {contact.profilePicture ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={contact.profilePicture} alt="" className="w-full h-full rounded-full object-cover" />
        ) : (
          initials
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-bold text-[#292907] truncate">
          {[contact.firstName, contact.lastName].filter(Boolean).join(" ") || contact.email}
        </div>
        <div className="text-[10px] text-[#77796E] truncate">
          {contact.email}
          {contact.role && <span className="ml-1.5 capitalize text-[#A1A397]">({contact.role})</span>}
        </div>
      </div>
    </button>
  );
};
