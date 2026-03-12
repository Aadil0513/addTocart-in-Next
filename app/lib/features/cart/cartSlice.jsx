import { createSlice } from "@reduxjs/toolkit"

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: []
  },

  reducers: {

    addToCart: (state, action) => {

      const item = action.payload

      const existing = state.items.find(p => p.id === item.id)

      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({
          ...item,
          quantity: 1
        })
      }

    },

    removeFromCart: (state, action) => {

      const item = state.items.find(p => p.id === action.payload)

      if (item.quantity > 1) {
        item.quantity -= 1
      } else {
        state.items = state.items.filter(p => p.id !== action.payload)
      }

    }

  }
})

export const { addToCart, removeFromCart } = cartSlice.actions

export default cartSlice.reducer