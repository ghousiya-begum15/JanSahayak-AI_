"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

const languages = [
  { code: "en", name: "English", flag: "🇬🇧", nativeName: "English", gradient: "from-blue-600 to-red-600" },
  { code: "hi", name: "हिंदी", flag: "🇮🇳", nativeName: "हिंदी", gradient: "from-orange-500 to-green-600" },
  { code: "bn", name: "বাংলা", flag: "🇮🇳", nativeName: "বাংলা", gradient: "from-orange-500 to-green-600" },
  { code: "ta", name: "தமிழ்", flag: "🇮🇳", nativeName: "தமிழ்", gradient: "from-orange-500 to-green-600" },
  { code: "te", name: "తెలుగు", flag: "🇮🇳", nativeName: "తెలుగు", gradient: "from-orange-500 to-green-600" },
  { code: "mr", name: "मराठी", flag: "🇮🇳", nativeName: "मराठी", gradient: "from-orange-500 to-green-600" },
  { code: "gu", name: "ગુજરાતી", flag: "🇮🇳", nativeName: "ગુજરાતી", gradient: "from-orange-500 to-green-600" },
  { code: "kn", name: "ಕನ್ನಡ", flag: "🇮🇳", nativeName: "ಕನ್ನಡ", gradient: "from-orange-500 to-green-600" },
]

interface LanguageSelectorProps {
  onLanguageSelect: (language: string) => void
  onBack: () => void
}

export function LanguageSelector({ onLanguageSelect, onBack }: LanguageSelectorProps) {
  const [selectedLanguage, setSelectedLanguage] = useState("en")

  const handleLanguageClick = (langCode: string) => {
    setSelectedLanguage(langCode)
  }

  const handleContinue = () => {
    onLanguageSelect(selectedLanguage)
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="flex items-center p-4 bg-white border-b border-gray-200">
        <Button variant="ghost" size="sm" onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="flex-1 text-center text-lg font-semibold text-gray-900">Select Language</h1>
        <div className="w-9" /> {/* Spacer for centering */}
      </div>

      <div className="flex-1 p-4">
        <p className="text-center text-gray-600 mb-6 text-sm">Please select your preferred language.</p>

        <div className="grid grid-cols-2 gap-4">
          {languages.map((lang) => (
            <div
              key={lang.code}
              onClick={() => handleLanguageClick(lang.code)}
              className={`
                relative p-4 rounded-lg border-2 cursor-pointer transition-all
                ${
                  selectedLanguage === lang.code
                    ? "border-red-500 bg-red-50"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }
              `}
            >
              <div className="flex flex-col items-center gap-3">
                <div
                  className={`
                  w-12 h-12 rounded-full bg-gradient-to-br ${lang.gradient} 
                  flex items-center justify-center shadow-lg border-2 border-white
                  ${selectedLanguage === lang.code ? "scale-110" : "scale-100"}
                  transition-transform duration-200
                `}
                >
                  <span className="text-xl filter drop-shadow-sm">{lang.flag}</span>
                </div>
                <span
                  className={`
                  text-sm font-medium text-center leading-tight
                  ${selectedLanguage === lang.code ? "text-red-700" : "text-gray-900"}
                `}
                >
                  {lang.nativeName}
                </span>
              </div>

              <div className="absolute top-3 right-3">
                <div
                  className={`
                  w-5 h-5 rounded-full border-2 flex items-center justify-center
                  ${selectedLanguage === lang.code ? "border-red-500 bg-red-500" : "border-gray-300 bg-white"}
                `}
                >
                  {selectedLanguage === lang.code && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <Button
          onClick={handleContinue}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-medium"
          disabled={!selectedLanguage}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
