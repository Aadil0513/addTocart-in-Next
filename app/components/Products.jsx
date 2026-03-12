// 'use client'

// import { useAppDispatch, useAppSelector } from "../lib/hooks"
// import { fetchProducts } from "../lib/features/products/productSlice"
// // import { useAppSelector, useAppDispatch } from '../lib/hooks'
// // import { increment } from '../lib/features/counter/counterSlice'

// export default function Products(){

//  const dispatch = useAppDispatch()

//  const { products, loading } = useAppSelector(state => state.products)

//  const handleClick = () => {
//    dispatch(fetchProducts())
//  }

//  return (

//    <div>

//      <button onClick={handleClick}>
//        Show Products
//      </button>

//      {loading && <p>Loading...</p>}

//      {products.map((product)=>(
//         <div key={product.id}>
//          <h1>{product.title}</h1> 
//           <img src={product.image} alt="" width={150} height={150} />
//           <h4>price: {product.price}</h4>

//           <button>add to cart</button>
//         </div>
//      ))}

//    </div>

//  )
// }


// 'use client'

// import { useAppDispatch, useAppSelector } from "../lib/hooks"
// import { fetchProducts } from "../lib/features/products/productSlice"
// import { addToCart } from "../lib/features/cart/cartSlice"

// export default function Products(){

//  const dispatch = useAppDispatch()

//  const { products, loading } = useAppSelector(state => state.products)

//  const handleClick = () => {
//    dispatch(fetchProducts())
//  }

//  return (

//    <div>

//      <button onClick={handleClick}>
//        Show Products
//      </button>

//      {loading && <p>Loading...</p>}

//      {products.map((product)=>(
//         <div key={product.id}>

//           <h1>{product.title}</h1>

//           <img src={product.image} width={150} height={150} />

//           <h4>price: {product.price}</h4>

//           <button
//             onClick={() => dispatch(addToCart(product))}
//           >
//             Add To Cart
//           </button>

//         </div>
//      ))}

//    </div>

//  )
// }



'use client'

import { useAppDispatch, useAppSelector } from "../lib/hooks"
import { fetchProducts } from "../lib/features/products/productSlice"
import { addToCart } from "../lib/features/cart/cartSlice"
import { useRouter } from "next/navigation"  // Next.js navigation hook

export default function Products(){

 const dispatch = useAppDispatch()
 const router = useRouter()  // Router initialize

 const { products, loading } = useAppSelector(state => state.products)

 const handleClick = () => {
   dispatch(fetchProducts())
 }

 // Navigate to cart page
 const handleFavouriteClick = () => {
   router.push("/cart")  // Next.js App Router route
 }

 return (

   <div>

     <button onClick={handleClick}>
       Show Products
     </button>

     <button onClick={handleFavouriteClick}>
       Favourite
     </button>

     {loading && <p>Loading...</p>}

     {products.map((product)=>(
        <div key={product.id}>

          <h1>{product.title}</h1>

          <img src={product.image} width={150} height={150} />

          <h4>price: {product.price}</h4>

          <button
            onClick={() => dispatch(addToCart(product))}
          >
            Add To Cart
          </button>

        </div>
     ))}

   </div>

 )
}