import React from 'react'
import contectBenner from '../assets/contectBenner.png'

const BennerForAll = () => {
  return (
    <section>
      <div className='relative min-h-[300px] w-full overflow-hidden bg-black/95'>

        <div className='absolute right-32 top-5 h-[260px] w-[260px] rounded-full border border-gray-600' />
        <div className='absolute right-36 top-12 h-[200px] w-[200px] rounded-full border border-gray-600' />

        <div className='absolute -bottom-2 -left-10 h-[80px] w-[80px] rounded-full bg-purple-500 blur-3xl' />
        <div className='absolute -right-0 -top-2 h-[80px] w-[80px] rounded-full bg-lime-500 blur-3xl' />

        <div className='relative z-10 grid min-h-[300px] grid-cols-1 md:grid-cols-2'>

          <div className='flex flex-col justify-center px-6 pt-6 md:py-6 md:pl-12 md:pr-0'>

            <h1 className='!text-4xl lg:!text-6xl font-bold italic text-lime-500'>
              Contact <span className='text-purple-500'>Us</span>
            </h1>

            <p className='mt-4 text-sm text-gray-300'>
              We'd love to
              <span className='text-lime-300'> hear from you! </span>
              Reach out to us for any
            </p>

            <p className='text-sm text-gray-300'>
              queries, support or feedback.
            </p>

          </div>

          <div className='flex min-w-0 items-center justify-center px-4 pb-4 md:p-0'>
            <img
              src={contectBenner}
              alt='Contact ShopEase'
              className='h-[160px] w-full max-w-[400px] object-contain md:h-[250px]'
            />
          </div>

        </div>

      </div>
    </section>
  )
}

export default BennerForAll