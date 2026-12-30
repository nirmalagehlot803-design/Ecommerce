import React from 'react'
import contectBenner from '../assets/contectBenner.png'

const AboutBenner = () => {
  return (
    <section>
      <div className='relative min-h-[300px] w-full overflow-hidden bg-black/95'>

        <div className='absolute right-32 top-5 h-[260px] w-[260px] rounded-full border border-gray-600' />
        <div className='absolute right-36 top-12 h-[200px] w-[200px] rounded-full border border-gray-600' />

        <div className='absolute -bottom-2 -left-10 h-[80px] w-[80px] rounded-full bg-purple-500 blur-3xl' />
        <div className='absolute -right-0 -top-2 h-[80px] w-[80px] rounded-full bg-lime-500 blur-3xl' />

        <div className='relative z-10 grid min-h-[300px] grid-cols-1 md:grid-cols-2'>

          <div className='flex flex-col justify-center px-6 pt-6 md:py-6 md:pl-12 md:pr-0'>

            <h2 className='!text-2xl md:!text-3xl font-bold italic text-lime-500'>
              About <span className='text-purple-500'>Us</span>
            </h2>

            <h2 className='mt-2 !text-3xl lg:!text-5xl !leading-tight font-bold italic text-white'>
              More than just a store
            </h2>

            <span className='mt-1 text-xl lg:text-3xl font-bold italic text-lime-500'>
              — we're a community
            </span>

            <p className='mt-4 max-w-xl text-sm leading-relaxed text-gray-300'>
              “A place where fashion brings people
              <span className='text-lime-300'> together, </span>
              inspires confidence, and celebrates individuality.”
            </p>

          </div>

          <div className='flex min-w-0 items-center justify-center px-4 pb-4 md:p-0'>
            <img
              src={contectBenner}
              alt='About ShopEase'
              className='h-[160px] w-full max-w-[400px] object-contain md:h-[250px]'
            />
          </div>

        </div>

      </div>
    </section>
  )
}

export default AboutBenner