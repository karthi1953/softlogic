import React, { useEffect, useState } from 'react'
import Skeleton from '../components/Skeleton'

const Products = () => {
    const[products,setProducts] = useState([])
    const [loading,setLoading] = useState(true)
  const fetchProducts = async()=>{
    const res = await fetch("https://dummyjson.com/products?limit=30")
    const data = await res.json()
    setProducts(data.products)
    setLoading(false)
  }

  useEffect(()=>{
    fetchProducts();

  },[])



  return (
    <>
    {loading==true?(<Skeleton/>):
      <>
    <div style={{ flexWrap: 'wrap' }} className='flex justify-center  m-10 gap-2 '>
        {products.map((el,i)=>(
          <div className='border-4 gap-2 h-50 w-80 overflow-hidden flex flex-col' key={i}>
          <img src={el.images?.[0]} alt={el.title} className='h-24 w-full object-cover shrink-0'/>
          <h1 className='truncate'>{el.title}</h1>
          <h4>{el.price}</h4>
          <button>Buy Now</button>
          </div>
      ))}
    </div>

      </>

    
  }
  </>
  )}


export default Products