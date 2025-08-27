import { Quote, Star } from "lucide-react"

export default function Slide2Enhanced() {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center relative">
      {/* Subtle background decorations */}
      <div className="absolute top-20 right-8 w-6 h-6 border border-pink-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-32 left-6 w-4 h-4 border border-purple-200 rounded-full opacity-25 animate-pulse delay-500"></div>
      <div className="absolute top-1/3 left-4 w-2 h-2 bg-blue-200 rounded-full opacity-40 animate-pulse delay-1000"></div>

      <Quote className="w-12 h-12 text-pink-400 mb-8 opacity-60" />

      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">My random memory of you is</h2>

      <div className="max-w-2xl">
        <p className="text-xl md:text-2xl font-light text-gray-700 leading-relaxed">
          Mujhe yaad hai mein aise hi bina knock kare ghus gya thaa room mein, mujhe yaad nhi thaa koi aur bhi hone wala
          hai...and mera pehla reaction thaa "yaar iski dost kitni pyaari hai" aur fir the vibes throughout were/are too
          good with you
        </p>
      </div>

      <div className="w-24 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent mt-8"></div>

      {/* Small decorative elements */}
      <div className="absolute bottom-16 right-12">
        <Star className="w-3 h-3 text-yellow-300 opacity-50 animate-pulse delay-300" />
      </div>
    </div>
  )
}
