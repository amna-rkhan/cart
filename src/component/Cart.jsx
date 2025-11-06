import React, { useState } from "react";

const CartItem = ({ id, name, price, onRemove }) => {
  const [qty, setQty] = useState(1);

  const inc = () => setQty((q) => q + 1);
  const dec = () => setQty((q) => Math.max(0, q - 1));

  return (
    <div style={{ border: "1px solid #ccc", padding: 8, marginBottom: 8 }}>
      <div><strong>{name}</strong></div>
      <div>Price: ₹{price}</div>
      <div style={{ marginTop: 6 }}>
        Qty:
        <button onClick={dec} style={{ marginLeft: 8 }}>-</button>
        <span style={{ margin: "0 8px" }}>{qty}</span>
        <button onClick={inc}>+</button>
      </div>
      <div style={{ marginTop: 6 }}>Total: ₹{(price * qty).toFixed(2)}</div>
      <button onClick={() => onRemove(id)} style={{ marginTop: 8 }}>Remove</button>
    </div>
  );
};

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


