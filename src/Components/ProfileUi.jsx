import React from "react";
import {
  User,
  Mail,
  Phone,
  Heart,
  ShoppingCart,
  Package,
  Pencil,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfileUi = () => {

    const navigate = useNavigate();
  return (
      <section className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">

      
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-widest text-gray-400">
            Account
          </p>

          <h1 className="mt-1 text-3xl font-bold text-gray-900 sm:text-4xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your personal information and account.
          </p>
        </div>

        
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        
          <div className="rounded-2xl bg-black p-6 text-white lg:col-span-1">
            <div className="flex flex-col items-center text-center">

              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white text-black">
                <User size={48} strokeWidth={1.5} />
              </div>

              <h2 className="mt-5 text-xl font-semibold">
                Nirmala Gehlot
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                nirmalagehlot803@gmail.com
              </p>

              <button
                type="button"
                className="mt-5 flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
              >
                <Pencil size={16} />
                Edit Profile
              </button>

            </div>
          </div>

        
          <div className="rounded-2xl border border-gray-200 bg-white p-6 lg:col-span-2">

            <p className="text-sm font-medium uppercase tracking-wider text-gray-400">
              Welcome back
            </p>

            <h2 className="mt-2 text-2xl font-semibold text-gray-900">
              Manage your ShopEase account
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">
              Keep your personal information updated and easily access
              your orders, wishlist and shopping cart.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">

              <div className="rounded-xl bg-gray-50 p-4">
                <Package size={20} />
                <p className="mt-3 text-sm font-semibold">
                  My Orders
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  View your orders
                </p>
              </div>

              <div onClick={() => navigate(`/wishList`)}
              className="rounded-xl bg-gray-50 p-4">
                <Heart size={20} />
                <p className="mt-3 text-sm font-semibold">
                  Wishlist
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Saved products
                </p>
              </div>

              <div onClick={() => navigate(`/cart`)}
              className="rounded-xl bg-gray-50 p-4">
                <ShoppingCart size={20} />
                <p className="mt-3 text-sm font-semibold">
                  Cart
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Your shopping cart
                </p>
              </div>

            </div>
          </div>
        </div>

       
        

     
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl border border-red-200 px-5 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>

      </div>
    </section>
  )
}

export default ProfileUi
