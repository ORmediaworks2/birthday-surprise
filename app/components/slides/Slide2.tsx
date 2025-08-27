import { Quote } from "lucide-react"

export default function Slide2() {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center">
      <Quote className="w-12 h-12 text-pink-400 mb-8 opacity-60" />

      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">My First Impression of you</h2>

      <div className="max-w-2xl">
        <p className="text-xl md:text-2xl font-light text-gray-700 leading-relaxed">
          Mujhe yaad hai mein aise hi bina knock kare ghus gya thaa room mein, mujhe yaad nhi thaa koi aur bhi hone wala hai...and mera pehla reaction thaa "yaar iski dost kitni pyaari hai" aur fir the vibes throughout were/are too good with you 
        </p>
      </div>

      <div className="w-24 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent mt-8"></div>
    </div>
  )
}
