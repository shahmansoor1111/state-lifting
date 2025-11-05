import React from 'react'

const Child = (props) => {
  return (
    <div>

      {/* <input type="text" onChange={(e) =>props.check(e.target.value)} /> */}


      <input type="text" onChange={props.check} />
      
      <h1>{props.children}</h1>
    </div>
  )
}

export default Child
