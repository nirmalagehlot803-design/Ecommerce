import React from "react";
import products from "../Data/Products";
import { useNavigate } from "react-router-dom";

const CategoryCard = () => {
  const navigate = useNavigate();

  const categories = [
    ...new Map(
      products.map((items) => [
        items.category,
        {
          name: items.category,
          slug: items.category.toLowerCase().replace(/\s+/g, "-"),
          image: items.thumbnail,
          productCount: products.filter(
            (product) => product.category === items.category
          ).length,
        },
      ])
    ).values(),
  ];

  const handleCategoryClick = (category) => {
    navigate(`/product?category=${encodeURIComponent(category)}`);
  };

  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

      
        <div className="mb-8 flex flex-col gap-4 border-b border-[#E8DFC8] pb-4 sm:flex-row sm:items-end sm:justify-between">

          <div className="min-w-0">
            <h2 className="text-2xl font-serif text-[#333333] sm:text-3xl">
              Explore{" "}
              <span className="font-normal italic text-lime-400">
                Categories
              </span>
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Find the best style across our top collection
            </p>
          </div>

          <button
            type="button"
            className="group flex w-fit items-center gap-1 text-xs font-medium text-lime-400 underline decoration-[#E29553]/40 underline-offset-4 transition-colors hover:text-[#c77a3a]"
          >
            View All Categories
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
              &rarr;
            </span>
          </button>

        </div>

       
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 md:grid-cols-4 lg:grid-cols-6">

          {categories.map((items) => (
            <div
              key={items.slug}
              className="group flex min-w-0 flex-col items-center text-center"
            >

             
              <div className="relative overflow-hidden rounded-full bg-gray-100 p-1 transition-all duration-300 group-hover:bg-lime-400 group-hover:shadow-lg">

                <img
                  onClick={() => handleCategoryClick(items.name)}
                  src={items.image}
                  alt={items.name}
                  className="h-32 w-32 rounded-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-36 sm:w-36 md:h-[165px] md:w-[165px]"
                />

              </div>

              <h2 className="mt-4 max-w-full break-words text-sm font-semibold text-gray-900 transition-colors duration-300 group-hover:text-purple-600 sm:text-base">
                {items.name}
              </h2>

            
              <p className="mt-1 text-xs text-gray-400">
                {items.productCount} Products
              </p>

             
              {/* <button
                
                className="mt-2 whitespace-nowrap text-sm font-semibold text-purple-600 transition-all duration-300 hover:translate-x-1 hover:text-purple-800"
              >
                Shop Now →
              </button> */}

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default CategoryCard;