import React, { useState } from "react";
import Color from './Colorbox.jsx';
import Colorbox from "./Colorbox.jsx";
const CartItem = ({ id, name, price, onRemove }) => {
  const [item, setItems] = useState(1);

  const inc = () => setItems((q) => q + 1);
  const dec = () => setItems((q) =>  q - 1);

  return (
    <div style={{ border: "1px solid #ccc", padding: 8, marginBottom: 8 }}>
      <div>Item:{name}</div>
      <div>Price: {price}</div>
     
      <div style={{ marginTop: 6 }}>
        Quantity:
        <button onClick={dec} style={{ marginLeft: 8 }}>-</button>
        <span style={{ margin: "0 8px" }}>{item}</span>
        <button onClick={inc}>+</button>
      </div>
      <div style={{ marginTop: 6 }}>Total: ₹{(price * item).toFixed(2)}</div>
      <button onClick={() => onRemove(id)} style={{ marginTop: 8 }}>Remove</button>
      <button onClick={() => check(id)} style={{ marginTop: 8 }}>Cart</button>
    </div>
  );
};
const Checkout =({ item = [], check= () => {}}) => {
return(
  <div>
<Colorbox />
  </div>
)

}
const Cart = ({ items = [], onRemove = () => {} }) => {
  return (
    <div>
      {items.length === 0 ? <p>Cart is empty</p> : null}
      {items.map((it) => (
        <CartItem key={it.id} id={it.id} name={it.name} price={it.price} onRemove={onRemove} />
      ))}
    </div>
  );
};

export default Cart;


