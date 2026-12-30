import React from 'react'
import { Heart, ShoppingCart } from "lucide-react";
import { useCart } from '../Context/CartContext'
import { useWishList } from '../Context/WishListContext'
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {

  const { addToCart } = useCart();
  // const { addToWishList } = useWishList();
  const navigate = useNavigate();

  const {
    wishList,
    addToWishList,
    removeFromWishList,
  } = useWishList();

 const isWishlisted = wishList.some(
  (item) => item.id === product.id
);

const handleWishList = () =>{
  if(isWishlisted){
    removeFromWishList(product.id);
  }
  else{
    addToWishList(product);
  }
}

  

  return (
    <>

      <div className='group overflow-hidden rounded-3xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:translate-y-1 hover:shadow-xl'>

        <div className='relative overflow-hidden rounded-2xl bg-gray-100'>
          
            <img
              onClick={() =>navigate(`/product/${product.id}`)}
              src={product.thumbnail}
              alt={product.name}
              className='h-50 w-full object-cover transition-transform duration-500 group-hover:scale-105'
            />
       

        
          <div className="absolute right-2 top-2 z-10 flex gap-2">

           
            <button
              type="button"
              onClick={handleWishList}
              className='flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-md transition hover:scale-110'
            >
              {isWishlisted ? (<Heart size={17}  className='fill-rose-500 text-red-500'/>) : (<Heart size={17}  className='text-gray-700'/>)}
              
            </button>

          
            <button
              type="button"
              onClick={() => addToCart(product)}
              className='flex h-8 w-8 items-center justify-center rounded-full bg-lime-400 text-black shadow-md transition hover:scale-110 hover:bg-lime-300'
            >
              <ShoppingCart size={17} />
            </button>

          </div>

        </div>

        <div className='mt-2 px-1'>

          <h3 className='line-clamp-2 text-sm font-semibold text-black'>
            {product.name}
          </h3>

          <p className='mt-1 line-clamp-2 text-[11px] leading-relaxed text-gray-400'>
            {product.description}
          </p>

         
          <div className="mt-4 flex items-center justify-between gap-2">

            <div className="flex min-w-0 items-center gap-2">

              <span className="text-base font-bold text-black sm:text-lg">
                ₹{product.price.toLocaleString("en-IN")}
              </span>

              {product.originalPrice && (
                <span className="text-xs text-gray-400 line-through sm:text-sm">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}

            </div>

           
            <button
              type="button"
              onClick={() => navigate(`/product/${product.id}`)}
              className="shrink-0 rounded-lg bg-black px-3 py-2 text-[10px] font-semibold text-white transition hover:bg-lime-400 hover:text-black sm:text-xs"
            >
              Buy Now
            </button>

          </div>

        </div>

      </div>

    </>
  )
}

export default ProductCard