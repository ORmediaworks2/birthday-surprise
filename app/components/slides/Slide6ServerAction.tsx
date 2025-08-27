'use client'

import { useState } from 'react'
import { useActionState } from 'react'
import { MapPin, Send, Check, AlertCircle } from 'lucide-react'
import { submitAddress } from '../../actions/submit-address'

export default function Slide6() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [state, formAction, isPending] = useActionState(submitAddress, null)

  // Handle successful submission
  if (state?.success && !isSubmitted) {
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10 text-green-600" />
          </div>
        </div>
        
        <h2 className="text-3xl font-light text-gray-800 mb-4">
          Perfect! 🌸
        </h2>
        
        <p className="text-xl text-gray-600 font-light leading-relaxed max-w-md">
          Your address has been sent! Beautiful flowers will be on their way to make your special day even more wonderful!
        </p>
        
        <div className="mt-8 text-sm text-gray-500">
          Keep an eye out for a lovely surprise! 💐
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center">
      <div className="mb-8">
        <MapPin className="w-16 h-16 text-pink-500 mx-auto" />
      </div>
      
      <h2 className="text-3xl font-light text-gray-800 mb-4">
        One Last Thing...
      </h2>
      
      <p className="text-lg text-gray-600 font-light mb-8 max-w-md leading-relaxed">
        We'd love to send you some beautiful flowers to celebrate your special day!
      </p>
      
      <form action={formAction} className="w-full max-w-md">
        <div className="mb-4">
          <label htmlFor="address" className="block text-left text-gray-700 font-medium mb-2">
            Your Address
          </label>
          <input
            type="text"
            id="address"
            name="address"
            placeholder="Enter your complete address..."
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-pink-400 focus:outline-none text-gray-700"
            disabled={isPending}
            required
          />
          {state?.error && (
            <div className="flex items-center mt-2 text-red-500 text-sm">
              <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
              <span>{state.error}</span>
            </div>
          )}
        </div>
        
        <button
          type="submit"
          disabled={isPending}
          className={`w-full py-4 px-6 rounded-xl font-medium text-lg transition-all flex items-center justify-center space-x-2 ${
            isPending
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-pink-500 hover:bg-pink-600 text-white hover:scale-105'
          }`}
        >
          {isPending ? (
            <>
              <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Send Me Flowers! 🌸</span>
            </>
          )}
        </button>
      </form>
      
      <p className="text-xs text-gray-500 mt-4 max-w-sm">
        Your address will be sent via email and kept private.
      </p>
    </div>
  )
}
