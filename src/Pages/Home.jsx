import React from 'react'
import Hero from '../Components/Hero'
import Features from '../Components/Features'
import ProductSale from '../Components/ProductSale'
import SalesBanner from '../Components/SalesBanner'
import NewArrivals from '../Components/NewArrivals'
import CategoryCard from '../Components/CategoryCard'
import NewsLetter from '../Components/NewsLetter'
import BestSeller from '../Components/BestSeller'


const Home = () => {
  return (
    <>
      <Hero/>
      <CategoryCard/>
      <ProductSale/>
      <SalesBanner/>
      <NewArrivals/>
      <BestSeller/>
      <Features/>
      <NewsLetter/>
      
    </>
  )
}

export default Home
