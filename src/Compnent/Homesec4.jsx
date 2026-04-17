import React from 'react'
 import Bedcom from './Bedcom'

export const Homesec4 = ({ addToCart  }) => {
  const products = [
    {
      id: 13,
      a: "https://i.pinimg.com/1200x/37/fd/7b/37fd7b55eae6f1dc228ad78a17a3ea46.jpg",
      x: "Rocking Chair",
      c: "78",
      cat: "Living Room Collection",
    },
    {
      id: 29,
      a: "https://i.pinimg.com/1200x/87/e4/b8/87e4b87bbca468d13b55af4db2d73237.jpg",
      x: "Modern Accent Table",
      c: "54",
      cat: "Home Accessories",
    },
    {
      id: 10,
      a: "https://i.pinimg.com/736x/e0/69/c2/e069c2b0d37d17fab863a512a44ba4a4.jpg",
      x: "Stylish Bookshelf",
      c: "80",
      cat: "Workspace Furniture",
    },
    {
      id: 14,
      a: "https://i.pinimg.com/1200x/0e/52/38/0e523806c7aa8d326a64d3ae45e24246.jpg",
      x: "Cozy Sofa",
      c: "59",
      cat: "Living Room Collection",
    },
    {
      id: 30,
      a: "https://i.pinimg.com/1200x/52/48/15/524815b65bf1cc7b95a8eb376f3d03e8.jpg",
      x: "Smart TV Storage",
      c: "88",
      cat: "Living Room Collection",
    },
    {
      id: 11,
      a: "https://i.pinimg.com/1200x/79/65/52/796552f79f76e38d4200394bea33e765.jpg",
      x: "Cozy Lounge Chair",
      c: "60",
      cat: "Living Room Collection",
    },
    {
      id: 31,
      a: "https://i.pinimg.com/736x/e1/f6/e1/e1f6e1b3f198fce5a68db365990a1c0d.jpg",
      x: "Chic Wall Clock",
      c: "20",
      cat: "Home Accessories",
    },
    {
      id: 20,
      a: "https://i.pinimg.com/736x/b7/56/f6/b756f658643649d05223ffb498d37e2e.jpg",
      x: "Cozy Vase",
      c: "66",
      cat: "Home Accessories",
    },
    {
      id: 25,
      a: "https://i.pinimg.com/736x/9e/48/e2/9e48e28e9a37d40433b4a3ea7da940e4.jpg",
      x: "Brighten Your Workspace",
      c: "44",
      cat: "Home Accessories",
    },
    {
      id: 24,
      a: "https://i.pinimg.com/1200x/52/c1/9c/52c19cb409c868229c74694c1b62d58d.jpg",
      x: "Art for Your Walls",
      c: "66",
      cat: "Home Accessories",
    },
  ];

  return (
     <div  className=' w-100    text-black  py-5  '> 
        <h1 className="    w-25  text-center m-auto py-4  fw-bolder  ww4  " >Latest Trends</h1>
    <div className="row row-cols-1 row-cols-md-2  row-cols-sm-2 row-cols-lg-3   justify-content-center  pb-4 aa   m-auto  g-4">
     {products.map((item) => (
          <Bedcom
            key={item.id}
            id={item.id}
            a={item.a}
            x={item.x}
            c={item.c}
            cat={item.cat}
            ln={`/shop/${item.id}`}
            addToCart={addToCart}
          />
        ))}
    
     </div>
    
    </div>
  )
}

export default React.memo(Homesec4 )
 

 
 
  