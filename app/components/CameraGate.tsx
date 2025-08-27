'use client'

import { useState, useRef, useEffect } from 'react'
import { Camera, Smile } from 'lucide-react'

interface CameraGateProps {
  onSmileDetected: () => void
}

export default function CameraGate({ onSmileDetected }: CameraGateProps) {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null)
  const [isDetecting, setIsDetecting] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' } 
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      
      setHasPermission(true)
    } catch (error) {
      console.error('Camera permission denied:', error)
      setHasPermission(false)
    }
  }

  // Placeholder smile detection function
  const detectSmile = () => {
    // This is where actual smile detection logic would go
    // For now, it's a placeholder that triggers after 3 seconds
    console.log('Smile detection started...')
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true)
      }, 3000)
    })
  }

  const handleStartDetection = async () => {
    setIsDetecting(true)
    await detectSmile()
    onSmileDetected()
  }

  useEffect(() => {
    // Auto-request camera permission on component mount
    requestCameraPermission()
  }, [])

  if (hasPermission === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-300 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-light">Requesting camera access...</p>
        </div>
      </div>
    )
  }

  if (hasPermission === false) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-light text-gray-700 mb-4">Camera Access Needed</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We need camera access to detect your smile for this special surprise!
          </p>
          <button
            onClick={requestCameraPermission}
            className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full font-medium transition-colors"
          >
            Allow Camera Access
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex flex-col items-center justify-center p-4">
      <div className="text-center max-w-md w-full">
        <div className="relative mb-8">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-64 h-64 object-cover rounded-full mx-auto border-4 border-white shadow-lg"
          />
          {isDetecting && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-black bg-opacity-50 rounded-full p-4">
                <Smile className="w-8 h-8 text-white animate-pulse" />
              </div>
            </div>
          )}
        </div>
        
        <h1 className="text-3xl font-light text-gray-700 mb-4">
          Smile to Enter! 😊
        </h1>
        
        
        <button
          onClick={handleStartDetection}
          disabled={isDetecting}
          className={`px-8 py-4 rounded-full font-medium text-lg transition-all ${
            isDetecting
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-pink-500 hover:bg-pink-600 text-white hover:scale-105'
          }`}
        >
          {isDetecting ? 'Detecting Smile...' : 'Tap Here...'}
        </button>
      </div>
    </div>
  )
}
