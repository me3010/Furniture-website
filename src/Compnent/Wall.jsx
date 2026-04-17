import React from 'react'
 import Bedcom from './Bedcom'; 
 
const Wall = ({ addToCart }) => {

 
  const products = [
    {
      id: 7,
      a: "https://i.pinimg.com/736x/8f/04/da/8f04da37057734772f08b9f6dc30ba27.jpg",
      x: "Office Essentials",
      c: "59"
    },
    {
      id: 8,
      a: "https://i.pinimg.com/1200x/5c/05/bf/5c05bf50afd708571673aaf355867079.jpg",
      x: "Cozy Bookshelf",
      c: "75"
    },
    {
      id: 9,
      a: "https://i.pinimg.com/736x/50/97/ac/5097ac059d9a4f7c27aaa1d79fb55008.jpg",
      x: "Office Essentials",
      c: "78"
    },
    {
      id: 10,
      a: "https://i.pinimg.com/736x/e0/69/c2/e069c2b0d37d17fab863a512a44ba4a4.jpg",
      x: "Stylish Bookshelf",
      c: "80"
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

export default React.memo(Wall)
