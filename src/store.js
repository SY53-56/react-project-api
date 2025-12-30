import { configureStore } from "@reduxjs/toolkit";
import searchReduce from "../src/features/searchSlice.js"



 export const store = configureStore({
    reducer:{
        search:searchReduce
    }
})