"use client"

import { useState } from "react"
import { ChatInterface } from "@/components/chat-interface"
import { LanguageSelector } from "@/components/language-selector"
import { QuickActions } from "@/components/quick-actions"
import { WelcomeScreen } from "@/components/welcome-screen"
import { InteractionMode } from "@/components/interaction-mode"
import { VoiceListening } from "@/components/voice-listening"

export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState<
    "welcome" | "language" | "interaction" | "voiceListening" | "quickActions" | "chat"
  >("welcome")
  const [selectedLanguage, setSelectedLanguage] = useState<string>("")
  const [interactionMode, setInteractionMode] = useState<"voice" | "text">("text")
  const [voiceSelectedCategory, setVoiceSelectedCategory] = useState<string | null>(null)
  const [showVoiceSelection, setShowVoiceSelection] = useState(false)

  const getHeaderText = () => {
    const translations = {
      en: {
        title: "Jan Sahayak AI",
        subtitle: "Your Digital Assistant for Government Schemes",
        description: "सरकारी योजनाओं के लिए आपका डिजिटल सहायक",
      },
      hi: {
        title: "जन सहायक AI",
        subtitle: "सरकारी योजनाओं के लिए आपका डिजिटल सहायक",
        description: "Your Digital Assistant for Government Schemes",
      },
      bn: {
        title: "জন সহায়ক AI",
        subtitle: "সরকারি প্রকল্পের জন্য আপনার ডিজিটাল উত্বাহক",
        description: "Your Digital Assistant for Government Schemes",
      },
      ta: {
        title: "ஜன சஹாயக் AI",
        subtitle: "அரசு திட்டங்களுக்கான உங்கள் டிஜிட்டல் உதவியாளர்",
        description: "Your Digital Assistant for Government Schemes",
      },
      te: {
        title: "జన సహాయక్ AI",
        subtitle: "ప్రభుత్వ పథకాలకు మీ డిజిటల్ సహాయకుడు",
        description: "Your Digital Assistant for Government Schemes",
      },
      mr: {
        title: "जन सहायक AI",
        subtitle: "सरकारी योजनांसाठी तुमचा डिजिटल सहाय्यक",
        description: "Your Digital Assistant for Government Schemes",
      },
      gu: {
        title: "જન સહાયક AI",
        subtitle: "સરકારી યોજનાઓ માટે તમારો ડિજિટલ સહાયક",
        description: "Your Digital Assistant for Government Schemes",
      },
      kn: {
        title: "ಜನ ಸಹಾಯಕ AI",
        subtitle: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗಾಗಿ ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸಹಾಯಕ",
        description: "Your Digital Assistant for Government Schemes",
      },
    }
    return translations[selectedLanguage as keyof typeof translations] || translations.en
  }

  const handleGetStarted = () => {
    setCurrentScreen("language")
  }

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language)
    setCurrentScreen("interaction")
  }

  const handleBackToWelcome = () => {
    setCurrentScreen("welcome")
  }

  const handleBackToLanguage = () => {
    setCurrentScreen("language")
  }

  const handleInteractionModeSelect = (mode: "voice" | "text") => {
    setInteractionMode(mode)
    if (mode === "voice") {
      setCurrentScreen("voiceListening")
    } else {
      setCurrentScreen("quickActions")
    }
  }

  const handleVoiceListeningComplete = () => {
    setCurrentScreen("quickActions")
  }

  const handleVoiceCategorySelect = (categoryId: string) => {
    console.log("[v0] Voice category selected:", categoryId)
    setVoiceSelectedCategory(categoryId)
    setShowVoiceSelection(true)
    setCurrentScreen("quickActions")
  }

  const handleBackToInteraction = () => {
    setCurrentScreen("interaction")
  }

  const handleQuickActionSelect = () => {
    setShowVoiceSelection(false)
    setVoiceSelectedCategory(null)
    setCurrentScreen("chat")
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div
        className="w-full max-w-sm h-[800px] bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200"
        style={{ aspectRatio: "9/16" }}
      >
        <div className="h-6 bg-black flex items-center justify-center">
          <div className="flex items-center space-x-1">
            <div className="w-4 h-2 bg-white rounded-sm opacity-60"></div>
            <div className="w-4 h-2 bg-white rounded-sm opacity-80"></div>
            <div className="w-4 h-2 bg-white rounded-sm"></div>
            <span className="text-white text-xs ml-2">9:41</span>
            <div className="ml-auto flex items-center space-x-1">
              <div className="w-4 h-2 bg-white rounded-sm"></div>
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
        </div>

        <main className="h-full bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
          {currentScreen !== "welcome" &&
            currentScreen !== "language" &&
            currentScreen !== "interaction" &&
            currentScreen !== "voiceListening" && (
              <header className="text-center py-8 px-6 flex-shrink-0 bg-white/80 backdrop-blur-sm">
                <h1 className="text-3xl font-bold text-gray-800 mb-3 text-balance">{getHeaderText().title}</h1>
                <p className="text-lg text-gray-600 mb-2 text-pretty">{getHeaderText().subtitle}</p>
                <p className="text-sm text-gray-500 text-pretty">{getHeaderText().description}</p>
              </header>
            )}

          <div className="flex-1 px-6 pb-6 overflow-y-auto">
            {currentScreen === "welcome" && <WelcomeScreen onGetStarted={handleGetStarted} />}

            {currentScreen === "language" && (
              <LanguageSelector onLanguageSelect={handleLanguageSelect} onBack={handleBackToWelcome} />
            )}

            {currentScreen === "interaction" && (
              <InteractionMode
                selectedLanguage={selectedLanguage}
                onModeSelect={handleInteractionModeSelect}
                onBack={handleBackToLanguage}
              />
            )}

            {currentScreen === "voiceListening" && (
              <VoiceListening
                selectedLanguage={selectedLanguage}
                onBack={handleBackToInteraction}
                onCategorySelect={handleVoiceCategorySelect}
              />
            )}

            {currentScreen === "quickActions" && (
              <QuickActions
                selectedLanguage={selectedLanguage}
                onActionSelect={handleQuickActionSelect}
                voiceSelectedCategory={voiceSelectedCategory}
                showVoiceSelection={showVoiceSelection}
              />
            )}

            {currentScreen === "chat" && <ChatInterface selectedLanguage={selectedLanguage} />}
          </div>
        </main>
      </div>
    </div>
  )
}
