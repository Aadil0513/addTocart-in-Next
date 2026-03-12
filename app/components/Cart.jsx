'use client'

import { useAppDispatch, useAppSelector } from "../lib/hooks"
import { addToCart, removeFromCart } from "../lib/features/cart/cartSlice"

export default function Cart(){

 const dispatch = useAppDispatch()

 const items = useAppSelector(state => state.cart.items)

 return (

  <div>

   <h1>Cart</h1>

   {items.map(item => (

     <div key={item.id}>

       <h3>{item.title}</h3>

       <img src={item.image}  alt=""  height={150}  width={150}/>

       <p>Quantity: {item.quantity}</p>

       <button
        onClick={() => dispatch(addToCart(item))}
       >
        +
       </button>

       <button
        onClick={() => dispatch(removeFromCart(item.id))}
       >
        -
       </button>

     </div>

   ))}

  </div>

 )
}