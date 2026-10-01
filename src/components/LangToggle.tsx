"use client"

import * as React from "react"
import { Globe } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useI18n } from "@/i18n"
import { Language } from "@/i18n/types"

export function LangToggle() {
  const { language, setLanguage, t } = useI18n()

  const options: { value: Language; native: string; english: string }[] = [
    { value: "en", native: t("lang.englishNative"), english: t("lang.english") },
    { value: "am", native: t("lang.amharicNative"), english: t("lang.amharic") },
  ]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-11 w-11 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-foreground"
        >
          <Globe className="h-5 w-5" />
          <span className="sr-only" suppressHydrationWarning>{t("lang.toggleLabel")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{t("lang.menuLabel")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={language} onValueChange={(v) => setLanguage(v as Language)}>
          {options.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value} className="flex-col items-start gap-0.5">
              <span className="font-medium">{option.native}</span>
              <span className="text-xs text-muted-foreground">{option.english}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
