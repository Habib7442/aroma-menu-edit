import React from 'react'

export default function FeedbackPage() {
  const feedbacks = [
    {
      text: "The Restaurant is very good. I found starter very good. Lights and environment is also good. Restaurant has very good space.",
      rating: 5,
      author: "Pooja Roy"
    },
    {
      text: "Very good and well behaved staff and the food was also delicious. What pleased me most was the quick service. Suggest everyone to visit this restaurant.",
      rating: 5,
      author: "Debojit Das"
    },
    {
      text: "Peaceful ambience with bamboo work feels quite premium. The food (especially tikka and cappuccino) was really good. The staffs were courteous.",
      rating: 5,
      author: "Sneha Sen"
    },
    {
      text: "The area is very spacious and the bamboo interior looks beautiful. Apart from the ambience, the food is also very good. Drums of heaven are really tasty!",
      rating: 5,
      author: "Amit Nath"
    }
  ]

  return (
    <div className="relative aspect-[1/1.414] w-full bg-[#FFFBF4] text-[#1D1D1D] overflow-hidden flex flex-col justify-between px-6 pt-16 pb-16 md:px-8 md:pt-20 md:pb-20 select-none shadow-md border" id="menu-page-8">
      {/* Decorative Wave/Curve Container at Top */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-[#800000]/10 clip-wave flex items-center justify-center border-b border-[#C89F3E]/20">
        <h2 className="font-serif text-xl md:text-2xl font-extrabold tracking-widest text-[#800000] uppercase mt-2">
          Customer Feedback
        </h2>
      </div>

      {/* Grid of Reviews */}
      <div className="grid grid-cols-2 gap-4 md:gap-6 mt-16 mb-12 flex-1 content-center">
        {feedbacks.map((f, idx) => (
          <div 
            key={idx} 
            className="border border-[#C89F3E]/60 rounded-xl p-4 bg-white/50 shadow-sm flex flex-col justify-between aspect-[1.1] relative overflow-hidden"
          >
            {/* Elegant Quotation Mark Watermark */}
            <div className="absolute -right-2 -bottom-4 text-7xl font-serif text-[#800000]/5 select-none font-bold">
              ”
            </div>

            {/* Rating Stars */}
            <div className="flex gap-0.5 text-yellow-500 text-sm">
              {"★".repeat(f.rating)}
            </div>

            {/* Review text */}
            <p className="text-[10px] md:text-[11.5px] text-gray-700 italic font-sans leading-relaxed mt-2 flex-1">
              "{f.text}"
            </p>

            {/* Author */}
            <div className="border-t border-[#C89F3E]/20 pt-2 mt-2">
              <p className="font-bold text-[10px] md:text-[11px] text-[#800000] font-serif uppercase tracking-wider">
                — {f.author}
              </p>
              <p className="text-[8px] text-gray-400">Verified Customer</p>
            </div>
          </div>
        ))}
      </div>

      {/* Call to action */}
      <div className="text-center bg-[#800000]/5 border border-[#C89F3E]/30 rounded-lg p-3 mx-4 mb-8">
        <p className="font-serif text-[11px] md:text-[12px] font-bold text-[#800000] uppercase tracking-widest">
          Thank You For Visiting Us!
        </p>
        <p className="text-[9px] text-gray-500 mt-1 font-sans">
          Review us on Google, Swiggy, & Zomato
        </p>
      </div>

      {/* Footer Banner - Solid dark bar matching original PDF pages */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#0E0E10] text-[#E0E0E0] h-12 flex items-center justify-between px-6 font-sans select-none z-20">
        {/* Left Side: Social Media info */}
        <div className="flex items-center gap-2 text-[9px] md:text-[10px]">
          <div className="flex items-center gap-1.5 shrink-0">
            <img src="/social-icons/facebook.png" alt="FB" className="w-3.5 h-3.5 object-contain" />
            <img src="/social-icons/instagram.png" alt="IG" className="w-3.5 h-3.5 object-contain" />
            <img src="/social-icons/whatsapp.png" alt="WA" className="w-3.5 h-3.5 object-contain" />
          </div>
          <span className="text-gray-300 font-medium">@aroma_cafe_restaurant_</span>
        </div>

        {/* Center: Catering Text */}
        <div className="text-center flex flex-col justify-center leading-none">
          <span className="text-[10.5px] md:text-[11.5px] font-extrabold text-[#C89F3E] tracking-wider uppercase">
            We Organise Events & Catering
          </span>
          <span className="text-[7.5px] md:text-[8px] text-gray-400 mt-0.5 font-medium tracking-wide">
            Make Your Moments Special
          </span>
        </div>

        {/* Right Side: Phone Contacts */}
        <div className="flex flex-col text-right text-[9.5px] md:text-[10.5px] leading-tight font-extrabold text-white">
          <div className="flex items-center gap-1 justify-end">
            <span>📞</span> <span>81338 60648</span>
          </div>
          <div className="flex items-center gap-1 justify-end mt-0.5">
            <span>📞</span> <span>03842 358040</span>
          </div>
        </div>
      </div>
    </div>
  )
}
