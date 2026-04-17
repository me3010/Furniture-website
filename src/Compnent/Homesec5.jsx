import React from 'react'
 import Bedcom from './Bedcom'


const Homesec5 = ({ addToCart  }) => {
         const products = [
    {
      id: 2,
      a: "https://i.pinimg.com/736x/b8/38/e0/b838e029b619b9dadf17a8a0aba6394f.jpg",
      x: "Sweet Dreams Bed",
      c: "55",
      cat: "Bedroom Collection",
    },
    {
      id: 4,
      a: "https://i.pinimg.com/736x/2b/73/3a/2b733ac5e25b60689510cfa0be452c3f.jpg",
      x: "Modern Closet Design",
      c: "60",
      cat: "Bedroom Collection",
    },
    {
      id: 10,
      a: "https://i.pinimg.com/736x/e0/69/c2/e069c2b0d37d17fab863a512a44ba4a4.jpg",
      x: "Stylish Bookshelf",
      c: "80",
      cat: "Workspace Furniture",
    },
    {
      id: 25,
      a: "https://i.pinimg.com/736x/9e/48/e2/9e48e28e9a37d40433b4a3ea7da940e4.jpg",
      x: "Brighten Your Workspace",
      c: "44",
      cat: "Home Accessories",
    },
    {
      id: 21,
      a: "https://i.pinimg.com/1200x/df/76/e8/df76e8e521a310abcecef3cc19cb479a.jpg",
      x: "Elegant Candle Holder",
      c: "10",
      cat: "Home Accessories",
    },
    {
      id: 22,
      a: "https://i.pinimg.com/736x/a3/b7/8a/a3b78a6fe3a8e63a1ffbb66a1826e12d.jpg",
      x: "Elegant Vase",
      c: "15",
      cat: "Home Accessories",
    },
    {
      id: 18,
      a: "https://i.pinimg.com/736x/f0/62/de/f062deb1a89984fceca1815a849a6a60.jpg",
      x: "Gaming Chair",
      c: "70",
      cat: "Gaming Collection",
    },
    {
      id: 28,
      a: "https://i.pinimg.com/1200x/1a/b6/23/1ab623d8093835d9a438b61ef43ada71.jpg",
      x: "Perfect TV Setup",
      c: "40",
      cat: "Living Room Collection",
    },
    {
      id: 12,
      a: "https://i.pinimg.com/736x/65/93/8a/65938a53d8c98c8b7f1fdfc1539f33ef.jpg",
      x: "Cozy Comfort Sofa",
      c: "75",
      cat: "Living Room Collection",
    },
    {
      id: 32,
      a: "https://i.pinimg.com/736x/38/04/a7/3804a7612bc7a23c551e4d848162648a.jpg",
      x: "Chic Wall Clock",
      c: "20",
      cat: "Home Accessories",
    },
    {
      id: 19,
      a: "https://i.pinimg.com/736x/08/8b/a1/088ba18e0fb1fa4a8e32531fca5bdc58.jpg",
      x: "Art for Your Walls",
      c: "66",
      cat: "Home Accessories",
    },
  ];

   
        





  return (
   <div  className=" w-100    text-light py-5 ww8"> 
           <h1 className="    w-25  text-center m-auto py-4   fw-bolder  ww4" >Best Sales</h1>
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

export default React.memo(Homesec5)