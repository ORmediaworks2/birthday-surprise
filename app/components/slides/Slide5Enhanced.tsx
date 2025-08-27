import { Star, Sparkles, Circle } from "lucide-react"

export default function Slide5Enhanced() {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center relative">
      {/* Subtle background decorations */}
      <div className="absolute top-20 left-10 w-4 h-4 border border-blue-200 rounded-full opacity-25 animate-pulse"></div>
      <div className="absolute bottom-36 right-6 w-3 h-3 bg-green-200 rounded-full opacity-30 animate-pulse delay-400"></div>
      <div className="absolute top-1/4 right-8 w-2 h-2 bg-purple-200 rounded-full opacity-35 animate-pulse delay-800"></div>
      <div className="absolute bottom-20 left-4 w-5 h-5 border border-yellow-200 rounded-full opacity-20 animate-pulse delay-1200"></div>

      <div className="mb-8 relative">
        <Star className="w-16 h-16 text-yellow-400 mx-auto" />
        <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-blue-400 animate-pulse" />
        <Sparkles className="absolute -bottom-2 -left-2 w-4 h-4 text-green-400 animate-pulse delay-300" />

        {/* Additional decorative elements */}
        <Circle className="absolute -top-4 left-1 w-3 h-3 text-purple-300 opacity-50 animate-pulse delay-600" />
        <Circle className="absolute -bottom-4 right-1 w-4 h-4 text-pink-300 opacity-40 animate-pulse delay-900" />
      </div>

      <div className="max-w-lg">
        <p className="text-xl text-gray-700 font-light leading-relaxed mb-6">
          {
            "Tumhe pata hai...starting wala smile detection actually kaam nhi karta hai (utni tagdi coding nhi aati mujhe 😶), woh button click karne ke kuch der baad aise hi website load ho jayega... maine kahi toh suna thaa ki even faking a smile can uplift your mood and make you feel happy, toh goal wahi thaa"
          }
        </p>

        <p className="text-gray-600 font-light leading-relaxed text-2xl">
          I hope it worked. You deserve all the happiness in the world...
        </p>
      </div>

      <div className="mt-8 flex space-x-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-4 h-4 text-yellow-400 animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
        ))}
      </div>
    </div>
  )
}
