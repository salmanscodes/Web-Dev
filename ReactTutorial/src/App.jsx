// import './App.css'

// function App() {
//   return (
//       <h1>Hi Lets start learning React Js</h1>
//   )
// }
// import Greet from './practiceReact/Script.jsx'
// import Card from './practiceReact/Card.jsx'
import { useState, useEffect } from "react";
import Color from './practiceReact/state.jsx';
function App() {
    const [count, setCount] = useState(0)
    const [color, setColor] = useState(0)
     const increase = () => { setCount(count + 1) };

  useEffect(() => {
    alert("Count was changed")
    setColor(color + 1)
  }, [count]);

    return (
        <>
            {/* <Greet />
            <div className="card">
                <Card title="Title1" dis="Discription"/>
                 <Card title="Title2" dis="Discription"/>
                 <Card title="Title3" dis="Discription"/>
                 <Card title="Title4" dis="Discription"/>
                 <Card title="Title5" dis="Discription"/>
            </div> */}
            <Color color={"Navy"+ color}/>
            <p>count = {count}</p>
            <button onClick={increase}>+</button>
        </>
    )
}
export default App;
