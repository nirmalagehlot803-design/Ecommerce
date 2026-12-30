import React from "react";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";
import { useWishList } from "../Context/WishListContext";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";

const WishList = () => {
  const {
    wishList,
    wishListCount,
    wishListTotal,
    removeFromWishList,
  } = useWishList();

  const { addToCart } = useCart();

  const navigate = useNavigate();


  if (wishList.length === 0) {
    return (
      <section className="flex min-h-[70vh] w-full items-center justify-center bg-[#f7f7f5] px-4 py-12">

        <div className="flex max-w-md flex-col items-center text-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm">
            <Heart
              size={34}
              strokeWidth={1.5}
              className="text-gray-400"
            />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-gray-900 sm:text-3xl">
            Your Wishlist is Empty
          </h2>

          <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
            Save the products you love and find them here whenever
            you want to shop.
          </p>

          <button
            onClick={() => navigate("/product")}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Start Shopping
            <ArrowRight size={16} />
          </button>

        </div>

      </section>
    );
  }

  return (
    <section className="w-full bg-[#f7f7f5] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">

      <div className="mx-auto w-full max-w-7xl">

       
        <div className="mb-8 border-b border-gray-200 pb-5 sm:mb-10">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-purple-500">
                Saved For You
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                My Wishlist
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Your favorite styles, saved in one place.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Heart size={17} className="text-purple-500" />
              <span>
                {wishListCount}{" "}
                {wishListCount === 1 ? "Item" : "Items"}
              </span>
            </div>

          </div>

        </div>

        
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

  {wishList.map((item) => (

    <div
      key={item.id}
      className="group min-w-0 overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
    >

    
      <div className="relative h-[280px] overflow-hidden bg-gray-100 sm:h-[300px]">

        <img
          src={item.thumbnail}
          alt={item.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

       
        <button
          type="button"
          onClick={() => removeFromWishList(item.id)}
          aria-label="Remove from wishlist"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-red-500 shadow-sm backdrop-blur-sm transition hover:scale-105 hover:bg-white"
        >
          <Heart
            size={18}
            fill="currentColor"
          />
        </button>

      </div>

    
      <div className="p-4">

        <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
          {item.brand}
        </p>

        <h3 className="mt-1 truncate text-sm font-semibold text-gray-900">
          {item.name}
        </h3>

        <p className="mt-2 text-base font-bold text-gray-900">
          ₹{item.price.toLocaleString("en-IN")}
        </p>

       
        <div className="mt-4 flex gap-2">

          <button
            type="button"
            onClick={() => addToCart(item)}
            className="flex-1 rounded-xl border border-gray-300 px-3 py-2.5 text-xs font-semibold text-gray-900 transition hover:border-black hover:bg-gray-100 sm:text-sm"
          >
            Add to Cart
          </button>

          <button
            type="button"
            onClick={() => {navigate(`/billing`)}}
            className="flex-1 rounded-xl bg-black px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-lime-400 hover:text-black sm:text-sm"
          >
            Buy Now
          </button>

        </div>

      </div>

    </div>

  ))}

</div>

        <div className="mt-10 flex justify-end border-t border-gray-200 pt-6">

          <div className="w-full rounded-2xl bg-white p-5 shadow-sm sm:w-auto sm:min-w-[280px]">

            <div className="flex items-center justify-between gap-8">

              <span className="text-sm text-gray-500">
                Wishlist Total
              </span>

              <span className="text-xl font-bold text-gray-900">
                ₹{wishListTotal.toLocaleString("en-IN")}
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default WishList;