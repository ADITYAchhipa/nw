import React from 'react'
import MainBar from '../components/MainBar'
import Categories from '../components/Categories'
import BestSeller from '../components/BestSeller'
import BottomBanner from '../components/BottomBanner'
import NewsLetter from '../components/NewsLetter'



const home = () => {
  return (
    <div className='mt-10'>
      <MainBar/>
      <Categories/>
      <BestSeller/>
      <BottomBanner/>
      <NewsLetter/>
    </div>
  )
}
export default home
