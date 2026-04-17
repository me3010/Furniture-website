import React from "react";
import Homesec3com from "./Homesec3com";

const Homesec3 = ({ addToCart  }) => {
  
  const products = [
    {
      id: 26,
      z: "15",
      a: "https://i.pinimg.com/736x/2c/14/0c/2c140cce0821c1ea8e232420fb2220b6.jpg",
      x: "Sweet Dreams Bed",
      c: "55",
      cat: "Bedroom Collection",
    },
    
    
     
     {
      id: 18,
      z: "25",
      a: "https://i.pinimg.com/736x/f0/62/de/f062deb1a89984fceca1815a849a6a60.jpg",
      x: "Gaming Chair",
      c: "70",
      cat: "Gaming Collection",
    },
     {
      id: 4,
      z: "20",
      a: "https://i.pinimg.com/736x/2b/73/3a/2b733ac5e25b60689510cfa0be452c3f.jpg",
      x: "Modern Closet Design",
      c: "60",
      cat: "Bedroom Collection",
    },
    {
      id: 15,
      z: "30",
      a: "https://i.pinimg.com/1200x/c8/58/38/c85838a0a933a6355dd8ab218b5c89f8.jpg",
      x: "Gaming Desk",
      c: "65",
      cat: "Gaming Collection",
    },
    {
      id: 12,
      z: "35",
      a: "https://i.pinimg.com/736x/65/93/8a/65938a53d8c98c8b7f1fdfc1539f33ef.jpg",
      x: "Cozy Comfort Sofa",
      c: "75",
      cat: "Living Room Collection",
    },
    {
      id: 28,
      z: "40",
      a: "https://i.pinimg.com/1200x/1a/b6/23/1ab623d8093835d9a438b61ef43ada71.jpg",
      x: "Perfect TV Setup",
      c: "40",
      cat: "Living Room Collection",
    },
  ];
  return (
    <div className="w-100   py-5 ww8">
      <h1 className="w-25 text-center m-auto py-5 fw-bolder   ww4">Limited Offers</h1>
      <div className="row row-cols-1 row-cols-md-2 aa row-cols-sm-2 row-cols-lg-3 pb-4 m-auto g-4">
        {products.map((item) => (
          <Homesec3com
            key={item.id}
            id={item.id}
            z={item.z}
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
  );
};

export default React.memo(Homesec3);

