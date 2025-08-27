import { Heart } from "lucide-react"
import Image from "next/image"

export default function Slide3() {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center">
      <div className="mb-8">
        <div className="w-80 h-80 mx-auto rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-gradient-to-br from-pink-100 to-purple-100">
          <Image
            src="/images/memory-photo.jpg"
            alt="Beautiful mountain adventure memory"
            width={320}
            height={320}
            className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      <p className="text-lg text-gray-600 font-light leading-relaxed max-w-md mb-4">Kitni sundar scenery hai na?</p>

      <p className="text-lg text-gray-600 font-light leading-relaxed max-w-md">
        ...aur peeche pahad bhi badhiya lag rhe
      </p>

      <Heart className="w-6 h-6 text-red-400 mt-6 animate-pulse" />
    </div>
  )
}
