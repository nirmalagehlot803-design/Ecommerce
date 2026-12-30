import React , {useState} from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Minus,
  Plus,
  Truck,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import products from "../Data/Products";
import { useCart } from "../Context/CartContext";
import { useWishList } from "../Context/WishListContext";


const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
 
  const {
    cart,
    addToCart,
    incressQuantity,
    decressQuantity,
  } = useCart();

 
  const {
    wishList,
    addToWishList,
    removeFromWishList,
  } = useWishList();

 
 
  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [selectedImg, setSelectedImg] = useState(
    product?.thumbnail || ""
  );


 
  if (!product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Product Not Found
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            The product you are looking for does not exist.
          </p>
        </div>
      </div>
    );
  }

 
  const isWishlisted = wishList.some(
    (item) => item.id === product.id
  );

  
  const handleWishList = () => {
    if (isWishlisted) {
      removeFromWishList(product.id);
    } else {
      addToWishList(product);
    }
  };

 
  const cartProduct = cart.find(
    (item) => item.id === product.id
  );

 
  const quantity = cartProduct ? cartProduct.quantity : 0;

 
  const handleIncrease = () => {
    if (cartProduct) {
      incressQuantity(product.id);
    } else {
      addToCart(product);
    }
  };

  
  const handleDecrease = () => {
    if (cartProduct) {
      decressQuantity(product.id);
    }
  };

  
  const handleAddToCart = () => {
    addToCart(product);
  };


  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
          100
      )
    : 0;

  return (
    <section className="min-h-screen bg-white px-5 py-8 sm:px-8 lg:px-12">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-6 text-sm font-medium hover:text-lime-300 px-4 py-3 text-white bg-black rounded-xl"
      >
        ← Back to Products
      </button>
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="group relative overflow-hidden rounded-[28px] border border-gray-100 bg-gray-50">
            <img
              src={selectedImg}
              alt={product.name}
              className="h-[480px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 sm:h-[560px]"
            />
            {product.isNew && (
              <span className="absolute left-5 top-5 rounded-full bg-lime-400 px-4 py-1.5 text-xs font-semibold text-black shadow-sm">
                New Arrival
              </span>
            )}
            {product.isBestSeller && (
              <span
                className={`absolute left-5 rounded-full bg-black px-4 py-1.5 text-xs font-semibold text-white shadow-sm ${
                  product.isNew ? "top-16" : "top-5"
                }`}
              >
                Best Seller
              </span>
            )}
            <button
              type="button"
              onClick={handleWishList}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 shadow-md transition-all duration-300 hover:scale-110"
            >
              {isWishlisted ? (
                <Heart
                  size={21}
                  className="fill-rose-500 text-rose-500"
                />
              ) : (
                <Heart
                  size={21}
                  className="text-gray-700"
                />
              )}
            </button>
          </div>
          

        <div className="mt-4 flex gap-3 overflow-x-auto">

            {product.images?.map((image, index) => (
              <div
                key={index}
                onClick={() =>setSelectedImg(image)}
                className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 border-gray-200 bg-gray-100"
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}

        </div>
          </div>


       

        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium uppercase text-gray-400">
            {product.brand}
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-gray-950 sm:text-4xl">
            {product.name}
          </h1>
          
          {product.rating && (
            <div className="mt-4 flex items-center gap-2">
              <span className="rounded-md bg-lime-400 px-2.5 py-1 text-xs font-bold text-black">
                ★ {product.rating}
              </span>
              <span className="text-sm text-gray-400">
                Customer Rating
              </span>
            </div>
          )}
          
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold text-gray-950">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>

                {discount > 0 && (
                  <span className="rounded-md bg-lime-100 px-2.5 py-1 text-xs font-bold text-lime-700">
                    {discount}% OFF
                  </span>
                )}
              </>
            )}

          </div>
          <div className="my-7 h-px bg-gray-200" />
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              Product Description
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500">
              {product.description}
            </p>
          </div>
          <div className="mt-7">
            <p className="mb-3 text-sm font-semibold text-gray-900">
              Quantity
            </p>
            <div className="flex w-fit items-center overflow-hidden rounded-xl border border-gray-200">
              <button
                type="button"
                onClick={handleDecrease}
                disabled={!cartProduct}
                className="flex h-11 w-11 items-center justify-center text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus size={16} />
              </button>
              <span className="flex h-11 w-12 items-center justify-center border-x border-gray-200 text-sm font-semibold">
                {quantity || 1}
              </span>
              <button
                type="button"
                onClick={handleIncrease}
                className="flex h-11 w-11 items-center justify-center text-gray-600 transition hover:bg-gray-100"
              >
                <Plus size={16} />
              </button>
            </div>
            {!cartProduct && (
              <p className="mt-2 text-xs text-gray-400">
              
              </p>
            )}

          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-black px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-lime-400 hover:text-black"
            >
              <ShoppingCart size={18} />

              Add to Cart
            </button>
            <button
              type="button"
               className='flex flex-1 items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-all duration-300'
              onClick={() => navigate(`/billing`)}>
           
                Place Order
            </button>

           
          </div>
          <div className="mt-8 grid gap-4 border-t border-gray-200 pt-6 sm:grid-cols-3">



            <div className="flex items-start gap-3">

              <Truck
                size={19}
                className="mt-0.5 text-gray-700"
              />

              <div>

                <p className="text-xs font-semibold text-gray-900">
                  Delivery
                </p>

                <p className="mt-1 text-[11px] text-gray-400">
                  Available at checkout
                </p>

              </div>

            </div>


         

            <div className="flex items-start gap-3">

              <RotateCcw
                size={19}
                className="mt-0.5 text-gray-700"
              />

              <div>

                <p className="text-xs font-semibold text-gray-900">
                  Easy Returns
                </p>

                <p className="mt-1 text-[11px] text-gray-400">
                  Check return policy
                </p>

              </div>

            </div>


           

            <div className="flex items-start gap-3">

              <ShieldCheck
                size={19}
                className="mt-0.5 text-gray-700"
              />

              <div>

                <p className="text-xs font-semibold text-gray-900">
                  Secure Shopping
                </p>

                <p className="mt-1 text-[11px] text-gray-400">
                  Safe & secure experience
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>


      

     

    </section>
  );
};

export default ProductDetails;