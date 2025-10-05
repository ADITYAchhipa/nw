import React from 'react'
import { useAppContext } from '../context/AppContext';
import { useParams } from 'react-router-dom';
import {categories} from '../assets/assets';
import ProductCard from '../components/ProductCard';

const ProductCategory = () => {
    const { category } = useParams();
    const { products, searchQueary } = useAppContext(); 
    const searchCategory = categories.find((item)=>item.path.toLowerCase() === category);
    
    const filterProducts = products.filter((product)=>product.category.toLowerCase()===category)

    return (
    <div>
        {searchCategory && (
            <div className='flex flex-col items-center justify-center w-max mt-16'>
                <p className='text-2xl font-medium'> { searchCategory.text.toUpperCase()}</p>
            </div>
            )}
            {filterProducts.length>0?(
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6 mt-6 '>
                    {filterProducts.map((product) => (
                       <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            ):(
                <div className='flex items-center justify-center h-96'>
                    <p className='text-2xl font-medium text-primary'>No products found in this category {filterProducts.length}</p>
                    </div>
            )}
      
    </div>
  )
}

export default ProductCategory
