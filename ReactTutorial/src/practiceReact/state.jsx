//Suppose we create a counter like:

// let count = 0;
// function Counter() {
//     function increase() {
//         count++;
//         console.log(count);
//     }
//     return (
//         <>
//             <h1>{count}</h1>
//             <button onClick={increase}>Increase</button>
//         </>
//     );
// }

//But the screen doesn't update./
// Because =count= is just a normal JavaScript variable.
// React doesn't know that:  =count++=;

// React needs a special mechanism that tells it:
// "This data changed. Render the component again."
// That mechanism is ==== state ====.

// =============== What is React State ===========?
// State is data that belongs to a component and can change over time.

//============== Hooks ================
//React provides a Hook called:    useState()

// We import it like:  import { useState } from "react";
// Then:     const [count, setCount] = useState(0);

// Initial value: useState(0) /Initial state is: 0
// Current state: count /contains the current value.
// State updater: setCount /changes the state.
import { useState, useEffect,useRef } from "react";

function Counter() {
    const [count, setCount] = useState(0);        //setCount tell react that state change e.g setCount(10)  means count=10;

    const increase = () => { setCount(count + 1) };
    const decrease = () => { setCount(count - 1) };
    if (count < 0) {
        setCount(0)
    }
    const reset = () => { setCount(0) };
    return (
        <>
            <p>count = {count}</p>
            <button onClick={increase}>+</button>
            <button onClick={reset}>reset</button>
            <button onClick={decrease}>-</button>
        </>
    )

}
//  export default Counter;

function User() {
    const [name, setname] = useState("");

    return (
        <>
            <input value={name} onChange={(e) => setname(e.target.value)}></input>
            <h1>Hello {name}</h1>
        </>
    )
}
//export default User;

//================================== UseEffect() state ================================================
// useEffect is for performing a side effect after React renders.
//     basic syntax
// useEffect(
//     () => {
//         // effect
//     },
//     [] // dependency array
// );

function Color({ color }) {
    // Case 1: Run on every render 
    useEffect(() => {
        alert("Hey I will run on every render")
    })

    //case 2:  Run only on first render 
    useEffect(() => {
        alert("Hey I will run only on first render")
    }, [])

    // Case 3: Run only when certain values change
    useEffect(() => {
        alert("Hey I am running because color was changed")
    }, [color])

    // Example of Cleanup function
    useEffect(() => {
        alert("Hey welcome to my page. This is the first render of app.jsx")

        return () => {
            alert("component was unmounted")
        }
    }, [])

    return (
        <div>
            I am navbar of {color} color
        </div>
    )
}
// export default Color;

// import { useState, useEffect } from "react";

// function Use() {

//     const [users, setUsers] = useState([]);

//     useEffect(() => {

//         fetch("https://jsonplaceholder.typicode.com/users")
//             .then(response => response.json())
//             .then(data => {
//                 setUsers(data);
//             });

//     }, []);

//     return (
//         <>
//             <h1>Users</h1>

//             {users.map(user => (
//                 <p key={user.id}>
//                     {user.name}
//                 </p>
//             ))}
//         </>
//     );
// }

// export default Use;

//==================== Cleanup Function
//useEffect can return a function:
// useEffect(() => {

//     // setup

//     return () => {
//         // cleanup
//     };

// }, []);
//So cleanup means Undo whatever external resource or subscription the effect created.

//================================ useRef ========================================

// useRef is a React Hook that lets you reference a value that’s not needed for rendering.
// const ref = useRef(initialValue)     //Ref means reference 


// | `useState`                     | `useRef`                                   |
// | ------------------------------ | ------------------------------------------ |
// | Stores a value between renders | Stores a value between renders             |
// | Updating it causes re-render   | Updating it does not cause re-render       |
// | Used for values needed by UI   | Used for values that don't need UI updates |
// | Update with setter             | Update `.current`                          |
// | `setCount(...)`                | `ref.current = ...`                        |


//     let time=useRef(0);
//     function click(){
//         time.current=time.current+1;
//         alert(`You click ${time.current} time`)
//     }
//     return(
//         <>
//     <button onClick={click}>
//        Click me
//     </button>
//     <h1>Hi today i am learning UseRef hook in React</h1>
//     </>
//     )
// }
                     
// import { useRef, useState } from "react";

function Timer() {

    const [count, setCount] = useState(0);
    const timerRef = useRef(null);

    function startTimer() {
        timerRef.current = setInterval(() => {
            setCount(prev => prev + 1);
        }, 1000);
    }

    function stopTimer() {
        clearInterval(timerRef.current);
    }
    function reset(){
        clearInterval(timerRef.current);
        timerRef.current=null;
        setCount(0);
    }

    return (
        <>
            <h1>{count}</h1>

            <button onClick={startTimer}>
                Start
            </button>

            <button onClick={stopTimer}>
                Stop
            </button>

            <button onClick={reset}>
                Reset
            </button>
        </>
    );
}

export default Timer;
