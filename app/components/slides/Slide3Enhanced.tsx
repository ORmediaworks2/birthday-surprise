import { Heart, Circle, Star } from "lucide-react"
import Image from "next/image"

export default function Slide3Enhanced() {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center relative">
      {/* Subtle background decorations */}
      <div className="absolute top-24 left-6 w-3 h-3 bg-gradient-to-br from-green-200 to-blue-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-40 right-8 w-4 h-4 border border-yellow-200 rounded-full opacity-25 animate-pulse delay-700"></div>
      <div className="absolute top-1/4 right-4 w-2 h-2 bg-purple-200 rounded-full opacity-35 animate-pulse delay-300"></div>

      <div className="mb-8 relative">
        <div className="w-80 h-80 mx-auto rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-gradient-to-br from-pink-100 to-purple-100">
          <Image
            src="/images/memory-photo.jpg"
            alt="Beautiful mountain adventure memory"
            width={320}
            height={320}
            className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Floating decorative elements around image */}
        <Circle className="absolute -top-2 -left-2 w-4 h-4 text-blue-300 opacity-40 animate-pulse" />
        <Star className="absolute -bottom-3 -right-3 w-5 h-5 text-yellow-300 opacity-50 animate-pulse delay-500" />
      </div>

      <p className="text-lg text-gray-600 font-light leading-relaxed max-w-md mb-4">Kitni sundar scenery hai na?</p>

      <p className="text-lg text-gray-600 font-light leading-relaxed max-w-md">
        ...aur peeche pahad bhi badhiya lag rhe
      </p>

      <Heart className="w-6 h-6 text-red-400 mt-6 animate-pulse" />
    </div>
  )
}
