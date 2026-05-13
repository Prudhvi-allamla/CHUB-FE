import { createSlice } from '@reduxjs/toolkit'


 const connectionsSlice = createSlice({
  name: 'connections',
  initialState:{
    feedConnection:null,
    requests:null,
    friendsConnections:null

  },
  reducers: {
   
    setFeedConnection: (state, action) => {
       state.feedConnection= action.payload
    },
    removeConnection: (state, action) => {
     state.feedConnection=state.feedConnection.filter((u) => u._id !== action.payload)
},
 setrequests: (state, action) => {
   state.requests= action.payload
},
removerequest:(state,action)=>{
  state.requests=state.requests.filter((u)=>u.fromUserId._id !== action.payload)
},
addFriendsConnections:(state,action)=>{
  state.friendsConnections=action.payload
}
  },
})

export const { setFeedConnection ,removeConnection,setrequests,removerequest,addFriendsConnections} = connectionsSlice.actions

export default connectionsSlice.reducer