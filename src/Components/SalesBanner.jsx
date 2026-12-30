import React from 'react'
import saleBanner from "../assets/SaleBanner.png";

import { useNavigate } from 'react-router-dom'

const SalesBanner = () => {
    const navigate = useNavigate();
  return (
    <section className='w-full px-3 mt-3'>
        <div className='p-0 md:p-6'>
            <div className='relative overflow-hidden bg-black h-auto md:h-[450px] w-full rounded-xl p-6 md:p-12'>
                <div className='absolute -right-20 -top-10 bg-purple-600/30 h-80 w-96 rounded-full blur-3xl'/>
                <div className='absolute -left-20 -bottom-10 bg-red-600/5 h-80 w-80 rounded-full blur-3xl'/>
                <div className='relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 h-full'>
                    <div>
                        <p className='uppercase text-lime-400 font-semibold'>Limited time Offer</p>
                        <h1 className='!text-purple-600 font-extrabold !text-3xl md:!text-4xl uppercase !tracking-tight !mt-1 !mb-0'>Big Fashion</h1>
                        <h1 className='uppercase !text-purple-800 !text-4xl md:!text-5xl font-extrabold !tracking-tight !mt-1 !mb-0'>Sale</h1>
                        <p className='uppercase text-white text-xl md:text-2xl font-bold mt-3'>Up to<span className='text-lime-400 text-3xl md:text-4xl'> 50% </span>OFF</p>
                        <p className='text-white text-sm'>Upgrade your style with latest trends in clothing, footwear, bags and more</p>
                        <div className='mt-4'>
                            <button onClick={() => navigate(`/product`)}
                            className='uppercase bg-lime-500 hover:bg-lime-400 text-white font-semibold px-6 py-3 rounded-lg transition'>shop now</button>
                        </div>
                    </div>
                    <div className='min-w-0'>
                        <img src={saleBanner} alt='Fashion sale products' className='mx-auto w-full max-w-[260px] md:max-w-full h-auto'/>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default SalesBanner
