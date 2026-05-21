import React, { useState } from 'react'
import './App.css'

import { useDispatch, useSelector } from 'react-redux';

import {
  increment,
  decrement,
  incrementByAmount,
  decrementByAmount,
  reset
} from './redux/features/counterSlice';

const App = () => {

  const dispatch = useDispatch();

  const count = useSelector((state) => state.counter.value);

  const [num, setNum] = useState(5);

  return (
    <div className='container'>

      <h1 className='counter'>{count}</h1>

      <div className='btn-group'>
        <button onClick={() => dispatch(increment())}>
          Increment
        </button>

        <button onClick={() => dispatch(decrement())}>
          Decrement
        </button>

        <button onClick={() => dispatch(incrementByAmount(Number(num)))}>
          Increment Amount
        </button>

        <button onClick={() => dispatch(decrementByAmount(Number(num)))}>
          Decrement Amount
        </button>

        <button onClick={() => dispatch(reset())}>
          Reset
        </button>
      </div>

      <input
        value={num}
        type="number"
        onChange={(e) => {
          setNum(e.target.value)
        }}
      />

    </div>
  )
}

export default App