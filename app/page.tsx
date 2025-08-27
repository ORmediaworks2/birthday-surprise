"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import CameraGate from "./components/CameraGate"

export default function Home() {
  const [showSlideshow, setShowSlideshow] = useState(false)
  const router = useRouter()

  const handleSmileDetected = () => {
    setShowSlideshow(true)
    // Navigate to first slide after smile detection
    setTimeout(() => {
      router.push("/slide1")
    }, 1000)
  }

  if (showSlideshow) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="animate-pulse text-2xl font-light text-gray-600 mb-4">Wait for it....</div>
          <div className="w-8 h-8 border-2 border-pink-300 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    )
  }

  return <CameraGate onSmileDetected={handleSmileDetected} />
}
