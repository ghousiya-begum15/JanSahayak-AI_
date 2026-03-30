"use client"

import { Mic, Type, ArrowLeft, ChevronRight, Home, FileText, User, HelpCircle } from "lucide-react"

interface InteractionModeProps {
  selectedLanguage: string
  onModeSelect: (mode: "voice" | "text") => void
  onBack: () => void
}

export function InteractionMode({ selectedLanguage, onModeSelect, onBack }: InteractionModeProps) {
  const getTranslations = () => {
    const translations = {
      en: {
        title: "How would you like to interact?",
        subtitle: "Choose your preferred mode of interaction.",
        voice: "Voice",
        voiceDesc: "Interact with your voice",
        text: "Text",
        textDesc: "Type your queries",
      },
      hi: {
        title: "आप कैसे बातचीत करना चाहेंगे?",
        subtitle: "अपना पसंदीदा इंटरैक्शन मोड चुनें।",
        voice: "आवाज़",
        voiceDesc: "अपनी आवाज़ से बातचीत करें",
        text: "टेक्स्ट",
        textDesc: "अपने प्रश्न टाइप करें",
      },
      bn: {
        title: "আপনি কীভাবে যোগাযোগ করতে চান?",
        subtitle: "আপনার পছন্দের ইন্টারঅ্যাকশন মোড বেছে নিন।",
        voice: "কণ্ঠস্বর",
        voiceDesc: "আপনার কণ্ঠস্বর দিয়ে যোগাযোগ করুন",
        text: "টেক্সট",
        textDesc: "আপনার প্রশ্ন টাইপ করুন",
      },
      ta: {
        title: "நீங்கள் எப்படி தொடர்பு கொள்ள விரும்புகிறீர்கள்?",
        subtitle: "உங்கள் விருப்பமான தொடர்பு முறையைத் தேர்ந்தெடுக்கவும்।",
        voice: "குரல்",
        voiceDesc: "உங்கள் குரலால் தொடர்பு கொள்ளுங்கள்",
        text: "உரை",
        textDesc: "உங்கள் ப్రశ్నలను టైపేయండి",
      },
      te: {
        title: "మీరు ఎలా పరస్పర చర్య చేయాలని అనుకుంటున్నారు?",
        subtitle: "మీ ఇష్టమైన పరస్పర చర్య విధానాన్ని ఎంచుకోండి।",
        voice: "వాయిస్",
        voiceDesc: "మీ వాయిస్‌తో పరస్పర చర్య చేయండి",
        text: "టెక్స్ట్",
        textDesc: "మీ ప్రశ్నలను టైప్ చేయండి",
      },
      mr: {
        title: "तुम्ही कसे संवाद साधू इच्छिता?",
        subtitle: "तुमचा पसंतीचा संवाद पद्धत निवडा।",
        voice: "आवाज",
        voiceDesc: "तुमच्या आवाजाने संवाद साधा",
        text: "मजकूर",
        textDesc: "तुमचे प्रश्न टाइप करा",
      },
      gu: {
        title: "તમે કેવી રીતે વાતચીત કરવા માંગો છો?",
        subtitle: "તમારો પસંદીદા ઇન્ટરેક્શન મોડ પસંદ કરો।",
        voice: "અવાજ",
        voiceDesc: "તમારા અવાજ સાથે વાતચીત કરો",
        text: "ટેક્સ્ટ",
        textDesc: "તમારા પ્રશ્નો ટાઇપેલ છે",
      },
      kn: {
        title: "ನೀವು ಹೇಗೆ ಸಂವಹನ ನಡೆಸಲು ಬಯಸುತ್ತೀರಿ?",
        subtitle: "ನಿಮ್ಮ ಆದ್ಯತೆಯ ಸಂವಹನ ವಿಧಾನವನ್ನು ಆಯ್ಕೆಮಾಡಿ।",
        voice: "ಧ್ವನಿ",
        voiceDesc: "ನಿಮ್ಮ ಧ್ವನಿಯೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಿ",
        text: "ಪಠ್ಯ",
        textDesc: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳನ್ನು ಟೈಪ್ ಮಾಡಿ",
      },
    }
    return translations[selectedLanguage as keyof typeof translations] || translations.en
  }

  const t = getTranslations()

  return (
    <div className="flex flex-col h-full max-w-md mx-auto bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">CitizenConnect</h1>
        <div className="w-10"></div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-3 text-balance leading-tight">{t.title}</h2>
          <p className="text-gray-500 text-base text-pretty leading-relaxed">{t.subtitle}</p>
        </div>

        <div className="space-y-4 mt-12">
          {/* Voice Option */}
          <button
            onClick={() => onModeSelect("voice")}
            className="w-full flex items-center justify-between p-5 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 active:scale-[0.98]"
          >
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-sm">
                <Mic className="w-7 h-7 text-white" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 text-lg mb-1">{t.voice}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t.voiceDesc}</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-400" />
          </button>

          {/* Text Option */}
          <button
            onClick={() => onModeSelect("text")}
            className="w-full flex items-center justify-between p-5 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 active:scale-[0.98]"
          >
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-sm">
                <Type className="w-7 h-7 text-white" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 text-lg mb-1">{t.text}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t.textDesc}</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-100 px-6 py-4 mt-auto">
        <div className="flex justify-around items-center">
          <div className="flex flex-col items-center space-y-2">
            <Home className="w-6 h-6 text-blue-500" />
            <span className="text-xs text-blue-500 font-medium">Home</span>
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
