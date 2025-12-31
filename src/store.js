import { configureStore } from "@reduxjs/toolkit";
import searchReduce from "../src/features/searchSlice.js"
import collectionReduce from "../src/features/collectionSlice"


 export const store = configureStore({
    reducer:{
        search:searchReduce,
        collection:collectionReduce
    }
})