import React from 'react'
import Homesec1 from '../Homesec1'
import Homesec2 from '../Homesec2'
import Homesec3 from '../Homesec3'
import { Homesec4 } from './Homesec4'
import Homesec5 from './Homesec5'
 
const Home = ({ addToCart }) => {
  return (
    <div>
      <Homesec1 />
      <Homesec2 />

       <Homesec3 addToCart={addToCart} />

      <Homesec4 addToCart={addToCart}/> 
      <Homesec5 addToCart={addToCart}/>
     </div>
  )
}

export default React.memo(Home)  