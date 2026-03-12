"use client"
import React, { useState } from 'react'
import axios from "axios"

const Page = () => {

  const [products , setProduct] = useState([])

  const productHandler = async () =>{
    try {
      const res = await axios.get("https://fakestoreapi.com/products")
      console.log(res)
      setProduct(res.data)
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <>
      <h1>wanna see all product ?</h1>
      <button onClick={productHandler}>show all product</button>

      {
        products.map((items)=>(
          <ul key={items.id}>

            {/* <li></li> */}
            <h1>{items.title}</h1>
            <img src={items.image} alt="" width={50} height={50} />
            <p>{items.price}</p>

            <button>add to cart</button>

          </ul>
        ))
      }
    </>
  )
}

export default Page