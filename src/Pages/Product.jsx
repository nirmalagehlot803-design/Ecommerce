import React,{useState,useEffect} from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../Components/ProductCard";
import products from "../Data/Products";
import ProductLogicPage from "../Components/ProductLogicPage";
import Filters from "../Components/Filters";


const Product = () => {
  // const [selectCategory, setSelectCategory] = useState("ALL");

  const [searchParams] = useSearchParams();
  const categoryFromURL = searchParams.get("category");
  const bestSellerFromUrl = searchParams.get("bestSeller") === "true";
  const newArrivalFromUrl = searchParams.get("newArrival") === "true";

  const [filters,setFilters] = useState({
    category:"",
    subcategory:"",
    brand:"",
    gender:"",
    minPrice:"0",
    maxPrice:"5000",
    bestSeller: bestSellerFromUrl,
    newArrival: newArrivalFromUrl,
  });

  useEffect(() => {
  setFilters((prev) => ({
      ...prev,
      category: categoryFromURL,
      bestSeller: bestSellerFromUrl,
       newArrival: newArrivalFromUrl,
    }));
  }, [categoryFromURL , bestSellerFromUrl, newArrivalFromUrl]);

   const clearFilters = () => {
    setFilters({
      category: "",
      subcategory: "",
      brand: "",
      gender: "",
      minPrice: 0,
      maxPrice: 5000,
    });

  }
  

  return (
   
    <>
    <div className="mx-3 mt-5 mb-4 border-b border-[#E8DFC8] pb-4 md:mx-4 md:mb-8">
        <p className="text-2xl font-serif text-[#333333] sm:text-3xl">
          Discover{" "}
          <span className="font-normal italic text-lime-400">Your Style</span>
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Explore our latest collection and find the perfect look for every occasion.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 p-3 md:grid-cols-12 md:gap-6 md:p-6">
        <div className="min-w-0 self-start rounded-md p-4 shadow-2xl md:col-span-4 lg:sticky lg:top-20 lg:col-span-3">
          <Filters
            filters={filters}
            setFilters={setFilters}
            clearFilters={clearFilters}
          />
        </div>

        <div className="min-w-0 md:col-span-8 lg:col-span-9">
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {filters.category ||
                  (filters.bestSeller
                    ? "Best Selling Products"
                    : filters.newArrival
                    ? "New Arrivals"
                    : "All Products")}
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Find the perfect product for you
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50">
                Sort by
              </button>
              <button className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800">
                Latest
              </button>
            </div>
          </div>

          <ProductLogicPage filters={filters} />
        </div>
      </div>
    </>
  );
};

export default Product;
