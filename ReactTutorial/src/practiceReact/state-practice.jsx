import { useEffect,useState } from "react";
import './index.css'
export default function Displaycard(){
    const[card,setcard]=useState([]);

    async function fetchData(){
         let a=await fetch("https://jsonplaceholder.typicode.com/posts");
         let data=await a.json();
         setcard(data);
         console.log(data);
    }

useEffect(()=>{
 fetchData();
},[])

return (
   <>
   <div className="container">
    {card.map((cards)=>{
         return <div key={cards.id}className="card">
            <h1>{cards.title}</h1>
            <p>{cards.body}</p>  
            <span>userID = {cards.userId}</span>
         </div>
    })}
   </div>
   </>
)
}