import React from 'react'

export default function CoverPage() {
  return (
    <div className="relative aspect-[1/1.414] w-full bg-[#FFFBF4] text-[#1D1D1D] overflow-hidden flex flex-col justify-between p-8 md:p-12 select-none shadow-md border" id="menu-page-1">
      {/* Background decorations - floating ingredients */}
      <div className="absolute top-10 left-5 text-4xl animate-bounce duration-[4s] opacity-80">🍃</div>
      <div className="absolute top-40 right-10 text-4xl animate-pulse duration-[3s] opacity-70">🧅</div>
      <div className="absolute bottom-60 left-8 text-5xl rotate-12 opacity-85">🌶️</div>
      <div className="absolute bottom-40 right-8 text-4xl -rotate-12 opacity-75">🍃</div>

      {/* Central maroon banner */}
      <div className="mx-auto w-[85%] h-[82%] bg-[#800000] rounded-b-[40px] flex flex-col items-center justify-between p-6 md:p-8 relative shadow-2xl border-x-4 border-b-4 border-[#C89F3E]">
        {/* White circle badge for Logo */}
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white flex flex-col items-center justify-center border-2 border-[#C89F3E] p-2 mt-2 md:mt-4 shadow-lg">
          <span className="font-serif text-2xl md:text-3xl font-extrabold text-[#800000] tracking-wider leading-none">A</span>
          <span className="font-serif text-[8px] md:text-[10px] uppercase font-bold tracking-widest text-[#C89F3E]">Aroma</span>
        </div>

        {/* Title */}
        <div className="text-center mt-4">
          <h1 className="font-serif text-3xl md:text-5xl font-extrabold text-[#FFF1C5] tracking-wide leading-tight drop-shadow-md">
            AROMA
          </h1>
          <h2 className="font-serif text-xl md:text-3xl font-bold text-[#FFF1C5] tracking-widest mt-1">
            CAFE & RESTAURANT
          </h2>
        </div>

        {/* Swirl graphic */}
        <div className="w-48 h-8 flex items-center justify-center my-1 text-cyan-400 text-lg md:text-2xl opacity-80 select-none">
          𓋼 ━━━━━━ 𓋼
        </div>

        {/* MENU Graphic */}
        <div className="text-center flex flex-col items-center">
          <div className="flex items-center gap-2 md:gap-4">
            <span className="font-serif text-4xl md:text-5xl font-extrabold text-white tracking-widest">ME</span>
            <div className="flex flex-col items-center justify-center text-[#FFF1C5] text-2xl md:text-3xl">
              🍴
            </div>
            <span className="font-serif text-4xl md:text-5xl font-extrabold text-white tracking-widest">NU</span>
          </div>
          <p className="font-serif italic text-sm md:text-lg text-[#FFF1C5] mt-2 md:mt-4 font-bold">
            (A Family Restaurant)
          </p>
        </div>

        {/* Biryani Plate Image */}
        <div className="w-[105%] aspect-square max-w-[280px] md:max-w-[320px] relative -bottom-16 md:-bottom-20 z-10 drop-shadow-2xl transition-transform hover:scale-105 duration-300">
          <img
            src="/biryani_plate.png"
            alt="Delicious Biryani"
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex items-end justify-between w-full mt-16 md:mt-20 text-[10px] md:text-[11px] font-sans border-t border-gray-200 pt-4 px-2 text-gray-700">
        <div>
          <p className="font-bold text-[#800000]">FREE HOME DELIVERY</p>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="px-1.5 py-0.5 bg-[#FF6600] text-white rounded font-extrabold text-[8px] tracking-tight">SWIGGY</span>
            <span className="px-1.5 py-0.5 bg-[#CB202D] text-white rounded font-extrabold text-[8px] tracking-tight">ZOMATO</span>
          </div>
          <p className="mt-1.5 font-medium text-[9px] md:text-[10px]">2nd Link Road, Silchar</p>
        </div>

        <div className="text-center flex flex-col items-center justify-center">
          <p className="font-bold text-[9px] text-gray-600">Scan QR for Digital Menu</p>
          <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 border border-gray-300 rounded p-1 mt-1">
            {/* Simple Mock QR SVG */}
            <svg viewBox="0 0 100 100" className="w-full h-full text-black">
              <path d="M10 10h30v30H10zm0 50h30v30H10zm50-50h30v30H60zm10 40h20v20H70v-20zm10 20v20H60v-20h20zM20 20v10h10V20zm0 50v10h10V70zm50-50v10h10V20z" fill="currentColor" />
            </svg>
          </div>
        </div>

        <div className="text-right">
          <p className="font-bold text-[#800000] flex items-center gap-1 justify-end">
            📞 81338 60648
          </p>
          <p className="font-bold text-[#800000] mt-0.5">
            📞 03842 358040
          </p>
          <div className="flex items-center gap-1.5 mt-1 justify-end">
            <img src="/social-icons/facebook.png" alt="FB" className="w-3 h-3 object-contain" />
            <img src="/social-icons/instagram.png" alt="IG" className="w-3 h-3 object-contain" />
            <img src="/social-icons/whatsapp.png" alt="WA" className="w-3 h-3 object-contain" />
            <span className="text-gray-500 text-[9px] md:text-[10px]">@aroma_cafe_restaurant_</span>
          </div>
        </div>
      </div>
    </div>
  )
}
