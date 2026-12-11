import { useMemo } from 'react'

function AddtoCart({ cart, setCart }) {

  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  }, [cart]);

  const removeItem = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const handleCheckout = () => {
    const oldOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: cart,
      total: total
    };
    localStorage.setItem("orders", JSON.stringify([...oldOrders, newOrder]));
    alert("Order Placed Successfully! 🎉");
    setCart([]);
  };

  if (cart.length === 0) {
    return <h2>Cart is Empty - Please Add Products</h2>
  }

  return (
    <div>
      <h2>Your Cart - {cart.length} Items</h2>
      {cart.map((item, index) => (
        <div key={index} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <img src={item.thumbnail} width="100" alt={item.title} />
          <h3>{item.title}</h3>
          <p>Price: ₹{item.price}</p>
          <button onClick={() => removeItem(index)}>Remove</button>
        </div>
      ))}

      <h1>Total Price: ₹{total}</h1>
      <button onClick={handleCheckout}>Checkout</button>
    </div>
  )
}

export default AddtoCart;