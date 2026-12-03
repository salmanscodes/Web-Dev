// import react from "react";
// import { useState,useEffect } from "react";
// function Github(){
//       const [data,setData] = useState([]);
//       useEffect(()=>{
//         fetch("https://api.github.com/users/salmanscodes")
//         .then((response)=>response.json())
//         .then((data)=>{
//           setData(data)
//           })
//       },[])
//   return (
//     <div className="bg-gray-700 text-white  p-4 mx-10 flex justify-between"> 
//       <div>
//            <img src={data.avatar_url} alt="Avatar" />
//       </div>
//       <h1 className="text-center text-2xl font-bold">
//         followers:{data.followers}
//       </h1>
//       <h1 className="text-center text-2xl font-bold">
//         following:{data.following}
//       </h1>
//     </div>
//   )
// }
// export default Github;

import react from "react";
import { useLoaderData } from "react-router-dom";

export default function Github(){
  const data=useLoaderData();
  return (
    <div className="bg-gray-700 text-white  p-4 mx-10 flex justify-between align-center"> 
      <div>
           <img src={data.avatar_url} width="200"alt="Avatar" />
      </div>
      <h1 className="text-center text-2xl font-bold">
        followers:{data.followers}
      </h1>
      <h1 className="text-center text-2xl font-bold">
        following:{data.following}
      </h1>
      {/* <h1 className="text-center text-2xl font-bold">
        Public-Repos:{data.public_repos}
      </h1>
      <h1 className="text-center text-2xl font-bold">
        followers:{data.html_url}
      </h1> */}
    </div>
  )
}

export const  githubData = async()=>{
  const response = await fetch("https://api.github.com/users/imranbuttcodes");
  return response.json();
}