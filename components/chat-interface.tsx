"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Mic, MicOff, Send, Volume2, Bot, User } from "lucide-react"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
}

interface ChatInterfaceProps {
  selectedLanguage: string
}

export function ChatInterface({ selectedLanguage }: ChatInterfaceProps) {
  const getInitialMessage = () => {
    const messages = {
      hi: "नमस्ते! मैं जन सहायक AI हूं। मैं आपको सरकारी योजनाओं के बारे में जानकारी देने में मदद कर सकता हूं।",
      en: "Hello! I am Jan Sahayak AI. I can help you with information about government schemes.",
      bn: "নমস্কার! আমি জন সহায়ক AI। আমি আপনাকে সরকারি প্রকল্প সম্পর্কে তথ্য দিতে সাহায্য করতে পারি।",
      te: "నమస్కారం! నేను జన సహాయక AI. నేను మీకు ప్రభుత్వ పథకాల గురించి సమాచారం అందించడంలో సహాయం చేయగలను।",
      ta: "வணக்கம்! நான் ஜன சஹாயக் AI. அரசு திட்டங்கள் பற்றிய தகவல்களை வழங்க உங்களுக்கு உதவ முடியும்.",
      gu: "નમસ્તે! હું જન સહાયક AI છું. હું તમને સરકારી યોજનાઓ વિશે માહિતી આપવામાં મદદ કરી શકું છું।",
      mr: "नमस्कार! मी जन सहायक AI आहे. मी तुम्हाला सरकारी योजनांबद्दल माहिती देण्यात मदत करू शकतो.",
      kn: "ನಮಸ್ಕಾರ! ನಾನು ಜನ ಸಹಾಯಕ AI. ನಾನು ನಿಮಗೆ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡಲು ಸಹಾಯ ಮಾಡಬಹುದು.",
    }
    return messages[selectedLanguage as keyof typeof messages] || messages.en
  }

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content: getInitialMessage(),
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: `मैं आपके सवाल "${inputValue}" को समझ गया हूं। मैं आपके लिए उपयुक्त सरकारी योजनाओं की जानकारी खोज रहा हूं...\n\nI understand your question "${inputValue}". I'm searching for suitable government schemes for you...`,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1500)
  }

  const handleVoiceToggle = () => {
    setIsListening(!isListening)
    // Voice recognition logic will be implemented here
  }

  const handlePlayAudio = (content: string) => {
    // Text-to-speech logic will be implemented here
    console.log("Playing audio for:", content)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const getUIText = () => {
    const uiTexts = {
      hi: {
        title: "जन सहायक AI",
        subtitle: "सरकारी योजना सहायक",
        placeholder: "अपना सवाल यहां लिखें...",
        helpText: "आप बोलकर या टाइप करके सवाल पूछ सकते हैं",
        listenButton: "सुनें",
      },
      en: {
        title: "Jan Sahayak AI",
        subtitle: "Government Scheme Assistant",
        placeholder: "Type your question here...",
        helpText: "You can ask questions by speaking or typing",
        listenButton: "Listen",
      },
      bn: {
        title: "জন সহায়ক AI",
        subtitle: "সরকারি প্রকল্প সহায়ক",
        placeholder: "এখানে আপনার প্রশ্ন লিখুন...",
        helpText: "আপনি কথা বলে বা টাইপ করে প্রশ্ন করতে পারেন",
        listenButton: "শুনুন",
      },
      te: {
        title: "జన సహాయక AI",
        subtitle: "ప్రభుత్వ పథకాల సహాయకుడు",
        placeholder: "మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...",
        helpText: "మీరు మాట్లాడటం లేదా టైపింగ్ ద్వారా ప్రశ్నలు అడగవచ్చు",
        listenButton: "వినండి",
      },
      ta: {
        title: "ஜன சஹாயக் AI",
        subtitle: "அரசு திட்ட உதவியாளர்",
        placeholder: "உங்கள் கேள்வியை இங்கே தட்டச்சு செய்யுங்கள்...",
        helpText: "நீங்கள் பேசுவதன் மூலம் அல்லது தட்டச்சு செய்வதன் மூலம் கேள்விகள் கேட்கலாம்",
        listenButton: "கேளுங்கள்",
      },
      gu: {
        title: "જન સહાયક AI",
        subtitle: "સરકારી યોજના સહાયક",
        placeholder: "તમારો પ્રશ્ન અહીં લખો...",
        helpText: "તમે બોલીને અથવા ટાઈપ કરીને પ્રશ્નો પૂછી શકો છો",
        listenButton: "સાંભળો",
      },
      mr: {
        title: "जन सहायक AI",
        subtitle: "सरकारी योजना सहायक",
        placeholder: "तुमचा प्रश्न येथे लिहा...",
        helpText: "तुम्ही बोलून किंवा टाइप करून प्रश्न विचारू शकता",
        listenButton: "ऐका",
      },
      kn: {
        title: "ಜನ ಸಹಾಯಕ AI",
        subtitle: "ಸರ್ಕಾರಿ ಯೋಜನೆ ಸಹಾಯಕ",
        placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...",
        helpText: "ನೀವು ಮಾತನಾಡುವ ಮೂಲಕ ಅಥವಾ ಟೈಪಿಂಗ್ ಮೂಲಕ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಬಹುದು",
        listenButton: "ಕೇಳಿ",
      },
    }
    return uiTexts[selectedLanguage as keyof typeof uiTexts] || uiTexts.en
  }

  const uiText = getUIText()

  return (
    <Card className="h-[calc(100vh-120px)] flex flex-col shadow-lg">
      {/* Chat Header */}
      <div className="p-3 border-b bg-primary/5">
        <div className="flex items-center justify-center gap-2">
          <Bot className="h-5 w-5 text-primary" />
          <div className="text-center">
            <h3 className="font-semibold text-foreground text-sm text-balance">{uiText.title}</h3>
            <p className="text-xs text-muted-foreground text-balance">{uiText.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-3" ref={scrollAreaRef}>
        <div className="space-y-3">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-2 ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              {message.type === "assistant" && (
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-3 w-3 text-primary" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-lg p-3 ${
                  message.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                <div className="whitespace-pre-wrap text-sm leading-relaxed text-left text-pretty">
                  {message.content}
                </div>

                {message.type === "assistant" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-2 h-6 px-2 text-xs"
                    onClick={() => handlePlayAudio(message.content)}
                  >
                    <Volume2 className="h-3 w-3 mr-1" />
                    {uiText.listenButton}
                  </Button>
                )}
              </div>

              {message.type === "user" && (
                <div className="w-7 h-7 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <User className="h-3 w-3 text-secondary" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-2 justify-start">
              <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Bot className="h-3 w-3 text-primary" />
              </div>
              <div className="bg-muted rounded-lg p-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-3 border-t bg-background">
        <div className="flex gap-2">
          <Button
            variant={isListening ? "default" : "outline"}
            size="icon"
            onClick={handleVoiceToggle}
            className="flex-shrink-0 h-10 w-10 touch-manipulation"
          >
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </Button>

          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={uiText.placeholder}
            className="flex-1 h-10"
            disabled={isLoading}
          />

          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="flex-shrink-0 h-10 w-10 touch-manipulation"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-2 text-center text-balance">{uiText.helpText}</p>
      </div>
    </Card>
  )
}
