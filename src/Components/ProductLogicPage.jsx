import React, { useState } from 'react'
import products from '../Data/Products'
import ProductCard from './ProductCard';


const ProductLogicPage = ({filters}) => {
    // const[selectPrice, setSelectPrice] = useState("ALL");

    // const filterByPrice = products.filter((product) => {

    //   if(selectPrice === "ALL") 
    //   {
    //     return true;
    //   }
    //   if(selectPrice === "UNDER500"){
    //     return product.price < 500;
    //   }
    //   if(selectPrice === "500-1000"){
    //     return product.price >= 500 && product.price <= 1000;
    //   }
    //   if(selectPrice === "1000-2000"){
    //     return product.price >= 1000 && product.price <= 2000;
    //   }
    //   if(selectPrice === "ABOVE2000"){
    //     return product.price > 2000;
    //   }
    // });
    // const [selectCategory, setSelectCategory] = useState("ALL");

    const filteredProducts = products.filter((product) => {

      const matchCategory =
        !filters.category ||
        product.category === filters.category;

      const matchSubCategory =
        !filters.subcategory ||
        product.subcategory === filters.subcategory;

      const matchBrand =
        !filters.brand ||
        product.brand === filters.brand;

      const matchMinPrice =
        product.price >= Number(filters.minPrice);

      const matchMaxPrice =
        product.price <= Number(filters.maxPrice);

      const matchBestSeller =
       !filters.bestSeller || product.isBestSeller;

      const matchNewArrival =
       !filters.newArrival || product.isNew;

      return (
        matchCategory &&
        matchSubCategory &&
        matchBrand &&
        matchMinPrice &&
        matchMaxPrice &&
        matchBestSeller &&
        matchNewArrival
      );
    });


    const [currentPage, setCurrentPage] = useState(1);

    const cardPerPage = 9;

    const totalPage = Math.ceil(filteredProducts.length/cardPerPage);

    const indexOfLastPage = currentPage* cardPerPage;

    const indexOfFirstPage = indexOfLastPage - cardPerPage;

    const currentProduct = filteredProducts.slice(indexOfFirstPage,indexOfLastPage)
    
   
  return (
  
     <div>
      <div className="grid w-full grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-5">
        {currentProduct.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {Array.from({ length: totalPage }, (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className="rounded-lg border px-4 py-2"
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  )
}

export default ProductLogicPage
