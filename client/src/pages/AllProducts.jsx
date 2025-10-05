import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard';
import { useAppContext } from '../context/AppContext';
const AllProducts = () => {
    const [FilterProducts,SetfilterProducts]=useState([]);
    const { products,searchQueary } = useAppContext();


    
    useEffect(() => {
        if(searchQueary.length > 0){
            SetfilterProducts(
                products.filter(
                    (product) => product.name.toLowerCase().includes(searchQueary.toLowerCase())
                )
            )
        }else{
            SetfilterProducts(products);
        }},)
  return (
    <div className="mt-16 flex flex-col">
        <div className='flex flex-col items-end w-max'>
        <p>All products</p>
        <div className='w-16 h-0.5 bg-primary rounded-full'></div>
    </div>
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4
    gap-3 md:gap-6   lg:grid-cols-5  mt-6'>
        {FilterProducts.filter((product)=>product.inStock).map((product,index) => ( <ProductCard key={index} product={product}/>))}
    </div>
    </div>
  )
}

export default AllProducts;
