import { useEffect, useState } from 'react'
import './App.css'

function App() {

    const [searchInput,setSearchInput] = useState("")
    const [results,setResults] = useState([])
    const [showResults,setShowResults] = useState(false)
    const [cache,setCache] = useState({})

    const fetchRecipies = async () =>{
      // cached data
      // if the data exists then return cached data
       if(cache[searchInput]){
        setResults(cache[searchInput])
        return;
       }
       // else make an api call
      const data =  await fetch(`https://dummyjson.com/recipes/search?q=${searchInput}`)
      const jsondata = await data.json()
      setResults(jsondata?.recipes)
      setCache((prev) => ({...prev,[searchInput]:jsondata?.recipes}))
    }

    useEffect(()=>{
      //debouncing
      const timer = setTimeout(() => { fetchRecipies() }, 400);
      // will be called on component unmount
      return () => {
        clearTimeout(timer)
      }
    },[searchInput])

  return (
    <div className='App'>
      <h1>Auto Complete Search</h1>
      <div>
      <input 
        type='text' 
        className='search-bar' 
        placeholder='start typing to search' 
        value={searchInput}
        onChange={(e)=> setSearchInput(e.target.value)}
        onFocus={()=> setShowResults(true)}
        onBlur={()=> setShowResults(false)}
        />
        {showResults &&
         <div className='results-container'>
          {results.map((r) => {return <span className='result' key={r?.id}>{r?.name}</span>;})}        
        </div>
       }
      </div>
    </div>
  )
}

export default App
