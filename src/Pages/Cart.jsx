import React from "react";
import { useCart } from "../Context/CartContext";
import { HiOutlineEmojiSad } from "react-icons/hi";
import Billing from "./Billing";
import { useNavigate } from "react-router-dom";
import {  ArrowRight } from "lucide-react";

const Cart = () => {

    const navigate = useNavigate();

  const {
    cart,
    cartCount,
    cartTotal,
    incressQuantity,
    decressQuantity,
    removeFromCart,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
           <HiOutlineEmojiSad
              size={80}
              strokeWidth={1.2}
              className="mx-auto mb-3 text-gray-300"
            />
          <h2 className="text-2xl font-bold text-gray-900">
            Cart is Empty
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Add some products to your cart.
          </p>
           <button
            onClick={() => navigate("/product")}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          > Start Shopping
            <ArrowRight size={16} /></button>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen w-full overflow-x-hidden bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">

      
      <div className="mx-auto mb-8 w-full max-w-6xl">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Shopping Cart
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          {cartCount} items in your cart
        </p>
      </div>

     
      <div className="mx-auto grid w-full max-w-6xl min-w-0 grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">

       
        <div className="min-w-0 lg:col-span-2">

          <div className="space-y-4">

            {cart.map((item) => (
              <div
                key={item.id}
                className="w-full min-w-0 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
              >

                
                <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center">

                  
                  <img
                    src={item.thumbnail}
                    alt={item.name}
                    className="h-48 w-full shrink-0 rounded-xl object-cover sm:h-24 sm:w-24"
                  />

             
                  <div className="min-w-0 flex-1">

                    <h3 className="break-words text-sm font-bold text-gray-900 sm:text-base">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                      {item.brand}
                    </p>

                    <p className="mt-2 font-semibold text-gray-900">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                  </div>

                </div>

               
                <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">

                 
                  <div className="flex items-center overflow-hidden rounded-xl border border-gray-200">

                    <button
                      type="button"
                      onClick={() => decressQuantity(item.id)}
                      className="flex h-9 w-9 items-center justify-center bg-gray-50 text-lg transition hover:bg-gray-100"
                    >
                      -
                    </button>

                    <span className="flex h-9 w-10 items-center justify-center border-x border-gray-200 text-sm font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => incressQuantity(item.id)}
                      className="flex h-9 w-9 items-center justify-center bg-gray-50 text-lg transition hover:bg-gray-100"
                    >
                      +
                    </button>

                  </div>

                
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm font-medium text-red-500 transition hover:text-red-700"
                  >
                    Remove
                  </button>

                </div>

              </div>
            ))}

          </div>

        </div>

       
        <div className="min-w-0 lg:col-span-1">

          <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">

            <h3 className="text-xl font-bold text-gray-900">
              Order Summary
            </h3>

            <div className="mt-6 space-y-4">

         
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Items
                </span>

                <span className="text-sm font-medium text-gray-900">
                  {cartCount}
                </span>
              </div>

             
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Subtotal
                </span>

                <span className="text-sm font-semibold text-gray-900">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>

              
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Shipping
                </span>

                <span className="text-sm font-semibold text-green-600">
                  Free
                </span>
              </div>

         
              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-lg font-bold text-gray-900">
                    Total
                  </span>

                  <span className="text-lg font-bold text-gray-900 sm:text-xl">
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

            
              <button onClick={()=> navigate(`/billing`)}
                type="button"
                className="mt-3 w-full rounded-xl bg-black px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-lime-400 hover:text-black"
              >
                Proceed to Checkout
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Cart;