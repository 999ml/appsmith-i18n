import React from "react";
import { useTranslation } from "react-i18next";
import {
  Button,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@appsmith/ads";

interface LanguageSwitcherProps {
  className?: string;
  size?: "small" | "middle" | "large";
  showIcon?: boolean;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className,
  size = "middle",
  showIcon = true,
}) => {
  const { i18n } = useTranslation();

  const languageCodes = [
    "en",
    "zh",
    "fr",
    "es",
    "de",
    "ja",
    "ko",
    "pt",
    "ru",
    "ar",
  ] as const;

  const getLanguageDisplayName = (code: string, locale: string) => {
    try {
      return (
        new Intl.DisplayNames([locale], { type: "language" }).of(code) || code
      );
    } catch {
      return code;
    }
  };

  const languages = languageCodes.map((code) => ({
    code,
    nativeName: getLanguageDisplayName(code, code),
    englishName: getLanguageDisplayName(code, "en"),
  }));

  const handleSelect = async (value?: string) => {
    if (!value) return;
    if (value === selected.code) return;
    try {
      window.localStorage?.setItem("appsmith-language", value);
    } catch {}
    await i18n.changeLanguage(value);
    window.location.reload();
  };

  const resolvedLanguage = (i18n.resolvedLanguage || i18n.language || "")
    .trim()
    .toLowerCase();
  const selectedCode =
    resolvedLanguage.split("-")[0]?.split("_")[0] || languageCodes[0];
  const selected =
    languages.find((l) => l.code === selectedCode) || languages[0];

  const selectedLabel =
    selected.code === "zh" ? "中文" : selected.code.toUpperCase();
  const triggerSize: "sm" | "md" | "lg" =
    size === "small" ? "sm" : size === "large" ? "lg" : "md";

  return (
    <div
      className={className}
      style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
    >
      <Menu>
        <MenuTrigger>
          <Button
            kind="tertiary"
            size={triggerSize}
            startIcon={showIcon ? "global-line" : undefined}
          >
            {selectedLabel}
          </Button>
        </MenuTrigger>
        <MenuContent>
          {languages.map((language) => (
            <MenuItem
              id={language.code}
              key={language.code}
              onSelect={() => handleSelect(language.code)}
            >
              {language.nativeName} ({language.englishName})
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </div>
  );
};

export default LanguageSwitcher;
