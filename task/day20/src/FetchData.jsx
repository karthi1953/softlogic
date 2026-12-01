import { useEffect, useState } from "react";
import useFetchDatas from "./useFetchDatas";

const FetchData = () => {

    const [showDatas,setShowDatas] = useState([])

    const  saveData  = useFetchDatas("https://dummyjson.com/products")
   
    
    
        console.log("data",saveData)
        useEffect(()=>{
                    setShowDatas(saveData[0])

        },[saveData])
        console.log("show",showDatas)
        // setShowDatas(saveData.products)
        // console.log(showDatas)
    
 

  return (
    <>
          {showDatas.length==0?(<h1>empty</h1>):
          (
            <div>
              {showDatas.map((e) => (
                  <div key={e.id}>
                      <h2>{e.title}</h2>
                      <p>{ e.price}</p>
                  </div>
              ))}

      </div>
      )}
    </>
  );
};

export default FetchData;