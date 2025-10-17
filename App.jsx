import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import First from './FIrst'
import Third from './Third'
import Content from './Content'
import Addcomponent from './Addcontent'


function App() {

    const[msg,setmsg]=useState("")
    const[show,setshow]=useState("")
      const fn=(e)=>{
          e.preventDefault()
          return(
              setshow(msg)
          )
      }
  

 const addnew=(e)=>{

    e.preventDefault()
    const id=stu.length ? stu[stu.length-1].id+1:1
    const addnewitem={id,name:msg}
    const listnew=[...stu,addnewitem]
    setstu(listnew)
    setshow(`${msg}`)
    setmsg('')

 }





     const [n, setn] = useState([
        
        {
            id:1,
            name:"apple"
        }
        ,
        {
            id:2,
            name:"banana"
        },
        {
            id:3,
            name:"goava"
        },
        {
            id:4,
            name:"mango"
        }
    
    ])



    const [stu,setstu]=useState([
        {
            id:"22uca526",
            name:"charles"
        },
        {
            id:"22uca578",
            name:"joel"
        },
         {
            id:"22uca518",
            name:"john"
        }
    ])

    function handlechange(id){
setn(n.filter((item) => item.id !== id));
        
    }
 function handlestu(id){
    setstu(stu.filter((n)=>n.id!==id))
 }
   


  return (
    <>
      <header>
        <First />
      </header>

      <main>
        <h5>this is to do list</h5>

        <section>
          <div>
            <Addcomponent msg={msg}
            fn={fn}
            setmsg={setmsg}
            setshow={setshow}
            show={show}
            addnew={addnew}
            />
          </div>
        </section>
        <Content
        show={show}
        stu={stu}
        n={n}
        handlechange={handlechange}
        handlestu={handlestu}


        
        />
      </main>
      <footer>
        <Third />
      </footer>

    </>
  )
}

export default App
