import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { getCategories } from './utils'
import { FaHome } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { CiSearch } from "react-icons/ci";

export const Home = () => {
    const [categories,setCategories]=useState([])
    const [searchedWord,setSearchedWord]=useState('')

    const navigate=useNavigate()

    useEffect(()=>{
        getCategories(setCategories)
    },[])

    console.log(categories);
    
  return (
    <div className='home'>
      
        <header>
            <FaHome  className="icon" size={24} onClick={()=>navigate('/')}/>
            <h1>Catering service</h1>
        </header>
        
        <div className="content">

           <div className="input-holder">
                <input type="text" placeholder='search...' value={searchedWord} onChange={(e)=>setSearchedWord(e.target.value)}/>
                <button onClick={()=>navigate('/foodsbysearch/'+searchedWord)}><CiSearch/></button>
           </div>

            <div className="cards-holder">
                {categories.map(obj=>
                    <div key={obj.id} className="card" onClick={()=>navigate('/foodsbycategory/'+obj.id)}>
                        <img src={obj.photo} alt={obj.name} />
                        <div>
                            <h4>{obj.name}</h4>
                            <p>{obj.descr}</p>
                        </div>
                    </div>
                
                )}
            </div>

        </div>

        <footer>footer...</footer>

    </div>
  )
}
