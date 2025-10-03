import { useEffect,useState } from "react";

function CartItem({ item }) {
  const [product, setProduct] = useState("");

  const getItem = async () => {
    const response = await fetch(`https://localhost:4400/api/v1/products/${item.productId}`, {
      method: "GET",
      headers: {
        "Authorization": "Bearer token",
        "Content-Type": "application/json"
      }
    });
    const data = await response.json();
    setProduct(data);
  };

  const handleRemove = () => {};

  return (
    <div className="cart-item">
      <img src={item.image} alt="" className="cart-item-image" />
      <span className="cart-item-name">{item.name}</span>
      <span className="cart-item-price">{item.price}</span>
      <span className="cart-item-quantity">{item.quantity}</span>
      <input
        className="remove-btn"
        type="button"
        value="X"
        onClick={handleRemove}
      />
    </div>
  );
}

export default CartItem;
