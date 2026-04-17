import React from 'react'
 import Bedcom from './Bedcom'; 
 
const Decor = ({ addToCart }) => {

   
  const products = [
    {
      id: 11,
      a: "https://i.pinimg.com/1200x/79/65/52/796552f79f76e38d4200394bea33e765.jpg",
      x: "Cozy Lounge Chair",
      c: "60"
    },
    {
      id: 12,
      a: "https://i.pinimg.com/736x/65/93/8a/65938a53d8c98c8b7f1fdfc1539f33ef.jpg",
      x: "Cozy Comfort Sofa",
      c: "75"
    },
    {
      id: 13,
      a: "https://i.pinimg.com/1200x/37/fd/7b/37fd7b55eae6f1dc228ad78a17a3ea46.jpg",
      x: "Rocking Chair",
      c: "78"
    },
    {
      id: 14,
      a: "https://i.pinimg.com/1200x/0e/52/38/0e523806c7aa8d326a64d3ae45e24246.jpg",
      x: "Cozy Sofa",
      c: "59"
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

export default React.memo(Decor)
