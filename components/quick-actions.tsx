"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { GraduationCap, Heart, Home, Wheat, Users, Briefcase } from "lucide-react"
import { useState, useEffect } from "react"

const quickActions = [
  {
    id: "education",
    icon: GraduationCap,
    title: {
      hi: "शिक्षा योजनाएं",
      en: "Education Schemes",
      te: "విద్యా పథకాలు",
      gu: "શિક્ષણ યોજનાઓ",
      bn: "শিক্ষা প্রকল্প",
      ta: "கல்வித் திட்டங்கள்",
      mr: "शिक्षण योजना",
      kn: "ಶಿಕ್ಷಣ ಯೋಜನೆಗಳು",
    },
    subtitle: {
      hi: "छात्रवृत्ति और शिक्षा सहायता",
      en: "Scholarships and Education Support",
      te: "స్కాలర్‌షిప్‌లు మరియు విద్యా సహాయం",
      gu: "શિષ્યવૃત્તિ અને શિક્ષણ સહાય",
      bn: "বৃত্তি এবং শিক্ষা সহায়তা",
      ta: "உதவித்தொகை மற்றும் கல்வி உதவி",
      mr: "शिष्यवृत्ती आणि शिक्षण सहाय्य",
      kn: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಶಿಕ್ಷಣ ಸಹಾಯ",
    },
    color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
  },
  {
    id: "health",
    icon: Heart,
    title: {
      hi: "स्वास्थ्य योजनाएं",
      en: "Health Schemes",
      te: "ఆరోగ్య పథకాలు",
      gu: "આરોગ્ય યોજનાઓ",
      bn: "স্বাস্থ্য প্রকল্প",
      ta: "சுகாதாரத் திட்டங்கள்",
      mr: "आરोग्य योजना",
      kn: "ಆరೋಗ್ಯ ಯೋಜನೆಗಳು",
    },
    subtitle: {
      hi: "चिकित्सा बीमा और स्वास्थ्य सेवाएं",
      en: "Medical Insurance and Health Services",
      te: "వైద్య బీమా మరియు ఆరోగ్య సేవలు",
      gu: "તબીબી વીમો અને આરોગ્ય સેવાઓ",
      bn: "চিকিৎসা বীমা এবং স্বাস্থ্য সেবা",
      ta: "மருத்துவ காப்பீடு மற்றும் சுகாதார சேவைகள்",
      mr: "वैद्यकीय विमा आणि आरोग्य सेवा",
      kn: "ವೈದ್ಯಕೀಯ ವಿಮೆ ಮತ್ತು ಆರೋಗ್ಯ ಸೇವೆಗಳು",
    },
    color: "bg-red-50 hover:bg-red-100 border-red-200",
  },
  {
    id: "housing",
    icon: Home,
    title: {
      hi: "आवास योजनाएं",
      en: "Housing Schemes",
      te: "గృహ పథకాలు",
      gu: "આવાસ યોજનાઓ",
      bn: "আবাসন প্রকল্প",
      ta: "வீட்டுவசதித் திட்டங்கள்",
      mr: "गृहनिर्माण योजना",
      kn: "ವಸತಿ ಯೋಜನೆಗಳು",
    },
    subtitle: {
      hi: "घर निर्माण और आवास सहायता",
      en: "Home Construction and Housing Support",
      te: "గృహ నిర్మాణం మరియు గృహ సహాయం",
      gu: "ઘર બાંધકામ અને આવાસ સહાય",
      bn: "বাড়ি নির্মাণ এবং আবাসন সহায়তা",
      ta: "வீடு கட்டுமானம் மற்றும் வீட்டுவசதி உதவி",
      mr: "घर बांधकाम आणि गृहनिर्माण सहाय्य",
      kn: "ಮನೆ ನಿರ್ಮಾಣ ಮತ್ತು ವಸತಿ ಸಹಾಯ",
    },
    color: "bg-green-50 hover:bg-green-100 border-green-200",
  },
  {
    id: "agriculture",
    icon: Wheat,
    title: {
      hi: "कृषि योजनाएं",
      en: "Agriculture Schemes",
      te: "వ్యవసాయ పథకాలు",
      gu: "કૃષિ યોજનાઓ",
      bn: "কৃষি প্রকল্প",
      ta: "விவசாயத் திட்டங்கள்",
      mr: "शेती योजना",
      kn: "ಕೃಷಿ ಯೋಜನೆಗಳು",
    },
    subtitle: {
      hi: "किसान सहायता और कृषि ऋण",
      en: "Farmer Support and Agricultural Loans",
      te: "రైతు సహాయం మరియు వ్యవసాయ రుణాలు",
      gu: "ખેડૂત સહાય અને કૃષિ લોન",
      bn: "কৃষক সহায়তা এবং কৃষি ঋণ",
      ta: "விவசாயி உதவி மற்றும் விவசாய கடன்கள்",
      mr: "शेतकरी सहाय्य आणि कृषी कર्ज",
      kn: "ರೈತ ಸಹಾಯ ಮತ್ತು ಕೃಷಿ ಸಾಲಗಳು",
    },
    color: "bg-yellow-50 hover:bg-yellow-100 border-yellow-200",
  },
  {
    id: "women",
    icon: Users,
    title: {
      hi: "महिला योजनाएं",
      en: "Women Schemes",
      te: "మహిళా పథకాలు",
      gu: "મહિલા યોજનાઓ",
      bn: "নারী প্রকল্প",
      ta: "பெண்கள் திட்டங்கள்",
      mr: "महिला योजना",
      kn: "ಮಹಿಳಾ ಯೋಜನೆಗಳು",
    },
    subtitle: {
      hi: "महिला सशक्तिकरण और सहायता",
      en: "Women Empowerment and Support",
      te: "మహిళా సాధికారత మరియు సహాయం",
      gu: "મહિલા સશક્તિકરણ અને સહાય",
      bn: "নারী ক্ষমতায়ন এবং সহায়তা",
      ta: "பெண்கள் அதிகாரமளித்தல் மற்றும் உதவி",
      mr: "महिला सक्षमीकरण आणि सहाय्य",
      kn: "ಮಹಿಳಾ ಸಬಲೀಕರಣ ಮತ್ತು ಸಹಾಯ",
    },
    color: "bg-pink-50 hover:bg-pink-100 border-pink-200",
  },
  {
    id: "employment",
    icon: Briefcase,
    title: {
      hi: "रोजगार योजनाएं",
      en: "Employment Schemes",
      te: "ఉపాధి పథకాలు",
      gu: "રોજગાર યોજનાઓ",
      bn: "কর্মসংস্থান প্রকল্প",
      ta: "வேலைவாய்ப்புத் திட்டங்கள்",
      mr: "रोजगार योजना",
      kn: "ಉದ್ಯೋಗ ಯೋಜನೆಗಳು",
    },
    subtitle: {
      hi: "नौकरी और स्वरोजगार के अवसर",
      en: "Job and Self-Employment Opportunities",
      te: "ఉద్యోగం మరియు స్వయం ఉపాధి అవకాశాలు",
      gu: "નોકરી અને સ્વરોજગારની તકો",
      bn: "চাকরি এবং স্ব-কর্মসংস্থানের সুযোগ",
      ta: "வேலை மற்றும் சுயதொழில் வாய்ப்புகள்",
      mr: "नोकરी आणि स्वयंरोजगाराच्या संधी",
      kn: "ಕೆಲಸ ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗ ಅವಕಾಶಗಳು",
    },
    color: "bg-purple-50 hover:bg-purple-100 border-purple-200",
  },
]

