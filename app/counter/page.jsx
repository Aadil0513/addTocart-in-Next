'use client'

import { useAppSelector, useAppDispatch } from '../lib/hooks'
import { increment } from '../lib/features/counter/counterSlice'

export default function Counter(){

 const count = useAppSelector(state => state.counter.value)
 const dispatch = useAppDispatch()

 return (
  <div>
    <h1>{count}</h1>
    <button onClick={()=>dispatch(increment())}>
      Add
    </button>
  </div>
 )

}