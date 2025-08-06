import React from 'react'
import { Link } from 'react-router'

 function Success() {
  return (
    <div>
      <h1>form submited successfully</h1>
      <Link to="/"><button>goback</button></Link>
    </div>
  )
}
export default Success