"use client"
import { useEffect, useState } from "react"
import { EnquiryForm } from "@/components/enquiry-form"
import { Toaster } from "@/components/ui/toaster"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-10 left-4 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full animate-float opacity-10"
          style={{ backgroundColor: "var(--hx-blue)" }}
        ></div>
        <div
          className="absolute top-20 right-8 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full animate-float animate-delay-200 opacity-10"
          style={{ backgroundColor: "var(--hx-red)" }}
        ></div>
        <div
          className="absolute bottom-32 left-1/4 w-10 h-10 sm:w-14 sm:h-14 md:w-18 md:h-18 rounded-full animate-float animate-delay-400 opacity-10"
          style={{ backgroundColor: "var(--hx-green)" }}
        ></div>
        <div
          className="absolute bottom-20 right-1/3 w-14 h-14 sm:w-18 sm:h-18 md:w-22 md:h-22 rounded-full animate-float animate-delay-100 opacity-10"
          style={{ backgroundColor: "var(--hx-yellow)" }}
        ></div>
      </div>

      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl relative z-10">
        {/* Logos within the main content flow */}
        <div className="flex justify-between items-center w-full mb-8">
          {/* Top-left logo */}
          <div className="flex flex-col items-center">
            <img
              src="/images/hynox_logo.jpg"
              alt="Hynox Logo"
              className="h-10 w-auto sm:h-12"
            />
            <div className="font-bold text-black mt-1 text-base sm:text-xl">HYNOX</div>
          </div>
          {/* Top-right logo */}
          <img
            src="https://curiqqrlajzvidcbcluj.supabase.co/storage/v1/object/public/file-storage/logo/JP-Aluminium-Kitchen-Cupboard-Interior-Works.jpg"
            alt="JP Aluminium Logo"
            className="h-18 w-auto sm:h-26"
          />
        </div>
        <div className="animate-fade-in animate-delay-400">
          <EnquiryForm />
        </div>

        <div className="text-center mt-8 sm:mt-12 animate-fade-in animate-delay-600">
          <p className="text-sm sm:text-sm text-gray-500">
            Powered by <span className="font-semibold text-gray-700 animate-color-cycle">HYNOX</span>
          </p>
        </div>
      </div>

      <Toaster />
    </div>
  )
}
