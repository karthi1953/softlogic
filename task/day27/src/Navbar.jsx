import React, { useState } from 'react'
import App from './App'

const Navbar = () => {
    const[theme,setTheme]=useState(true)


    const btn = ()=>{
        if(theme){
            setTheme(false)
        }else{
        setTheme(true)

        }

    }

  return (
      <>
        <div>
            Logo
        </div>
        <div>
            <button onClick={btn}>Theme Switch</button>
        </div>

      <App val={theme}/>
            </>

  )
}

export default Navbar
