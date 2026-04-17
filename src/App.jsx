import {HashRouter as Router, Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./Compnent/Home";
import Cart from "./Compnent/Cart";
import Shop from "./Compnent/Shop";
import Header from "./Compnent/Header";
import Toast2 from "./Compnent/Toast2";
import Salon from "./Compnent/Salon";
import Decor from "./Compnent/Decor";
import Gaming from "./Compnent/Gaming";
import Bedroom from "./Compnent/Bedroom";
import Wall from "./Compnent/Wall";
import Footer from "./Compnent/Footer";
import Loader from "./Compnent/Loader";
import Showpro from "./Showpro";
 
import "./App.css";
import Nofound from "./Nofound";

function App() {
  const [loading, setLoading] = useState(true);
 

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);
 
  

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

 const addToCart = (product) => {
  setCart((prev) => {
    const exists = prev.find((item) => item.id === product.id);

    if (exists) {
       return prev.map((item) =>
        item.id === product.id
          ? { ...item, qty: item.qty + (product.qty || 1) }  
          : item
      );
    }

    return [...prev, { ...product, qty: product.qty || 1 }];  
  });
};

 const addq = (product) => {
  setCart((prev) => {
    const exists = prev.find((item) => item.id === product.id);

    if (exists) {
       const newQty = Number(  exists.qty +'' + product.qty);
      return prev.map((item) =>
        item.id === product.id
          ? { ...item, qty: newQty }
          : item
      );
    }

     return [...prev, { ...product, qty: product.qty }];
  });
};


  
   if (loading) {
    return <Loader />;
  }

  return (
    <Router>
       <Toast2 />
      <Header cartCount={cart.length} />

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} />}>
          <Route path="salon" element={<Salon addToCart={addToCart} />} />
          <Route path="decor" element={<Decor addToCart={addToCart} />} />
          <Route path="gaming" element={<Gaming addToCart={addToCart} />} />
          <Route path="bedroom" element={<Bedroom addToCart={addToCart} />} />
          <Route path="wall" element={<Wall addToCart={addToCart} />} />
                    

        </Route>
        
<Route path="/shop/:id" element={<Showpro addq={addq}    
        />} /> 
             

        <Route 
          path="/cart"
          element={<Cart cart={cart} setCart={setCart}   />}
        />
                        <Route path="*" element={<Nofound />} />

      </Routes>
 

      <Footer />
    </Router>
  );
}

export default App;

 