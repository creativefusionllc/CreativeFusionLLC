"use client"

import { useState, useEffect } from "react"
import { Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "ar", name: "العربية", flag: "🇦🇪" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
  { code: "ur", name: "اردو", flag: "🇵🇰" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "es", name: "Español", flag: "🇪🇸" },
]

export function SimpleLanguageSwitcher() {
  const [currentLang, setCurrentLang] = useState("en")

  useEffect(() => {
    // Load saved language from localStorage
    const saved = localStorage.getItem("language")
    if (saved) {
      setCurrentLang(saved)
      document.documentElement.lang = saved
      if (saved === "ar" || saved === "ur") {
        document.documentElement.dir = "rtl"
      } else {
        document.documentElement.dir = "ltr"
      }
    }
  }, [])

  const handleLanguageChange = (langCode: string) => {
    setCurrentLang(langCode)
    localStorage.setItem("language", langCode)
    document.documentElement.lang = langCode

    // Set RTL for Arabic and Urdu
    if (langCode === "ar" || langCode === "ur") {
      document.documentElement.dir = "rtl"
    } else {
      document.documentElement.dir = "ltr"
    }

    // Reload to apply translations
    window.location.reload()
  }

  const currentLanguage = languages.find((lang) => lang.code === currentLang) || languages[0]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2">
          <Globe className="h-4 w-4 text-ring" />
          <span className="hidden md:inline text-primary">
            {currentLanguage.flag} {currentLanguage.name}
          </span>
          <span className="md:hidden">{currentLanguage.flag}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {languages.map((lang) => (
          <DropdownMenuItem key={lang.code} onClick={() => handleLanguageChange(lang.code)} className="cursor-pointer">
            <span className="mr-2">{lang.flag}</span>
            {lang.name}
            {currentLang === lang.code && <span className="ml-auto text-primary">✓</span>}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
