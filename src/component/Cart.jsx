import React,{useState} from "react";
const Cart=()=>{
  const [items, setItems] = useState([
    { id: 1, name: "Apple", price: 10 },
    { id: 2, name: "Banana", price: 5 },
    { id: 3, name: "Orange", price: 8 },
  ]);
  const removeItem = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };
return(
    <>
    <h1> My Cart Items: 
    </h1>
       <Cart items={items} onRemove={removeItem} />
    </>
)

}
export default Cart;
