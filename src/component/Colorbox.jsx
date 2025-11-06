import React,{ useState } from "react";
const Colorbox=()=>{
const [color,setcolor]= useState("red");

const boxstyle={
    height:"100px",
    width:"100px",
    backgroundColor:color,
}


return(
    <>
    <div>
    <h2> color</h2>
      <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
      <div style={{ width: 200, height: 100, background: color, marginTop: 10 }} />
    </div>
        </>
)
}
export default Colorbox;