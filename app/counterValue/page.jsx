"use client"

import Products from '../components/products'

import React from 'react'
// import { increment } from '../lib/features/counter/counterSlice'
import { useAppSelector, useAppDispatch } from '../lib/hooks'
 

const CounterValue = () => {
    const count = useAppSelector(state => state.counter.value)
 const dispatch = useAppDispatch()
  return (
    <>
    <h1>counter value form reducer</h1>
    <h2>{count}</h2>
    </>
  )
}

export default CounterValue