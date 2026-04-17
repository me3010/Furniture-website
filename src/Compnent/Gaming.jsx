import React from 'react'
 import Bedcom from './Bedcom'; 
 
const Gaming = ({ addToCart }) => {

 
  const products = [
    {
      id:15,
      a: "https://i.pinimg.com/1200x/c8/58/38/c85838a0a933a6355dd8ab218b5c89f8.jpg",
      x: "Gaming Desk",
      c: "65"
    },
    {
      id:16,
      a: "https://i.pinimg.com/736x/83/45/a6/8345a6036449ec16c990d30caf31659a.jpg",
      x: "Gaming Chair",
      c: "70"
    },
    {
      id: 17,
      a: "https://i.pinimg.com/1200x/d4/cb/72/d4cb7275d0193884e0fa569ad545f05c.jpg",
      x: "Gaming Desk",
      c: "60"
    },
    {
      id: 18,
      a: "https://i.pinimg.com/736x/f0/62/de/f062deb1a89984fceca1815a849a6a60.jpg",
      x: "Gaming Chair",
      c: "70"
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

export default React.memo(Gaming)
