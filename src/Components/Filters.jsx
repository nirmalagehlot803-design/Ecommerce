import React from 'react'
import products from '../Data/Products'

const Filters = ({ filters, setFilters,clearFilters}) => {

  const categories = [
  ...new Set(products.map((product) => product.category))
  ];

  const categoryProduct = filters.category ? products.filter((product) => product.category === filters.category): products;

  const subcategory = [
    ...new Set(categoryProduct.map((product)=> product.subcategory).filter(Boolean)),
  ];

  const subcategoryProduct = filters.sub ? categoryProduct.filter((product)=>product.sub === filters.sub): categoryProduct;

  const brand = [
    ...new Set(subcategoryProduct.map((product) => product.brand).filter(Boolean)),
  ];

  const handleChange = (name,value) =>{
    setFilters((prev) =>{
      const newFilters = {
        ...prev ,
        [name] : value,
      };

      if(name === "category")
      {
        newFilters.subcategory = "";
        newFilters.brand = "";
        newFilters.gender = "";
      }

      if(name === "subcategory"){
        newFilters.brand = "";
        newFilters.gender ="";
      }

      if(name == "brand"){
        newFilters.gender="";
      }

      return newFilters;
    })
  }
  
  return (
       <div className="w-full rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-5">
            <h2 className="text-xl font-bold text-gray-900">
              Filters
            </h2>
            <button
              onClick={clearFilters}
              className="text-sm font-medium text-purple-600 hover:text-purple-800">
              Clear All
            </button>
          </div>
     
          <div className="border-b border-gray-200 px-5 py-5">
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-semibold text-gray-900">
                Category
              </label>
              <span className="text-gray-500">⌃</span>
            </div>
            <select value={filters.category}
              onChange={(e) => handleChange("category",e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-purple-500 focus:ring-1 focus:ring-purple-500">
              <option value="">All Category</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="border-b border-gray-200 px-5 py-5">
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-semibold text-gray-900">
                Subcategory
              </label>
              <span className="text-gray-500">⌃</span>
            </div>
            <select value={filters.subcategory} onChange={(e) => handleChange("subcategory",e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-purple-500 focus:ring-1 focus:ring-purple-500">
              <option value="">
                All Subcategory
              </option>
              {subcategory.map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>

          <div className="border-b border-gray-200 px-5 py-5">
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-semibold text-gray-900">
                Brand
              </label>
              <span className="text-gray-500">⌃</span>
            </div>
            <select value={filters.brand} onChange={(e) => handleChange("brand",e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-purple-500 focus:ring-1 focus:ring-purple-500">
                   <option value="">
                     All Brands
                   </option>
                  {brand.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
            </select>
          </div>

          <div className="px-5 py-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900">
                Price
              </h3>
            </div>
            <div className="relative">
              <input type="range" min="0" max="5000" step="100" value={filters.minPrice}
                onChange={(e) =>handleChange("minPrice",Math.min(Number(e.target.value),filters.maxPrice))}
                 className="absolute z-20 h-2 w-full cursor-pointer appearance-none bg-transparent"/>

              <input type="range" min="0" max="5000" step="100" value={filters.maxPrice}
                   onChange={(e) =>handleChange("maxPrice",Math.max(Number(e.target.value),filters.minPrice))}
                className="relative z-10 h-2 w-full cursor-pointer appearance-none bg-transparent"/>
            </div>
            <div className="mt-4 flex justify-between text-sm text-gray-600">
              <span>₹0</span>
              <span>₹5000</span>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="w-full rounded-lg border border-gray-300 px-4 py-3 text-center text-sm text-gray-700">₹{filters.minPrice}</div>
              <span className="text-gray-400">-</span>
              <div className="w-full rounded-lg border border-gray-300 px-4 py-3 text-center text-sm text-gray-700">₹{filters.maxPrice}</div>
            </div>
          </div>
        </div>
  );
};

export default Filters;