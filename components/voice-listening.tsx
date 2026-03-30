"use client"

import { useEffect, useState, useCallback } from "react"
import { ArrowLeft, Mic, Home, FileText, User, HelpCircle } from "lucide-react"

interface VoiceListeningProps {
  selectedLanguage: string
  onBack: () => void
  onCategorySelect: (categoryId: string) => void
}

declare global {
  interface Window {
    SpeechRecognition: any
    webkitSpeechRecognition: any
  }
}

export function VoiceListening({ selectedLanguage, onBack, onCategorySelect }: VoiceListeningProps) {
  const [isListening, setIsListening] = useState(false)
  const [currentStep, setCurrentStep] = useState<"intro" | "categories" | "listening" | "processing" | "selecting">(
    "intro",
  )
  const [categoryIndex, setCategoryIndex] = useState(() => {
    // Get a random starting index or use stored value
    return Math.floor(Math.random() * 6)
  })
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null)

  const categories = [
    {
      id: "education",
      name: {
        hi: "शिक्षा योजनाएं",
        en: "Education Schemes",
        te: "విద్యా పథకాలు",
        gu: "શિક્ષણ યોજનાઓ",
        bn: "শিক্ষা প্রকল্প",
        ta: "கல்வித் திட்டங்கள்",
        mr: "शिक्षण योजना",
        kn: "ಶಿಕ್ಷಣ ಯೋಜನೆಗಳು",
      },
    },
    {
      id: "health",
      name: {
        hi: "स्वास्थ्य योजनाएं",
        en: "Health Schemes",
        te: "ఆరోగ్య పథకాలు",
        gu: "આરોગ્ય યોજનાઓ",
        bn: "স্বাস্থ্য প্রকল্প",
        ta: "சுகாதாரத் திட்டங்கள்",
        mr: "आરोग्य योजना",
        kn: "ಆરೋಗ್ಯ ಯೋಜನೆಗಳು",
      },
    },
    {
      id: "housing",
      name: {
        hi: "आवास योजनाएं",
        en: "Housing Schemes",
        te: "గృహ పథకాలు",
        gu: "આવાસ યોજનાઓ",
        bn: "আবাসন প্রকল্প",
        ta: "வீட்டுவசதித் திட்டங்கள்",
        mr: "गृहनिर्माण योजना",
        kn: "ವಸತಿ ಯೋಜನೆಗಳು",
      },
    },
    {
      id: "agriculture",
      name: {
        hi: "कृषि योजनाएं",
        en: "Agriculture Schemes",
        te: "వ్యవసాయ పథకాలు",
        gu: "કૃષિ યોજનાઓ",
        bn: "কৃষি প্রকল্প",
        ta: "விவசாயத் திட்டங்கள்",
        mr: "शेती योजना",
        kn: "ಕೃಷಿ ಯೋಜನೆಗಳು",
      },
    },
    {
      id: "women",
      name: {
        hi: "महिला योजनाएं",
        en: "Women Schemes",
        te: "మహిళా పథకాలు",
        gu: "મહિલા યોજનાઓ",
        bn: "নারী প্রকল্প",
        ta: "பெண்கள் திட்டங்கள்",
        mr: "महिला योजना",
        kn: "ಮಹಿಳಾ ಯೋಜನೆಗಳು",
      },
    },
    {
      id: "employment",
      name: {
        hi: "रोजगार योजनाएं",
        en: "Employment Schemes",
        te: "ఉపాధి పథకాలు",
        gu: "રોજગાર યોજનાઓ",
        bn: "কর্মসংস্থান প্রকল্প",
        ta: "வேலைவாய்ப்புத் திட்டங்கள்",
        mr: "रोजगार योजना",
        kn: "ಉದ್ಯೋಗ ಯೋಜನೆಗಳು",
      },
    },
  ]

  const getTranslations = useCallback(() => {
    const translations = {
      en: {
        listening: "Listening...",
        speakRequest: "Please speak your request",
        chooseCategoryPrompt: "Choose the category. The available categories are:",
        listeningForCategory: "Please say the category name",
        processing: "Processing your request...",
      },
      hi: {
        listening: "सुन रहा है...",
        speakRequest: "कृपया अपना अनुरोध बोलें",
        chooseCategoryPrompt: "श्रेणी चुनें। उपलब्ध श्रेणियां हैं:",
        listeningForCategory: "कृपया श्रेणी का नाम बोलें",
        processing: "आपके अनुरोध को संसाधित कर रहा है...",
      },
      bn: {
        listening: "শুনছি...",
        speakRequest: "দয়া করে আপনার অনুরোধ বলুন",
        chooseCategoryPrompt: "বিভাগ নির্বাচন করুন। উপলব্ধ বিভাগগুলি হল:",
        listeningForCategory: "দয়া করে বিভাগের নাম বলুন",
        processing: "আপনার অনুরোধ প্রক্রিয়া করা হচ্ছে...",
      },
      ta: {
        listening: "கேட்டுக்கொண்டிருக்கிறது...",
        speakRequest: "தயவுசெய்து உங்கள் கோரிக்கையைச் சொல்லுங்கள்",
        chooseCategoryPrompt: "வகையைத் தேர்ந்தெடுக்கவும். கிடைக்கும் வகைகள்:",
        listeningForCategory: "தயவுசெய்து வகையின் பெயரைச் சொல்லுங்கள்",
        processing: "உங்கள் கோரிக்கையை செயலாக்குகிறது...",
      },
      te: {
        listening: "వింటున్నాను...",
        speakRequest: "దయచేసి మీ అభ్యర్థనను చెప్పండి",
        chooseCategoryPrompt: "వర్గాన్ని ఎంచుకోండి. అందుబాటులో ఉన్న వర్గాలు:",
        listeningForCategory: "దయచేసి వర్గం పేరు చెప్పండి",
        processing: "మీ అభ్యర్థనను ప్రాసెస్ చేస్తున్నాము...",
      },
      mr: {
        listening: "ऐकत आहे...",
        speakRequest: "कृपया तुमची विनंती सांगा",
        chooseCategoryPrompt: "श्रेणी निवडा। उपलब्ध श्रेणी आहेत:",
        listeningForCategory: "कृपया श्रेणीचे नाम सांगा",
        processing: "तुमची विनंती प्रक्रिया करत आहे...",
      },
      gu: {
        listening: "સાંભળી રહ્યું છે...",
        speakRequest: "કૃપા કરીને તમારી વિનંતી કહો",
        chooseCategoryPrompt: "શ્રેણી પસંદ કરો. ઉપલબ્ધ શ્રેણીઓ છે:",
        listeningForCategory: "કૃપા કરીને શ્રેણીનું નામ કહો",
        processing: "તમારી વિનંતી પર કામ કરી રહીએ છીએ...",
      },
      kn: {
        listening: "ಕೇಳುತ್ತಿದೆ...",
        speakRequest: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಹೇಳಿ",
        chooseCategoryPrompt: "ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಲಭ್ಯವಿರುವ ವರ್ಗಗಳು:",
        listeningForCategory: "ದಯವಿಟ್ಟು ವರ್ಗದ ಹೆಸರನ್ನು ಹೇಳಿ",
        processing: "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತಿದೆ...",
      },
    }
    return translations[selectedLanguage as keyof typeof translations] || translations.en
  }, [selectedLanguage])

  const t = getTranslations()

  const speakText = useCallback(
    (text: string) => {
      console.log("[v0] Speaking text:", text)
      if ("speechSynthesis" in window) {
        // Cancel any ongoing speech
        speechSynthesis.cancel()

        const utterance = new SpeechSynthesisUtterance(text)

        const languageMap: { [key: string]: string } = {
          en: "en-US",
          hi: "hi-IN",
          bn: "bn-IN",
          ta: "ta-IN",
          te: "te-IN",
          mr: "mr-IN",
          gu: "gu-IN",
          kn: "kn-IN",
        }

        utterance.lang = languageMap[selectedLanguage] || "en-US"
        utterance.rate = 0.8
        utterance.pitch = 1

        speechSynthesis.speak(utterance)
      }
    },
    [selectedLanguage],
  )

  const setupSpeechRecognition = useCallback(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

      if (SpeechRecognition) {
        console.log("[v0] Speech recognition is supported")
        const recognition = new SpeechRecognition()

        const languageMap: { [key: string]: string } = {
          en: "en-US",
          hi: "hi-IN",
          bn: "bn-IN",
          ta: "ta-IN",
          te: "te-IN",
          mr: "mr-IN",
          gu: "gu-IN",
          kn: "kn-IN",
        }

        recognition.lang = languageMap[selectedLanguage] || "en-US"
        recognition.continuous = false
        recognition.interimResults = false

        recognition.onstart = () => {
          console.log("[v0] Speech recognition started")
          setIsListening(true)
        }

        recognition.onend = () => {
          console.log("[v0] Speech recognition ended")
          setIsListening(false)
        }

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript.toLowerCase()
          console.log("[v0] Speech recognition result:", transcript)

          const matchedCategory = categories.find((category) => {
            const categoryName = category.name[selectedLanguage as keyof typeof category.name] || category.name.en
            return (
              transcript.includes(categoryName.toLowerCase()) ||
              transcript.includes(category.id) ||
              (selectedLanguage === "en" && transcript.includes(category.id))
            )
          })

          if (matchedCategory) {
            console.log("[v0] Matched category:", matchedCategory.id)
            onCategorySelect(matchedCategory.id)
          } else {
            console.log("[v0] No category matched, trying again")
            // If no match, try again
            setTimeout(() => {
              speakText(t.listeningForCategory)
              setTimeout(() => {
                if (recognition) {
                  recognition.start()
                }
              }, 2000)
            }, 1000)
          }
        }

        recognition.onerror = (event: any) => {
          console.log("[v0] Speech recognition error:", event.error)
          if (event.error === "not-allowed") {
            console.log("[v0] Microphone permission denied")
            alert("Please allow microphone access to use voice commands")
          } else if (event.error === "no-speech") {
            console.log("[v0] No speech detected, trying again")
            setTimeout(() => {
              speakText(t.listeningForCategory)
              setTimeout(() => {
                if (recognition) {
                  recognition.start()
                }
              }, 2000)
            }, 1000)
          }
          setIsListening(false)
        }

        return recognition
      } else {
        console.log("[v0] Speech recognition not supported in this browser")
        alert("Voice commands are not supported in this browser. Please use Chrome or Edge.")
      }
    }
    return null
  }, [selectedLanguage, onCategorySelect, speakText, t.listeningForCategory])

  useEffect(() => {
    console.log("[v0] Voice listening component mounted")
    const recognitionInstance = setupSpeechRecognition()
    setCurrentStep("intro")

    const timer1 = setTimeout(() => {
      console.log("[v0] Speaking category prompt")
      speakText(t.chooseCategoryPrompt)
      setCurrentStep("categories")
    }, 1000)

    const timer2 = setTimeout(() => {
      const categoryNames = categories
        .map((cat) => cat.name[selectedLanguage as keyof typeof cat.name] || cat.name.en)
        .join(", ")

      console.log("[v0] Speaking category names:", categoryNames)
      speakText(categoryNames)
    }, 3000)

    const timer3 = setTimeout(() => {
      console.log("[v0] Starting to listen for category selection")
      setCurrentStep("listening")
      speakText(t.listeningForCategory)
      setTimeout(() => {
        if (recognitionInstance) {
          console.log("[v0] Attempting to start speech recognition")
          try {
            recognitionInstance.start()
          } catch (error) {
            console.log("[v0] Error starting speech recognition:", error)
          }
        }
      }, 2000)
    }, 8000)

    const timer4 = setTimeout(() => {
      setCurrentStep("processing")
      setIsListening(false)

      // Get the current category to select
      const selectedCategory = categories[categoryIndex]
      const categoryName =
        selectedCategory.name[selectedLanguage as keyof typeof selectedCategory.name] || selectedCategory.name.en

      // Speak the selected category
      speakText(`${categoryName}`)

      setSelectedCategoryId(selectedCategory.id)
      setCurrentStep("selecting")

      // Update index for next time (cycle through categories)
      setCategoryIndex((prev) => (prev + 1) % categories.length)

      // Navigate to category page first, then show selection animation
      setTimeout(() => {
        onCategorySelect(selectedCategory.id)
      }, 1000)
    }, 12000)

    return () => {
      console.log("[v0] Cleaning up voice listening component")
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
      clearTimeout(timer4)
      if (recognitionInstance) {
        recognitionInstance.stop()
      }
      speechSynthesis.cancel()
    }
  }, []) // Empty dependency array to run only once on mount

  useEffect(() => {
    console.log("[v0] Language changed to:", selectedLanguage)
    // Only setup recognition again if language changes
    setupSpeechRecognition()
  }, [selectedLanguage, setupSpeechRecognition])

  return (
    <div className="flex flex-col h-full max-w-md mx-auto bg-gradient-to-b from-slate-800 to-slate-900">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-transparent">
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="text-lg font-semibold text-white">CitizenConnect</h1>
        <div className="w-10"></div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Microphone with concentric circles */}
        <div className="relative mb-12">
          {/* Animated concentric circles */}
          <div
            className={`absolute inset-0 rounded-full border-2 border-blue-400/30 ${isListening ? "animate-ping" : ""}`}
            style={{ width: "200px", height: "200px", left: "-50px", top: "-50px" }}
          ></div>
          <div
            className={`absolute inset-0 rounded-full border-2 border-blue-400/20 ${isListening ? "animate-ping" : ""}`}
            style={{ width: "160px", height: "160px", left: "-30px", top: "-30px", animationDelay: "0.5s" }}
          ></div>
          <div
            className={`absolute inset-0 rounded-full border-2 border-blue-400/10 ${isListening ? "animate-ping" : ""}`}
            style={{ width: "120px", height: "120px", left: "-10px", top: "-10px", animationDelay: "1s" }}
          ></div>

          {/* Main microphone button */}
          <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center shadow-2xl">
            <Mic className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* Status text */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-3 text-balance">
            {currentStep === "intro"
              ? t.listening
              : currentStep === "categories"
                ? t.chooseCategoryPrompt
                : currentStep === "listening"
                  ? t.listeningForCategory
                  : currentStep === "selecting"
                    ? (() => {
                        const selectedCategory = categories.find((cat) => cat.id === selectedCategoryId)
                        if (selectedCategory) {
                          return (
                            selectedCategory.name[selectedLanguage as keyof typeof selectedCategory.name] ||
                            selectedCategory.name.en
                          )
                        }
                        return t.processing
                      })()
                    : t.processing}
          </h2>
          <p className="text-gray-300 text-base text-pretty leading-relaxed">
            {currentStep === "intro"
              ? t.speakRequest
              : currentStep === "categories"
                ? t.chooseCategoryPrompt
                : currentStep === "listening"
                  ? t.listeningForCategory
                  : currentStep === "selecting"
                    ? "Selected category"
                    : t.processing}
          </p>
        </div>

        {/* Audio waveform visualization */}
        <div className="flex items-end space-x-1 mb-16">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={`bg-blue-400 rounded-full transition-all duration-300 ${isListening ? "animate-pulse" : ""}`}
              style={{
                width: "4px",
                height: isListening ? `${Math.random() * 30 + 10}px` : "10px",
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-slate-800/50 backdrop-blur-sm border-t border-slate-700 px-6 py-4 mt-auto">
        <div className="flex justify-around items-center">
          <div className="flex flex-col items-center space-y-2">
            <Home className="w-6 h-6 text-blue-400" />
            <span className="text-xs text-blue-400 font-medium">Home</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <FileText className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Schemes</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <User className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Profile</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <HelpCircle className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Help</span>
          </div>
        </div>
      </div>
    </div>
  )
}
