import React from 'react'
import Shopsec1 from './Shopsec1'
import Shopsec2 from './Shopsec2'
const Shop = ( {addToCart} ) => {
  return (
    <div>
      <Shopsec1 x="Product"/>
      <Shopsec2                  addToCart={addToCart}
  />
       </div>
  )
}

export default  React.memo(Shop)