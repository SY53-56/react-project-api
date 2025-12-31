import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  collection: JSON.parse(localStorage.getItem("collection")) || [],
}

const collectionSlice = createSlice({
  name: "collection",
  initialState,
  reducers: {
    storeData(state, action) {
      const exists = state.collection.find(
        (item) => item.id === action.payload.id
      )

      if (!exists) {
        state.collection.push(action.payload)
        localStorage.setItem(
          "collection",
          JSON.stringify(state.collection)
        )
      }
    },

    removeData(state, action) {
      state.collection = state.collection.filter(
        (item) => item.id !== action.payload
      )

      localStorage.setItem(
        "collection",
        JSON.stringify(state.collection)
      )
    },
  },
})

export const { storeData, removeData } = collectionSlice.actions
export default collectionSlice.reducer
