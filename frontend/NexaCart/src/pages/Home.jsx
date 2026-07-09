import React from 'react'
import Hero from '../components/Layout/Hero'
import GenderCollectionSection from '../components/Products/GenderCollectionSection'
import NewArrivals from '../components/Products/NewArrivals'
import ProductDetails from '../components/Products/ProductDetails'
import ProductGrid from '../components/Products/ProductGrid'

import Top1 from '../assets/Top1.jpeg'
import Top2 from '../assets/Top2.jpeg'
import Top3 from "../assets/Top3.jpeg";
import Top4 from '../assets/Top4.jpeg'
import Top5 from '../assets/Top5.png'
import Top6 from '../assets/Top6.png'
import Top7 from '../assets/Top7.jpeg'
import Top8 from '../assets/Top8.jpeg'
import FeaturedCollection from '../components/Products/FeaturedCollection'
import Kids from '../components/Products/Kids'
import FeaturedSection from '../components/Products/FeaturedSection'

const placeholderProducts = [
  {
      _id: 1,
      name: "Sage Bloom Top",
      price: 400,
      images: [{ url: Top1, altText: "Sage Bloom Top" }],
    },
    {
      _id: 2,
      name: "Rose Charm Top",
      price: 300,
      images: [{ url: Top2, altText: "Rose Charm Top" }],
    },
    {
      _id: 3,
      name: "Lavender Luxe Top",
      price: 500,
      images: [{ url: Top3, altText: "Lavender Luxe Top" }],
    },
    {
      _id: 4,
      name: "Mauve Ruffle Top",
      price: 350,
      images: [{ url: Top4, altText: "Mauve Ruffle Top" }],
    },
    {
      _id: 5,
      name: "Ivory Grace Top",
      price: 700,
      images: [{ url: Top5, altText: "Ivory Grace Top" }],
    },
    {
      _id: 6,
      name: "Ruby Wrap Top",
      price: 200,
      images: [{ url: Top6, altText: "Ruby Wrap Topr" }],
    },
    {
      _id: 7,
      name: "Sky Floral Top",
      price: 300,
      images: [{ url: Top7, altText: "Sky Floral Top" }],
    },
    {
      _id: 8,
      name: "Pastel Muse Top",
      price: 350,
      images: [{ url: Top8, altText: "Pastel Muse Top" }],
    },
  
]

const Home = () => {
  return (
    <div>
        <>
        <Hero/>
        <GenderCollectionSection/>
        <NewArrivals/>
       

        {/* Best Seller */}
         <h2 className='text-3xl text-center font-bold mb-4'>
          <div className="text-center mb-8">
  <p className="uppercase tracking-[6px] text-sm font-semibold text-blue-950">
    Best Seller
  </p>

  <h2 className="mt-3 text-4xl md:text-6xl font-extrabold text-blue-950 tracking-tight">
    Elevate Your Wardrobe
  </h2>

  <div className="flex items-center justify-center gap-4 mt-5">
    <span className="w-16 h-[1.5px] bg-blue-950"></span>

    <h3 className="text-xl md:text-2xl font-serif italic font-semibold bg-gradient-to-r from-blue-950 via-blue-700 to-blue-950 bg-clip-text text-transparent animate-pulse">
      Premium Men's Collection
    </h3>

    <span className="w-16 h-[1.5px] bg-blue-950"></span>
  </div>

  <div className="w-24 h-1 bg-blue-950 mx-auto mt-5 rounded-full"></div>
</div>
        </h2>

         <ProductDetails/>

         <div className='container mx-auto'>
           <h2 className='text-3xl text-center font-bold mb-4'>
            Top Wers For Women
           </h2>
           <ProductGrid products={placeholderProducts}/>
         </div>
         <Kids/>
         <FeaturedCollection/>
         <FeaturedSection/>
         </>
      
    </div>
  )
}

export default Home;



