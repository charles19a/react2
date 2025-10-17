import { useState } from "react"

const Content = ({show,n,handlechange,stu,handlestu}) => {





    return (
        <>
        <ol>
            {n.map((f,k)=>(
                <li key={k}>{f.id}{f.name}
                
                <button onClick={()=>handlechange(f.id)}>delete</button>
                
                
                </li>
               
            ))
            
           
            }
         
            
        </ol>
        <ul>
            {stu.map((g,j)=>(
                <li key={j}>{g.name} <button onClick={()=>handlestu(g.id)}>delete</button></li>
            ))}
        </ul>

        </>
    )

}

export default Content