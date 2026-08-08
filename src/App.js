// ****************** Counter With useState ****************** //
// import { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// function App() {
//   const [counter, setCounter] = useState(0);
//   const increment = () => setCounter(counter + 1);
//   const decrement = () => setCounter(counter - 1);
//   const reset = () => setCounter(0);
//   return (
//     <div className="container text-center mt-5">
//       <h1 className="mb-4">🚀 Counter With useState </h1>
//       <h2 className="mb-4">Counter: {counter}</h2>
//       <div className="d-flex justify-content-center gap-2">
//         <button className="btn btn-success" onClick={increment}>+ 1</button>
//         <button className="btn btn-secondary" onClick={reset}>0</button>
//         <button className="btn btn-danger" onClick={decrement}>- 1</button>
        
//       </div>
//     </div>
//   );
// }

// export default App;



// ****************** Counter with useReducer ****************** //

// import { useReducer } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// const reducer = (state, action) => {
//   switch (action.type) {
//     case 'increment':
//       return state + 1;
//     case 'decrement':
//       return state - 1;
//     case 'reset':
//       return 0;
//     default:
//       return state;
//   }
// };
// function App() {
//   const [count, dispatch] = useReducer(reducer, 0);

//   return (
//     <div className="container text-center mt-5">
//       <h1 className="mb-4">🧮 Counter with useReducer</h1>
//       <h2 className="mb-4">Counter: {count}</h2>
//       <div className="d-flex justify-content-center gap-3">
//         <button className="btn btn-success" onClick={() => dispatch({ type: 'increment' })}>
//           + 1
//         </button>
//         <button className="btn btn-secondary" onClick={() => dispatch({ type: 'reset' })}>
//           0
//         </button>
//         <button className="btn btn-danger" onClick={() => dispatch({ type: 'decrement' })}>
//           - 1
//         </button>
        
//       </div>
//     </div>
//   );
// }

// export default App;


//////////////////////////////////////////////////////////////

// import {useState} from 'react'

// function App() {
//   const [count,setCount]=useState(0)
//   const increament=()=>setCount(count+1)
//   const decreament=()=>setCount(count-1)
//   const reset=()=>setCount(0)
//   return (
//     <div className='container text-center'>
//       <h2>{count}</h2>
//       <button onClick={increament}>+1</button>
//       <button onClick={decreament}>-1</button>
//       <button onClick={reset}>0</button>
//     </div>
//   )
// }

// export default App

///////////////////////////////////////////

import { useReducer } from "react";
const reducer=(state,action)=>{
    switch(action.type){
      case "increament":
        return state+1
      case "decreament":
        return state-1
      case "reset":
        return 0
      default:
        return state
    }
}
function App() {
  const [count,dispatch]=useReducer(reducer,0)
  return(
    <div className="container text-center">
    <h2>count= {count}</h2>
    <button onClick={()=>dispatch({type:"increament"})}>+1</button>
    <button onClick={()=>dispatch({type:"decreament"})}>-1</button>
    <button onClick={()=>dispatch({type:"reset"})}>count</button>
    </div>
  )
  
}

export default App

// import { useReducer } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// const reducer = (state, action) => {
//   switch (action.type) {
//     case 'increment':
//       return state + 1;
//     case 'decrement':
//       return state - 1;
//     case 'reset':
//       return 0;
//     default:
//       return state;
//   }
// };
// function App() {
//   const [count, dispatch] = useReducer(reducer, 0);

//   return (
//     <div className="container text-center mt-5">
//       <h1 className="mb-4">🧮 Counter with useReducer</h1>
//       <h2 className="mb-4">Counter: {count}</h2>
//       <div className="d-flex justify-content-center gap-3">
//         <button className="btn btn-success" onClick={() => dispatch({ type: 'increment' })}>
//           + 1
//         </button>
//         <button className="btn btn-secondary" onClick={() => dispatch({ type: 'reset' })}>
//           0
//         </button>
//         <button className="btn btn-danger" onClick={() => dispatch({ type: 'decrement' })}>
//           - 1
//         </button>
        
//       </div>
//     </div>
//   );
// }

// export default App;