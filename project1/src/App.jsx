import React, { useEffect, useState } from 'react'
import Background from './components/Background';
import NavBar from './components/NavBar';
import Hero from './components/Hero';


const App = () => {

  let heroData = [
  {text1:"Dive into",text2:"what you love"},
  {text1:"Indulge",text2:"your passions"},
  {text1:"Give in to",text2:"your passions"},
]
const [heroCount,setHeroCount]= useState(2);
const [playStatus,setPlayStatus]= useState(false);

useEffect(()=>{
  setInterval(()=>{
    setHeroCount((count)=>{return count===2?0:count+1})
  },3000)
},[])
  return (
    <div>

      <Background playStatus={playStatus} heroCount={heroCount} />
      <NavBar/>
      <Hero 
      setPlayStatus={setPlayStatus}
      heroData={heroData[heroCount]}
      heroCount={heroCount}
      setHeroCount={setHeroCount}
      playStatus={playStatus}
      />
    </div>
  )
}

export default App
