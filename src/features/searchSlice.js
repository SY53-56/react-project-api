import { createSlice } from "@reduxjs/toolkit";


 const initialState={
    query:"",
    activeTab:"photo",
    result: [],
    loading:false,
    error:null
 }

const searchSlice = createSlice({
  name:"search",
  initialState,
    reducers:{
            setQuery(state,action){
                state.query= action.payload
            },
            setResult(state, action){
                state.result = action.payload
                state.loading =false
            },
            setActiveTab(state,action){
         state.activeTab= action.payload
           state.loading = false
            },
            setLoading(state){
   state.loading = true
   state.error = null
            },
            setError(state,action){
 state.error = action.payload
    state.loading = false
            },
            clearResult(state){
                state.result= []
            }

  }
})

export const {setActiveTab, clearResult,setError,setQuery,setResult,setLoading} = searchSlice.actions

export default searchSlice.reducer