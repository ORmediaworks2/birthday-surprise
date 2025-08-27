import { Gift, Sparkles, Star, Circle } from "lucide-react"

export default function Slide1Enhanced() {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center relative">
      {/* Subtle background decorations */}
      <div className="absolute top-16 left-8 w-4 h-4 bg-yellow-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute top-32 right-12 w-3 h-3 bg-blue-200 rounded-full opacity-40 animate-pulse delay-500"></div>
      <div className="absolute bottom-24 left-16 w-2 h-2 bg-green-200 rounded-full opacity-35 animate-pulse delay-1000"></div>

      <div className="mb-8 relative">
        {/* Elegant Birthday Graphic */}
        <div className="relative">
          <div className="w-32 h-32 mx-auto mb-6 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute inset-4 bg-gradient-to-br from-pink-300 to-purple-300 rounded-full opacity-30 animate-pulse delay-75"></div>
            <div className="absolute inset-8 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full opacity-40 animate-pulse delay-150"></div>
            <Gift className="absolute inset-0 m-auto w-12 h-12 text-pink-600" />
          </div>

          {/* Floating sparkles */}
          <Sparkles className="absolute -top-4 -right-4 w-6 h-6 text-yellow-400 animate-bounce" />
          <Sparkles className="absolute -bottom-2 -left-6 w-4 h-4 text-pink-400 animate-bounce delay-300" />
          <Star className="absolute top-8 -left-8 w-5 h-5 text-blue-400 animate-pulse" />
          <Circle className="absolute -top-6 left-2 w-3 h-3 text-green-400 animate-pulse delay-700" />
        </div>
      </div>

      <h1 className="text-4xl md:text-6xl font-light text-gray-800 mb-4 animate-fade-in">Happy Birthday Cutie!</h1>

      <p className="text-xl md:text-2xl text-gray-600 font-light leading-relaxed max-w-md">
        May you achieve all your dreams...saari khushiya and more more energy itta sara kaam karne ke liye (Aaj ke din
        at least rest le lena madam jii😭)
      </p>

      <div className="mt-8 flex space-x-2">
        <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-100"></div>
        <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce delay-200"></div>
      </div>
    </div>
  )
}
