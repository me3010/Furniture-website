import React from 'react'
import Homesec2com from './Homesec2com'

const Homesec2 = () => {
  return (
  <div className="row  row-cols-lg-4   row-cols-1 g-2  row-cols-md-4  row-cols-sm-2    m-auto  h " >
  
  <Homesec2com   x="bi bi-cart4" h="Easy Shopping" b="Fast & Easy   ."/> 
    <Homesec2com x="bi bi-credit-card" h="Easy Pay" b="easy step   payment."/>
  <Homesec2com x="bi bi-shield-check" h="Safe Payment " b=" trusted   system."/>
  <Homesec2com x="bi bi-gift" h="Special Gifts" b="Best prices for you."/>

  
</div>
  )
}

export default  React.memo(Homesec2)   