import React,{ useState } from "react";
const Colorbox=()=>{
const [color,setcolor]= useState("red");

// const boxstyle={
//     height:"100px",
//     width:"500px",
//     backgroundColor:color,

// }


return(
    <>
    <div>
    <h2> color</h2>
      <input type="color"placeholder="enter color" value={color} onChange={(e) => setcolor(e.target.value)} />
      <div style={{ width: 500, height: 500, background: color, marginTop: 10 ,border:2}} />
    </div>
        </>
)
}
export default Colorbox;