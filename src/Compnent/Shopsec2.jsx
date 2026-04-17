import React, { useState } from 'react'
import Bedcom from './Bedcom'
 
const Shopsec2 = ({ addToCart }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Bedroom Collection");

  const products = [
    
      {
      id:1,
      a: "https://i.pinimg.com/1200x/2b/fb/01/2bfb01b30fc4bc585cffdd8bf64c56cb.jpg",
      x: "Cozy Bed",
      c: "70",  cat:"Bedroom Collection"
    },
    {
      id:2,
      a: "https://i.pinimg.com/736x/b8/38/e0/b838e029b619b9dadf17a8a0aba6394f.jpg",
      x: "Dreams Bed",
      c: "55" , cat:"Bedroom Collection"
    },
    {
      id: 3 ,
      a: "https://i.pinimg.com/736x/a7/14/16/a714162ce80cdb0034f6999e43c90c01.jpg",
      x: "Sweet Dreams Bed",
      c: "65", cat:"Bedroom Collection"
    },
    {
      id: 4,
      a: "https://i.pinimg.com/736x/2b/73/3a/2b733ac5e25b60689510cfa0be452c3f.jpg",
      x: "Modern Closet Design",
      c: "60", cat:"Bedroom Collection"
    },
    {
      id: 5,
      a: "https://i.pinimg.com/736x/dd/00/a4/dd00a4897a8a4f0c1ba0abd3e9a2104e.jpg",
      x: "Stylish Closet Design",
      c: "66", cat:"Bedroom Collection"
    },
    {
      id: 6,
      a: "https://i.pinimg.com/736x/1d/20/26/1d20260b10e70e7d0922a8883207f2cb.jpg",
      x: "Elegant Closet Style",
      c: "70", cat:"Bedroom Collection"
    },
    {
      id: 7,
      a: "https://i.pinimg.com/736x/8f/04/da/8f04da37057734772f08b9f6dc30ba27.jpg",
      x: "Office Essentials",
      c: "59",cat:"Workspace Furniture"
    },
    {
      id: 8,
      a: "https://i.pinimg.com/1200x/5c/05/bf/5c05bf50afd708571673aaf355867079.jpg",
      x: "Cozy Bookshelf",
      c: "75",cat:"Workspace Furniture"
    },
    {
      id: 9,
      a: "https://i.pinimg.com/736x/50/97/ac/5097ac059d9a4f7c27aaa1d79fb55008.jpg",
      x: "Office Essentials",
      c: "78",cat:"Workspace Furniture"
    },
    {
      id: 10,
      a: "https://i.pinimg.com/736x/e0/69/c2/e069c2b0d37d17fab863a512a44ba4a4.jpg",
      x: "Stylish Bookshelf",
      c: "80",cat:"Workspace Furniture"
    },
{
      id: 11,
      a: "https://i.pinimg.com/1200x/79/65/52/796552f79f76e38d4200394bea33e765.jpg",
      x: "Cozy Lounge Chair",
      c: "60",cat:"Living Room Collection"
    },
    {
      id: 12,
      a: "https://i.pinimg.com/736x/65/93/8a/65938a53d8c98c8b7f1fdfc1539f33ef.jpg",
      x: "Cozy Comfort Sofa",
      c: "75",cat:"Living Room Collection"
    },
    {
      id: 13,
      a: "https://i.pinimg.com/1200x/37/fd/7b/37fd7b55eae6f1dc228ad78a17a3ea46.jpg",
      x: "Rocking Chair",
      c: "78",cat:"Living Room Collection"
    },
    {
      id: 14,
      a: "https://i.pinimg.com/1200x/0e/52/38/0e523806c7aa8d326a64d3ae45e24246.jpg",
      x: "Cozy Sofa",
      c: "59",cat:"Living Room Collection"
    }
    , {
      id:15,
      a: "https://i.pinimg.com/1200x/c8/58/38/c85838a0a933a6355dd8ab218b5c89f8.jpg",
      x: "Gaming Desk",
      c: "65",cat:"Gaming Collection"
    },
    {
      id:16,
      a: "https://i.pinimg.com/736x/83/45/a6/8345a6036449ec16c990d30caf31659a.jpg",
      x: "Gaming Chair",
      c: "70",cat:"Gaming Collection"
    },
    {
      id: 17,
      a: "https://i.pinimg.com/1200x/d4/cb/72/d4cb7275d0193884e0fa569ad545f05c.jpg",
      x: "Gaming Desk",
      c: "60",cat:"Gaming Collection"
    },
    {
      id: 18,
      a: "https://i.pinimg.com/736x/f0/62/de/f062deb1a89984fceca1815a849a6a60.jpg",
      x: "Gaming Chair",
      c: "70",cat:"Gaming Collection"
    },
      {
      id: 19,
      a: "https://i.pinimg.com/736x/08/8b/a1/088ba18e0fb1fa4a8e32531fca5bdc58.jpg",
      x: "Art for Your Walls",
      c: "66",cat:"Home Accessories"
    },
    {
      id:20,
      a: "https://i.pinimg.com/736x/b7/56/f6/b756f658643649d05223ffb498d37e2e.jpg",
      x: "Cozy Vase",
      c: "66",cat:"Home Accessories"
    },
    {
      id: 21,
      a: "https://i.pinimg.com/1200x/df/76/e8/df76e8e521a310abcecef3cc19cb479a.jpg",
      x: "Elegant Candle Holder",
      c: "10",cat:"Home Accessories"
    },
    {
      id: 22,
      a: "https://i.pinimg.com/736x/a3/b7/8a/a3b78a6fe3a8e63a1ffbb66a1826e12d.jpg",
      x: "Elegant Vase",
      c: "15",cat:"Home Accessories"
    },
    {
      id: 24,
      a: "https://i.pinimg.com/1200x/52/c1/9c/52c19cb409c868229c74694c1b62d58d.jpg",
      x: "Art for Your Walls",
      c: "66",cat:"Home Accessories"
    },
    {
      id: 25,
      a: "https://i.pinimg.com/736x/9e/48/e2/9e48e28e9a37d40433b4a3ea7da940e4.jpg",
      x: "Brighten Your Workspace",
      c: "44",cat:"Home Accessories"
    }

   ];

   const filteredProducts = products.filter(item => {
    const matchesSearch = search.trim() !== "" ? item.x.toLowerCase().includes(search.trim().toLowerCase()) : false;
    const matchesCategory = category !== "" ? item.cat === category : false;

     if (search.trim() !== "") return matchesSearch;
     if (category !== "") return matchesCategory;
     return false;
  });

  return (
    <div className='  min-vh-100 pt-2 pb-5'>
      <form className="row aa g-2 align-items-center pt-5  justify-content-between m-auto" onSubmit={e=>e.preventDefault()}>
        <div className="col-3">
          <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option  hidden value="Bedroom Collection"  >Pick a Category</option>
            <option value="Bedroom Collection" >Bedroom Collection</option>
            <option value="Gaming Collection">Gaming Collection</option>
            <option value="Living Room Collection">Living Room Collection</option>
            <option value="Home Accessories">Home Accessories</option>
            <option value="Workspace Furniture">Workspace Furniture</option>
          </select>
        </div>

        <div className="col-7">
          <input
            type="text"
            className="form-control"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </form>

       <div className="row row-cols-1 row-cols-md-2 pb-4 row-cols-lg-3 justify-content-center g-4 aa m-auto mt-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(item => (
            <Bedcom
              key={item.id}
              id={item.id}
              a={item.a}
              x={item.x}
              c={item.c}
              addToCart={addToCart}
                          ln={`/shop/${item.id}`}

            />
          ))
        ) : (
          (search.trim() !== "" || category !== "") && <p className="text-center fs-4 mt-5">No products found</p>
        )}
      </div>
    </div>
  )
}

export default React.memo(Shopsec2)
