import React from 'react'
import Primume from "../assets/Primume.avif";

const OurPrommise = () => {
  return (
    <div>
       <section className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="relative order-2 md:order-1">
            <div className="absolute -left-4 bottom-8 h-24 w-24 rounded-2xl bg-lime-300"></div>
              <img
              src={Primume}
              alt="ShopEase fashion products"
              className="relative z-10 h-[300px] w-full rounded-2xl object-cover shadow-lg"
            />
            <div className="absolute -right-4 -top-4 h-20 w-20 rounded-2xl bg-purple-200"></div>
          </div>


         
          <div className="order-1 md:order-2">
            <div className="mb-3 h-1 w-10 rounded-full bg-lime-400"></div>
             <h2 className="text-4xl font-bold text-black"> Our <span className="text-purple-600">Promise</span></h2>
             <h3 className="mt-5 text-xl font-semibold text-gray-800">"We believe shopping should be simple, stylish and enjoyable."</h3>
             <p className="mt-4 leading-7 text-gray-600">That's why we work hard to bring you the best in fashion, quality and service — always.</p>
            <div className="mt-8 flex flex-wrap gap-8">
              <div><h4 className="font-bold text-black">✓ Quality</h4></div>
             <div><h4 className="font-bold text-black">♡ Style</h4></div>
             <div><h4 className="font-bold text-black">✦ Simplicity</h4></div>
             </div>
          </div>

           


            

        </div>
      </section>
    </div>
  )
}

export default OurPrommise
