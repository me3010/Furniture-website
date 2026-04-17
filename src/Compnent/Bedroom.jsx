import React from 'react'
import Bedcom from './Bedcom'

 const Bedroom = ({ id, a, x, c, addToCart }) => {
  
   if (id) {
    return (
      <Bedcom
        id={id}
        a={a}
        x={x}
        c={c}
        addToCart={addToCart}
        ln={`/shop/${id}`}
      />
    )
  }

   const defaultProducts = [  ];

  return (
    <div className='w-100 text-black py-5'>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 justify-content-center g-4 m-auto">
        {defaultProducts.map(item => (
          <Bedcom
            key={item.id}
            id={item.id}
            a={item.a}
            x={item.x}
            c={item.c}
            addToCart={addToCart}
            ln={`/shop/${item.id}`}
          />
        ))}
      </div>
    </div>
  )
}
export default React.memo(Bedroom)