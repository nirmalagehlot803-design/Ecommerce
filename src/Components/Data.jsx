import React from 'react'

const Data = () => {
  return (
  
      <section className="px-6 py-12">
      <div className="mx-auto w-[1050px] rounded-2xl border border-gray-200 bg-black/80 px-6 py-8 shadow-sm h-[200px]">
        <div className="grid grid-cols-2 divide-x divide-gray-200  md:grid-cols-4">
          <div className="px-5 text-center">
            <h2 className="!text-5xl font-bold text-black">
              30K
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Happy Customers
            </p>
          </div>

          
          <div className="px-5 text-center">
            <h2 className="!text-5xl font-bold text-purple-600">
              50K
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Products Sold
            </p>
          </div>

         
          <div className="mt-8 px-5 text-center md:mt-0">
            <h2 className="!text-5xl font-bold text-black">
              10+
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Years of Serving
            </p>
          </div>

         
          <div className="mt-8 px-5 text-center md:mt-0">
            <h2 className="!text-5xl font-bold text-lime-500">
              100+
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Fashion Styles
            </p>
          </div>

        </div>

      </div>
    </section>
 
  )
}

export default Data
