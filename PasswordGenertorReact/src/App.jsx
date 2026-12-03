import { useState, useActionState, useEffect, useRef, useCallback } from 'react'

function App() {
  const [length, setlength] = useState(8);
  const [isnumber, setisnumber] = useState(false);
  const [ischar, setischar] = useState(false);
  const [password, setpassword] = useState("");
  const passref=useRef(null);
  
  const generatePassword=useCallback(()=>{
          let pass="";

    let string="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(ischar){
      string+="!@#$%^&*-_+=~`";
    }
    if(isnumber){
      string+="1234567890";
    }
          for(let i=0;i<length;i++){
              let char=Math.floor(Math.random()*string.length)
              pass+=string.charAt(char);
          }
          setpassword(pass);
             
  },[length,isnumber,ischar,setpassword] )

  useEffect(()=>{
     generatePassword();
  },[generatePassword])

  const copytoclipboard=useCallback(()=>{
       passref.current?.select();
        passref.current?.setSelectionRange(0, 999);
       window.navigator.clipboard.writeText(password);
  },[password])

  return (
    <>
    
      <div className="w-full max-w-md ms-130 shadow-md rounded-lg px-4 py-15 my-60 bg-black text-orange-500">

        <h1 className="text-3xl text-red-500 text-center">Password Generator</h1>

        <div className="flex shadow overflow-hidden mb-4 text-center">
          <input type="text" value={password} placeholder='password' className='bg-gray-200 text-black w-140 h-8 p-2' readOnly ref={passref} />
          <button className='bg-blue-500 text-white outline-none w-15' onClick={copytoclipboard}>Copy</button>
        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range" min={6} max={100} value={length} className='cursor-pointer' onChange={(e) => {
              setlength(e.target.value);
            }} />
            <label>Length: {length}</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={isnumber}
              id="numberInput"
              onChange={() => {
                setisnumber((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Numbers</label>

          </div>

          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={ischar}
              id="charInput"
              onChange={() => {
                setischar((prev) => !prev);
              }}
            />
            <label htmlFor="charInput">S-Character</label>

          </div>
        </div>
      </div>
    </>
  )
}

export default App
