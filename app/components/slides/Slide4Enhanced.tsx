"use client"

import { Music, Circle, Star } from "lucide-react"

export default function Slide4Enhanced() {
  const handleSpotifyClick = () => {
    window.open("https://open.spotify.com/track/08GYLNhKthS3arMdXsveRI?si=RgyHW0KtS2u3-wNhKqcp4A", "_blank")
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center relative">
      {/* Subtle background decorations */}
      <div className="absolute top-16 right-6 w-5 h-5 border border-green-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-28 left-8 w-3 h-3 bg-blue-200 rounded-full opacity-35 animate-pulse delay-600"></div>
      <div className="absolute top-1/3 left-6 w-2 h-2 bg-yellow-200 rounded-full opacity-40 animate-pulse delay-900"></div>

      <div className="mb-8 relative">
        <div className="absolute -top-4 -left-4 w-8 h-8 bg-pink-200 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute -bottom-2 -right-6 w-6 h-6 bg-purple-200 rounded-full opacity-40 animate-pulse delay-300"></div>
        <Music className="w-16 h-16 text-pink-500 mx-auto animate-bounce" />

        {/* Additional musical decorations */}
        <Circle className="absolute -top-6 right-2 w-3 h-3 text-green-300 opacity-50 animate-pulse delay-400" />
        <Star className="absolute -bottom-4 left-0 w-4 h-4 text-blue-300 opacity-45 animate-pulse delay-800" />
      </div>

      <div className="max-w-lg mb-12">
        <p className="text-xl md:text-2xl text-gray-700 font-light leading-relaxed">
          Waise toh Talwiinder ka koi bhi gaana shi rahega but this one is dedicated to you
        </p>
      </div>

      <button
        onClick={handleSpotifyClick}
        className="group relative bg-gradient-to-br from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white p-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Open Spotify song"
      >
        {/* Spotify Icon */}
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z" />
        </svg>

        {/* Animated rings */}
        <div className="absolute inset-0 rounded-full border-2 border-green-300 opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
        <div className="absolute inset-0 rounded-full border border-green-400 opacity-0 group-hover:opacity-75 group-hover:animate-ping delay-75"></div>
      </button>

      <p className="text-sm text-gray-500 mt-4 font-light">Tap Tap🎵</p>

      {/* Musical notes decoration */}
      <div className="absolute top-20 left-8 text-pink-300 opacity-30 animate-bounce delay-500">♪</div>
      <div className="absolute bottom-32 right-12 text-purple-300 opacity-40 animate-bounce delay-700">♫</div>
      <div className="absolute top-32 right-16 text-pink-400 opacity-25 animate-bounce delay-1000">♪</div>
    </div>
  )
}
