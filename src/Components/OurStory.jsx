import React from 'react'
import photo from "../assets/photo.avif";

const OurStory = () => {
    
  return (
    <div>
      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-3 h-1 w-10 rounded-full bg-lime-400"></div>
            <h2 className="text-4xl font-bold text-black">Our <span className="text-purple-600">Story</span></h2>

            <p className="mt-5 leading-7 text-gray-600">ShopEase was created for people who love to express themselves through their style. We believe fashion is more than just clothes — it is a way of life.</p>
            <p className="mt-4 leading-7 text-gray-600">From everyday essentials to the latest trends, we bring together a collection that makes fashion simple, accessible and enjoyable for everyone.</p>

            <p className="mt-4 leading-7 text-gray-600">Our journey started with a simple idea — to create a place where style, quality and affordability come together.</p>
            <button className="mt-6 rounded-lg bg-lime-400 px-6 py-3 font-semibold text-black transition hover:bg-lime-300">Our Journey → </button>
          </div>

       
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-2xl bg-lime-300"></div>
            <img
              src={photo}
              alt="ShopEase fashion collection"
              className="relative z-10 h-[350px] w-full rounded-2xl object-cover shadow-lg"
            />
            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl bg-purple-200"></div>
          </div>

        </div>
      </section>
    </div>
  )
}

export default OurStory
