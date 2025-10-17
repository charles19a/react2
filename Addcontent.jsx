import React, { useState } from "react"
const Addcomponent=({msg,fn,setmsg,show,addnew})=>{
    console.log(msg)


  
    return(
        <>
        <div className="inpu">
            <form action="" onSubmit={addnew}>
            <input type="text"
            placeholder="Enter the value"
            id="additem"
            autoFocus
            required
            value={msg}
            onChange={(e)=>setmsg(e.target.value)}
             />
             <button type="submit">
                click
             </button>
             </form>
             
        </div>
       
        </>
    )

}
export default Addcomponent