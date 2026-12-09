import React, { useEffect, useState } from 'react'

const Skeleton = () => (
  <div className='border-4 border-gray-200 gap-2 h-50 w-80 overflow-hidden flex flex-col animate-pulse'>
    <div className='h-24 w-full bg-gray-300 shrink-0' />
    <div className='h-4 bg-gray-300 rounded w-3/4 mx-2' />
    <div className='h-4 bg-gray-300 rounded w-1/4 mx-2' />
    <div className='h-6 bg-gray-300 rounded w-24 mx-2 mt-auto mb-2' />
  </div>
)

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products?limit=30")
      const data = await res.json()
      setProducts(data.products)
      console.log(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <>
      <div style={{ flexWrap: 'wrap' }} className='flex justify-center m-10 gap-2'>
        {loading
          ? Array.from({ length: 12 }).map((_, i) => <ProductSkeleton key={i} />)
          : products.map((el, i) => (
              <div className='border-4 gap-2 h-50 w-80 overflow-hidden flex flex-col' key={i}>
                <img src={el.images?.[0]} alt={el.title} className='h-24 w-full object-cover shrink-0' />
                <h1 className='truncate'>{el.title}</h1>
                <h4>{el.price}</h4>
                <button>Buy Now</button>
              </div>
            ))}
      </div>
    </>
  )
}

export default Skeleton