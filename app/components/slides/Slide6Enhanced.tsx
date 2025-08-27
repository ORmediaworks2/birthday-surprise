"use client"

import type React from "react"

import { useState } from "react"
import { MapPin, Send, Check, Circle, Star } from "lucide-react"

export default function Slide6Enhanced() {
  const [address, setAddress] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  // Replace with your Google Apps Script URL
  const WEBHOOK_URL =
    "https://script.google.com/macros/s/AKfycbzwXO8vg-Js0cpC9IUTDonPYf-6oJYloIEuSir2HJmfhmdjR0qzsjVN44p7rqGNzBUB/exec"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!address.trim()) {
      setError("Please enter your address")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      // Use no-cors mode to avoid CORS issues with Google Apps Script
      await fetch(WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          address: address.trim(),
        }),
      })

      // With no-cors, we can't read the response, but if no error is thrown,
      // we assume it worked
      setIsSubmitted(true)
      console.log("Address submitted successfully")
    } catch (error) {
      console.error("Error:", error)
      setError("Failed to submit address. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center relative">
        {/* Subtle background decorations for success state */}
        <div className="absolute top-16 left-8 w-3 h-3 bg-green-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-24 right-6 w-4 h-4 border border-green-200 rounded-full opacity-25 animate-pulse delay-500"></div>
        <div className="absolute top-1/3 right-12 w-2 h-2 bg-blue-200 rounded-full opacity-35 animate-pulse delay-1000"></div>

        <div className="mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 relative">
            <Check className="w-10 h-10 text-green-600" />
            <Star className="absolute -top-2 -right-2 w-4 h-4 text-yellow-400 animate-pulse" />
            <Circle className="absolute -bottom-2 -left-2 w-3 h-3 text-green-300 opacity-60 animate-pulse delay-300" />
          </div>
        </div>

        <h2 className="text-3xl font-light text-gray-800 mb-4">Perfect!🌸</h2>

        <p className="text-xl text-gray-600 font-light leading-relaxed max-w-md">
          Expect something at your front door soon!!
        </p>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center relative">
      {/* Subtle background decorations */}
      <div className="absolute top-20 right-8 w-4 h-4 border border-pink-200 rounded-full opacity-25 animate-pulse"></div>
      <div className="absolute bottom-32 left-6 w-3 h-3 bg-purple-200 rounded-full opacity-30 animate-pulse delay-600"></div>
      <div className="absolute top-1/4 left-4 w-2 h-2 bg-blue-200 rounded-full opacity-35 animate-pulse delay-1200"></div>
      <div className="absolute bottom-16 right-12 w-5 h-5 border border-yellow-200 rounded-full opacity-20 animate-pulse delay-400"></div>

      <div className="mb-8 relative">
        <MapPin className="w-16 h-16 text-pink-500 mx-auto" />
        <Circle className="absolute -top-2 -right-2 w-4 h-4 text-blue-300 opacity-50 animate-pulse" />
        <Star className="absolute -bottom-3 -left-3 w-3 h-3 text-green-300 opacity-45 animate-pulse delay-500" />
      </div>

      <h2 className="text-3xl font-light text-gray-800 mb-4">Ek Aakhri Cheez...</h2>

      <p className="text-lg text-gray-600 font-light mb-8 max-w-md leading-relaxed">
        Please let me send you something!
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-md">
        <div className="mb-4">
          <label htmlFor="address" className="block text-left text-gray-700 font-medium mb-2">
            Your Address Please
          </label>
          <input
            type="text"
            id="address"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value)
              setError("")
            }}
            placeholder="Yaha pe..."
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-pink-400 focus:outline-none text-gray-700"
            disabled={isLoading}
          />
          {error && <p className="text-red-500 text-sm mt-2 text-left">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={isLoading || !address.trim()}
          className={`w-full py-4 px-6 rounded-xl font-medium text-lg transition-all flex items-center justify-center space-x-2 ${
            isLoading || !address.trim()
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-pink-500 hover:bg-pink-600 text-white hover:scale-105"
          }`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Submit 🌸</span>
            </>
          )}
        </button>

        <p className="text-xs text-gray-500 mt-3 max-w-sm">And dont worry, ye sirf aur sirf mujhe hi send hoga</p>
      </form>
    </div>
  )
}
