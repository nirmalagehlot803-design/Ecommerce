import React from 'react'

const NewsLetter = () => {
  return (
    <section className="mt-5 w-full px-4 sm:px-6 lg:px-8">

      <div className="relative z-10 mx-auto flex min-h-[320px] w-full max-w-7xl flex-col items-center justify-center overflow-hidden rounded-2xl bg-black/90 px-5 py-10 text-center sm:min-h-[300px] sm:px-8">

        
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-lime-400/10 blur-3xl sm:h-80 sm:w-80" />

        
        <h2 className="relative p-2 text-3xl font-bold italic text-purple-500 sm:text-4xl">
          Stay In the{" "}
          <span className="text-lime-400">
            Style
          </span>
        </h2>

        {/* Description */}
        <p className="relative max-w-2xl text-xs leading-relaxed text-white sm:text-sm">
          Subscribe to our newsletter and get the latest trends,
          exclusive offers and fresh arrivals directly in your inbox.
        </p>

       
        <div className="relative mt-6 flex w-full max-w-xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">

          <input
            type="email"
            placeholder="Enter your email"
            className="h-[50px] w-full rounded-2xl border border-gray-400 bg-black/70 p-2 text-white outline-none focus:border-lime-400 sm:w-[300px]"
          />

          <button
            type="button"
            className="h-[50px] w-full rounded-xl bg-lime-400 px-6 font-semibold text-black transition hover:bg-lime-300 sm:w-auto"
          >
            Subscribe
          </button>

        </div>

       
        <p className="relative mt-4 text-xs italic text-white sm:text-sm pr-[25px]">
          No spam. Just style, offers and updates.
        </p>

      </div>

    </section>
  )
}

export default NewsLetter