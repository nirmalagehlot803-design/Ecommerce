import React from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  LockKeyhole,
  RotateCcw,
  Truck,
  ShoppingBag,
  Sparkles,
  Headphones,
} from "lucide-react";
import PremiumSlider from './PremiumSlider'


const Hero = () => {
  return (
    <main className="min-h-screen w-full bg-[#f7f7f5] text-gray-900">

      <section className="w-full px-0">

        <div className="relative z-10 min-h-[650px] w-full overflow-hidden bg-[#111111]">

          {/* Background glow */}
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl sm:h-96 sm:w-96" />

          <div className="absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl sm:h-80 sm:w-80" />

          <div className="relative z-10 grid min-h-[620px] w-full items-center lg:grid-cols-2">

            {/* LEFT CONTENT */}
            <div className="px-5 py-12 sm:px-10 sm:py-14 md:px-14 lg:px-20 xl:px-24">

              {/* Collection badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-400 backdrop-blur-md sm:mb-8 sm:px-4 sm:text-sm">
                <Sparkles size={15} className="shrink-0 text-lime-400" />
                <span>New Collection 2026</span>
              </div>

              {/* Heading */}
              <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Elevate your
                <span className="block text-lime-400">
                  everyday style.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-5 max-w-xl text-sm leading-6 text-gray-400 sm:mt-6 sm:text-base sm:leading-7 md:text-lg">
                Discover thoughtfully designed products that combine modern
                aesthetics, premium quality, and effortless comfort.
              </p>

              {/* Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">

                <button className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime-400 px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-lime-300 sm:w-auto sm:px-7">
                  Shop Collection
                  <ArrowUpRight size={17} />
                </button>

                <button className="w-full rounded-full border border-gray-600 bg-black px-6 py-3.5 text-sm font-bold text-white transition hover:border-gray-400 sm:w-auto sm:px-5">
                  Explore Product
                </button>

              </div>

              {/* Stats */}
              <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:mt-12 sm:gap-6 sm:pt-7">

                <div>
                  <p className="text-xl font-semibold text-white sm:text-2xl">
                    10K
                  </p>

                  <p className="mt-1 text-[10px] font-semibold text-gray-400 sm:text-xs">
                    Happy Customer
                  </p>
                </div>

                <div>
                  <p className="text-xl font-semibold text-white sm:text-2xl">
                    4.9/5
                  </p>

                  <p className="mt-1 text-[10px] font-semibold text-gray-400 sm:text-xs">
                    Customer Rating
                  </p>
                </div>

                <div>
                  <p className="text-xl font-semibold text-white sm:text-2xl">
                    24/7
                  </p>

                  <p className="mt-1 text-[10px] font-semibold text-gray-400 sm:text-xs">
                    Support
                  </p>
                </div>

              </div>

            </div>


            {/* RIGHT VISUAL */}
            <div className="relative flex min-h-[360px] w-full items-center justify-center overflow-hidden sm:min-h-[420px] lg:min-h-[620px]">

  {/* Outer Circle */}
  <div className="absolute h-[280px] w-[280px] rounded-full border border-white/10 sm:h-[340px] sm:w-[340px] lg:h-[420px] lg:w-[420px]" />

  {/* Inner Circle */}
  <div className="absolute h-[210px] w-[210px] rounded-full border border-white/10 sm:h-[260px] sm:w-[260px] lg:h-[320px] lg:w-[320px]" />

  {/* Product Card / Slider */}
  <div className="relative z-10 scale-75 sm:scale-90 lg:scale-100">
    <PremiumSlider />
  </div>

  {/* Trending Card */}
  <div className="absolute bottom-6 left-4 z-20 rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-xl sm:bottom-10 sm:left-8 sm:p-4 lg:bottom-20 lg:left-10">

    <div className="flex items-center gap-3">

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime-400 sm:h-10 sm:w-10">
        <Sparkles size={18} />
      </div>

      <div>
        <p className="text-[10px] text-gray-400 sm:text-xs">
          Trending
        </p>

        <p className="text-xs font-semibold text-white sm:text-sm">
          Best Seller
        </p>
      </div>

    </div>

  </div>

</div>  

          </div>

        </div>

      </section>

    </main>
  )
}

export default Hero