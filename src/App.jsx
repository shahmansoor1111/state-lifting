import React, { useState } from 'react'
import Child from './Components/Child'

const App = () => {
  const[count,setcount] = useState("")
  function check (e) {
setcount(e.target.value)
  }
  
  return (
    <div>
      {/* <Child check = {setcount}/> */}
      <Child check = {check}/>
      <h1>{count}</h1>
    </div>
  )
}

export default App
