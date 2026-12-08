import React, { useEffect, useState } from 'react'

const App = ({val}) => {

  const [prod,setProd] = useState([])
    const [cart,setCart] = useState([])
  const[copy,setCopy]=useState([])
    const fetchedDate = async()=>{
      const res = await fetch("https://dummyjson.com/products?items=5")
      const change = await res.json()
      setProd(change.products)
      setCopy(change.products)
    }
    useEffect(()=>{
      fetchedDate()
      
    },[])
    const addToCart = (el)=>{
      console.log(el)
        setCart((p)=>[...p,el])
    }


    const searching = (ev)=>{

      const  copys = prod.filter((e)=>(
        e.title.toLowerCase().includes(ev.target.value.toLowerCase())
      ))
      setCopy(copys)

    }
    const sort=()=>{
      const sorted = [...prod].sort((a,b)=>(
        a.price - b.price
      ))
      setCopy(sorted)
    }
    
  return (
    <div style={{backgroundColor: val?'white':'black'}}>
    <div>
      <input onChange={searching}/>
      <button onClick={sort}>Sort</button>
    </div>
    
    <div style={{display:'flex',justifyContent:'center',flexWrap:4}}>
      {copy.map((e,i)=>(
        e.title.toLowerCase().includes("beef") ?null:(
        <div  key={i}>
            <img style={{height:250,width:250}} src={e.images}/>
            <h2 style={{color: val?'black':'white'}}>{e.title}</h2>
            <h4 style={{color: val?'black':'white'}}>{e.price}</h4>
            <button onClick={()=>addToCart(e)} type="button">Add to cart</button>
        </div>
        )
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
    </div>
  )
}

export default App
