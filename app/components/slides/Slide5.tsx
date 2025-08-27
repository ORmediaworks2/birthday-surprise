import { Star, Sparkles } from "lucide-react"

export default function Slide5() {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center">
      <div className="mb-8 relative">
        <Star className="w-16 h-16 text-yellow-400 mx-auto" />
        <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-blue-400 animate-pulse" />
        <Sparkles className="absolute -bottom-2 -left-2 w-4 h-4 text-green-400 animate-pulse delay-300" />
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
