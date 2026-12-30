import React from 'react'
import products from '../Data/Products'
import { useNavigate } from 'react-router-dom'

const SalesProduct = () => {

  const navigate = useNavigate();

  const saleProducts = products
    .filter((product) => product.isOnSale)
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 4)

  return (
    <section className="w-full px-3 sm:px-4 lg:px-6">
      <div className="mt-8 mb-8 flex items-end justify-between border-b border-[#E8DFC8] pb-4">

      <div>
        <h3 className="text-2xl font-serif text-[#333333] sm:text-3xl">
          Big{" "}
          <span className="font-normal italic text-lime-400">
            Sale
          </span>
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Grab the best deals before they're gone!
        </p>
      </div>

      {saleProducts.length > 0 && (
        <span className="rounded-full bg-lime-100 px-4 py-2 text-xs font-medium text-lime-700">
          Up to {saleProducts[0]?.discount}% OFF
        </span>
      )}

    </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
        {saleProducts.map((item) => (
          <div
            key={item.id}
              className="group relative h-[350px] overflow-hidden rounded-2xl bg-gray-200 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <img
              src={item.thumbnail}
              alt={item.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"/>
            <span
              className="absolute left-3 top-4 rounded-md bg-purple-600 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
              {item.discount}% OFF
            </span>
            <span className="absolute right-3 top-4 rounded-md bg-black/30 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
             {item.category}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <div className="mb-1 flex items-center justify-end">
                <span className="text-xs font-semibold text-yellow-300">
                  ★ {item.rating}
                </span>
              </div>
              <h4 className="line-clamp-1 text-base font-bold">
                {item.name}
              </h4>
              <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-white/75">
                {item.description ||
                  "Premium quality product with stylish design and comfortable finish."}
              </p> 
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="rounded-full bg-white px-3 py-1.5 shadow-lg">
                  <span className="text-sm font-extrabold text-black">
                    ₹{item.price.toLocaleString("en-IN")}
                  </span>
                  <span className="ml-1 text-[10px] text-gray-400 line-through">
                    ₹{item.originalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <button 
                onClick={() => navigate(`/product/${item.id}`)}
                type="button" className="flex items-center gap-1 rounded-4xl bg-black px-2 py-2 text-[11px] font-bold text-white shadow-lg transition-all duration-300 hover:bg-lime-500 hover:text-black">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

  )
}
export default SalesProduct