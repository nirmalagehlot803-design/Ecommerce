import React from 'react'

const ShopEase = () => {
  return (
    <div>
       <section className="bg-purple-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-lime-400"></div>

            <h2 className="text-4xl font-bold text-black">
              Why Choose <span className="text-purple-600">ShopEase?</span>
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              We make fashion shopping simple, stylish and enjoyable.
            </p>
          </div>


          <div className="grid gap-8 md:grid-cols-4">

          
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime-200 text-3xl">
                ★
              </div>

              <h3 className="mt-5 text-lg font-bold text-black">
                Quality First
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                We focus on bringing you stylish and high-quality products
                you'll love.
              </p>
            </div>


           
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime-200 text-3xl">
                ♡
              </div>

              <h3 className="mt-5 text-lg font-bold text-black">
                Latest Trends
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Discover styles that keep you updated with the latest fashion
                trends.
              </p>
            </div>


           
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime-200 text-3xl">
                🚚
              </div>

              <h3 className="mt-5 text-lg font-bold text-black">
                Easy Shopping
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Enjoy a simple, secure and hassle-free shopping experience.
              </p>
            </div>


          
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime-200 text-3xl">
                👥
              </div>

              <h3 className="mt-5 text-lg font-bold text-black">
                For Everyone
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Fashion collections for different styles, moods and occasions.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

export default ShopEase
