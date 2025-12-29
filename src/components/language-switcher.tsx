"use client";

import { useI18n } from "@/context/i18n";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { languages } from "@/locales/languages";

export function LanguageSwitcher() {
  const { language, setLanguage } = useI18n();

  return (
    <Select value={language} onValueChange={setLanguage}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select Language" />
      </SelectTrigger>
      <SelectContent>
        {Object.keys(languages).map((lang) => (
          <SelectItem key={lang} value={lang}>
            {languages[lang as keyof typeof languages].name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
