import React, {useState} from "react";
import "./App.css";
import Colorbox from "./component/Colorbox.jsx";
import Cart from "./component/Cart.jsx";
function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Apple", price: 10 },
    { id: 2, name: "Banana", price: 5 },
    { id: 3, name: "Orange", price: 8 },
  ]);

  const removeItem = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  return (
    <>
      <Cart items={items} onRemove={removeItem} />
    </>
  );
}

export default App;