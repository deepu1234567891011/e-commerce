import { useEffect, useState, useRef } from 'react';
import './App.css'

function WatchFashion({addToCart}){
    const[product,setProduct]=useState([]);
    const[search,setSearch]=useState("");
    const inputRef = useRef(null);

    useEffect(()=>{
        if(inputRef.current) inputRef.current.focus();

        Promise.all([
            fetch("https://dummyjson.com/products/category/womens-watches")
            .then((res)=>res.json()),
            fetch("https://dummyjson.com/products/category/mens-watches")
            .then((res)=>res.json())
        ])
        .then(([womenwatches, menswatches])=>{
            const allproducts=[...womenwatches.products, ...menswatches.products]
            setProduct(allproducts)
        })

    },[])

    const filteredProducts = product.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
    
    
    return(
        <div>
            <h2 className="watch-title">Watches ⌚</h2>

            <div className="search-box">
              <input
                ref={inputRef}
                type="text"
                placeholder="Search watches..."
                value={search}
                onChange={(e)=> setSearch(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="watch-container">
                {filteredProducts.map((item)=>(
                    <div className="watch-card" key={item.id}>
                    <img className="watch-img" src={item.thumbnail} alt={item.title}/>
                    <h3 className="watch-name">{item.title}</h3>
                    <p className="watch-price">₹{item.price}</p>
                    <button className="watch-btn" onClick={()=>
                        addToCart(item)}>Add to Cart 🛒</button>

                    </div>
                ))}
            </div>
        </div>
    )
}
export default WatchFashion;