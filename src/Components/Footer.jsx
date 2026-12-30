import React from "react";
import { IoLogoInstagram } from "react-icons/io5";
import { FaFacebookSquare } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="relative w-full overflow-hidden bg-black px-4 py-8 sm:px-6 lg:px-8 mt-6">

      <div className="mx-auto w-full max-w-7xl rounded-2xl bg-black px-2 py-6 sm:px-4 sm:py-8 lg:px-8 lg:py-10">

       
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-12">

         
          <div className="sm:col-span-2 lg:col-span-1">

            <h2 className="text-3xl font-bold sm:text-4xl">
              <span className="text-purple-500">Shop</span>
              <span className="text-lime-400">Ease</span>
            </h2>

            <p className="mt-4 text-sm font-medium text-white">
              Your Style, Your Way
            </p>

            <p className="mt-2 max-w-xs text-sm leading-5 text-gray-500">
              Discover the latest trends in fashion
              and find something that feels uniquely you.
            </p>

      
            <div className="mt-5 flex flex-wrap gap-3 sm:gap-4">

              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-all duration-300 hover:-translate-y-1 hover:bg-lime-400"
              >
                <IoLogoInstagram size={18} />
              </a>

              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-all duration-300 hover:-translate-y-1 hover:bg-lime-400"
              >
                <FaFacebookSquare size={17} />
              </a>

              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-all duration-300 hover:-translate-y-1 hover:bg-lime-400"
              >
                <FaPinterest size={17} />
              </a>

              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-all duration-300 hover:-translate-y-1 hover:bg-lime-400"
              >
                <FaTwitter size={17} />
              </a>

            </div>
          </div>

      
          <div>
            <h3 className="text-base font-semibold text-white">
              Shop
            </h3>

            <ul className="mt-4 space-y-2">

              <li>
                <a
                  href="#"
                  onClick={() => navigate("/product")}
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Man
                </a>
              </li>

              <li>
                <a
                  href="#"
                  onClick={() => navigate("/product")}
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Woman
                </a>
              </li>

              <li>
                <a
                  href="#"
                  onClick={() => navigate("/product")}
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Kids
                </a>
              </li>

              <li>
                <a
                  href="#"
                  onClick={() => navigate("/product")}
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Accessories
                </a>
              </li>

              <li>
                <a
                  href="#"
                  onClick={() => navigate("/product")}
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Footwear
                </a>
              </li>

              <li>
                <a
                  href="#"
                  onClick={() => navigate("/product?newArrival=true")}
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  New Arrivals
                </a>
              </li>

              <li>
                <a
                  href="#"
                  onClick={() => navigate("/product?isOnSale=true")}
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Sale
                </a>
              </li>

            </ul>
          </div>

        
          <div>
            <h3 className="text-base font-semibold text-white">
              Help
            </h3>

            <ul className="mt-4 space-y-2">

              <li>
                <a
                  href="#"
                  onClick={() => navigate("/contact")}
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Contact
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  FAQs
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Shipping
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Returns
                </a>
              </li>

            </ul>
          </div>

        
          <div>
            <h3 className="text-base font-semibold text-white">
              About
            </h3>

            <ul className="mt-4 space-y-2">

              <li>
                <a
                  href="#"
                  onClick={() => navigate("/about")}
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#"
                  onClick={() => navigate("/contact")}
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Career
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Privacy Policy
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-sm text-gray-500 transition hover:text-lime-400"
                >
                  Terms & Conditions
                </a>
              </li>

            </ul>
          </div>

        </div>

     
        <div className="mt-8 border-t border-gray-800 pt-4">

          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">

            <p className="text-xs italic text-gray-500">
              © 2026{" "}
              <span className="text-purple-400">
                ShopEase.
              </span>{" "}
              All rights reserved.
            </p>

            <p className="text-xs text-gray-600">
              Your Style • Your Way
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;