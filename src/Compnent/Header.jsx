import React from 'react'
import { NavLink } from 'react-router-dom'
import { Outlet } from 'react-router-dom'

const Header = ({cartCount}) => {
  return (
 <nav className="navbar navbar-expand-md text-light w1       p-3    top-0  w-100 position-fixed  z-3">
  <div className="container  row   gx-4   m-auto 
  ">
    <div className="col col-xl-8    col-md-5     ps-3 alert-heading ">

<h3 className='  fw-bolder'><i className="bi bi-bag-heart-fill ww3 pe-2"></i>
Store
</h3>
    </div>
<div className="col-1 d-lg-none   d-md-none   d-xl-none  mb-4  d-sm-block     me-3    "> 
          <NavLink   to="/cart">   
<i className="bi bi-cart4 d-inline-block position-relative fs-3">
    <span className="position-absolute  start-100 translate-middle   fs-6  a ww2      ">
<p   >0</p>   </span>

    </i>   
     </NavLink> 
   </div>

   <p
  className="navbar-toggler custom-toggler w-auto  bg-transparent border-0 "

  data-bs-toggle="collapse"
  data-bs-target="#navbarText"
  aria-controls="navbarText"
  aria-expanded="false"
  aria-label="Toggle navigation"
>
  <span></span>
</p>
  
    <div className="collapse navbar-collapse col-xl-2   col-1   mt-1     justify-content-center        justify-content-lg-end        " id="navbarText">
      <ul className="navbar-nav mb-2    p-1            fs-5 fw-bolder  ">
        <li className="nav-item pe-5      text-center ">
          <NavLink  aria-current="page" to='/'>Home</NavLink>
        </li>
        <li className="nav-item pe-5  text-center     ">
          <NavLink   to="/shop" >Shop</NavLink>
        </li>
        <li className="nav-item    pe-lg-3  pe-md-3  pe-5 text-center  ">
          <NavLink   to="/cart">Cart</NavLink>
        </li>
       
      </ul>
       
    </div>
    <div className="col-1  d-none d-xl-block d-md-block d-lg-block     "> 
          <NavLink   to="/cart">  
<i className="bi bi-cart4 d-inline-block position-relative fs-3">
    <span className="position-absolute  start-100 translate-middle   fs-6  a       ww2  ">
<p   >{cartCount}</p>   </span>

    </i>   
     </NavLink> 
   </div>
   {/* ////////////////////////////// */}
  </div>
  <Outlet/>
</nav>  
)
}

export default React.memo( Header) 