import React from 'react'
import { useNavigate } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import products from '../Data/Products'
import { useCart } from "../Context/CartContext";
import { useWishList } from "../Context/WishListContext";

const BestSeller = () => {

  const navigate = useNavigate();

  const { addToCart } = useCart();
  // const { addToWishList } = useWishList();
   const { 
    wishList,
    addToWishList,
    removeFromWishList
   } = useWishList();

 

  const BestSeller = products
    .filter((product) => product.isBestSeller)
    .sort((a, b) => b.isBestSeller - a.isBestSeller)
    .slice(0, 4);

   const handleWhishList = (product) =>{
    const isWishlisted = wishList.some((wish) => wish.id === product.id)

    if(isWishlisted){
      removeFromWishList(product.id);
    }else{
      addToWishList(product)
    }

   }

  const handleViewAll = () => {
    navigate("/product?bestSeller=true");
  };

  return (
    <section>
      <div className='m-8'>

        
        <div className='mt-5 flex items-end justify-between ml-4 mb-8 border-b border-[#E8DFC8] pb-4'>

          <div>
            <p className='text-2xl font-serif text-[#333333] sm:text-3xl'>
              Best{" "}
              <span className='font-normal italic text-lime-400'>
                Selling Products
              </span>
            </p>

            <p className='mt-2 text-sm text-gray-500'>
              Find the best style across our top collection
            </p>
          </div>

          <button
            onClick={handleViewAll}
            type="button"
            className='group flex items-center gap-1 text-xs font-medium text-lime-400 underline decoration-[#E29553]/40 underline-offset-4 transition-colors hover:text-[#c77a3a]'
          >
            View All

            <span className='inline-block transition-transform duration-200 group-hover:translate-x-0.5'>
              &rarr;
            </span>
          </button>

        </div>

   
        <div className='grid grid-cols-2 gap-4 md:grid-cols-4'>

          {BestSeller.map((item) => (

            <div
              key={item.id}
              className='group overflow-hidden rounded-3xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:translate-y-1 hover:shadow-xl'
            >

          
              <div className='relative overflow-hidden rounded-2xl bg-gray-100'>

                <img
                  onClick={() => navigate(`/product/${item.id}`)}
                  src={item.thumbnail}
                  alt={item.name}
                  className='h-50 w-full object-cover transition-transform duration-500 group-hover:scale-105'
                />

                <span className='absolute left-2 top-2 rounded-2xl bg-lime-400 px-3 py-1 text-[10px] font-semibold italic text-black'>
                  Best Seller
                </span>

             
                <button
                  type="button"
                  onClick={() =>handleWhishList(item)}
                  className='absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-md transition hover:scale-110 hover:text-red-500'
                >
                  {wishList.some((wish) => wish.id === item.id) ? ( <Heart size={16}  className='fill-rose-500 text-red-500'/>) : ( <Heart size={16} className='text-gray-700'/>)}
                 
                </button>

                

              </div>

              <div className='mt-2 px-1'>

                <h3 className='line-clamp-2 text-sm font-semibold text-black'>
                  {item.name}
                </h3>

                <p className='mt-1 line-clamp-2 text-[11px] leading-relaxed text-gray-400'>
                  {item.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2">

                <div className="flex min-w-0 items-center gap-2">
                  <span className="text-base font-bold text-black sm:text-lg">
                    ₹{item.price.toLocaleString("en-IN")}
                  </span>

                  {item.originalPrice && (
                    <span className="text-xs text-gray-400 line-through sm:text-sm">
                      ₹{item.originalPrice.toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(item)}
                  className="shrink-0 rounded-lg bg-black px-3 py-2 text-[10px] font-semibold text-white transition hover:bg-lime-400 hover:text-black sm:text-xs"
                >
                  Add to Cart
                </button>

              </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  )
}

export default BestSeller