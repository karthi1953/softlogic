import React, { useEffect, useState } from 'react'

const App = () => {

  const [prod,setProd] = useState([])
    const [cart,setCart] = useState([])
  const[searchTerm,setSearchTerm]=useState("")

    const fetchedDate = async()=>{
      const res = await fetch("https://dummyjson.com/products?items=5")
      const change = await res.json()
      setProd(change.products)
    }
    useEffect(()=>{
      fetchedDate()
    },[])
    const addToCart = (el)=>{
      console.log(el)
        setCart((p)=>[...p,el])
    }
    const searches = ()=>{
      setSearchTerm(e.target.value)
    }
    
  return (
    <>
    <div>
      <input onChange={searches}/>
    </div>
    
    <div style={{display:'flex',justifyContent:'center',flexWrap:4}}>
      {prod.map((e,i)=>(
        <div  key={i}>
            <img style={{height:250,width:250}} src={e.images}/>
            <h2>{e.title}</h2>
            <h4>{e.price}</h4>
            <button onClick={()=>addToCart(e)} type="button">Add to cart</button>
        </div>
      ))}
      
    </div>
        <div style={{display:'flex',justifyContent:'center',flexWrap:4}}>
      {cart.map((e,i)=>(
        <div  key={i}>
            <img style={{height:250,width:250}} src={e.images}/>
            <h2>{e.title}</h2>
            <h4>{e.price}</h4>
        </div>
      ))}
      
    </div>
    </>
  )
}

export default App
