import { configureStore } from '@reduxjs/toolkit'
import  userReducer from './userslice'
import connectionsSlicereducer from './connectionsSlice'


export const store = configureStore({
  reducer: {
    user:userReducer,
    connections:connectionsSlicereducer,
  },
})