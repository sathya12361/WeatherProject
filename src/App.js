import React from 'react'
import axios from 'axios'
import { useState } from 'react'
function App() {
  const[city,setCity]=useState("salem")
  const[result,setResult]=useState(null);
  
  const cityFun=(Event)=>{
    setCity(Event.target.value) 
  }
  const show=async()=>{
    const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=1c118fd0b43d879d13026c6aa45e49bc`
   
    axios.get(apiurl).then((response)=>{
      setResult(response.data)
      console.log(result)
    }).catch((err)=>{
      setResult(err.response.data)
      console.log(err.response.data)
    })
    
   // console.log(apiurl)
  }
  return (
    <div>
      <h1><center>Weather Report all over world</center></h1>
      <h1><center>by using entring city name</center></h1>
      <h2><center>Developed by R.sathya </center> </h2>
      <hr size="10" color="pink"></hr>
      <input type="text" value={city} onChange={(e)=>cityFun(e)} name="city" 
      placeholder='Enter city name'></input>
      <input type='button' value="Find Weather Report" onClick={show}></input>
      <hr size="10" color="blue"></hr>
      {result!==null && result.cod===200 &&<> <h2>Country & City:{result.sys.country} - {result.name}</h2></>}
      {result!==null && result.cod===200 &&<> <h2>Main Report:{result.weather[0].main}</h2></> }
      {result!==null && result.cod===200 &&<> <h2> Description:{result.weather[0].description}</h2></>}
      {result!==null && result.cod===200 &&<> <h2> Wind speed:{result.wind.speed}</h2></>}
      {result!==null && result.cod===200 &&<> <h2> Temperature:{result.main.temp}</h2></>}
      {result!==null && result.cod===200 &&<> <h2> Hummidity:{result.main.hummidity}</h2></>}
      {result!==null && result.cod===200 &&<> <h2> sea_level:{result.main.sea_level}</h2></>}
      {result!==null && result.cod===200 &&<> <h2> co-ord(lat lon):{result.coord.lat}{result.coord.lon}</h2></>}
      {result!==null && result.cod==="404" && <font color='red' size='5'><b>Result:{result.message}</b></font>}
    </div>
  )
}

export default App