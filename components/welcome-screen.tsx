"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

interface WelcomeScreenProps {
  onGetStarted: () => void
}

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-between h-full px-6 py-12 text-center bg-gradient-to-b from-amber-50 to-orange-50">
      <div className="flex-1 flex items-center justify-center">
        <div className="w-80 h-80 bg-gradient-to-b from-yellow-100 to-amber-100 rounded-3xl p-8 shadow-sm">
          <Image
            src="/images/government-building.jpg"
            alt="Government building with people"
            width={320}
            height={320}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <div className="mb-8 space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 text-balance leading-tight">
          Welcome to
          <br />
          Jan Sahayak AI
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed text-pretty max-w-sm mx-auto">
          Your friendly guide to government schemes, making access simpler, transparent, and available in your language.
        </p>
      </div>

      <Button
        onClick={onGetStarted}
        className="w-full max-w-sm bg-red-500 hover:bg-red-600 text-white font-semibold py-4 px-8 rounded-full text-lg shadow-lg transition-all duration-200"
      >
        Get Started →
      </Button>

      <div className="flex space-x-2 mt-6">
        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  )
}
