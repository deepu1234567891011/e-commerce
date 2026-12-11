import womens from './assets/womens.jpg'
import mens from './assets/mens.jpg'
import watches from './assets/watches.jpg'
import mobiles from './assets/mobiles.jpg'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import WomensFashion from "./Womensfanshion"
import MensFashion from "./mensfanshion"
import WatchFashion from "./Watches"
import Mobiles from "./mobiles"
import AddtoCart from './Addtocart'
import { useState, useEffect, useRef } from 'react'

function App(){
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    if (saved) {
      try { return JSON.parse(saved); } catch { return []; }
    }
    return [];
  });

  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  return(
    <BrowserRouter>
    <div>
      <h1>Welcome to ecommerce website</h1>
      <div className="navbar">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/womens">Women's Wear</Link></li>
          <li><Link to="/mens">Men's Wear</Link></li>
          <li><Link to="/watches">Watches</Link></li>
          <li><Link to="/mobiles">Mobiles</Link></li>
          <li><Link to="/cart">AddtoCart ({cart.length})</Link></li>
        </ul>
      </div>

      <Routes>
        <Route path="/" element={
          <div className="homeimages">
            <img src={womens} alt="womens" width="300" />
            <img src={mens} alt="mens" width="300" />
            <img src={watches} alt="watches" width="300" />
            <img src={mobiles} alt="mobiles" width="300" />
          </div>
        } />
        <Route path="/womens" element={<WomensFashion addToCart={addToCart} />} />        
        <Route path="/mens" element={<MensFashion addToCart={addToCart} />} />
        <Route path="/watches" element={<WatchFashion addToCart={addToCart} />} />
        <Route path="/mobiles" element={<Mobiles addToCart={addToCart} />}/>
        <Route path="/cart" element={<AddtoCart cart={cart} setCart={setCart} />} />
      </Routes>

      <div className='footer'>
        <h2>Ecommerce - Best Shopping Destination</h2>
        <h2>About Us | Contact Us | Help</h2>
        <h2>Follow Us - Instagram | Facebook | Youtube</h2>
        <h2>© 2026 Ecommerce. All Rights Reserved.</h2>
      </div>
    </div>
    </BrowserRouter>
  )
}
export default App;