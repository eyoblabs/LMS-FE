"use client";

import React from 'react';
import { Eye, EyeOff, Copy, RefreshCw } from 'lucide-react';
import { usePasswordGenerator } from '@/hooks/usePasswordGenerator';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/types';

interface PasswordGeneratorFieldProps {
  value: string;
  onChange: (value: string) => void;
  isSubmitting: boolean;
  label?: TranslationKey; // i18n key for field label
}

/**
 * Reusable password field component with auto-generation, copy, and visibility toggle
 * Displays highlighted box with generated password before form submission
 */
export function PasswordGeneratorField({
  value,
  onChange,
  isSubmitting,
  label = 'adminTeachers.invite.tempPassword' as const,
}: PasswordGeneratorFieldProps) {
  const { t } = useI18n();
  const { password, showPassword, isCopied, generate, toggleVisibility, copyToClipboard } =
    usePasswordGenerator();

  // Sync internal password with parent onChange
  React.useEffect(() => {
    if (password) {
      onChange(password);
    }
  }, [password, onChange]);

  const displayPassword = value || '';
  const inputClass =
    'w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C]';

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
        {t(label)}
      </label>

      {/* Password Input Field */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type={showPassword ? 'text' : 'password'}
            value={displayPassword}
            onChange={(e) => onChange(e.target.value)}
            placeholder={t('adminTeachers.invite.passwordPlaceholder')}
            disabled={isSubmitting}
            className={`${inputClass} pr-10 disabled:opacity-50 disabled:cursor-not-allowed`}
          />
          {displayPassword && (
            <button
              type="button"
              onClick={toggleVisibility}
              disabled={isSubmitting}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A8272] hover:text-[#1E281C] dark:hover:text-[#ECE9DD] transition-colors disabled:opacity-50"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Generate Button */}
        <button
          type="button"
          onClick={generate}
          disabled={isSubmitting}
          className="px-3 py-2 bg-[#556B3A] hover:bg-[#40572D] disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          {t('adminTeachers.invite.generatePassword')}
        </button>
      </div>

      {/* Password Requirements Helper */}
      {!displayPassword && (
        <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">
          {t('adminTeachers.invite.passwordHint')}
        </p>
      )}

      {/* Generated Password Display Box */}
      {displayPassword && (
        <div className="p-3 bg-[#F0F8F4] dark:bg-[#1F2E25] border border-[#D4E8DC] dark:border-[#2F4338] rounded-xl flex items-center justify-between gap-2">
          <div className="flex-1">
            <p className="text-xs font-semibold text-[#40572D] dark:text-[#A9E8B8] mb-1">
              {t('adminTeachers.invite.generatedPassword')}
            </p>
            <p className="text-xs font-mono text-[#1E281C] dark:text-[#ECE9DD] break-all">
              {displayPassword}
            </p>
          </div>

          {/* Copy Button */}
          <button
            type="button"
            onClick={copyToClipboard}
            disabled={isSubmitting}
            className="flex-shrink-0 p-2 bg-[#40572D] hover:bg-[#30402C] disabled:opacity-50 text-white rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
            title={t('adminTeachers.invite.copyPassword')}
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Copied Confirmation */}
      {isCopied && (
        <p className="text-xs text-[#40572D] dark:text-[#A9E8B8] font-semibold animate-pulse">
          ✓ {t('adminTeachers.invite.passwordCopied')}
        </p>
      )}
    </div>
  );
}
