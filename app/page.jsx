// import React from 'react'

// import Counter from './counter/page'
// import CounterValue from './counterValue/page'


// const page = () => {
//   return (
//     // <div>Home page</div>
//     <>
    

//     <CounterValue/>

//     <Counter/>
//     </>


//   )
// }

// export default pages



'use client'

import { useAppDispatch, useAppSelector } from "./lib/hooks"
import { fetchProducts } from "./lib/features/products/productSlice"
import { addToCart } from "./lib/features/cart/cartSlice"
import { useRouter } from "next/navigation"

export default function ProductsPage(){

  const dispatch = useAppDispatch()
  const router = useRouter()

  // Redux se products state
  const { products, loading } = useAppSelector(state => state.products)

  // Show products button
  const handleFetchProducts = () => {
    dispatch(fetchProducts())
  }

  // Navigate to Cart (Favourite)
  const handleFavouriteClick = () => {
    router.push("/cart")
  }

  return (
    <div style={{ padding: "20px" }}>

      <h1>Products Page</h1>

      <div style={{ marginBottom: "20px" }}>
        <button 
          onClick={handleFetchProducts} 
          style={{ marginRight: "10px", padding: "10px" }}
        >
          Show Products
        </button>

        <button 
          onClick={handleFavouriteClick} 
          style={{ padding: "10px" }}
        >
          Favourite
        </button>
      </div>

      {loading && <p>Loading products...</p>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
            
            <h3>{product.title}</h3>
            
            <img 
              src={product.image} 
              alt={product.title} 
              width={150} 
              height={150} 
              style={{ objectFit: "contain" }}
            />

            <p>Price: ${product.price}</p>

            <button 
              onClick={() => dispatch(addToCart(product))} 
              style={{ padding: "5px 10px", marginTop: "10px" }}
            >
              Add To Cart
            </button>

          </div>
        ))}
      </div>

    </div>
  )
}