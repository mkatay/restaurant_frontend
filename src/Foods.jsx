import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getFoodsFiltered } from './utils'
import { FaHome } from "react-icons/fa";
const baseUrl= "http://localhost:8000/api/"

export const Foods = () => {
    const {categId,searchedWord}=useParams()
    const [foods,setFoods]=useState([])

    let url=baseUrl
    if(categId) url+='foodsbycateg/'+categId
    else url+='foodsbysearch/'+searchedWord

    console.log(url);

    console.log(foods);
    
       const navigate=useNavigate()

    useEffect(()=>{
        getFoodsFiltered(url,setFoods)
    },[])
    

  return (
    <div className='home'>
          
            <header>
                <FaHome  className="icon" size={24} onClick={()=>navigate('/')}/>
                {categId ?
                <h1>{foods[0]?.name}</h1>
                :
                <h1>Searched result for: {searchedWord}</h1>
                }
                
            </header>
    <div className="content">
             <div className="cards-holder">
                {foods.length==0 && searchedWord && <div class="no-result"> a keresés nem eredményezett találatot....</div>}
                {foods.map(obj=>
                    <div key={obj.id} className="card" >
                        <img src={obj.photo} alt={obj.name} />
                        <div>
                            <h4>{obj.title}</h4>
                            <p>Price: {obj.price}€</p>
                        </div>
                    </div>
                
                )}
            </div>
</div>

    </div>
  )
}


