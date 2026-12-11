import { useEffect, useState, useRef } from 'react';
import './App.css'

function Mobiles({addToCart}){
  const[product,setProduct]=useState([]);
  const[search,setSearch]=useState("");
  const inputRef = useRef(null);

  useEffect(()=>{
    if(inputRef.current) inputRef.current.focus();

    fetch("https://dummyjson.com/products/category/smartphones")
    .then((res)=>res.json())
    .then((data)=>{
      setProduct(data.products)
    })
  },[])

  const filteredProducts = product.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return(
    <div>
      <h2 className="Mobile-title">Mobile's 📱</h2>

      <div className="search-box">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search mobiles..."
          value={search}
          onChange={(e)=> setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="Mobile-container">
        {filteredProducts.map((item) => (
          <div className="Watch-card" key={item.id}>
            <img className="Watch-img" src={item.thumbnail} alt={item.title} />
            <h3 className="Watch-name">{item.title}</h3>
            <p className="Watch-price">₹{item.price}</p>
            <button className="Watch-btn" onClick={()=>
                addToCart(item)
            }>Add to Cart 🛒</button>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Mobiles;