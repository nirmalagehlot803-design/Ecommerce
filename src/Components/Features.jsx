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
  Section,
} from "lucide-react";

const Features = () => {
     const features = [
    {
      number:"1",
      title:"Free Delivery",
      description:"On the Order above 999",
      icon:Truck,
    },
     {
      number: "02",
      title: "Secure Payment",
      description: "100% secure checkout",
      icon: LockKeyhole,
    },
    {
      number: "03",
      title: "Easy Returns",
      description: "Simple & hassle-free",
      icon: RotateCcw,
    },
    {
      number: "04",
      title: "Premium Quality",
      description: "Made for everyday life",
      icon: BadgeCheck,
    },
  ];
  return (
    <section>
     <div className="mt-5 mb-8 ml-4 flex items-end justify-between border-b border-[#E8DFC8] pb-4">
      <div>
        <p className="text-2xl font-serif text-[#333333] sm:text-3xl">
          Why{" "}
          <span className="font-normal italic text-lime-400">
            Choose Us
          </span>
        </p>
      </div>
    </div>
    
     <div className='grid w-full grid-cols-1  bg-white sm:grid-cols-2 lg:grid-cols-4 mt-8'>
      
          {features.map(
          ({ number, title, description, icon: Icon }) => (
            <div key={number} className='group relative overflow-hidden  p-6  transition-all duration-300 hover:bg-gray-50 sm:p-7 lg:border-b-0lg:border-r last:lg:border-r-0 m-3 rounded-2xl shadow-2xl'>
              <div className='flex items-center justify-between'>
                  <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-100  transition-all duration-300  group-hover:scale-110 group-hover:bg-lime-400'>
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <span className='text-sm font-semibold tracking-widest text-gray-300 transition-colors group-hover:text-lime-500'>
                    {number}
                  </span>
              </div>
              <h3 className='mt-6 text-base font-semibold tracking-tight text-gray-900 pr-20'>{title}</h3>
              <p className='mt-2 text-sm leading-6 text-gray-500 pr-8'>{description}</p>
              <div className='mt-6 flex items-center gap-2 text-xs font-medium text-gray-400 transition-all duration-300 group-hover:gap-3 group-hover:text-gray-900'>
                  <span>Learn More</span>
                  <ArrowUpRight
                    size={14}
                    className="text-lime-500"
                  />
              </div>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-lime-400 transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
      </div>
    </section>
  )
}

export default Features