const headerText = {
  hi: "योजना की श्रेणी चुनें",
  en: "Choose the category of scheme",
  te: "పథకం యొక్క వర్గాన్ని ఎంచుకోండి",
  gu: "યોજનાની શ્રેણી પસંદ કરો",
  bn: "প্রকল্পের বিভাগ নির্বাচন করুন",
  ta: "திட்டத்தின் வகையைத் தேர்ந்தெடுக்கவும்",
  mr: "योजनेची श्रेणी निवडा",
  kn: "ಯೋಜನೆಯ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
}

interface QuickActionsProps {
  selectedLanguage: string
  onActionSelect: (actionId: string) => void
  voiceSelectedCategory?: string | null
  showVoiceSelection?: boolean
}

export function QuickActions({
  selectedLanguage,
  onActionSelect,
  voiceSelectedCategory,
  showVoiceSelection,
}: QuickActionsProps) {
  const [animatingCategory, setAnimatingCategory] = useState<string | null>(null)

  useEffect(() => {
    if (showVoiceSelection && voiceSelectedCategory) {
      setAnimatingCategory(voiceSelectedCategory)

      const timer = setTimeout(() => {
        onActionSelect(voiceSelectedCategory)
      }, 1500)

      return () => clearTimeout(timer)
    }
  }, [showVoiceSelection, voiceSelectedCategory, onActionSelect])

  const handleActionClick = (actionId: string) => {
    console.log(`Quick action clicked: ${actionId} in language: ${selectedLanguage}`)
    onActionSelect(actionId)
  }

  const getTranslation = (translations: Record<string, string>) => {
    return translations[selectedLanguage] || translations.en || Object.values(translations)[0]
  }

  return (
    <Card className="p-4 shadow-lg">
      <h3 className="text-lg font-semibold text-foreground mb-6 text-center text-balance leading-tight">
        {getTranslation(headerText)}
      </h3>

      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action) => {
          const Icon = action.icon
          const isVoiceSelected = animatingCategory === action.id
          const buttonClass = isVoiceSelected
            ? `h-auto p-4 flex flex-col items-center justify-center gap-3 text-center ${action.color} transition-all duration-500 min-h-[120px] touch-manipulation ring-4 ring-blue-400 ring-opacity-75 scale-105 shadow-lg animate-pulse`
            : `h-auto p-4 flex flex-col items-center justify-center gap-3 text-center ${action.color} transition-colors min-h-[120px] touch-manipulation`

          return (
            <Button
              key={action.id}
              variant="outline"
              className={buttonClass}
              onClick={() => !isVoiceSelected && handleActionClick(action.id)}
              disabled={showVoiceSelection && !isVoiceSelected}
            >
              <Icon className="h-8 w-8 text-primary flex-shrink-0" />
              <div className="space-y-1 text-center">
                <div className="font-semibold text-sm text-foreground leading-tight text-balance">
                  {getTranslation(action.title)}
                </div>
                <div className="text-xs text-muted-foreground leading-tight text-balance">
                  {getTranslation(action.subtitle)}
                </div>
              </div>
            </Button>
          )
        })}
      </div>
    </Card>
  )
}
