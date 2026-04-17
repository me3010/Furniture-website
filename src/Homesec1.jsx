import React from 'react'
import Homesec1com from './Homesec1com'
const Homesec1 = () => {
  return (
    <div id="carouselExampleInterval" data-bs-interval="2000" className="carousel slide ww8 b  d-flex  align-items-center" data-bs-ride="carousel">
  <div className="carousel-inner     d-flex align-items-center container m-auto h-100    ">
    <div className="carousel-item active" >
<Homesec1com    h="Everything Your Home Needs —   Up to 60% Off" b="Shop smarter and transform your home with essential pieces — now with exclusive discounts on your first purchase." s="https://i.pinimg.com/736x/4e/49/2a/4e492a1b9711d9cf5fbbb31a9b06743e.jpg"/>
    </div>
    <div className="carousel-item"  >
<Homesec1com   h="Luxury salon pieces you’ll love   Up to 30% Off " b="Discover timeless elegance and exceptional comfort for a salon that speaks luxury in    details  with exclusive discounts for a limited time." s="https://i.pinimg.com/736x/e8/24/6b/e8246be0bbc8fd351dd02f26fb633870.jpg"/>
    </div>
      <div className="carousel-item"  >
 <Homesec1com   h="Upgrade Your Game Room — Up to 20% Off" b="Level up your game room with immersive design and ultimate comfort — now with exclusive discounts for a limited time." s="https://i.pinimg.com/736x/14/f3/81/14f3810d8daa6fdd7cc23d661544c789.jpg"/>
    </div>
      <div className="carousel-item"  >
<Homesec1com    h="Sleep in Style – Up to 50% Off" b="Discover refined comfort and elegant design with bedroom pieces that transform your space into a sanctuary of rest." s="https://i.pinimg.com/1200x/45/07/a5/4507a5bc382b3f9ed49693f1e3b899e7.jpg"/>
    </div>
  </div>
  <button className="carousel-control-prev        " type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
   <i class="bi bi-arrow-left-circle-fill ww4 fs-1"></i>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
<i class="bi bi-arrow-right-circle-fill ww4 fs-1"></i>    <span className="visually-hidden">Next</span>
  </button>
</div>
  )
}

export default Homesec1