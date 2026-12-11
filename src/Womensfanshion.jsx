import { useEffect, useState, useRef } from 'react';
import './App.css'

function WomensFashion({ addToCart }){
  const[product,setProduct]=useState([]);
  const[search,setSearch]=useState("");
  const inputRef = useRef(null);

  useEffect(()=>{
    if(inputRef.current) inputRef.current.focus();

    Promise.all([
      fetch("https://dummyjson.com/products/search?q=saree").then(res=>res.json()),
      fetch("https://dummyjson.com/products/category/womens-dresses").then(res=>res.json()),
      fetch("https://dummyjson.com/products/category/tops").then(res=>res.json())
    ])
    .then(([sareeData, dressesData, topsData])=>{
      const allProducts = [...sareeData.products, ...dressesData.products, ...topsData.products];
      setProduct(allProducts);
    })
  },[])

  const filteredProducts = product.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );
  
  return(
    <div>
      <h2 className="womens-title">Women's Fashion</h2>
      <div className="search-box">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search sarees, dresses, tops..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="womens-container">
        {filteredProducts.map((item) => (
          <div className="product-card" key={item.id}>
            <img className="product-img" src={item.thumbnail} alt={item.title} />
            <h3 className="product-name">{item.title}</h3>
            <p className="product-price">₹{item.price}</p>
            <button className="add-btn" onClick={() => addToCart(item)}>Add to Cart 🛒</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WomensFashion;