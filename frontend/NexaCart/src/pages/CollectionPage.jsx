import React, { useEffect, useRef, useState } from 'react'
import { FaFilter } from 'react-icons/fa';

import Top1 from '../assets/Top1.jpeg'
import Top2 from '../assets/Top2.jpeg'
import Top3 from "../assets/Top3.jpeg";
import Top4 from '../assets/Top4.jpeg'
import Top5 from '../assets/Top5.png'
import Top6 from '../assets/Top6.png'
import Top7 from '../assets/Top7.jpeg'
import Top8 from '../assets/Top8.jpeg'
import FilterSidebar from '../components/Products/FilterSidebar';
import SortOptions from '../components/Products/SortOptions';
import ProductGrid from '../components/Products/ProductGrid';

const CollectionPage = () => {
  const [products, setPrducts] = useState([]);
  const sidebarRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = ()=> {
    setIsSidebarOpen(!isSidebarOpen); 
 };

 const handleClickOutside = (e) => {
        // Close sidebar if clicked outside
        if(sidebarRef.current && !sidebarRef.current.contains(e.target)) {
            setIsSidebarOpen(false);
        }
 }


 useEffect(() =>{
    // Add Event listner for clicks
    document.addEventListener("mousedown", handleClickOutside)
    // clean event listener
    return () =>{
    document.removeEventListener("mousedown", handleClickOutside);
    };
 })

  useEffect(() => {
    setTimeout(() => {
        const fetchedProducts = [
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
        ];
        setPrducts(fetchedProducts);
    }, 1000);
},[]);

  return (
    <div className='flex flex-col lg:flex-row'>
      {/* Mobile Filter button */}
      <button
       onClick={toggleSidebar}
       className='lg:hidden border p-2 flex justify-center items-center'>
        <FaFilter className='mr-2'/> Filters
      </button>

      {/* Filter Sidebar */}
      <div ref={sidebarRef} className={`${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 z-50 left-0 w-64 bg-white overflow-y-auto transition-transform duration-300 lg:static lg:translate-x-0`}>
        <FilterSidebar/>
      </div>
      <div className='flex-grow p-4'>
        <h2 className='text-2xl uppercase mb-4'>All Collection</h2>

        {/* Sort Option */}
        <SortOptions/>

        {/* Product Grid */}
        <ProductGrid products={products}/>
      </div>
    </div>
  )
}

export default CollectionPage
