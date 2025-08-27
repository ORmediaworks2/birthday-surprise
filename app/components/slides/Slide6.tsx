"use client"

import type React from "react"

import { useState } from "react"
import { MapPin, Send, Check } from "lucide-react"

export default function Slide6() {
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
      <div className="h-full flex flex-col items-center justify-center p-8 text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10 text-green-600" />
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
    <div className="h-full flex flex-col items-center justify-center p-8 text-center">
      <div className="mb-8">
        <MapPin className="w-16 h-16 text-pink-500 mx-auto" />
      </div>

      <h2 className="text-3xl font-light text-gray-800 mb-4">Ek Aakhri Cheez...</h2>

      <p className="text-lg text-gray-600 font-light mb-8 max-w-md leading-relaxed">
        Please let me send you something!
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-md">
        <div className="mb-4">
          <label htmlFor="address" className="block text-left text-gray-700 font-medium mb-2">
            Address Please
          </label>
          <input
            type="text"
            id="address"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value)
              setError("")
            }}
            placeholder="Yaha pe...."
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
