import React from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import products from "../Data/Products";
import { useCart } from "../Context/CartContext";
import { useWishList } from "../Context/WishListContext";

const NewArrivals = () => {

  const navigate = useNavigate();
  const { addToCart } = useCart();
  // const { addToWishList } = useWishList();
  const { 
    wishList,
    addToWishList,
    removeFromWishList,
   } = useWishList();

  

  console.log("Wishlist function:", addToWishList);

  const newArrival = products
    .filter((product) => product.isNew)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);

    

   const handleWhishList = (product) => {
      const isWishlisted = wishList.some(
        (wish) => wish.id === product.id
      );

      if (isWishlisted) {
        removeFromWishList(product.id);
      } else {
        addToWishList(product);
      }
    };
  const handleViewAll = () => {
    navigate("/product?newArrival=true");
  };

  return (
    <section className="bg-white py-6 sm:py-8">

   
      <div className="mb-8 flex items-end justify-between border-b border-[#E8DFC8] px-6 pb-4 sm:px-10">

        <div>
          <p className="text-2xl font-serif text-[#333333] sm:text-3xl">
            New{" "}
            <span className="font-normal italic text-lime-400">
              Arrivals
            </span>
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Find the best style across our top collection
          </p>
        </div>

        <button
          onClick={handleViewAll}
          type="button"
          className="group flex items-center gap-1 text-xs font-medium text-lime-400 underline decoration-[#E29553]/40 underline-offset-4 transition-colors hover:text-[#c77a3a]"
        >
          View All

          <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
            &rarr;
          </span>
        </button>

      </div>

    
      <div className="mx-auto max-w-5xl px-4">

        <div className="grid gap-4 sm:grid-cols-2">

         

          {newArrival[0] && (
            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl">

              <img 
                onClick={() => navigate(`/product/${newArrival[0].id}`)}
                src={newArrival[0].thumbnail}
                alt={newArrival[0].name}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />

             
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            
              <span className="absolute left-4 top-4 rounded-full bg-lime-400 px-3 py-1 text-xs font-medium text-gray-900">
                New
              </span>

            
              <button
                onClick={() => handleWhishList(newArrival[0])}
                type="button"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-red"
              >
                {/* {isWishlisted ? (<Heart size={20}  className='fill-rose-500 text-red-500'/>) :(<Heart size={20}  className="text-gray-700"/> )} */}
              {wishList.some((wish) => wish.id === newArrival[0].id) ? (
                  <Heart
                    size={20}
                    className="fill-red-500 text-red-500"
                  />
                ) : (
                  <Heart
                    size={20}
                    className="text-gray-700"
                  />
                )}
              </button>

         
              <div className="absolute bottom-5 left-5 right-5 text-white">

                <h3 className="font-serif text-xl font-semibold">
                  {newArrival[0].name}
                </h3>

                <p className="mt-1 line-clamp-2 text-xs text-white/80">
                  {newArrival[0].description}
                </p>

                <div className="mt-2 flex items-center justify-between">

                  <span className="font-serif text-lg font-bold">
                    ₹{newArrival[0].price.toLocaleString("en-IN")}
                  </span>

           
                  <button
                    type="button"
                    onClick={() => addToCart(newArrival[0])}
                    className="flex items-center gap-2 rounded-xl bg-black px-3 py-2 text-xs font-semibold text-white transition hover:bg-lime-300"
                  >
                   
                    Add To Cart
                  </button>

                </div>

              </div>

            </div>
          )}



          <div className="grid gap-4">

            {newArrival.slice(1, 4).map((item) => (

              <div
                key={item.id}
                className="group relative h-28 overflow-hidden rounded-2xl sm:h-auto"
              >

                <img
                  onClick={() => navigate(`/product/${item.id}`)}
                  src={item.thumbnail}
                  alt={item.name}
                  className="h-48 w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          
                <span className="absolute left-3 top-3 rounded-full bg-lime-400 px-2.5 py-1 text-[10px] font-medium text-gray-900">
                  New
                </span>

             
                <button
                  onClick={() => handleWhishList(item)}
                  type="button"
                  className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white hover:text-red-500"
                >
                  {wishList.some((wish) => wish.id === item.id) ? (
                      <Heart
                        size={20}
                        className="fill-red-500 text-red-500"
                      />
                    ) : (
                      <Heart
                        size={20}
                        className="text-gray-700"
                      />
                    )}
                </button>

              
                <div className="absolute bottom-4 left-4 right-4 text-white">

                  <div className="flex items-center justify-between gap-3">

                    <div className="min-w-0">

                      <h3 className="line-clamp-1 font-serif text-base font-semibold">
                        {item.name}
                      </h3>

                      <span className="mt-1 block text-sm font-bold font-serif">
                        ₹ {item.price.toLocaleString("en-IN")}
                      </span>

                    </div>

              
                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      className="flex shrink-0 items-center gap-1 rounded-lg text-white bg-black px-3 py-2 text-[10px] font-semibold  transition hover:bg-lime-300 hover:text-black"
                    >
                     
                      Add To Cart
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default NewArrivals;