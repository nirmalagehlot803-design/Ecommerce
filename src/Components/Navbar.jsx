import React, { useState } from "react";
import { Heart, ShoppingCart, User, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { useWishList } from "../Context/WishListContext";

const Navbar = () => {
  const { cartCount } = useCart();
  const { wishListCount } = useWishList();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/90 px-4 py-4 backdrop-blur-md sm:px-6 lg:px-8">

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4">

     
        <div className="flex w-full items-center justify-between">

        
          <Link
            to="/"
            className="shrink-0 whitespace-nowrap text-2xl font-bold text-gray-900"
          >
            ShopEase
          </Link>

     
          <div className="hidden items-center gap-x-6 text-sm lg:flex">

            <Link
              to="/"
              className="whitespace-nowrap text-gray-900 transition-colors hover:text-gray-500"
            >
              Home
            </Link>

            <Link
              to="/product"
              className="whitespace-nowrap text-gray-900 transition-colors hover:text-gray-500"
            >
              Product
            </Link>

            <Link
              to="/about"
              className="whitespace-nowrap text-gray-900 transition-colors hover:text-gray-500"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="whitespace-nowrap text-gray-900 transition-colors hover:text-gray-500"
            >
              Contact
            </Link>

          </div>

       
          <div className="hidden items-center gap-5 lg:flex">

            {/* Wishlist */}
            <Link
              to="/wishList"
              className="relative flex h-6 w-6 items-center justify-center"
            >
              <Heart size={21} />

              {wishListCount > 0 && (
                <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-xs font-bold text-black">
                  {wishListCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex h-6 w-6 items-center justify-center"
            >
              <ShoppingCart size={21} />

              {cartCount > 0 && (
                <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-xs font-bold text-black">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile */}
            <Link
              to="/profile"
              className="flex h-6 w-6 items-center justify-center"
            >
              <User size={21} />
            </Link>

          </div>

          {/* ================= MOBILE ICONS + HAMBURGER ================= */}
          <div className="flex items-center gap-4 lg:hidden">

            {/* Wishlist */}
            <Link
              to="/wishList"
              className="relative flex h-6 w-6 items-center justify-center"
            >
              <Heart size={20} />

              {wishListCount > 0 && (
                <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-xs font-bold text-black">
                  {wishListCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex h-6 w-6 items-center justify-center"
            >
              <ShoppingCart size={20} />

              {cartCount > 0 && (
                <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-xs font-bold text-black">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile */}
            <Link
              to="/profile"
              className="flex h-6 w-6 items-center justify-center"
            >
              <User size={20} />
            </Link>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex h-6 w-6 items-center justify-center"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>

        </div>

        {/* ================= MOBILE MENU ================= */}
        {isMenuOpen && (
          <div className="w-full border-t border-gray-200 pt-3 lg:hidden">

            <div className="flex flex-col gap-1">

              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-gray-900 transition hover:bg-gray-100"
              >
                Home
              </Link>

              <Link
                to="/product"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-gray-900 transition hover:bg-gray-100"
              >
                Product
              </Link>

              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-gray-900 transition hover:bg-gray-100"
              >
                About
              </Link>

              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-gray-900 transition hover:bg-gray-100"
              >
                Contact
              </Link>

            </div>

          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;