import React from 'react'
 import Bedcom from './Bedcom'; 
const Salon = ({ addToCart }) => {

 
  const products = [
    {
      id: 19,
      a: "https://i.pinimg.com/736x/08/8b/a1/088ba18e0fb1fa4a8e32531fca5bdc58.jpg",
      x: "Art for Your Walls",
      c: "66"
    },
    {
      id:20,
      a: "https://i.pinimg.com/736x/b7/56/f6/b756f658643649d05223ffb498d37e2e.jpg",
      x: "Cozy Vase",
      c: "66"
    },
    {
      id: 21,
      a: "https://i.pinimg.com/1200x/df/76/e8/df76e8e521a310abcecef3cc19cb479a.jpg",
      x: "Elegant Candle Holder",
      c: "10"
    },
    {
      id: 22,
      a: "https://i.pinimg.com/736x/a3/b7/8a/a3b78a6fe3a8e63a1ffbb66a1826e12d.jpg",
      x: "Elegant Vase",
      c: "15"
    },
    {
      id: 24,
      a: "https://i.pinimg.com/1200x/52/c1/9c/52c19cb409c868229c74694c1b62d58d.jpg",
      x: "Art for Your Walls",
      c: "66"
    },
    {
      id: 25,
      a: "https://i.pinimg.com/736x/9e/48/e2/9e48e28e9a37d40433b4a3ea7da940e4.jpg",
      x: "Brighten Your Workspace",
      c: "44"
    }
  ];
 


  return (
    <div className='w-100 text-black py-5'>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 justify-content-center g-4 aa m-auto">

        { 
           products .map(item => (
            <Bedcom
              key={item.id}
              id={item.id}
              a={item.a}
              x={item.x}
              c={item.c}
              addToCart={addToCart}
              ln={`/shop/${item.id}`}
            />
         )  )

  }
      </div>
    </div>
  )
}

export default React.memo(Salon)
