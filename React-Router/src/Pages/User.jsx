 import {useParams} from "react-router-dom"
 export default function User(){
    const {userid}=useParams();
    return (
        <div className="text-center text-2xl font-bold text-black py-4">
            User:{userid}
        </div>
    )
 }